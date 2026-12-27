#!/usr/bin/env python3
"""Add a full recording or a folder of scene takes to an exported guide.

python scripts/add_narration.py output/guides/rename recording.wav
python scripts/add_narration.py output/guides/window ./takes
"""
import argparse
import json
from pathlib import Path
import subprocess


def duration(path, stream):
    command = ["ffprobe", "-v", "error", "-select_streams", stream + ":0",
               "-show_entries", "stream=duration", "-of", "csv=p=0", str(path)]
    result = subprocess.check_output(command, text=True).strip()
    if not result:
        raise ValueError(f"No {stream} stream in {path}")
    if result == "N/A":
        result = subprocess.check_output([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "csv=p=0", str(path)], text=True).strip()
    return float(result)


def takes(folder, cues):
    for n, cue in enumerate(cues, 1):
        choices = [file for file in folder.glob(f"{n:02}.*")
                   if file.suffix.lower() in {".wav", ".flac", ".m4a", ".mp3", ".ogg", ".aac"}]
        if len(choices) != 1:
            raise ValueError(f"Expected one take named {n:02} in {folder}, found {len(choices)}")
        yield choices[0], cue["startMs"], cue["endMs"]


def mix(folder, voice, output):
    video = folder / (folder.name + ".mp4")
    total = duration(video, "v")
    if voice.is_dir():
        cues = json.loads((folder / "Cues.json").read_text(encoding="utf-8"))
        if abs(cues[-1]["endMs"] / 1000 - total) > 0.05:
            raise ValueError("The master and cue sheet have different lengths")
        tracks = list(takes(voice, cues))
    else:
        tracks = [(voice, 0, round(total * 1000))]
    args = ["ffmpeg", "-v", "error", "-n", "-i", str(video)]
    filters = []
    for n, (path, start, end) in enumerate(tracks, 1):
        if duration(path, "a") * 1000 > end-start+40:
            raise ValueError(f"{path} exceeds its {(end-start)/1000:g}s slot. Shorten the take.")
        args += ["-i", str(path)]
        filters.append(f"[{n}:a]aresample=48000,asetpts=PTS-STARTPTS,adelay={start}:all=1[t{n}]")
    inputs = "".join(f"[t{n}]" for n in range(1, len(tracks)+1))
    filters.append(f"{inputs}amix=inputs={len(tracks)}:normalize=0,apad[speech]")
    subprocess.run(args + ["-filter_complex", ";".join(filters),
                   "-map", "0:v:0", "-map", "[speech]", "-c:v", "copy",
                   "-c:a", "aac", "-b:a", "192k", "-t", str(total),
                   "-movflags", "+faststart", str(output)], check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("guide", type=Path)
    parser.add_argument("voice", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    try:
        mix(args.guide.resolve(), args.voice.resolve(),
            args.output or args.guide / (args.guide.name + "-voiced.mp4"))
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        parser.error(str(error))
