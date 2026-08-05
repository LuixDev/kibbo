import Head from "next/head";
import ProductoProvider from "@/context/ProductoContext";
import ProductoForm from "@/components/ProductoForm";
import ProductoList from "@/components/ProductoList";

export default function Home() {
  return (
    <ProductoProvider>
      <Head>
        <title>Kibbo | Sistema de Inventario</title>
        <meta name="description" content="Gestión de inventario y productos" />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236c47ff' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolygon points='12 2 2 7 12 12 22 7 12 2'%3E%3C/polygon%3E%3Cpolyline points='2 12 12 17 22 12'%3E%3C/polyline%3E%3Cpolyline points='2 17 12 22 22 17'%3E%3C/polyline%3E%3C/svg%3E" />
      </Head>
      <div className="shell">
        <header className="app-header">
          <div className="container header-inner">
            <a href="#" className="brand">
              <div className="brand-mark">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 12 12 17 22 12"></polyline>
                  <polyline points="2 17 12 22 22 17"></polyline>
                </svg>
              </div>
              <div>
                <h1 className="brand-name">Kibbo</h1>
                <div className="brand-sub">Sistema de Inventario</div>
              </div>
            </a>
            
            <div className="stats-row">
              <div className="stat-chip">
                <div className="stat-icon purple" style={{ color: "var(--brand-dark)" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <div>
                  <div className="stat-val">Sistema</div>
                  <div className="stat-lbl">Activo</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="app-main">
          <div className="container app-grid">
            <aside>
              <div className="card form-card">
                <header className="card-header" style={{ padding: "0 0 20px" }}>
                  <h2 className="card-title">Añadir Producto</h2>
                  <p className="card-sub">Crea un nuevo artículo en el inventario</p>
                </header>
                <ProductoForm />
              </div>
            </aside>
            <section>
              <div className="card list-card">
                <ProductoList />
              </div>
            </section>
          </div>
        </main>
      </div>
    </ProductoProvider>
  );
}
