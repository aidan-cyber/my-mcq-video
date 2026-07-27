"""Generate narrated audio via ElevenLabs (with-timestamps) for each question
in src/data/questions.json.

For multiple_choice questions, the correct-answer reveal time is taken
directly from ElevenLabs' per-character alignment timestamps -- no local
speech-to-text needed. Total audio duration is likewise taken from the
alignment's last character end time, rather than probing the mp3 file
separately.

questions.json lives under src/ (not public/) so Root.tsx can `import` it
directly as a JS module instead of fetching it at render time -- fetching
public/ JSON from inside a headless-Chromium render tab was unreliable
(a single Tab 0 metadata pass succeeded, but the same fetch hung
indefinitely in the tabs used for actual per-frame rendering).

Usage: python3 Scripts/generate_audio.py [--questions path/to/questions.json]
"""

import argparse
import base64
import json
import os
from pathlib import Path

import requests
from dotenv import load_dotenv

ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps"
CORRECT_ANSWER_PHRASE = "the correct answer is"

REPO_ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = REPO_ROOT / "public" / "audio"
DEFAULT_QUESTIONS_PATH = REPO_ROOT / "src" / "data" / "questions.json"


def find_correct_answer_reveal_time(narration: str, alignment: dict) -> float | None:
    phrase_start = narration.lower().find(CORRECT_ANSWER_PHRASE)
    if phrase_start == -1:
        return None
    return alignment["character_start_times_seconds"][phrase_start]


def generate_audio_for_question(narration: str, api_key: str, voice_id: str) -> dict:
    response = requests.post(
        ELEVENLABS_API_URL.format(voice_id=voice_id),
        headers={"xi-api-key": api_key, "Content-Type": "application/json"},
        json={"text": narration, "model_id": "eleven_multilingual_v2"},
        timeout=120,
    )
    response.raise_for_status()
    return response.json()


def process_question(question: dict, api_key: str, voice_id: str) -> None:
    data = generate_audio_for_question(question["narration"], api_key, voice_id)

    audio_filename = f'{question["id"]}.mp3'
    audio_path = AUDIO_DIR / audio_filename
    audio_path.parent.mkdir(parents=True, exist_ok=True)
    audio_path.write_bytes(base64.b64decode(data["audio_base64"]))

    question["audioFileName"] = audio_filename
    question["durationInSeconds"] = data["alignment"]["character_end_times_seconds"][-1]

    if question["type"] == "multiple_choice":
        reveal_time = find_correct_answer_reveal_time(question["narration"], data["alignment"])
        if reveal_time is None:
            raise ValueError(
                f'Could not find "{CORRECT_ANSWER_PHRASE}" in narration for {question["id"]}.'
            )
        question["correctRevealTimeSeconds"] = reveal_time


def generate_audio(questions: list[dict], api_key: str, voice_id: str) -> list[dict]:
    generated = 0
    skipped = 0
    failed = []
    for question in questions:
        audio_path = AUDIO_DIR / f'{question["id"]}.mp3'
        if audio_path.exists():
            question["audioFileName"] = audio_path.name
            skipped += 1
            continue
        try:
            process_question(question, api_key, voice_id)
            generated += 1
            print(f'Generated audio for {question["id"]} -> {question["audioFileName"]}')
        except Exception as exc:  # noqa: BLE001 - one bad question shouldn't sink the batch
            failed.append(question["id"])
            print(f'Failed to generate audio for {question["id"]}: {exc}')

    print(
        f"Generated {generated}/{len(questions)} ({skipped} already existed, "
        f"{len(failed)} failed)."
    )
    if failed:
        print(f'Failed ids: {", ".join(failed)}')
    return questions


def main() -> None:
    load_dotenv()
    parser = argparse.ArgumentParser()
    parser.add_argument("--questions", default=str(DEFAULT_QUESTIONS_PATH))
    args = parser.parse_args()

    api_key = os.environ["ELEVENLABS_API_KEY"]
    voice_id = os.environ["ELEVENLABS_VOICE_ID"]

    questions_path = Path(args.questions)
    questions = json.loads(questions_path.read_text())
    questions = generate_audio(questions, api_key, voice_id)
    questions_path.write_text(json.dumps(questions, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
