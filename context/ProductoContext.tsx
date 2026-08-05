"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Producto, ProductoInput, ProductoSortKey } from "@/types/producto";

interface ProductoContextValue {
  productos: Producto[];
  productosFiltrados: Producto[];
  busqueda: string;
  orden: "asc" | "desc";
  criterioOrden: ProductoSortKey;
  agregarProducto: (producto: ProductoInput) => void;
  eliminarProducto: (codigo: number) => void;
  setBusqueda: (valor: string) => void;
  setCriterioOrden: (valor: ProductoSortKey) => void;
  toggleOrden: () => void;
}

const ProductoContext = createContext<ProductoContextValue | null>(null);
const STORAGE_KEY = "kibbo-productos";

function obtenerProductosGuardados(): Producto[] {
  if (typeof window === "undefined") {
    return [];
  }

  const almacenado = localStorage.getItem(STORAGE_KEY);
  if (!almacenado) {
    return [];
  }

  try {
    const parsed = JSON.parse(almacenado) as Producto[];
    return parsed.map((producto) => ({
      ...producto,
      creacion: new Date(producto.creacion),
    }));
  } catch {
    return [];
  }
}

export default function ProductoProvider({ children }: { children: ReactNode }) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [criterioOrden, setCriterioOrden] = useState<ProductoSortKey>("creacion");
  const [orden, setOrden] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const datos = obtenerProductosGuardados();
    setProductos(datos);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
  }, [productos]);

  const agregarProducto = (productoInput: ProductoInput) => {
    const nuevoProducto: Producto = {
      ...productoInput,
      creacion: new Date(),
    };

    setProductos((actuales) => [nuevoProducto, ...actuales]);
  };

  const eliminarProducto = (codigo: number) => {
    setProductos((actuales) => actuales.filter((producto) => producto.codigo !== codigo));
  };

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();

    const filtrados = productos.filter((producto) =>
      producto.nombre.toLowerCase().includes(termino)
    );

    const ordenado = [...filtrados].sort((a, b) => {
      let valorA: string | number = "";
      let valorB: string | number = "";

      if (criterioOrden === "nombre") {
        valorA = a.nombre.toLowerCase();
        valorB = b.nombre.toLowerCase();
      } else if (criterioOrden === "descripcion") {
        valorA = a.descripcion.toLowerCase();
        valorB = b.descripcion.toLowerCase();
      } else if (criterioOrden === "creacion") {
        valorA = a.creacion.getTime();
        valorB = b.creacion.getTime();
      } else {
        valorA = a[criterioOrden] as number;
        valorB = b[criterioOrden] as number;
      }

      if (valorA < valorB) return orden === "asc" ? -1 : 1;
      if (valorA > valorB) return orden === "asc" ? 1 : -1;
      return 0;
    });

    return ordenado;
  }, [productos, busqueda, criterioOrden, orden]);

  const toggleOrden = () => {
    setOrden((actual) => (actual === "asc" ? "desc" : "asc"));
  };

  return (
    <ProductoContext.Provider
      value={{
        productos,
        productosFiltrados,
        busqueda,
        orden,
        criterioOrden,
        agregarProducto,
        eliminarProducto,
        setBusqueda,
        setCriterioOrden,
        toggleOrden,
      }}
    >
      {children}
    </ProductoContext.Provider>
  );
}

export function useProductoContext() {
  const context = useContext(ProductoContext);
  if (!context) {
    throw new Error("useProductoContext debe usarse dentro de ProductoProvider");
  }
  return context;
}
