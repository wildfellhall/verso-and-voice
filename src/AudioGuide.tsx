import { useEffect, useRef, useState } from "react";
import type { State } from "./types";
import { TinyIcon } from "./art";
// Whole words and directions only. Do not pass slash-delimited phonemes to TTS.
export function AudioButton({
  text,
  label = "Listen",
  rate = 0.82,
  voice,
  onListen,
}: {
  text: string;
  label?: string;
  rate?: number;
  voice?: string;
  onListen?: () => void;
}) {
  const [status, setStatus] = useState("");
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (utterance.current) {
        utterance.current.onend = null;
        utterance.current.onerror = null;
        window.speechSynthesis?.cancel();
      }
    },
    [text],
  );
  const play = () => {
    if (!("speechSynthesis" in window)) {
      setStatus(
        "Audio is unavailable here. Try this lesson in a browser with speech enabled. Your work stays saved.",
      );
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    utterance.current = u;
    const voices = window.speechSynthesis.getVoices();
    u.voice =
      voices.find((v) => v.voiceURI === voice) ??
      voices.find((v) => v.lang === "en-US" && v.localService) ??
      voices.find((v) => /^en[-_]US$/i.test(v.lang)) ??
      voices.find((v) => v.lang.startsWith("en")) ??
      null;
    u.lang = "en-US";
    u.rate = rate;
    u.onstart = () => {
      setStatus("Playing");
      onListen?.();
    };
    u.onend = () => setStatus("");
    u.onerror = (e) => {
      if (e.error !== "interrupted" && e.error !== "canceled")
        setStatus(
          "Audio did not play. Check your volume, choose another voice in Audio settings, or try again.",
        );
      else setStatus("");
    };
    window.speechSynthesis.speak(u);
  };
  return (
    <span className="audio-control">
      <button type="button" className="audio-button" onClick={play}>
        <TinyIcon name="sound" />
        {label}
      </button>
      {status === "Playing" ? (
        <button
          type="button"
          className="plain-link"
          onClick={() => {
            window.speechSynthesis.cancel();
            setStatus("");
          }}
        >
          Stop
        </button>
      ) : status ? (
        <span role="status">{status}</span>
      ) : null}
    </span>
  );
}
export function AudioSettings({
  state,
  update,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
}) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const refresh = () =>
      setVoices(
        window.speechSynthesis
          .getVoices()
          .filter((v) => v.lang.startsWith("en")),
      );
    refresh();
    window.speechSynthesis.addEventListener("voiceschanged", refresh);
    return () =>
      window.speechSynthesis.removeEventListener("voiceschanged", refresh);
  }, []);
  return (
    <details className="audio-settings">
      <summary>Audio settings</summary>
      <div className="audio-settings-content">
        <label>
          Speaking pace
          <select
            value={state.audioRate ?? 0.82}
            onChange={(e) =>
              update((s) => ({ ...s, audioRate: Number(e.target.value) }))
            }
          >
            <option value={0.65}>Slower</option>
            <option value={0.82}>Steady</option>
            <option value={1}>Natural</option>
          </select>
        </label>
        <label>
          English voice
          <select
            value={state.audioVoice ?? ""}
            onChange={(e) =>
              update((s) => ({ ...s, audioVoice: e.target.value }))
            }
          >
            <option value="">Device default for US English</option>
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} · {v.lang}
              </option>
            ))}
          </select>
        </label>
        <AudioButton
          text="You can listen, pause, and try again. Your work is saved as you go."
          label="Test the voice"
          rate={state.audioRate}
          voice={state.audioVoice}
        />
        <p className="quiet-inline">
          Directions and whole words use your device’s speech voices. You supply
          the sounds; the guide explains how to make them. No microphone is
          needed.
        </p>
      </div>
    </details>
  );
}
