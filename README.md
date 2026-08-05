# Kibbo — Gestión de Productos

> Aplicación web construida con **Next.js 16 · React 19 · TypeScript · TailwindCSS v4** para crear, listar, ordenar, filtrar y eliminar productos, con persistencia en `localStorage`.

---

## 🚀 Demo en vivo

> _Añade aquí el link de Vercel/Netlify una vez desplegado._  
> Ejemplo: `https://kibbo.vercel.app`

---

## ✨ Características

| Feature | Implementado |
|---|:---:|
| Crear producto (código, nombre, descripción, cantidad, fecha auto) | ✅ |
| Lista de productos | ✅ |
| Eliminar producto | ✅ |
| Ordenar por código / nombre / cantidad / fecha | ✅ |
| Filtrar por nombre en tiempo real | ✅ |
| Persistencia con `localStorage` | ✅ |
| Estado global con Context API | ✅ |
| TypeScript end-to-end | ✅ |
| Diseño responsivo (móvil / desktop) | ✅ |
| Accesibilidad básica (aria-label, focus-visible, skip-link) | ✅ |
| Tests unitarios con Jest + Testing Library | ✅ |
| TailwindCSS v4 | ✅ |

---

## 📁 Estructura del proyecto

```
kibbo/
├── __tests__/                  # Todos los tests unitarios en un solo lugar
│   ├── ProductoForm.test.tsx   # Tests del formulario
│   ├── ProductoList.test.tsx   # Tests de la lista
│   ├── useLocalStorage.test.ts # Tests del hook
│   └── format.test.ts          # Tests de utilidades de formato
│
├── app/
│   └── globals.css             # Estilos globales, tokens de diseño, animaciones
│
├── components/
│   ├── ProductoForm.tsx        # Formulario reutilizable para crear productos
│   └── ProductoList.tsx        # Lista con búsqueda, ordenación y eliminación
│
├── context/
│   └── ProductoContext.tsx     # Estado global: CRUD, filtrado, ordenación, persistencia
│
├── hooks/
│   └── useLocalStorage.ts      # Hook genérico reutilizable para localStorage
│
├── pages/
│   ├── _app.tsx                # Entry point de Next.js Pages Router
│   └── index.tsx               # Página principal
│
├── types/
│   └── producto.ts             # Tipos TypeScript: Producto, ProductoInput, ProductoSortKey
│
└── utils/
    └── format.ts               # Helpers de formato de fecha (absoluta y relativa)
```

---

## 🛠️ Instalación y ejecución local

### Prerrequisitos

- **Node.js** ≥ 18
- **npm** ≥ 9

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/kibbo.git
cd kibbo

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Otros comandos

```bash
npm run build    # Build de producción
npm start        # Iniciar servidor de producción (requiere build previo)
npm test         # Ejecutar todos los tests unitarios
npm run lint     # Análisis estático del código
```

---

## 🧪 Tests

Todos los tests viven en la carpeta `__tests__/` y se ejecutan con:

```bash
npm test
```

| Archivo | Qué cubre |
|---|---|
| `ProductoForm.test.tsx` | Renderizado de campos, validación, reset tras submit |
| `ProductoList.test.tsx` | Renderizado de título, estado vacío, búsqueda, ordenación |
| `useLocalStorage.test.ts` | Valor inicial, actualización, tipos numéricos y arreglos |
| `format.test.ts` | `formatDate` y `formatDateRelative` con distintos rangos de tiempo |

---

## 🧠 Decisiones técnicas

### ¿Por qué Next.js (Pages Router)?
Next.js ofrece una estructura de proyecto clara y escalable con soporte de TypeScript de fábrica. Usé el **Pages Router** (en lugar del App Router) porque es más compatible con el ecosistema de testing con `jest-environment-jsdom` y no requiere configuración adicional de Server Components.

### ¿Por qué Context API y no Zustand/Redux?
El scope de la aplicación es acotado: un solo recurso (`Producto`) con operaciones básicas. La **Context API** es suficiente sin añadir dependencias externas. Si la app creciera (múltiples entidades, acciones asíncronas), migrar a Zustand sería sencillo ya que el contexto está aislado en su propia carpeta.

### ¿Por qué `localStorage` y no IndexedDB?
`localStorage` es sincrónico, fácil de serializar con `JSON.stringify` y suficiente para listas de productos de uso cotidiano. IndexedDB tendría sentido si se manejaran miles de registros o blobs binarios.

### ¿Por qué TailwindCSS v4?
TailwindCSS v4 usa CSS nativo (`@import "tailwindcss"`) sin fichero de configuración, lo que reduce el boilerplate. La nueva versión es más rápida y permite extender el sistema de diseño directamente desde CSS con custom properties.

### Hook `useLocalStorage`
Extraer la lógica de `localStorage` a un hook genérico reutilizable (`hooks/useLocalStorage.ts`) sigue el principio de **Single Responsibility** y permite usarlo en cualquier otro componente sin duplicar código.

### Accesibilidad
- `aria-label` en todos los controles interactivos.
- `htmlFor` + `id` correctamente vinculados en el formulario.
- `:focus-visible` con outline de color brand.
- Skip-link para navegación por teclado.
- `@media (prefers-reduced-motion)` para respetar preferencias del sistema.

---

## 📦 Despliegue en Vercel

```bash
# Instalar Vercel CLI (opcional)
npm i -g vercel

# Desplegar
vercel
```

O conecta el repositorio directamente desde [vercel.com](https://vercel.com) apuntando a este repo. No se necesita ninguna variable de entorno.

---

## 📄 Licencia

MIT
