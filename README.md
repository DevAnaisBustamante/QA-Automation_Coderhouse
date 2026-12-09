# QA Automation Playwright

Suite de pruebas funcionales automatizadas con TypeScript y Playwright Test.

## Aplicación bajo prueba

[SauceDemo](https://www.saucedemo.com/) es una aplicación de práctica para probar flujos de autenticación, catálogo de productos y carrito de compras.

## Cobertura

La suite incluye los siguientes escenarios:

- **Smoke test:** comprueba que la página inicial cargue y que el título y el botón de inicio de sesión estén visibles.
- **Inicio de sesión exitoso:** inicia sesión con un usuario de prueba y valida la navegación al inventario.
- **Agregar producto al carrito:** agrega un producto y verifica que el enlace del carrito refleje una unidad.
- **Inicio de sesión inválido:** envía credenciales incorrectas y valida que aparezca el mensaje de error.

Los tests parten de una navegación limpia y no dependen de que otros escenarios se ejecuten primero. La configuración ejecuta la suite en Chromium y Firefox.

## Suite adicional: TodoMVC

[TodoMVC](https://demo.playwright.dev/todomvc/) se prueba de forma independiente en [todomvc.spec.ts](./qa-automation-playwright/tests/todomvc.spec.ts). Esta suite comprueba que la aplicación cargue, permite crear tareas y valida que una tarea pueda marcarse como completada. No requiere credenciales.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

Desde la raíz del repositorio, entra en la carpeta del proyecto:

```bash
cd qa-automation-playwright
```

Instala las dependencias y los navegadores configurados:

```bash
npm install
npx playwright install chromium firefox
```

## Ejecución

Ejecuta toda la suite:

```bash
npx playwright test
```

También puedes usar los scripts del proyecto o abrir el navegador para ver la ejecución:

```bash
npm test
npm run test:headed
```

Para ejecutar un archivo o proyecto de navegador específico:

```bash
npx playwright test tests/sanity.spec.ts --project=chromium
npx playwright test tests/sanity.spec.ts --project=firefox
npx playwright test tests/functional.spec.ts
npx playwright test tests/todomvc.spec.ts
```

## Datos de prueba

El flujo de autenticación utiliza las credenciales públicas de demostración de SauceDemo:

- Usuario: `standard_user`
- Contraseña: `secret_sauce`

No se utilizan credenciales privadas ni sensibles.

## Resultados

Playwright guarda los resultados de ejecución en `test-results/` y el reporte HTML en `playwright-report/`. Ambos directorios están excluidos del control de versiones.
