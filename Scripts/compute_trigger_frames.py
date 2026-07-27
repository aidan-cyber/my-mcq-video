"""Compute per-question animation trigger frames from narration text and
already-known audio duration, and write them into src/data/questions.json.

This does NOT call ElevenLabs. It's a pure function of data already in
questions.json (narration text + durationInSeconds), so it's free to
re-run any time the template's timing needs change.

Approach: our narration convention always names each option/checklist
item explicitly ("Option B says...", "This matches checklist item 2...")
-- see docs/script-writing-instructions.md. We locate each of those
anchor phrases' character position in the narration, then convert
character position -> seconds using a *linear* estimate:

    seconds = (char_position / total_characters) * durationInSeconds

This assumes a roughly constant speaking rate. It is NOT as precise as
ElevenLabs' own per-character alignment timestamps (which we didn't
persist, and would cost a second TTS call per question to regenerate).
Good enough for a first-draft template; revisit with real alignment
data if the animation timing looks off against the actual audio.

Usage: python3 Scripts/compute_trigger_frames.py [--questions path] [--fps 50]
"""

import argparse
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_QUESTIONS_PATH = REPO_ROOT / "src" / "data" / "questions.json"
DEFAULT_FPS = 50

NESA_TASK_WORDS = [
    "Account",
    "Analyse",
    "Apply",
    "Appreciate",
    "Assess",
    "Calculate",
    "Clarify",
    "Classify",
    "Compare",
    "Construct",
    "Contrast",
    "Deduce",
    "Define",
    "Demonstrate",
    "Describe",
    "Discuss",
    "Distinguish",
    "Evaluate",
    "Examine",
    "Explain",
    "Extract",
    "Extrapolate",
    "Identify",
    "Interpret",
    "Investigate",
    "Justify",
    "Outline",
    "Predict",
    "Propose",
    "Recall",
    "Recommend",
    "Recount",
    "Summarise",
    "Synthesise",
]


def char_pos_to_frame(char_pos: int, total_chars: int, duration_in_seconds: float, fps: int) -> int:
    seconds = (char_pos / total_chars) * duration_in_seconds
    return round(seconds * fps)


def compute_mcq_trigger_frames(question: dict, fps: int) -> dict:
    narration = question["narration"]
    total_chars = len(narration)
    duration = question["durationInSeconds"]
    option_count = len(question["options"])

    anchors = []
    for i in range(option_count):
        letter = chr(65 + i)
        pos = narration.find(f"Option {letter}")
        if pos == -1:
            raise ValueError(f'Could not find "Option {letter}" in narration for {question["id"]}.')
        anchors.append((i, pos))

    anchors_by_position = sorted(anchors, key=lambda pair: pair[1])
    total_frames = round(duration * fps)

    windows = [None] * option_count
    for order, (option_index, pos) in enumerate(anchors_by_position):
        start_frame = char_pos_to_frame(pos, total_chars, duration, fps)
        if order + 1 < len(anchors_by_position):
            next_pos = anchors_by_position[order + 1][1]
            end_frame = char_pos_to_frame(next_pos, total_chars, duration, fps)
        else:
            end_frame = total_frames
        windows[option_index] = {"startFrame": start_frame, "endFrame": end_frame}

    first_anchor_pos = anchors_by_position[0][1]
    return {
        "bannerMoveUp": char_pos_to_frame(first_anchor_pos, total_chars, duration, fps),
        "options": windows,
    }


def compute_saq_trigger_frames(question: dict, fps: int) -> dict:
    narration = question["narration"]
    total_chars = len(narration)
    duration = question["durationInSeconds"]
    criteria_count = len(question["rubric"])
    total_frames = round(duration * fps)

    positions = []
    for i in range(1, criteria_count + 1):
        pos = narration.find(f"checklist item {i}")
        if pos == -1:
            raise ValueError(
                f'Could not find "checklist item {i}" in narration for {question["id"]}.'
            )
        positions.append(pos)

    windows = []
    for i, pos in enumerate(positions):
        start_frame = char_pos_to_frame(pos, total_chars, duration, fps)
        end_frame = (
            char_pos_to_frame(positions[i + 1], total_chars, duration, fps)
            if i + 1 < len(positions)
            else total_frames
        )
        windows.append({"startFrame": start_frame, "endFrame": end_frame})

    task_word_match = re.search(r"task word is (\w+)", narration)
    if task_word_match is None:
        raise ValueError(f'Could not find "task word is ..." in narration for {question["id"]}.')
    task_word_pos = task_word_match.start()

    # On-screen alignment: the panels (exemplar response + criteria)
    # should appear when the narrator actually says this transition line,
    # not just whenever the banner happens to finish moving -- otherwise
    # the panels can pop in after the narrator has already moved on to
    # discussing checklist item 1. See docs/script-writing-instructions.md
    # ("On-screen alignment instructions"). bannerMoveUp is anchored here
    # (not to checklist item 1) so the banner's move-up and the panels'
    # entrance both track this line, not the later per-criteria narration.
    exemplar_reveal_pos = narration.lower().find("let's take a look at the exemplar response")
    if exemplar_reveal_pos == -1:
        raise ValueError(
            f'Could not find "Let\'s take a look at the exemplar response" '
            f'in narration for {question["id"]}.'
        )
    exemplar_reveal_frame = char_pos_to_frame(exemplar_reveal_pos, total_chars, duration, fps)

    return {
        "bannerMoveUp": exemplar_reveal_frame,
        "taskWordCircle": char_pos_to_frame(task_word_pos, total_chars, duration, fps),
        "exemplarReveal": exemplar_reveal_frame,
        "criteria": windows,
    }


def extract_task_word(question_text: str) -> str | None:
    first_word = question_text.split(" ", 1)[0].strip(",.:;")
    for task_word in NESA_TASK_WORDS:
        if first_word.lower() == task_word.lower():
            return task_word
    return None


def compute_trigger_frames(questions: list[dict], fps: int) -> list[dict]:
    for question in questions:
        if question["type"] == "multiple_choice":
            question["triggerFrames"] = compute_mcq_trigger_frames(question, fps)
        else:
            question["triggerFrames"] = compute_saq_trigger_frames(question, fps)
            question["taskWord"] = extract_task_word(question["question"])
        print(f'Computed triggerFrames for {question["id"]}: {question["triggerFrames"]}')
    return questions


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--questions", default=str(DEFAULT_QUESTIONS_PATH))
    parser.add_argument("--fps", type=int, default=DEFAULT_FPS)
    args = parser.parse_args()

    questions_path = Path(args.questions)
    questions = json.loads(questions_path.read_text())
    questions = compute_trigger_frames(questions, args.fps)
    questions_path.write_text(json.dumps(questions, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
