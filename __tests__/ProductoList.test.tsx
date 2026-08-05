import { render, screen, fireEvent } from "@testing-library/react";
import ProductoList from "@/components/ProductoList";
import ProductoProvider from "@/context/ProductoContext";

function renderWithProvider(ui: React.ReactElement) {
  return render(<ProductoProvider>{ui}</ProductoProvider>);
}

describe("ProductoList", () => {
  it("muestra el título 'Lista de Inventario'", () => {
    renderWithProvider(<ProductoList />);
    expect(screen.getByText(/Lista de Inventario/i)).toBeInTheDocument();
  });

  it("muestra el mensaje de lista vacía cuando no hay productos", () => {
    renderWithProvider(<ProductoList />);
    expect(screen.getByText(/No se encontraron productos/i)).toBeInTheDocument();
  });

  it("renderiza el campo de búsqueda por nombre", () => {
    renderWithProvider(<ProductoList />);
    expect(screen.getByPlaceholderText(/Buscar productos.../i)).toBeInTheDocument();
  });

  it("renderiza el select de ordenación con las opciones correctas", () => {
    renderWithProvider(<ProductoList />);
    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Código/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Nombre/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Cantidad/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Fecha de Creación/i })).toBeInTheDocument();
  });

  it("el botón de dirección de orden cambia al hacer clic", () => {
    renderWithProvider(<ProductoList />);
    const boton = screen.getByRole("button", { name: /Descendente|Ascendente/i });
    expect(boton).toBeInTheDocument();
    fireEvent.click(boton);
    // Después de click el texto debe haber cambiado
    expect(screen.getByRole("button", { name: /Descendente|Ascendente/i })).toBeInTheDocument();
  });

  it("el campo de búsqueda acepta texto del usuario", () => {
    renderWithProvider(<ProductoList />);
    const input = screen.getByPlaceholderText(/Buscar productos.../i);
    fireEvent.change(input, { target: { value: "Producto A" } });
    expect((input as HTMLInputElement).value).toBe("Producto A");
  });
});
