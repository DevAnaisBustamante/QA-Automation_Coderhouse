# QA Automation Playwright

Proyecto base de automatizacion de pruebas desarrollado con TypeScript y Playwright Test.

## Tecnologias

- Node.js
- TypeScript
- Playwright Test

## Requisitos

- Node.js 18 o superior
- npm

## Instalacion

Desde la raiz del repositorio, ubicarse primero en la carpeta del proyecto:

```bash
cd qa-automation-playwright
```

Luego, instalar las dependencias y los navegadores de Playwright:

```bash
npm install
npx playwright install chromium firefox
```

## Ejecutar las pruebas

Ejecutar estos comandos desde `qa-automation-playwright/`:

```bash
npm test
npx playwright test --headed
```

Para ejecutar el Sanity Test en un navegador determinado:

```bash
npx playwright test tests/sanity.spec.ts --project=chromium
npx playwright test tests/sanity.spec.ts --project=firefox
```

## Sanity Test

El test `sanity.spec.ts` abre la pagina inicial de `https://www.saucedemo.com`, verifica que la URL sea correcta y confirma que el titulo `Swag Labs` y el boton `Login` sean visibles.

Las capturas de pantalla de ejecuciones fallidas se guardan automaticamente en `test-results/`.
