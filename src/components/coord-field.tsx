import { useEffect, useState } from "react";

type CoordFieldProps = {
  label: string;
  value: number;
  kind: "lat" | "lon";
  onCommit: (next: number) => void;
};

export function CoordField({ label, value, kind, onCommit }: CoordFieldProps) {
  const [text, setText] = useState(() => value.toFixed(6));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setText(value.toFixed(6));
  }, [value, focused]);

  return (
    <label className="flex flex-col gap-1">
      <span className="kicker">{label}</span>
      <input
        className="field"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={text}
        aria-label={label}
        onFocus={() => setFocused(true)}
        onChange={(event) => setText(event.target.value)}
        onBlur={() => {
          setFocused(false);
          const parsed = Number(text.replace(",", "."));
          const limit = kind === "lat" ? 90 : 180;
          if (Number.isFinite(parsed) && Math.abs(parsed) <= limit) onCommit(parsed);
          else setText(value.toFixed(6));
        }}
      />
    </label>
  );
}
