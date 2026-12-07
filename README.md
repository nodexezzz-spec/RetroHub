# RetroHub

**RetroHub** es una biblioteca de consolas y ordenadores clásicos pensada para jugar desde el navegador. La idea es que la página sea muy sencilla: una cuadrícula de tarjetas, una imagen reconocible por sistema y un reproductor integrado.

**Web:** https://nodexezzz-spec.github.io/RetroHub/  
**Repositorio:** https://github.com/nodexezzz-spec/RetroHub

---

## Objetivo del proyecto

La página debe funcionar como una colección visual de sistemas retro:

1. Mostrar una tarjeta por consola, con una fotografía o imagen clara de la propia consola.
2. Al pulsar una tarjeta, abrir el selector de archivos para elegir un juego compatible.
3. Iniciar el motor de emulación adecuado y mostrarlo dentro de la misma página.
4. Mantener una interfaz simple, rápida y adaptable a ordenador, móvil y iPad.
5. No obligar al usuario a navegar por la web del emulador ni mostrar catálogos externos en lugar del juego.

No se deben mostrar tarjetas que lleven únicamente a repositorios o páginas informativas como si fueran emuladores jugables.

## Sistemas que queremos incluir

La lista es una propuesta de catálogo. Antes de marcar un sistema como funcional, hay que comprobar que el motor elegido lo soporta, que el formato de archivo es correcto y que arranca un juego de prueba legal.

| Fabricante | Sistemas |
|---|---|
| Nintendo | NES, Super Nintendo, Game Boy, Game Boy Color, Game Boy Advance, Nintendo 64, Nintendo DS, Virtual Boy |
| Sony | PlayStation, PlayStation Portable (PSP) |
| Sega | Master System, Game Gear, Mega Drive / Genesis, Sega CD, 32X, Saturn |
| Atari | Atari 2600, 5200, 7800, Lynx, Jaguar |
| Otros | 3DO, Neo Geo Pocket, WonderSwan, PC Engine / TurboGrafx-16, ColecoVision |
| Ordenadores | Commodore 64, Commodore 128, Amiga, MS-DOS / PC |
| Recreativas | Arcade (solo con ROMs compatibles con el core seleccionado) |

### Sistemas adicionales para investigar

Se pueden estudiar otros cores que aparezcan en la documentación oficial de EmulatorJS, por ejemplo Commodore PET, Plus/4, VIC-20, PC-FX o Nintendo 3DS. Deben aparecer como experimentales o quedar fuera hasta comprobar rendimiento, compatibilidad y requisitos. No prometas que un sistema funciona solo porque exista un core con ese nombre.

## Motores web que se pueden integrar

La prioridad es usar más de un proyecto real de emulación web, escogiendo el más adecuado para cada sistema. Un motor debe aparecer como opción solo cuando se haya probado su integración.

### 1. EmulatorJS — motor principal

- Proyecto: https://github.com/EmulatorJS/EmulatorJS
- Web y documentación: https://emulatorjs.org/docs/
- Sistemas: https://emulatorjs.org/docs/systems/
- Lista de cores: https://emulatorjs.org/docs4devs/cores/
- Inicio e integración: https://emulatorjs.org/docs/getting-started/

EmulatorJS permite insertar un reproductor en una página web y utiliza cores de RetroArch compilados para WebAssembly. Es la primera opción para la mayoría de consolas clásicas.

Algunos cores documentados incluyen:
- NES: `fceumm`, `nestopia`
- SNES: `snes9x`, `bsnes`
- Game Boy: `gambatte`
- Game Boy Advance: `mgba`
- Nintendo 64: `mupen64plus_next`, `parallel-n64`
- Nintendo DS: `melonds`, `desmume`, `desmume2015`
- PlayStation: `pcsx_rearmed`, `mednafen_psx_hw`
- PSP: `ppsspp`
- Mega Drive / Game Gear / Sega CD: `genesis_plus_gx`
- Sega 32X: `picodrive`
- Saturn: `yabause`
- Arcade: `fbneo`, cores MAME compatibles
- Atari: `stella2014`, `a5200`, `prosystem`
- Amiga: `puae`
- Commodore 64: `vice_x64sc`

La lista completa y los nombres pueden cambiar: consultar siempre la documentación oficial antes de implementar o actualizar un core.

### 2. WebRetro — alternativa para consolas

- Proyecto: https://github.com/BinBashBanana/webretro
- Demo: https://binbashbanana.github.io/webretro/
- Lanzamientos: https://github.com/BinBashBanana/webretro/releases

WebRetro es otra interfaz web basada en RetroArch/WebAssembly. Se puede integrar como reproductor incrustado y ofrece su propio selector de archivos. Es útil como alternativa y para comparar compatibilidad.

Importante: WebRetro y EmulatorJS pueden utilizar cores de la misma familia Libretro/RetroArch. No deben presentarse como dos emuladores completamente distintos en cada sistema; son proyectos e interfaces diferentes que pueden compartir tecnología de emulación.

### 3. js-dos — MS-DOS

- Web: https://js-dos.com/
- Documentación: https://js-dos.com/dos-api.html
- Proyecto: https://github.com/caiiiycuk/js-dos

