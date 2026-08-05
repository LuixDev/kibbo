"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { ProductoInput } from "@/types/producto";
import { useProductoContext } from "@/context/ProductoContext";

const initialValues: ProductoInput = {
  codigo: 0,
  nombre: "",
  descripcion: "",
  cantidad: 0,
};

export default function ProductoForm() {
  const [values, setValues] = useState<ProductoInput>(initialValues);
  const [showSuccess, setShowSuccess] = useState(false);
  const { agregarProducto } = useProductoContext();

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: name === "codigo" || name === "cantidad" ? Number(value) : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.codigo || !values.nombre.trim()) {
      return;
    }

    agregarProducto(values);
    setValues(initialValues);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid" aria-label="Formulario de creación de producto">
      
      <div className="field">
        <label htmlFor="codigo" className="field-label">Código</label>
        <input
          id="codigo"
          name="codigo"
          type="number"
          value={values.codigo || ""}
          onChange={handleChange}
          aria-label="Código del producto"
          className="field-input"
          placeholder="000"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="cantidad" className="field-label">Cantidad</label>
        <input
          id="cantidad"
          name="cantidad"
          type="number"
          value={values.cantidad || ""}
          onChange={handleChange}
          aria-label="Cantidad de unidades"
          className="field-input"
          placeholder="0"
          required
        />
      </div>

      <div className="field field-full">
        <label htmlFor="nombre" className="field-label">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          value={values.nombre}
          onChange={handleChange}
          aria-label="Nombre del producto"
          className="field-input"
          placeholder="ej. Teclado Mecánico"
          required
        />
      </div>

      <div className="field field-full">
        <label htmlFor="descripcion" className="field-label">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={values.descripcion}
          onChange={handleChange}
          rows={3}
          aria-label="Descripción del producto"
          className="field-input"
          placeholder="Detalles del producto..."
        />
      </div>

      <div className="field-full" style={{ marginTop: "8px" }}>
        <button
          type="submit"
          className="btn-primary"
          aria-label="Guardar producto"
        >
          <span>Guardar Producto</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>

      {showSuccess && (
        <div className="field-full form-success">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          ¡Producto añadido con éxito!
        </div>
      )}
    </form>
  );
}
