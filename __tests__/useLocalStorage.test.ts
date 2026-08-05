import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("retorna el valor inicial cuando no hay nada guardado", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "valor-inicial"));
    expect(result.current[0]).toBe("valor-inicial");
  });

  it("actualiza el valor correctamente", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "inicial"));
    act(() => {
      result.current[1]("nuevo-valor");
    });
    expect(result.current[0]).toBe("nuevo-valor");
  });

  it("trabaja con valores numéricos", () => {
    const { result } = renderHook(() => useLocalStorage("num-key", 0));
    act(() => {
      result.current[1](42);
    });
    expect(result.current[0]).toBe(42);
  });

  it("trabaja con arreglos", () => {
    const { result } = renderHook(() => useLocalStorage<string[]>("arr-key", []));
    act(() => {
      result.current[1](["a", "b", "c"]);
    });
    expect(result.current[0]).toEqual(["a", "b", "c"]);
  });
});
