# BestSpanish

Aplicación Web Progresiva (PWA) educativa para la enseñanza y práctica interactiva de español como lengua extranjera (ELE / DELE / SIELE), diseñada bajo enfoque _mobile-first_ para funcionar de manera fluida en teléfonos móviles, tablets y escritorio, incluso con conexión intermitente.

## Stack tecnológico

- **Framework:** Vue 3 (`Composition API` estricta con `<script setup>`)
- **Empaquetador y servidor de desarrollo:** Vite
- **Soporte PWA:** `vite-plugin-pwa`
- **Estilos:** CSS nativo modular y variables globales _mobile-first_ (`src/assets/main.css`)

## Arquitectura del proyecto

```text
bestspanish/
├── public/              # Activos estáticos intocables (iconos PWA, favicon)
├── src/
│   ├── assets/          # Recursos procesados por Vite (main.css)
│   ├── components/      # Componentes Vue reutilizables (PascalCase)
│   ├── App.vue          # Componente raíz de la aplicación
│   └── main.js          # Punto de entrada y montaje de Vue
├── index.html           # Documento HTML base
├── jsconfig.json        # Configuración de alias (@/ -> ./src/)
├── package.json         # Dependencias y scripts de npm
└── vite.config.js       # Configuración de Vite y PWA
```

## Requisitos e instalación

Requiere **Node.js** (`^22.18.0 || >=24.12.0`).

```bash
# Instalar dependencias
npm install

# Arrancar servidor de desarrollo con recarga en vivo
npm run dev

# Compilar para producción (genera carpeta dist/)
npm run build

# Previsualizar la compilación de producción localmente
npm run preview
```

## Documentación de arquitectura

La guía paso a paso de construcción, decisiones técnicas y fundamentos de Vue 3 se mantiene de forma independiente en el repositorio hermano `bestspanish-guia`.
