import { render, screen, fireEvent } from "@testing-library/react";
import ProductoForm from "@/components/ProductoForm";
import ProductoProvider from "@/context/ProductoContext";

function renderWithProvider(ui: React.ReactElement) {
  return render(<ProductoProvider>{ui}</ProductoProvider>);
}

describe("ProductoForm", () => {
  // El título ahora se renderiza fuera del formulario en index.tsx

  it("renderiza todos los campos del formulario", () => {
    renderWithProvider(<ProductoForm />);
    expect(screen.getByLabelText(/Código/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Descripción/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Cantidad/i)).toBeInTheDocument();
  });

  it("renderiza el botón de envío", () => {
    renderWithProvider(<ProductoForm />);
    expect(screen.getByRole("button", { name: /Guardar Producto/i })).toBeInTheDocument();
  });

  it("no envía el formulario si los campos requeridos están vacíos", () => {
    renderWithProvider(<ProductoForm />);
    const boton = screen.getByRole("button", { name: /Guardar Producto/i });
    fireEvent.click(boton);
    // El formulario no se envía: los campos siguen vacíos/en cero
    expect((screen.getByLabelText(/Nombre/i) as HTMLInputElement).value).toBe("");
  });

  it("permite escribir en los campos y resetea al enviar correctamente", () => {
    renderWithProvider(<ProductoForm />);
    const codigoInput = screen.getByLabelText(/Código/i) as HTMLInputElement;
    const nombreInput = screen.getByLabelText(/Nombre/i) as HTMLInputElement;
    const cantidadInput = screen.getByLabelText(/Cantidad/i) as HTMLInputElement;

    fireEvent.change(codigoInput, { target: { value: "1" } });
    fireEvent.change(nombreInput, { target: { value: "Teclado mecánico" } });
    fireEvent.change(cantidadInput, { target: { value: "5" } });

    expect(codigoInput.value).toBe("1");
    expect(nombreInput.value).toBe("Teclado mecánico");
    expect(cantidadInput.value).toBe("5");

    fireEvent.click(screen.getByRole("button", { name: /Guardar Producto/i }));

    // Tras guardar, el formulario se resetea
    expect(codigoInput.value).toBe("");
    expect(nombreInput.value).toBe("");
  });
});
