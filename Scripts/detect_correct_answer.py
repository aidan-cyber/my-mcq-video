import json
import os
from faster_whisper import WhisperModel

# Audio file
AUDIO_PATH = "public/audio/MC_Q1.mp3"
OUTPUT_PATH = "src/correct-timing.json"

# The phrase we are searching for
TARGET_PHRASE = "the correct answer is"

# Load the Whisper model
print("🔊 Loading Whisper model (tiny.en)...")
model = WhisperModel("tiny.en", device="cpu")

# Transcribe with word timestamps
print("🎧 Transcribing audio…")
segments, _ = model.transcribe(AUDIO_PATH, word_timestamps=True)

found_timestamp = None

print("🔍 Searching for phrase:", TARGET_PHRASE)

for segment in segments:
    text = segment.text.lower()
    if TARGET_PHRASE in text:
        found_timestamp = segment.start
        print(f"✅ Phrase found in segment starting at {segment.start:.2f} seconds")
        break

if found_timestamp is None:
    print("❌ Phrase not found!")
    exit(1)

# Save result
result = {"correctRevealTimeSeconds": found_timestamp}

with open(OUTPUT_PATH, "w") as f:
    json.dump(result, f, indent=2)

print("💾 Timestamp saved to", OUTPUT_PATH)
print("⏱ Correct answer reveal at:", found_timestamp, "seconds")