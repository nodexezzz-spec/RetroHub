# Azahar en RetroHub

Nintendo 3DS utiliza el reproductor web de [Azahar-Web](https://github.com/SomeRandomFella/Azahar-Web), conectado directamente al selector de ROM de RetroHub.

## Integración

- `index.html` detecta Nintendo 3DS y abre Azahar en el reproductor, sin pasar por EmulatorJS.
- `azahar-web.js` adapta el frontend de Azahar y entrega la ROM seleccionada al núcleo.
- `Build/azahar_libretro.js` está alojado en este repositorio y es el núcleo Libretro aportado para RetroHub.
- El archivo WebAssembly `azahar_libretro.wasm` se sirve desde la distribución original de Azahar-Web desde la versión fijada de Azahar-Web mediante jsDelivr. Por eso la primera carga necesita conexión a Internet.
- Se incluyen controles táctiles básicos para iPad y móviles (cruceta, A/B/X/Y, L/R, Start y Select).

Versión del frontend fijada: `6bc16f46031c4b4fe320307e29ddc204677386b0`.

## Uso

1. Abre Nintendo 3DS en RetroHub.
2. Selecciona una ROM compatible desde tu dispositivo.
3. Espera a que se cargue el núcleo y comience el juego.
4. Usa los controles táctiles o un teclado/gamepad compatible.

RetroHub no incluye ROMs. Utiliza únicamente copias de juegos que tengas derecho a usar. La compatibilidad y el rendimiento dependen del navegador y del dispositivo.

## Créditos

- [Azahar-Web](https://github.com/SomeRandomFella/Azahar-Web), frontend web.
- [Azahar](https://github.com/azahar-emu/azahar), proyecto de emulación de Nintendo 3DS.
- [Documentación del core Azahar en Libretro](https://docs.libretro.com/library/azahar/).
