"use client";

import { useProductoContext } from "@/context/ProductoContext";
import { formatDate } from "@/utils/format";

export default function ProductoList() {
  const { 
    productos,
    productosFiltrados, 
    eliminarProducto, 
    busqueda, 
    orden, 
    criterioOrden, 
    setBusqueda, 
    setCriterioOrden, 
    toggleOrden 
  } = useProductoContext();

  return (
    <>
      <header className="card-header" style={{ padding: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 className="card-title">Lista de Inventario</h2>
            <p className="card-sub">Gestiona y filtra tus productos guardados</p>
          </div>
          <div className="result-count">
            {productosFiltrados.length} / {productos.length} items
          </div>
        </div>

        <div className="list-controls">
          <div className="search-wrap">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Buscar productos..."
              aria-label="Buscar por nombre"
              className="search-input"
            />
          </div>
          
          <select
            value={criterioOrden}
            onChange={(event) => setCriterioOrden(event.target.value as any)}
            aria-label="Ordenar por campo"
            className="sort-select"
          >
            <option value="creacion">Fecha de Creación</option>
            <option value="codigo">Código</option>
            <option value="nombre">Nombre</option>
            <option value="cantidad">Cantidad</option>
          </select>
          
          <button
            onClick={toggleOrden}
            aria-label={`Dirección de orden: ${orden === "asc" ? "Ascendente" : "Descendente"}`}
            className="dir-btn"
          >
            {orden === "desc" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
            )}
            {orden === "asc" ? "Asc" : "Desc"}
          </button>
        </div>
      </header>

      <div className="divider" />

      {productosFiltrados.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📂</div>
          <div style={{ marginTop: "4px" }}>
            <h3 className="empty-title">No se encontraron productos</h3>
            <p className="empty-desc">
              {productos.length === 0 
                ? "Tu inventario está vacío. Añade un producto para empezar." 
                : "Ningún producto coincide con tu búsqueda actual."}
            </p>
          </div>
        </div>
      ) : (
        <div className="products-list">
          {productosFiltrados.map((producto) => (
            <article key={producto.codigo} className="product-card">
              <div className="product-accent" />
              
              <div className="product-body">
                <div className="product-top">
                  <div>
                    <h3 className="product-name">{producto.nombre}</h3>
                    <div className="product-code">Código: #{producto.codigo}</div>
                  </div>
                  
                  <button
                    onClick={() => eliminarProducto(producto.codigo)}
                    aria-label={`Eliminar producto ${producto.nombre}`}
                    className="delete-btn"
                    title="Eliminar producto"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                  </button>
                </div>
                
                {producto.descripcion && (
                  <p className="product-desc">{producto.descripcion}</p>
                )}
                
                <div className="product-footer">
                  <span className="badge badge-qty">Cant: {producto.cantidad}</span>
                  <span className="badge badge-date">Añadido: {formatDate(producto.creacion)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
