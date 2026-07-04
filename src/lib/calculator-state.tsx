"use client";

import * as React from "react";

type StateMap = Record<string, unknown>;

interface CalculatorStateContextValue {
  register: (key: string, value: unknown) => void;
  getInitial: (key: string) => unknown;
  snapshot: () => StateMap;
}

const CalculatorStateContext = React.createContext<CalculatorStateContextValue | null>(null);

export function CalculatorStateProvider({
  initialValues,
  children,
}: {
  initialValues?: StateMap;
  children: React.ReactNode;
}) {
  const valuesRef = React.useRef<StateMap>({});
  const initial = initialValues ?? {};

  const contextValue = React.useMemo<CalculatorStateContextValue>(
    () => ({
      register: (key, value) => {
        valuesRef.current[key] = value;
      },
      getInitial: (key) => initial[key],
      snapshot: () => ({ ...valuesRef.current }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial is only meant to seed the provider once
    []
  );

  return (
    <CalculatorStateContext.Provider value={contextValue}>
      {children}
    </CalculatorStateContext.Provider>
  );
}

/**
 * Drop-in replacement for React.useState that also mirrors its value into a
 * shared snapshot (see useCalculatorSnapshot), and can be seeded from
 * previously-saved state (see /s/[id]).
 */
export function useSharedState<T>(
  key: string,
  defaultValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const ctx = React.useContext(CalculatorStateContext);
  const initial = ctx ? ((ctx.getInitial(key) as T | undefined) ?? defaultValue) : defaultValue;
  const [value, setValue] = React.useState<T>(initial);

  React.useEffect(() => {
    ctx?.register(key, value);
  }, [ctx, key, value]);

  return [value, setValue];
}

export function useCalculatorSnapshot(): () => StateMap {
  const ctx = React.useContext(CalculatorStateContext);
  return React.useCallback(() => (ctx ? ctx.snapshot() : {}), [ctx]);
}
