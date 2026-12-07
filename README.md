# RetroHub

**RetroHub es una página web independiente creada por el autor de este repositorio para reunir la experiencia de los videojuegos clásicos y la emulación en un solo sitio.** Este proyecto está en desarrollo y su objetivo es ofrecer una interfaz sencilla, visual y cómoda para descubrir sistemas retro y jugar desde el navegador cuando exista un emulador web compatible.

## ¿Qué ofrece RetroHub?

- **Catálogo de consolas y sistemas:** una selección de plataformas clásicas organizada para que puedas recorrerlas y elegir qué sistema quieres usar.
- **Interfaz visual:** una portada de consola destacada que puedes cambiar para explorar el catálogo, con una presentación centrada en las imágenes y sin elementos innecesarios.
- **Selección de ROM local:** cuando eliges un juego, puedes cargar un archivo compatible desde tu propio dispositivo. El archivo se utiliza localmente en el navegador; RetroHub no lo sube a este repositorio.
- **Juego desde el navegador:** para los sistemas compatibles, RetroHub utiliza EmulatorJS como motor externo de emulación. La compatibilidad depende del sistema, del core disponible, del archivo seleccionado y del navegador.
- **Controles para volver y cambiar de juego:** la interfaz permite regresar al catálogo o seleccionar otra ROM sin tener que navegar por páginas distintas.
- **Diseño pensado para pantallas táctiles:** la página busca ser cómoda tanto en ordenador como en dispositivos móviles y tablets. El rendimiento puede variar según el dispositivo y el juego.

## Cómo se utiliza

1. Abre RetroHub desde la página publicada.
2. Desplázate por el catálogo y selecciona una consola o sistema.
3. Elige un archivo de juego compatible desde tu dispositivo.
4. Si el sistema y el archivo son compatibles, el emulador se iniciará en la propia página.
5. Usa los controles disponibles para jugar, cambiar de ROM o volver al catálogo.

**Importante:** no todos los sistemas del catálogo tienen necesariamente emulación integrada. Algunos enlaces son referencias a proyectos externos y no ejecutan juegos dentro de RetroHub. No se incluyen ROMs, BIOS ni firmware: cada usuario debe aportar archivos que tenga derecho a utilizar.

## Tecnología y créditos de terceros

### EmulatorJS

