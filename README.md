# RetroHub

RetroHub es un directorio de emulación y videojuegos clásicos. La página separa los emuladores que se pueden ejecutar dentro del sitio de los programas y catálogos que solo ofrecen una página externa.

Web: https://nodexezzz-spec.github.io/RetroHub/

## Qué se puede ejecutar dentro de RetroHub

### EmulatorJS — integrado en la página

La zona **«Jugar aquí»** utiliza EmulatorJS directamente dentro de `index.html`. No es un enlace a su menú ni un iframe a su web: el reproductor se carga en el espacio de juego de RetroHub.

Sistemas configurados:
- NES
- Super Nintendo
- Game Boy / Game Boy Color
- Game Boy Advance
- Sega Mega Drive / Genesis

El visitante selecciona el sistema y carga su propio archivo compatible. El archivo se procesa en el navegador mediante una URL temporal; RetroHub no lo recibe ni lo aloja. La primera ejecución descarga el motor desde el CDN oficial de EmulatorJS.

Documentación: https://emulatorjs.org/docs/getting-started/ y https://emulatorjs.org/docs/options/

## Programas que no se pueden incrustar como reproductor en RetroHub

Estos proyectos son aplicaciones independientes. Sus páginas oficiales no ofrecen un reproductor genérico que podamos insertar aquí para ejecutar juegos desde RetroHub. Por eso aparecen como enlaces externos:

| Proyecto | Plataforma |
|---|---|
| RetroArch | Multi-sistema |
| mGBA | Game Boy, Game Boy Color y Game Boy Advance |
| melonDS | Nintendo DS |
| Dolphin | GameCube y Wii |
| DuckStation | PlayStation |
| PCSX2 | PlayStation 2 |
| DOSBox Staging | MS-DOS |
| SameBoy | Game Boy y Game Boy Color |

## Catálogos de juegos: enlaces externos

Los siguientes sitios son directorios o comunidades, no un único juego que podamos incrustar entero:

- [TIC-80](https://tic80.com/play)
- [PICO-8 BBS](https://www.lexaloffle.com/bbs/)
- [itch.io — Retro](https://itch.io/games/tag-retro)
- [itch.io — GB Studio](https://itch.io/games/tag-gb-studio)
- [js13kGames](https://js13kgames.com/)
- [DOS Games](https://www.dosgames.com/)
- [SuperTux](https://www.supertux.org/)

**Excepción importante:** itch.io permite incrustar juegos HTML5 concretos cuando el creador ha habilitado y proporciona su código oficial de inserción. Eso no significa que se pueda incrustar de forma genérica todo su catálogo. RetroHub no inventa códigos de inserción ni fuerza páginas que bloquean iframes.

Documentación de itch.io: https://itch.io/docs/creators/html5

## Estructura

```
RetroHub/
├── index.html
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   └── guides.css
│   └── js/
│       └── main.js
├── guias/
│   ├── emuladores-retro.html
│   ├── juegos-retro-gratis.html
│   └── jugar-retro-en-navegador.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Desarrollo

Es una web estática. No necesita compilación ni dependencias locales. Se publica con GitHub Pages desde la raíz de la rama `main`.

## Legal y privacidad

RetroHub no distribuye ROMs, BIOS, firmware ni juegos comerciales. Usa únicamente archivos que tengas derecho a utilizar. Los archivos que el visitante selecciona para el reproductor se quedan en su sesión del navegador y no se suben al repositorio.

Los nombres, marcas y proyectos enlazados pertenecen a sus respectivos propietarios.
