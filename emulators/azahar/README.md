# Azahar en RetroHub

Nintendo 3DS se inicia con el frontend web de [Azahar-Web](https://github.com/SomeRandomFella/Azahar-Web), integrado en el reproductor de RetroHub. El índice entrega la ROM seleccionada al núcleo y conserva el flujo de selección de ROM de RetroHub.

## Archivos del núcleo

Los archivos que aportó el propietario de RetroHub coinciden con los artefactos publicados en `SomeRandomFella/Azahar-Web/Build`:
- `azahar_libretro.js` — SHA-1 Git blob: `2655e0769ed6a2d63912a0a82476666d82576367`
- `azahar_libretro.wasm` — SHA-1 Git blob: `07e9f31973704701a6fa2edc0ba512022c559e5f`

Para no duplicar más de 11 MB de binarios en este repositorio, el reproductor obtiene el frontend y esos dos artefactos desde jsDelivr, que sirve el contenido del repositorio original. La integración depende de conexión a Internet.

## Créditos y licencias

- Azahar es un proyecto de código abierto; el core Libretro está bajo GPLv2+ según la [documentación de Libretro](https://docs.libretro.com/library/azahar/).
- Frontend web: [SomeRandomFella/Azahar-Web](https://github.com/SomeRandomFella/Azahar-Web).
- RetroHub no incluye ROMs. Utiliza únicamente copias de juegos que tengas derecho a usar.