RetroHub utiliza **[EmulatorJS](https://github.com/EmulatorJS/EmulatorJS)** como proyecto de terceros para ofrecer emulación en el navegador. **EmulatorJS no ha sido creado por el autor de RetroHub**: su autor principal y titular del aviso de copyright del proyecto es **Ethan O'Brien**.

- **Licencia de EmulatorJS:** GNU General Public License, versión 3 o posterior (**GPL-3.0-or-later**).
- **Repositorio oficial:** [EmulatorJS en GitHub](https://github.com/EmulatorJS/EmulatorJS).
- **Texto oficial de la licencia:** [LICENSE — GPL](https://github.com/EmulatorJS/EmulatorJS/blob/main/LICENSE).

RetroHub reconoce la autoría de EmulatorJS y enlaza su licencia. EmulatorJS es un componente independiente y sus créditos no implican que su autor haya creado, aprobado o esté afiliado a RetroHub. Los núcleos de emulación y otros recursos de terceros pueden tener licencias y autores diferentes; consulta sus respectivos repositorios para conocer sus condiciones.

### Proyecto RetroHub

La interfaz, la organización del catálogo y el trabajo de integración de esta página forman parte de RetroHub. Este README no declara que RetroHub sea propietario de EmulatorJS, de los emuladores externos, de las marcas de consolas ni de los juegos. La licencia de los archivos originales de RetroHub deberá consultarse en el archivo `LICENSE` del repositorio, si se incorpora uno.

---


**Leyenda:** PC = Windows/macOS/Linux según el proyecto; Android = aplicación o port disponible; «vía RetroArch» = core que se instala desde RetroArch y no suele ser una app independiente. Los repositorios pueden cambiar de estado, archivarse o dejar de publicar APKs. Comprueba siempre la sección Releases y los requisitos del proyecto antes de instalar.

**Integración web:** una aplicación de escritorio/Android no se puede incrustar automáticamente en una página web. Los cores Libretro tampoco son, por sí solos, un reproductor web: necesitan un frontend compatible o una compilación WebAssembly. Por eso se indica claramente cuándo la entrada no es incrustable directamente.

**Fotografías:** se han sustituido los enlaces de imagen por fotografías concretas de Wikimedia Commons, comprobando que cada archivo existe y corresponde al sistema o familia de la sección. Pulsa una foto para abrir su ficha original y consultar autoría y licencia. Las imágenes son ilustrativas, no una prueba de compatibilidad.

---

## Nintendo Entertainment System (NES / Famicom)

[![Nintendo Entertainment System (NES / Famicom)](https://commons.wikimedia.org/wiki/Special:FilePath/NES-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:NES-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 1 | FCEUX | [fceux/fceux](https://github.com/fceux/fceux) | PC | No — aplicación nativa |
| 2 | puNES | [puNESemu/puNES](https://github.com/puNESemu/puNES) | PC | No — aplicación nativa |
| 3 | Mesen 2 | [SourMesen/Mesen2](https://github.com/SourMesen/Mesen2) | PC | No — aplicación nativa; repositorio archivado |
| 4 | Nintendulator | [Quietust/nintendulator](https://github.com/Quietust/nintendulator) | PC | No — aplicación nativa |
| 5 | FCEUmm (core) | [libretro/fceumm](https://github.com/libretro/fceumm) | PC / Android vía RetroArch | No directamente |
| 6 | Nestopia (core) | [libretro/nestopia](https://github.com/libretro/nestopia) | PC / Android vía RetroArch | No directamente |
| 7 | QuickNES (core) | [libretro/QuickNES](https://github.com/libretro/QuickNES) | PC / Android vía RetroArch | No directamente |
| 101 | vNES | [Página del proyecto](https://en.softonic.com/java) | Java / legado | No — applet Java antiguo; no recomendado para navegadores actuales |
| 102 | NESbox | [nesbox/emulator](https://github.com/nesbox/emulator) | Flash / legado | No — requiere tecnología Flash obsoleta |
| 103 | NESCafe | [Web oficial](https://www.nescafeplay.com/) | Java / legado | No — requiere Java antiguo; enlace y disponibilidad pueden haber cambiado |

## Super Nintendo (SNES / Super Famicom)

[![Super Nintendo (SNES / Super Famicom)](https://commons.wikimedia.org/wiki/Special:FilePath/SNES-Mod1-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:SNES-Mod1-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 8 | Snes9x | [snes9xgit/snes9x](https://github.com/snes9xgit/snes9x) | PC / Android (ports) | No — aplicación nativa |
| 9 | bsnes | [bsnes-emu/bsnes](https://github.com/bsnes-emu/bsnes) | PC | No — aplicación nativa |
| 10 | higan | [higan-emu/higan](https://github.com/higan-emu/higan) | PC | No — aplicación nativa |
| 11 | Mesen-SX | [NovaSquirrel/Mesen-SX](https://github.com/NovaSquirrel/Mesen-SX) | PC | No — aplicación nativa |
| 12 | ares | [ares-emulator/ares](https://github.com/ares-emulator/ares) | PC | No — aplicación nativa |
| 13 | Snes9x (core) | [libretro/snes9x](https://github.com/libretro/snes9x) | PC / Android vía RetroArch | No directamente |

## Game Boy / Game Boy Color

[![Game Boy / Game Boy Color](https://commons.wikimedia.org/wiki/Special:FilePath/Game-Boy-BL-Open.jpg)](https://commons.wikimedia.org/wiki/File:Game-Boy-BL-Open.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 14 | SameBoy | [LIJI32/SameBoy](https://github.com/LIJI32/SameBoy) | PC | No — aplicación nativa |
| 15 | Gambatte | [gambatte/gambatte](https://github.com/gambatte/gambatte) | PC | No — aplicación nativa |
| 16 | Gearboy | [Gearboy/Gearboy](https://github.com/Gearboy/Gearboy) | PC / Android (ports) | No — aplicación nativa |
| 17 | GBCC | [gb-emu/GBCC](https://github.com/gb-emu/GBCC) | PC / Android | No — aplicación nativa |
| 18 | PyBoy | [Baekalfen/PyBoy](https://github.com/Baekalfen/PyBoy) | PC | No — biblioteca/emulador |
| 19 | Gambatte (core) | [libretro/gambatte](https://github.com/libretro/gambatte) | PC / Android vía RetroArch | No directamente |
| 20 | Gearboy (core) | [libretro/Gearboy](https://github.com/libretro/Gearboy) | PC / Android vía RetroArch | No directamente |
| 104 | JavaBoy | [Web del autor](http://www.millstone.demon.co.uk) | Java | No — emulador Java antiguo; compatibilidad actual no garantizada |

## Game Boy Advance

[![Game Boy Advance](https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Game_Boy_Advance_front.jpg/1280px-Game_Boy_Advance_front.jpg)](https://commons.wikimedia.org/wiki/File:Game_Boy_Advance_front.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 21 | mGBA | [mgba-emu/mgba](https://github.com/mgba-emu/mgba) | PC | No — aplicación nativa |
| 22 | VBA-M | [visualboyadvance-m/visualboyadvance-m](https://github.com/visualboyadvance-m/visualboyadvance-m) | PC | No — aplicación nativa |
| 23 | NanoBoyAdvance | [LibreRetro/NanoBoyAdvance](https://github.com/LibreRetro/NanoBoyAdvance) | PC | No — aplicación nativa |
| 24 | gpSP (core) | [libretro/gpsp](https://github.com/libretro/gpsp) | PC / Android vía RetroArch | No directamente |
| 25 | VBA Next (core) | [libretro/vba-next](https://github.com/libretro/vba-next) | PC / Android vía RetroArch | No directamente |
| 26 | SkyEmu | [skyemu/skyemu](https://github.com/skyemu/skyemu) | PC / Android / web | No — el programa no se incrusta automáticamente |

## Nintendo 64

[![Nintendo 64](https://commons.wikimedia.org/wiki/Special:FilePath/N64-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:N64-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 27 | Mupen64Plus Core | [mupen64plus/mupen64plus-core](https://github.com/mupen64plus/mupen64plus-core) | PC / Android mediante front-end | No directamente |
| 28 | simple64 | [simple64/simple64](https://github.com/simple64/simple64) | PC | No — aplicación nativa |
| 29 | Project64 | [project64/project64](https://github.com/project64/project64) | PC | No — aplicación nativa |
| 30 | DaedalusX64 | [DaedalusX64/daedalus](https://github.com/DaedalusX64/daedalus) | PC / Android (ports) | No — aplicación nativa |
| 31 | Parallel-N64 (core) | [libretro/parallel-n64](https://github.com/libretro/parallel-n64) | PC / Android vía RetroArch | No directamente |
| 32 | Mupen64Plus FZ | [mupen64plus-ae/mupen64plus-ae](https://github.com/mupen64plus-ae/mupen64plus-ae) | Android | No — aplicación Android |

## Nintendo DS

[![Nintendo DS](https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Nintendo_DS.jpg/1280px-Nintendo_DS.jpg)](https://commons.wikimedia.org/wiki/File:Nintendo_DS.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 33 | melonDS | [melonDS-emu/melonDS](https://github.com/melonDS-emu/melonDS) | PC | No — aplicación nativa |
| 34 | melonDS Android | [rafaelvcaetano/melonDS-android](https://github.com/rafaelvcaetano/melonDS-android) | Android | No — aplicación Android |
| 35 | DeSmuME | [TASEmulators/desmume](https://github.com/TASEmulators/desmume) | PC | No — aplicación nativa |
| 36 | NooDS | [Hydr8gon/NooDS](https://github.com/Hydr8gon/NooDS) | PC / Android (según versión) | No — aplicación nativa |
| 37 | DeSmuME (core) | [libretro/desmume](https://github.com/libretro/desmume) | PC / Android vía RetroArch | No directamente |

## Nintendo 3DS

[![Nintendo 3DS](https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Nintendo-3DS-XL-angled.jpg/1280px-Nintendo-3DS-XL-angled.jpg)](https://commons.wikimedia.org/wiki/File:Nintendo-3DS-XL-angled.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 38 | Azahar | [azahar-emu/azahar](https://github.com/azahar-emu/azahar) | PC / Android | No — aplicación nativa |
| 39 | Lime3DS | [Lime3DS/Lime3DS](https://github.com/Lime3DS/Lime3DS) | PC / Android | No — aplicación nativa |
| 40 | Citra (fork) | [PabloMK7/citra](https://github.com/PabloMK7/citra) | PC / Android (builds del proyecto) | No — aplicación nativa |
| 41 | Citra (repositorio original) | [citra-emu/citra](https://github.com/citra-emu/citra) | PC / Android (proyecto archivado) | No — aplicación nativa; repositorio archivado |

## Nintendo GameCube / Wii

[![Nintendo GameCube / Wii](https://commons.wikimedia.org/wiki/Special:FilePath/GameCube-Set.jpg)](https://commons.wikimedia.org/wiki/File:GameCube-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 42 | Dolphin | [dolphin-emu/dolphin](https://github.com/dolphin-emu/dolphin) | PC / Android | No — aplicación nativa |
| 43 | Ishiiruka Dolphin | [Ishiiruka/dolphin](https://github.com/Ishiiruka/dolphin) | PC | No — aplicación nativa |
| 44 | Dolphin (core) | [libretro/dolphin](https://github.com/libretro/dolphin) | PC / Android vía RetroArch | No directamente |

## Nintendo Switch

[![Nintendo Switch](https://commons.wikimedia.org/wiki/Special:FilePath/Nintendo-Switch-Console-Docked-wJoyConRB.jpg)](https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Console-Docked-wJoyConRB.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 45 | Ryujinx | [Ryujinx/Ryujinx](https://github.com/Ryujinx/Ryujinx) | PC (proyecto archivado) | No — aplicación nativa |
| 46 | Yuzu | [yuzu-emu/yuzu](https://github.com/yuzu-emu/yuzu) | PC / Android (proyecto archivado) | No — aplicación nativa; repositorio archivado |
| 47 | Sudachi | [sudachi-emu/sudachi](https://github.com/sudachi-emu/sudachi) | Android / PC (según builds) | No — aplicación nativa |
| 48 | Suyu | [suyu-emu/suyu](https://github.com/suyu-emu/suyu) | PC / Android (según builds) | No — aplicación nativa |

## Sony PlayStation (PS1)

[![Sony PlayStation (PS1)](https://commons.wikimedia.org/wiki/Special:FilePath/PSX-Console-wController.jpg)](https://commons.wikimedia.org/wiki/File:PSX-Console-wController.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 49 | DuckStation | [stenzek/duckstation](https://github.com/stenzek/duckstation) | PC / Android (ports) | No — aplicación nativa |
| 50 | PCSX-Redux | [pcsx-redux/pcsx-redux](https://github.com/pcsx-redux/pcsx-redux) | PC | No — aplicación nativa |
| 51 | PCSX-Reloaded | [PCSX-Reloaded/PCSX-Reloaded](https://github.com/PCSX-Reloaded/PCSX-Reloaded) | PC | No — aplicación nativa |
| 52 | Avocado | [AvocadoTeam/Avocado](https://github.com/AvocadoTeam/Avocado) | Android | No — aplicación Android |
| 53 | Beetle PSX (core) | [libretro/beetle-psx-libretro](https://github.com/libretro/beetle-psx-libretro) | PC / Android vía RetroArch | No directamente |
| 54 | SwanStation (core) | [libretro/swanstation](https://github.com/libretro/swanstation) | PC / Android vía RetroArch | No directamente |

## Sony PlayStation 2

[![Sony PlayStation 2](https://commons.wikimedia.org/wiki/Special:FilePath/PS2-Fat-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:PS2-Fat-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 55 | PCSX2 | [PCSX2/pcsx2](https://github.com/PCSX2/pcsx2) | PC | No — aplicación nativa |
| 56 | Play! | [purei/play](https://github.com/purei/play) | PC / Android | No — aplicación nativa |
| 57 | ARMSX2 | [ARMSX2/ARMSX2](https://github.com/ARMSX2/ARMSX2) | Android / ARM64 PC | No — aplicación nativa |
| 58 | DobieStation | [PSI-Rockin/DobieStation](https://github.com/PSI-Rockin/DobieStation) | PC | No — aplicación nativa; experimental |
| 59 | NetherSX2 patch | [Trixarian/NetherSX2-patch](https://github.com/Trixarian/NetherSX2-patch) | Android (parche para un emulador existente) | No — herramienta auxiliar, no emulador independiente |

## Sony PlayStation Portable (PSP)

[![Sony PlayStation Portable (PSP)](https://commons.wikimedia.org/wiki/Special:FilePath/Psp-1000.jpg)](https://commons.wikimedia.org/wiki/File:Psp-1000.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 60 | PPSSPP | [hrydgard/ppsspp](https://github.com/hrydgard/ppsspp) | PC / Android | No — aplicación nativa |
| 61 | PPSSPP (core) | [libretro/ppsspp](https://github.com/libretro/ppsspp) | PC / Android vía RetroArch | No directamente |
| 62 | JPCSP | [jpcsp/jpcsp](https://github.com/jpcsp/jpcsp) | PC | No — aplicación Java nativa |

## Sony PlayStation 3 / 4

[![Sony PlayStation 3 / 4](https://commons.wikimedia.org/wiki/Special:FilePath/PS3-Consoles-Set.jpg)](https://commons.wikimedia.org/wiki/File:PS3-Consoles-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 63 | RPCS3 | [RPCS3/rpcs3](https://github.com/RPCS3/rpcs3) | PC | No — aplicación nativa |
| 64 | shadPS4 | [shadps4-emu/shadPS4](https://github.com/shadps4-emu/shadPS4) | PC | No — aplicación nativa; compatibilidad en desarrollo |
| 65 | fpPS4 | [red-prig/fpPS4](https://github.com/red-prig/fpPS4) | PC | No — aplicación nativa; experimental |
| 66 | Kyty | [InoriRus/Kyty](https://github.com/InoriRus/Kyty) | PC | No — aplicación nativa; experimental |

## Sega (Master System, Mega Drive, Saturn y Dreamcast)

[![Sega (Master System, Mega Drive, Saturn y Dreamcast)](https://commons.wikimedia.org/wiki/Special:FilePath/Sega-Genesis-Mk2-Console-01.jpg)](https://commons.wikimedia.org/wiki/File:Sega-Genesis-Mk2-Console-01.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 67 | Genesis Plus GX | [ekeeke/Genesis-Plus-GX](https://github.com/ekeeke/Genesis-Plus-GX) | PC / Android mediante front-end | No directamente |
| 68 | BlastEm | [blastem/blastem](https://github.com/blastem/blastem) | PC | No — aplicación nativa |
| 69 | PicoDrive (core) | [libretro/picodrive](https://github.com/libretro/picodrive) | PC / Android vía RetroArch | No directamente |
| 70 | Genesis Plus GX (core) | [libretro/Genesis-Plus-GX](https://github.com/libretro/Genesis-Plus-GX) | PC / Android vía RetroArch | No directamente |
| 71 | Kronos (Saturn) | [FCare/Kronos](https://github.com/FCare/Kronos) | PC | No — aplicación nativa |
| 72 | Yabause (core) | [libretro/yabause](https://github.com/libretro/yabause) | PC / Android vía RetroArch | No directamente |
| 73 | Beetle Saturn (core) | [libretro/beetle-saturn-libretro](https://github.com/libretro/beetle-saturn-libretro) | PC / Android vía RetroArch | No directamente |
| 74 | Flycast | [flyinghead/flycast](https://github.com/flyinghead/flycast) | PC / Android | No — aplicación nativa |
| 75 | Reicast | [reicast/reicast-emulator](https://github.com/reicast/reicast-emulator) | PC / Android (según builds) | No — aplicación nativa |
| 76 | SMS Plus GX (core) | [libretro/smsplus-gx](https://github.com/libretro/smsplus-gx) | PC / Android vía RetroArch | No directamente |
| 105 | JavaGear | [SourceForge](https://sourceforge.net/projects/javagear/) | Java | No — emulador Java antiguo; compatibilidad actual no garantizada |

## Atari (2600, 7800, Lynx y Jaguar)

**Atari 2600**  
[![Atari 2600](https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Atari-2600-Console.jpg/1280px-Atari-2600-Console.jpg)](https://commons.wikimedia.org/wiki/File:Atari-2600-Console.jpg)

**Atari 7800**  
[![Atari 7800](https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Atari-7800-Console-Set.jpg/1280px-Atari-7800-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:Atari-7800-Console-Set.jpg)

**Atari Lynx**  
[![Atari Lynx](https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Atari-Lynx-Handheld-Angled.jpg/1280px-Atari-Lynx-Handheld-Angled.jpg)](https://commons.wikimedia.org/wiki/File:Atari-Lynx-Handheld-Angled.jpg)

**Atari Jaguar**  
[![Atari Jaguar](https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Atari_Jaguar_console.jpg/1280px-Atari_Jaguar_console.jpg)](https://commons.wikimedia.org/wiki/File:Atari_Jaguar_console.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 77 | Stella | [stella-emu/stella](https://github.com/stella-emu/stella) | PC | No — aplicación nativa |
| 78 | Atari800 | [atari800/atari800](https://github.com/atari800/atari800) | PC | No — aplicación nativa |
| 79 | ProSystem (core) | [libretro/prosystem-libretro](https://github.com/libretro/prosystem-libretro) | PC / Android vía RetroArch | No directamente |
| 80 | Stella 2014 (core) | [libretro/stella2014-libretro](https://github.com/libretro/stella2014-libretro) | PC / Android vía RetroArch | No directamente |
| 81 | Virtual Jaguar (core) | [libretro/virtualjaguar-libretro](https://github.com/libretro/virtualjaguar-libretro) | PC / Android vía RetroArch | No directamente |
| 106 | JStella | [Página oficial](http://jstella.sourceforge.net/) | Java | No — aplicación Java; no se incrusta directamente |
| 107 | Javatari | [ppeccin/javatari.js](https://github.com/ppeccin/javatari.js) | JavaScript / web | Sí, es un proyecto JavaScript para navegador; hay que integrarlo y probarlo |

## Arcade / recreativas

[![Arcade / recreativas](https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Arcade_cabinet.png/960px-Arcade_cabinet.png)](https://commons.wikimedia.org/wiki/File:Arcade_cabinet.png)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 82 | MAME | [mamedev/mame](https://github.com/mamedev/mame) | PC / Android (ports) | No — aplicación nativa |
| 83 | FinalBurn Neo | [finalburnneo/FBNeo](https://github.com/finalburnneo/FBNeo) | PC / Android mediante front-end | No directamente |
| 84 | MAME4droid | [seleuco/MAME4droid](https://github.com/seleuco/MAME4droid) | Android | No — aplicación Android |
| 85 | MAME (core) | [libretro/mame](https://github.com/libretro/mame) | PC / Android vía RetroArch | No directamente |
| 86 | FBNeo (core) | [libretro/FBNeo](https://github.com/libretro/FBNeo) | PC / Android vía RetroArch | No directamente |

## Emuladores multisistema

NeptunJS se presenta como un emulador web de varias consolas. Su página indica compatibilidad con Atari 2600, NES, SNES, Sega Master System, Mega Drive/Genesis y Game Boy, entre otras. Al ser un proyecto web, conviene probarlo en el navegador objetivo antes de integrarlo.

[![NeptunJS](https://www.retrogames.cz/grafika/Emulatory/NeptunJS.png)](http://neptunjs.xyz/)

| # | Emulador / proyecto | Enlace | Plataforma / lenguaje | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 109 | NeptunJS | [Web oficial](http://neptunjs.xyz/) | JavaScript / web | Potencialmente; comprobar que la web siga activa y permita integración |

## NEC PC Engine / TurboGrafx-16 y SNK Neo Geo

[![NEC PC Engine / TurboGrafx-16 y SNK Neo Geo](https://commons.wikimedia.org/wiki/Special:FilePath/PC-Engine-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:PC-Engine-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 87 | Geolith (Neo Geo) | [geolith/Geolith](https://github.com/geolith/Geolith) | PC | No — aplicación nativa |
| 88 | Beetle PCE Fast (core) | [libretro/beetle-pce-fast-libretro](https://github.com/libretro/beetle-pce-fast-libretro) | PC / Android vía RetroArch | No directamente |
| 89 | Beetle SuperGrafx (core) | [libretro/beetle-supergrafx-libretro](https://github.com/libretro/beetle-supergrafx-libretro) | PC / Android vía RetroArch | No directamente |
| 90 | NeoCD (core) | [libretro/neocd_libretro](https://github.com/libretro/neocd_libretro) | PC / Android vía RetroArch | No directamente |
| 91 | Mednafen PCE (core) | [libretro/mednafen-pce-fast-libretro](https://github.com/libretro/mednafen-pce-fast-libretro) | PC / Android vía RetroArch | No directamente |

## Ordenadores clásicos (Commodore, Amiga, Atari ST y PC)

[![Ordenadores clásicos (Commodore, Amiga, Atari ST y PC)](https://commons.wikimedia.org/wiki/Special:FilePath/Commodore64.jpg)](https://commons.wikimedia.org/wiki/File:Commodore64.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 92 | VICE | [VICE-Team/svn-mirror](https://github.com/VICE-Team/svn-mirror) | PC / Android (ports) | No — aplicación nativa |
| 93 | FS-UAE | [FrodeSolheim/fs-uae](https://github.com/FrodeSolheim/fs-uae) | PC | No — aplicación nativa |
| 94 | Hatari | [hatari/hatari](https://github.com/hatari/hatari) | PC | No — aplicación nativa |
| 95 | DOSBox Staging | [DOSBox-Staging/dosbox-staging](https://github.com/DOSBox-Staging/dosbox-staging) | PC | No — aplicación nativa |
| 96 | DOSBox-X | [joncampbell123/dosbox-x](https://github.com/joncampbell123/dosbox-x) | PC | No — aplicación nativa |
| 97 | v86 | [copy/v86](https://github.com/copy/v86) | PC / web | Sí, como proyecto web; no es una app de consola |
| 98 | 86Box | [86Box/86Box](https://github.com/86Box/86Box) | PC | No — aplicación nativa |
| 108 | jDosbox | [Página del proyecto](http://jdosbox.sourceforge.net/) | Java | No — emulador DOS basado en Java; no es integración web automática |

## Microsoft Xbox / Xbox 360

[![Microsoft Xbox / Xbox 360](https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Xbox-360S-Console-Set.jpg/960px-Xbox-360S-Console-Set.jpg)](https://commons.wikimedia.org/wiki/File:Xbox-360S-Console-Set.jpg)

| # | Emulador / proyecto | GitHub | Instalación | ¿Incrustable directamente? |
|---:|---|---|---|---|
| 99 | xemu | [xemu-project/xemu](https://github.com/xemu-project/xemu) | PC | No — aplicación nativa |
| 100 | Xenia | [xenia-project/xenia](https://github.com/xenia-project/xenia) | PC | No — aplicación nativa |

---

## Créditos de las fotografías

Las imágenes se cargan desde las URL directas de `upload.wikimedia.org` (no desde redirecciones `Special:FilePath`) para evitar los fallos de visualización en GitHub. Cada imagen enlaza a su ficha de origen. Créditos de las secciones corregidas: Nintendo DS — PiaCarrot (CC BY-SA); Game Boy Advance — gekkio / Joonas Javanainen (CC BY 4.0); Nintendo 3DS XL — Evan-Amos (dominio público); Atari 2600 — Evan-Amos (dominio público); Atari 7800 — Evan-Amos (CC BY-SA 3.0); Atari Lynx — Evan-Amos (dominio público); Atari Jaguar — Bilby (CC BY 3.0); recreativa — publicdomainq (CC0, con revisión de licencia pendiente en Commons); Xbox 360 S — Evan-Amos (dominio público). Consulta las fichas enlazadas para las condiciones exactas.

## Notas importantes para RetroHub

- **No se debe abrir un repositorio como si fuera el emulador.** Un enlace a GitHub sirve para descargar o consultar el proyecto; no inicia un juego dentro de RetroHub.
- Para reproducir dentro de la web hay que integrar un motor web real y probado, por ejemplo [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS) o [WebRetro](https://github.com/BinBashBanana/webretro), y comprobar que el sistema y el core concreto estén disponibles en esa versión.
- Los proyectos marcados como *core* son componentes para un frontend como RetroArch; no deben presentarse como aplicaciones independientes.
- Algunos repositorios de la lista son experimentales, forks, cores o proyectos archivados. No se debe prometer que ejecuten todos los juegos ni que tengan APK oficial.
- Antes de publicar una tarjeta, comprobar el enlace, la licencia, la plataforma, el estado del proyecto y las instrucciones de instalación.
- No se incluyen ROMs, BIOS ni firmware. El usuario debe aportar archivos que tenga derecho a utilizar.



**Nota sobre proyectos clásicos:** se han añadido varios emuladores históricos escritos en Java o Flash. Algunos dependen de tecnologías retiradas o de páginas que pueden haber dejado de funcionar. Se incluyen como referencia del catálogo, no como recomendación de instalación ni como emuladores web modernos.

## Referencias de catálogo

- [Awesome Emulators — listado comunitario por sistemas](https://github.com/DerekTurtleRoe/awesome-emulators)
- [Awesome Android Emulators](https://github.com/daedric7/awesome-emulators-android)
- [GitHub — tema emulators](https://github.com/topics/emulators)

RetroHub es un proyecto independiente y no está afiliado a Nintendo, Sony, Sega, Atari, Microsoft ni a otros fabricantes mencionados.
