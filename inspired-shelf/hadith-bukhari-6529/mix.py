"""Synthesise quiet transition effects, mix them with the nasheed, and mux onto the video."""
import json
import subprocess
import wave

import numpy as np

SR = 48000
data = json.load(open("cues.json"))
total = data["total"]
rng = np.random.default_rng(1)


def lowpass(x, cutoff):
    """One-pole low-pass with a per-sample cutoff (Hz)."""
    a = 1 - np.exp(-2 * np.pi * cutoff / SR)
    y, prev = np.empty_like(x), 0.0
    for i in range(len(x)):
        prev += a[i] * (x[i] - prev)
        y[i] = prev
    return y


def sweep(dur, lo, hi):
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    cut = lo + (hi - lo) * np.sin(np.pi * t)
    noise = rng.standard_normal(n)
    x = lowpass(noise, cut) - lowpass(noise, cut * 0.35)
    return x * np.sin(np.pi * t) ** 2


def pop():
    t = np.arange(int(0.18 * SR)) / SR
    freq = 620 * np.exp(-t * 9)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 28) * np.minimum(1, t * 400)


def shimmer():
    t = np.arange(int(1.4 * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t) for f in (1568, 2093, 2637))
    return x * np.minimum(1, t * 6) * np.exp(-t * 2.6)


# name: (sound, peak level, seconds to start before the cue)
kit = {
    "whoosh": (sweep(0.7, 300, 4200), 0.13, 0.15),
    "swipe": (sweep(0.34, 900, 6000), 0.07, 0.0),
    "pop": (pop(), 0.12, 0.0),
    "shimmer": (shimmer(), 0.07, 0.0),
}
fx = np.zeros(int((total + 2) * SR))
for c in data["cues"]:
    sound, peak, early = kit[c["type"]]
    s = max(0, int((c["t"] - early) * SR))
    fx[s:s + len(sound)] += sound / np.abs(sound).max() * peak
fx = np.clip(fx[: int(total * SR)], -1, 1)
with wave.open("sfx.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((fx * 32767).astype(np.int16).tobytes())

graph = (
    f"[1:a]atrim=0:{total},loudnorm=I=-16:TP=-2:LRA=11,aresample={SR},volume=0.5,"
    f"afade=t=in:d=0.8,afade=t=out:st={total - 3}:d=3[m];"
    f"[2:a]aresample={SR},pan=stereo|c0=c0|c1=c0[f];"
    "[m][f]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false[a]"
)
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-i", "video.mp4", "-i", "assets/nasheed.mp3", "-i", "sfx.wav",
     "-filter_complex", graph, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
     "-t", str(total), "-movflags", "+faststart", "final.mp4"],
    check=True,
)
