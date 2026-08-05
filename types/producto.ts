export type ProductoSortKey = "codigo" | "nombre" | "cantidad" | "creacion";

export interface Producto {
  codigo: number;
  nombre: string;
  descripcion: string;
  cantidad: number;
  creacion: Date;
}

export type ProductoInput = Omit<Producto, "creacion">;

export type SortDirection = "asc" | "desc";
