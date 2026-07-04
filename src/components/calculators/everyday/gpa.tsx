"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { ResultPanel, ResultStat } from "@/components/ui/stat";
import { formatNumber, cn } from "@/lib/utils";
import { domains } from "@/lib/calculators";
import { useSharedState } from "@/lib/calculator-state";

const ACCENT = domains.everyday.color;

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
};

interface Course {
  id: string;
  name: string;
  grade: string;
  credits: number;
}

let idCounter = 0;
function makeId() {
  idCounter += 1;
  return `course-${idCounter}`;
}

export default function GpaCalculator() {
  const [courses, setCourses] = useSharedState<Course[]>("courses", [
    { id: makeId(), name: "Calculus I", grade: "A-", credits: 4 },
    { id: makeId(), name: "World History", grade: "B+", credits: 3 },
    { id: makeId(), name: "Chemistry", grade: "B", credits: 4 },
  ]);

  function update(id: string, patch: Partial<Course>) {
    setCourses((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function addCourse() {
    setCourses((cs) => [...cs, { id: makeId(), name: "", grade: "A", credits: 3 }]);
  }

  function removeCourse(id: string) {
    setCourses((cs) => cs.filter((c) => c.id !== id));
  }

  const totalCredits = courses.reduce((sum, c) => sum + (c.credits || 0), 0);
  const totalPoints = courses.reduce(
    (sum, c) => sum + (GRADE_POINTS[c.grade] ?? 0) * (c.credits || 0),
    0
  );
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div className="glass-card rounded-2xl p-6">
        <div className="mb-3 grid grid-cols-[1fr_5.5rem_4.5rem_auto] gap-2 px-1 text-xs font-medium text-[var(--muted)]">
          <span>Course</span>
          <span>Grade</span>
          <span>Credits</span>
          <span />
        </div>
        <div className="space-y-2">
          {courses.map((c) => (
            <div key={c.id} className="grid grid-cols-[1fr_5.5rem_4.5rem_auto] items-center gap-2">
              <input
                value={c.name}
                onChange={(e) => update(c.id, { name: e.target.value })}
                placeholder="Course name"
                className="field py-2"
              />
              <select
                value={c.grade}
                onChange={(e) => update(c.id, { grade: e.target.value })}
                className="field appearance-none py-2 text-center"
              >
                {Object.keys(GRADE_POINTS).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                value={c.credits}
                onChange={(e) => update(c.id, { credits: e.target.valueAsNumber || 0 })}
                className="field py-2 text-center"
              />
              <button
                onClick={() => removeCourse(c.id)}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-black/5 hover:text-red-500 dark:hover:bg-white/5"
                )}
                aria-label="Remove course"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addCourse}
          className="mt-4 flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-black/[0.03] dark:hover:bg-white/5"
          style={{ color: ACCENT }}
        >
          <Plus className="h-4 w-4" /> Add course
        </button>
      </div>

      <ResultPanel accent={ACCENT}>
        <ResultStat label="Weighted GPA" value={formatNumber(gpa, 3)} accent={ACCENT} />
        <div className="mt-6 grid grid-cols-2 gap-6">
          <ResultStat label="Total credits" value={formatNumber(totalCredits)} size="sm" />
          <ResultStat label="Courses" value={String(courses.length)} size="sm" />
        </div>
      </ResultPanel>
    </div>
  );
}
