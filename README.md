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

## Flujo E2E de checkout

El test [checkout.spec.ts](./qa-automation-playwright/tests/checkout.spec.ts) representa un recorrido completo de compra en SauceDemo:

1. Inicio de sesión con credenciales válidas.
2. Selección de dos productos.
3. Validación de ambos productos en el carrito.
4. Completado de los datos de checkout.
5. Finalización de la compra y validación del mensaje de confirmación.

Las etapas se organizan con `test.step()`. El test refactorizado recibe los Page Objects desde una fixture personalizada, delega las interacciones a esas clases y conserva las assertions funcionales. Las sincronizaciones utilizan las esperas automáticas y assertions web-first de Playwright; no se usan pausas fijas.

## Estructura principal

```text
qa-automation-playwright/
├── config/
│   └── env.ts
├── fixtures/
│   └── baseTest.ts
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   └── CheckoutCompletePage.ts
├── tests/
│   └── checkout.spec.ts
├── .env.example
├── .gitignore
├── playwright.config.ts
├── package.json
└── package-lock.json
```

- `pages/` contiene las clases Page Object. Cada clase recibe `Page`, centraliza sus locators y expone acciones descriptivas.
- `fixtures/baseTest.ts` usa `test.extend()` para instanciar y entregar los Page Objects mediante `use()`.
- `config/env.ts` carga `.env`, proporciona defaults para `BASE_URL` y `TODO_URL`, y exige `QA_USER` y `QA_PASSWORD`.
- `tests/` contiene escenarios y assertions; el checkout refactorizado no usa selectores directos.

## Configuración de entorno

Copia el archivo de ejemplo:

```bash
cd qa-automation-playwright
copy .env.example .env
```

En PowerShell, `copy` funciona como alias de `Copy-Item`. También puedes crear `.env` manualmente. Las variables disponibles son:

- `BASE_URL`: URL base de la aplicación. Por defecto, `https://www.saucedemo.com`.
- `QA_USER`: usuario de prueba. Obligatoria.
- `QA_PASSWORD`: contraseña de prueba. Obligatoria.
- `TODO_URL`: URL de TodoMVC. Por defecto, `https://demo.playwright.dev/todomvc/`.

Los datos del checkout (`firstName`, `lastName` y `postalCode`) están actualmente definidos en `data/CheckoutData.ts`, no se leen desde variables de entorno.

El archivo `.env` está excluido por `.gitignore`. No publiques credenciales reales ni secretos.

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
npx playwright test tests/checkout.spec.ts
npx playwright test tests/checkout.spec.ts --project=chromium
```

El comando del checkout sin `--project` ejecuta el flujo en todos los navegadores configurados (Chromium y Firefox).

## Evidencias ante fallos

La configuración de [playwright.config.ts](./qa-automation-playwright/playwright.config.ts) conserva evidencia automáticamente:

- `screenshot: 'only-on-failure'` genera una captura cuando falla una prueba.
- `trace: 'retain-on-failure'` conserva la traza completa del intento fallido.

Para abrir una traza:

```bash
npx playwright show-trace ruta/al/archivo/trace.zip
```

Durante el diagnóstico se provocó un fallo controlado: la assertion esperaba `Pedido rechazado`, pero SauceDemo mostró `Thank you for your order!`. El test fue corregido y la traza permitió identificar la diferencia entre ambos valores.

El análisis y las capturas están en [diagnostico-preentrega-3.md](./qa-automation-playwright/docs/diagnostico-preentrega-3.md), incluida la [captura del Trace Viewer](./qa-automation-playwright/docs/trace-viewer-fallo.png). El archivo `trace.zip` no se incluye en el repositorio.

## Datos de prueba

Las credenciales se proporcionan mediante `QA_USER` y `QA_PASSWORD`. Para SauceDemo puedes usar las credenciales públicas de demostración:

- Usuario: `standard_user`
- Contraseña: `secret_sauce`

No publiques credenciales reales ni sensibles. Los datos de checkout están definidos en `data/CheckoutData.ts`.

## Refactorización del Módulo 4

1. Se seleccionó el flujo E2E `checkout.spec.ts`, que conserva login, selección de dos productos, carrito, datos de checkout y confirmación.
2. Antes, el test repetía navegación, relleno de formularios, clics y selectores `[data-test]` directamente en el escenario.
3. Se crearon `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage` y `CheckoutCompletePage`. La fixture `baseTest.ts` utiliza `test.extend()` para proporcionar estos recursos.
4. El test ahora expresa pasos y validaciones, mientras las acciones de interfaz quedan encapsuladas. `playwright.config.ts` usa `baseURL`; las credenciales se leen desde variables de entorno mediante `config/env.ts`, mientras los datos del checkout están definidos en `data/CheckoutData.ts`.

## Resultados

Playwright guarda los resultados de ejecución en `test-results/` y el reporte HTML en `playwright-report/`. Ambos directorios están excluidos del control de versiones.
