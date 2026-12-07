# RetroHub

RetroHub es una página sencilla para elegir una consola, cargar un archivo propio y abrir un emulador en el navegador.

Web: https://nodexezzz-spec.github.io/RetroHub/

## Cómo se usa

1. Pulsa el cuadrado de la consola.
2. Elige el motor disponible.
3. Selecciona tu archivo cuando se te pida.
4. El reproductor aparece debajo, dentro de RetroHub.

Las fotografías se cargan desde las miniaturas de los artículos de Wikipedia. Si una miniatura no está disponible, se muestra el nombre corto del sistema.

## Motores que se pueden incrustar

### EmulatorJS

Es el reproductor principal. Se carga dentro de la página mediante el CDN oficial y ejecuta cores de RetroArch compilados para navegador.

La biblioteca incluye fichas para NES, SNES, Game Boy, Game Boy Color, Game Boy Advance, Nintendo 64, Nintendo DS, Virtual Boy, PlayStation, PSP, Mega Drive, Master System, Game Gear, Sega 32X, Sega CD, Sega Saturn, Atari 2600/5200/7800, Atari Lynx/Jaguar, 3DO, Neo Geo Pocket, WonderSwan, PC Engine, ColecoVision, Arcade, Commodore 64 y Amiga.

La compatibilidad real depende del core, del formato del archivo y, en algunos sistemas, de archivos de firmware/BIOS que el usuario debe aportar por su cuenta.

Documentación:
- https://emulatorjs.org/docs/getting-started/
- https://emulatorjs.org/docs4devs/cores/
- https://emulatorjs.org/docs/options/

### WebRetro

Segundo reproductor web, con interfaz independiente. Es RetroArch compilado a WebAssembly y tiene su propio selector de ROM dentro del marco incrustado.

- https://binbashbanana.github.io/webretro/
- https://github.com/binbashbanana/webretro

### js-dos

Motor específico para MS-DOS. La ficha de PC permite cargar bundles .jsdos y muestra el reproductor en la página. No acepta una ROM de consola ni un ZIP cualquiera: el archivo debe ser un bundle preparado para js-dos.

- https://js-dos.com/dos-api.html
- https://js-dos.com/overview.html

La documentación de js-dos indica que la compatibilidad móvil de la rama v8 sigue en desarrollo, así que puede variar en móviles y tabletas.

## Límites

- No existe un único emulador web que ejecute absolutamente todas las consolas.
- GameCube, Wii, PS2 y otras plataformas exigentes no se muestran como compatibles aquí: no hay un reproductor web genérico fiable para añadirlas simplemente con un selector.
- Algunos sistemas necesitan BIOS/firmware. RetroHub no distribuye esos archivos.
- La primera carga descarga código y datos de los motores desde sus proyectos oficiales; se necesita conexión.
- Los archivos seleccionados se usan desde el navegador y no se suben a RetroHub.
- La página no aloja ROMs, juegos comerciales, BIOS ni firmware. Utiliza solo archivos que tengas derecho a utilizar.

## Estructura

    RetroHub/
    ├── index.html
    ├── assets/
    │   ├── css/main.css
    │   └── js/main.js
    ├── guias/
    ├── robots.txt
    ├── sitemap.xml
    └── README.md

Proyecto estático, preparado para GitHub Pages.
