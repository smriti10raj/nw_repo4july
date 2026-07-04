"use client";

import * as React from "react";
import { Delete, RotateCcw } from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented";
import { cn, formatNumber } from "@/lib/utils";
import { evaluate, type AngleMode } from "@/lib/expr-evaluator";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.math.color;

function Btn({
  label,
  onClick,
  variant = "default",
  className,
}: {
  label: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "op" | "accent" | "muted";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-12 items-center justify-center rounded-xl text-base font-medium transition-all active:scale-95 sm:h-14",
        variant === "default" && "bg-black/[0.03] hover:bg-black/[0.06] dark:bg-white/5 dark:hover:bg-white/10",
        variant === "muted" && "text-[var(--muted)] hover:bg-black/[0.04] dark:hover:bg-white/5",
        variant === "op" && "text-white hover:brightness-110",
        variant === "accent" && "text-white hover:brightness-110",
        className
      )}
      style={
        variant === "op"
          ? { background: "color-mix(in srgb, var(--foreground) 70%, transparent)" }
          : variant === "accent"
          ? { background: ACCENT }
          : undefined
      }
    >
      {label}
    </button>
  );
}

export default function ScientificCalculator() {
  const [expr, setExpr] = useSharedState("expr", "");
  const [mode, setMode] = useSharedState<AngleMode>("mode", "deg");
  const [memory, setMemory] = useSharedState("memory", 0);
  const [history, setHistory] = useSharedState<{ expr: string; result: string }[]>("history", []);
  const [error, setError] = React.useState(false);

  const preview = React.useMemo(() => {
    if (!expr.trim()) return "";
    try {
      const value = evaluate(expr, mode);
      if (!Number.isFinite(value)) return "";
      return formatNumber(value, 8);
    } catch {
      return "";
    }
  }, [expr, mode]);

  function append(token: string) {
    setError(false);
    setExpr((prev) => prev + token);
  }

  function backspace() {
    setError(false);
    setExpr((prev) => prev.slice(0, -1));
  }

  function clearAll() {
    setError(false);
    setExpr("");
  }

  function equals() {
    try {
      const value = evaluate(expr, mode);
      const resultStr = formatNumber(value, 10);
      setHistory((h) => [{ expr, result: resultStr }, ...h].slice(0, 8));
      setExpr(resultStr);
      setError(false);
    } catch {
      setError(true);
    }
  }

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key >= "0" && e.key <= "9") append(e.key);
      else if ("+-*/().^%".includes(e.key)) append(e.key);
      else if (e.key === "Enter") equals();
      else if (e.key === "Backspace") backspace();
      else if (e.key === "Escape") clearAll();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expr, mode]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
      <div className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <SegmentedControl
            value={mode}
            onChange={setMode}
            accent={ACCENT}
            options={[
              { value: "deg", label: "DEG" },
              { value: "rad", label: "RAD" },
            ]}
          />
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>M: {formatNumber(memory, 4)}</span>
          </div>
        </div>

        <div className="mb-4 rounded-2xl px-4 py-5 text-right" style={{ background: "color-mix(in srgb, var(--foreground) 4%, transparent)" }}>
          <div className="h-5 truncate font-mono text-sm text-[var(--muted)]">
            {preview && !error ? `= ${preview}` : " "}
          </div>
          <div className="mt-1 min-h-10 truncate font-display text-3xl font-semibold tracking-tight">
            {error ? (
              <span className="text-red-500">Error</span>
            ) : (
              expr || <span className="text-[var(--muted)]">0</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <Btn label="sin" variant="muted" onClick={() => append("sin(")} />
          <Btn label="cos" variant="muted" onClick={() => append("cos(")} />
          <Btn label="tan" variant="muted" onClick={() => append("tan(")} />
          <Btn label="(" variant="muted" onClick={() => append("(")} />
          <Btn label=")" variant="muted" onClick={() => append(")")} />

          <Btn label="ln" variant="muted" onClick={() => append("ln(")} />
          <Btn label="log" variant="muted" onClick={() => append("log(")} />
          <Btn label="√" variant="muted" onClick={() => append("sqrt(")} />
          <Btn label="xʸ" variant="muted" onClick={() => append("^")} />
          <Btn label="x!" variant="muted" onClick={() => append("!")} />

          <Btn label="MC" variant="muted" onClick={() => setMemory(0)} />
          <Btn label="MR" variant="muted" onClick={() => append(String(memory))} />
          <Btn
            label="M+"
            variant="muted"
            onClick={() => {
              try {
                setMemory((m) => m + evaluate(expr || "0", mode));
              } catch {}
            }}
          />
          <Btn
            label={<Delete className="h-4 w-4" />}
            variant="muted"
            onClick={backspace}
          />
          <Btn
            label={<RotateCcw className="h-4 w-4" />}
            variant="muted"
            onClick={clearAll}
          />

          <Btn label="7" onClick={() => append("7")} />
          <Btn label="8" onClick={() => append("8")} />
          <Btn label="9" onClick={() => append("9")} />
          <Btn label="÷" variant="op" onClick={() => append("/")} />
          <Btn label="π" variant="muted" onClick={() => append("pi")} />

          <Btn label="4" onClick={() => append("4")} />
          <Btn label="5" onClick={() => append("5")} />
          <Btn label="6" onClick={() => append("6")} />
          <Btn label="×" variant="op" onClick={() => append("*")} />
          <Btn label="e" variant="muted" onClick={() => append("e")} />

          <Btn label="1" onClick={() => append("1")} />
          <Btn label="2" onClick={() => append("2")} />
          <Btn label="3" onClick={() => append("3")} />
          <Btn label="−" variant="op" onClick={() => append("-")} />
          <Btn label="%" variant="muted" onClick={() => append("%")} />

          <Btn label="0" className="col-span-2" onClick={() => append("0")} />
          <Btn label="." onClick={() => append(".")} />
          <Btn label="+" variant="op" onClick={() => append("+")} />
          <Btn label="=" variant="accent" onClick={equals} />
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h2 className="mb-3 text-sm font-semibold text-[var(--muted)]">History</h2>
        {history.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">Your recent calculations will appear here.</p>
        ) : (
          <ul className="space-y-2">
            {history.map((h, i) => (
              <li key={i}>
                <button
                  onClick={() => setExpr(h.result)}
                  className="w-full rounded-xl px-3 py-2 text-right transition-colors hover:bg-black/[0.03] dark:hover:bg-white/5"
                >
                  <div className="truncate font-mono text-xs text-[var(--muted)]">{h.expr}</div>
                  <div className="truncate font-display text-lg font-medium" style={{ color: ACCENT }}>
                    {h.result}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
