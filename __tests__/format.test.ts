import { formatDate, formatDateRelative } from "@/utils/format";

describe("formatDate", () => {
  it("retorna una cadena no vacía para una fecha válida", () => {
    const fecha = new Date(2024, 0, 15, 10, 30); // 15 ene 2024 10:30
    const resultado = formatDate(fecha);
    expect(typeof resultado).toBe("string");
    expect(resultado.length).toBeGreaterThan(0);
  });

  it("incluye el año en el resultado", () => {
    const fecha = new Date(2024, 5, 20);
    const resultado = formatDate(fecha);
    expect(resultado).toContain("2024");
  });
});

describe("formatDateRelative", () => {
  it("retorna 'Hace un momento' para fechas recientes (menos de 60 seg)", () => {
    const ahora = new Date();
    expect(formatDateRelative(ahora)).toBe("Hace un momento");
  });

  it("retorna texto con 'min' para fechas entre 1 y 59 minutos", () => {
    const haceUnMinuto = new Date(Date.now() - 2 * 60 * 1000); // 2 minutos atrás
    const resultado = formatDateRelative(haceUnMinuto);
    expect(resultado).toMatch(/min/i);
  });

  it("retorna texto con 'h' para fechas entre 1 y 23 horas", () => {
    const haceUnaHora = new Date(Date.now() - 2 * 60 * 60 * 1000);
    const resultado = formatDateRelative(haceUnaHora);
    expect(resultado).toMatch(/h/i);
  });

  it("retorna 'Ayer' para fechas de exactamente 1 día atrás", () => {
    const ayer = new Date(Date.now() - 25 * 60 * 60 * 1000);
    const resultado = formatDateRelative(ayer);
    expect(resultado).toBe("Ayer");
  });
});
