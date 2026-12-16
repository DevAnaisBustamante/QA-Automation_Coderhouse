# Diagnostico de fallo - Preentrega 3

## Test analizado

`E2E: login, seleccion de productos y checkout exitoso`

Archivo: `tests/checkout.spec.ts`

## Descripcion del fallo provocado

Durante la pantalla final se modifico temporalmente la assertion del locator `[data-test="complete-header"]`. En lugar del texto real de SauceDemo, se espero el texto incorrecto `Pedido rechazado`.

## Resultado esperado

Que el locator `[data-test="complete-header"]` tuviera exactamente este texto:

`Pedido rechazado`

## Resultado obtenido

La prueba llego correctamente a la pagina de checkout completado. La pagina mantuvo su URL `/checkout-complete.html`. La assertion de `toHaveText` recibio el texto real:

`Thank you for your order!`

El reporte indico `Expected: "Pedido rechazado"` y `Received: "Thank you for your order!"`. El locator resolvio al elemento `<h2 data-test="complete-header">` y su texto no coincidio con el esperado.

## Evidencia de Trace Viewer

![Trace Viewer mostrando la assertion fallida](./trace-viewer-fallo.png)

La captura muestra:

- La accion de finalizar compra.
- La navegacion hacia `/checkout-complete.html`.
- La redireccion y el estado final real de la pagina.
- La assertion fallida `toHaveText` resaltada en rojo.
- El selector `[data-test="complete-header"]`.
- El valor esperado `Pedido rechazado` y el texto real `Thank you for your order!`.

Tambien se conserva una captura de la aplicacion en el momento del fallo:

![Captura de la pagina final](./fallo-checkout-screenshot.png)

## Causa identificada

La causa fue el texto incorrecto utilizado deliberadamente en la assertion. El flujo de compra, los locators y la navegacion funcionaron correctamente; el error estaba limitado al valor esperado.

## Correccion aplicada

Se reemplazo `Pedido rechazado` por el texto real de la aplicacion en la assertion:

`Thank you for your order!`

Luego se ejecuto nuevamente el test y la prueba finalizo correctamente.