Motor específico para ejecutar software y juegos de MS-DOS en el navegador. Es una opción para la sección de ordenadores, no para ROMs de consolas. Hay que respetar el formato de bundle que requiere la versión integrada.

### 4. v86 — PC x86 en navegador

- Proyecto: https://github.com/copy/v86
- Demo: https://copy.sh/v86/

Emula un PC x86 en el navegador mediante JavaScript y WebAssembly. Puede servir para experiencias de PC antiguo y sistemas operativos retro, pero no es un emulador de consolas. Requiere imágenes de disco y configuración compatibles; no debe mezclarse con el selector de ROM de consolas.

### 5. Ruffle — juegos Flash antiguos

- Web: https://ruffle.rs/
- Proyecto: https://github.com/ruffle-rs/ruffle

Emulador de Adobe Flash para navegador. No es una consola, pero puede añadirse en una sección independiente de juegos web clásicos si se integra correctamente y se usan archivos que el usuario tenga derecho a utilizar.

## Qué no se debe anunciar como emulador integrado

Estos proyectos pueden ser útiles como aplicaciones o referencias, pero no se deben presentar como reproductores incrustados si no existe una integración web real y probada:

| Proyecto / sistema | Motivo |
|---|---|
| RetroArch de escritorio | Es una aplicación independiente; no equivale a RetroArch Web. |
| Dolphin (GameCube / Wii) | No se debe prometer compatibilidad web general. El rendimiento y la disponibilidad de un port web no están garantizados. |
| PCSX2 (PlayStation 2) | Aplicación de escritorio; no hay que presentarla como reproductor web genérico. |
| mGBA de escritorio | Es una aplicación independiente. Para navegador, utilizar un port web o un core integrado como mGBA en EmulatorJS. |
| melonDS de escritorio | Es una aplicación independiente. Para navegador, usar un core web compatible y explicar los requisitos de firmware. |
| DuckStation | Aplicación de escritorio; no presentarla como emulador web integrado. |

**Regla:** enlazar una descarga no es lo mismo que incrustar un emulador. Si no puede jugarse dentro de RetroHub, debe estar claramente etiquetado como enlace externo o no aparecer en la sección de reproductores.

## Requisitos de la experiencia

- Una tarjeta cuadrada o casi cuadrada por sistema, con una imagen real de la consola y su nombre.
- Al pulsar la tarjeta, pedir el archivo local compatible.
- Mostrar el reproductor dentro de RetroHub, sin redirigir a la página principal del emulador.
- Elegir automáticamente el motor y core adecuados cuando sea posible; permitir cambiar de motor si existe una alternativa real.
- Indicar extensiones compatibles y requisitos especiales antes de iniciar.
- Mostrar errores comprensibles si el archivo no es compatible, falta firmware o el motor no carga.
- Controles táctiles y modo pantalla completa cuando el motor los soporte.
- Diseño responsive y ligero, con especial atención a Safari en iPad.
- No afirmar que un sistema funciona hasta probar la carga y el inicio de un juego de prueba.

## BIOS, firmware y archivos de juego

Algunos sistemas necesitan BIOS, firmware, archivos auxiliares o formatos especiales. RetroHub no debe incluir ni distribuir esos archivos. Si son necesarios, debe explicarlo y permitir que el usuario aporte los archivos que tenga derecho a utilizar.

Los archivos de juego deben seleccionarse desde el dispositivo del usuario. No se deben subir automáticamente al repositorio ni a un servidor de RetroHub. No incluir ROMs comerciales, BIOS ni enlaces a descargas no autorizadas.

## Pruebas antes de publicar

Para cada sistema que se marque como compatible:

- [ ] El selector acepta el formato correcto.
- [ ] El core o motor corresponde al sistema seleccionado.
- [ ] El reproductor aparece dentro de RetroHub.
- [ ] Un juego de prueba legal llega al menú o empieza correctamente.
- [ ] Se comprueban audio, controles y pantalla completa.
- [ ] Se prueba al menos en un navegador de escritorio y Safari en iPad.
- [ ] Se documentan los requisitos de BIOS/firmware, si existen.
- [ ] Si falla, se marca como experimental o se retira temporalmente.

## Tecnologías y alojamiento

- HTML, CSS y JavaScript.
- GitHub Pages para alojar la web estática.
- Motores y datos descargados desde sus proyectos oficiales o alojados respetando sus licencias.
- HTTPS obligatorio para APIs del navegador y cargas remotas.
- No depender de iframes de páginas de catálogo cuando lo que se necesita es un reproductor de emulación real.

## Estructura del proyecto

```
RetroHub/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── guias/
├── robots.txt
├── sitemap.xml
└── README.md
```

La estructura puede cambiar si mejora la organización, pero la página debe seguir siendo sencilla de mantener y compatible con GitHub Pages.

## Licencias y créditos

Cada motor conserva su propia licencia y condiciones de uso. Antes de alojar sus archivos directamente en este repositorio, comprobar las licencias, atribuciones y condiciones de redistribución. Es preferible utilizar los CDN o las instrucciones oficiales cuando estén permitidos.

RetroHub es un proyecto independiente y no está afiliado a Nintendo, Sony, Sega, Atari ni a los fabricantes mencionados.
