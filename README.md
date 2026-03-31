# Panel de Productos - Next.js

Aplicacion web construida con Next.js, React, TypeScript y Tailwind CSS para registrar productos y mostrarlos dinamicamente en una vitrina.

## Requisitos

- Node.js LTS
- npm

## Instalacion y ejecucion

1. Instala dependencias:

```bash
npm install
```

2. Inicia el entorno de desarrollo:

```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000)

## Estructura principal

- `app/`: layout, estilos globales y pagina principal
- `components/`: Header, Footer, formulario y vitrina
- `types/`: tipos TypeScript del dominio

## Notas

- Todo el estado se maneja en frontend con `useState`.
- No hay backend ni base de datos.
