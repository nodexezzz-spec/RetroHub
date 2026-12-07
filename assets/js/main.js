(() => {
  const systems = [
    ['NES','Nintendo · 8-bit','nes','nes','nestopia','Nintendo_Entertainment_System','.nes,.unf,.unif,.zip'],
    ['Super Nintendo','Nintendo · 16-bit','snes','snes','snes9x','Super_Nintendo_Entertainment_System','.sfc,.smc,.zip'],
    ['Game Boy','Nintendo · portátil','gb','gb','mgba','Game_Boy','.gb,.zip'],
    ['Game Boy Color','Nintendo · portátil','gb','gb','mgba','Game_Boy_Color','.gbc,.gb,.zip'],
    ['Game Boy Advance','Nintendo · portátil','gba','gba','mgba','Game_Boy_Advance','.gba,.zip'],
    ['Nintendo 64','Nintendo · 64-bit','n64','n64','mupen64plus_next','Nintendo_64','.z64,.n64,.v64,.zip'],
    ['Nintendo DS','Nintendo · doble pantalla','nds','nds','melonds','Nintendo_DS','.nds,.zip'],
    ['Virtual Boy','Nintendo · 3D','vb','vb','beetle_vb','Virtual_Boy','.vb,.vboy,.zip'],
    ['PlayStation','Sony · 32-bit','psx','psx','beetle_psx_hw','PlayStation_(console)','.cue,.bin,.iso,.chd,.pbp,.zip'],
    ['PSP','Sony · portátil','psp','psp','ppsspp','PlayStation_Portable','.iso,.cso,.pbp'],
    ['Master System','Sega · 8-bit','segaMS','segaMS','genesis_plus_gx','Sega_Master_System','.sms,.zip'],
    ['Game Gear','Sega · portátil','segaGG','segaGG','genesis_plus_gx','Sega_Game_Gear','.gg,.zip'],
    ['Mega Drive','Sega · 16-bit','segaMD','segaMD','genesis_plus_gx','Sega_Genesis','.md,.gen,.bin,.smd,.zip'],
    ['Sega 32X','Sega · expansión','sega32x','sega32x','picodrive','Sega_32X','.32x,.bin,.zip'],
    ['Sega CD','Sega · CD-ROM','segaCD','segaCD','genesis_plus_gx','Sega_CD','.cue,.bin,.iso,.chd'],
    ['Sega Saturn','Sega · 32-bit','segaSaturn','segaSaturn','yabause','Sega_Saturn','.cue,.bin,.iso,.chd'],
    ['Atari 2600','Atari · clásico','atari2600','atari2600','stella2014','Atari_2600','.a26,.bin,.rom,.zip'],
    ['Atari 5200','Atari · 8-bit','a5200','a5200','a5200','Atari_5200','.a52,.bin,.zip'],
    ['Atari 7800','Atari · 8-bit','atari7800','atari7800','prosystem','Atari_7800','.a78,.bin,.zip'],
    ['Atari Lynx','Atari · portátil','lynx','lynx','handy','Atari_Lynx','.lnx,.lyx,.zip'],
    ['Atari Jaguar','Atari · 64-bit','jaguar','jaguar','virtualjaguar','Atari_Jaguar','.j64,.jag,.rom,.zip'],
    ['3DO','Panasonic · CD-ROM','3do','3do','opera','3DO_Interactive_Multiplayer','.iso,.cue,.bin'],
    ['Neo Geo Pocket','SNK · portátil','ngp','ngp','mednafen_ngp','Neo_Geo_Pocket','.ngp,.npc,.zip'],
    ['WonderSwan','Bandai · portátil','ws','ws','mednafen_wswan','WonderSwan','.ws,.wsc,.zip'],
    ['PC Engine','NEC · 8/16-bit','pce','pce','mednafen_pce','TurboGrafx-16','.pce,.cue,.bin,.zip'],
    ['ColecoVision','Coleco · 8-bit','coleco','coleco','gearcoleco','ColecoVision','.col,.rom,.bin,.zip'],
    ['Arcade','Arcade · recreativas','arcade','arcade','fbneo','Arcade_video_game','.zip'],
    ['Commodore 64','Commodore · ordenador','c64','c64','vice_x64sc','Commodore_64','.d64,.t64,.prg,.crt,.zip'],
    ['Amiga','Commodore · ordenador','amiga','amiga','puae','Amiga_500','.adf,.adz,.dms,.ipf,.zip'],
    ['MS-DOS / PC','js-dos · bundle .jsdos','dos','jsdos','', 'IBM_Personal_Computer','.jsdos']
  ];
  const grid = document.getElementById('consoleGrid');
  const count = document.getElementById('consoleCount');
  const setup = document.getElementById('setupPanel');
  const playerPanel = document.getElementById('playerPanel');
  const selectedTitle = document.getElementById('selectedTitle');
  const playerTitle = document.getElementById('playerTitle');
  const engineChoice = document.getElementById('engineChoice');
  const romField = document.getElementById('romField');
  const romInput = document.getElementById('romFile');
  const engineHelp = document.getElementById('engineHelp');
  const startButton = document.getElementById('startGame');
  const game = document.getElementById('game');
  let selected = null, activeBlobUrl = null, emulatorStarted = false;

  systems.forEach(([name,sub,system,core,webretro,wiki,accept]) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'console-card';
    card.innerHTML = '<span class="console-photo"><img loading="lazy" alt=""><span class="photo-fallback"></span></span><span class="console-name"></span><span class="console-sub"></span>';
    card.querySelector('img').alt = name;
    card.querySelector('.photo-fallback').textContent = name.toUpperCase();
    card.querySelector('.console-name').textContent = name;
    card.querySelector('.console-sub').textContent = sub;
    card.dataset.name=name; card.dataset.system=system; card.dataset.core=core;
    card.dataset.webretro=webretro; card.dataset.wiki=wiki; card.dataset.accept=accept;
    if(system==='dos') card.dataset.engine='jsdos';
    grid.appendChild(card);
    card.addEventListener('click', () => chooseSystem(card));
    fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(wiki))
      .then(r=>{if(!r.ok) throw Error(); return r.json();})
      .then(data=>{
        const src=data.thumbnail && data.thumbnail.source;
        if(!src) return;
        const img=card.querySelector('img'); img.src=src;
        img.addEventListener('load',()=>img.classList.add('loaded'),{once:true});
      }).catch(()=>{});
  });
  count.textContent = systems.length + ' sistemas';

  function chooseSystem(card) {
    if(emulatorStarted){alert('Para iniciar otra consola, actualiza la página.');return;}
    selected=card; selectedTitle.textContent=card.dataset.name; romInput.value='';
    engineChoice.innerHTML='';
    if(card.dataset.engine==='jsdos'){
      engineChoice.add(new Option('js-dos','jsdos')); engineChoice.disabled=true;
    } else {
      engineChoice.disabled=false;
      engineChoice.add(new Option('EmulatorJS','emulatorjs'));
      engineChoice.add(new Option('WebRetro (alternativo)','webretro'));
    }
    updateEngineFields(); setup.hidden=false;
    setup.scrollIntoView({behavior:'smooth',block:'center'});
  }
  function updateEngineFields(){
    const engine=engineChoice.value, dos=selected && selected.dataset.engine==='jsdos';
    romField.hidden=engine==='webretro' && !dos;
    if(engine==='webretro'){
      romInput.value='';
      engineHelp.textContent='Se abrirá WebRetro dentro de RetroHub. Su propio reproductor te pedirá que selecciones el archivo.';
    } else if(dos){
      romInput.accept='.jsdos';
      engineHelp.textContent='Selecciona un bundle .jsdos preparado para js-dos. No sirve un ZIP normal.';
    } else {
      romInput.accept=selected.dataset.accept;
      engineHelp.textContent='El archivo se procesa en tu navegador y no se sube a RetroHub. Algunos sistemas necesitan firmware propio.';
    }
  }
  engineChoice.addEventListener('change',updateEngineFields);
  document.getElementById('closeSetup').addEventListener('click',()=>setup.hidden=true);
  document.getElementById('backToLibrary').addEventListener('click',()=>alert('Para salir del emulador y elegir otro sistema, actualiza la página.'));

  function showPlayer(){
    setup.hidden=true; playerPanel.hidden=false;
    playerTitle.textContent=selected.dataset.name;
    playerPanel.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function loadEmulatorJS(file){
    activeBlobUrl=URL.createObjectURL(file); game.innerHTML='';
    window.EJS_player='#game'; window.EJS_core=selected.dataset.core;
    window.EJS_gameUrl=activeBlobUrl; window.EJS_gameName=file.name.replace(/\.[^.]+$/,'');
    window.EJS_pathtodata='https://cdn.emulatorjs.org/stable/data/';
    window.EJS_language='es-ES'; window.EJS_color='#b64e3d';
    window.EJS_startOnLoaded=true; window.EJS_gameID=Math.floor(Math.random()*900000)+100000;
    const script=document.createElement('script'); script.src=window.EJS_pathtodata+'loader.js'; script.async=true;
    script.onerror=()=>{game.innerHTML='<p class="loading-message">No se pudo descargar EmulatorJS. Comprueba la conexión y recarga.</p>';};
    document.body.appendChild(script);
  }
  function loadWebRetro(){
    game.innerHTML='';
    const frame=document.createElement('iframe');
    frame.title='WebRetro — '+selected.dataset.name;
    frame.allow='autoplay; fullscreen; gamepad'; frame.allowFullscreen=true;
    frame.src='https://binbashbanana.github.io/webretro/?core='+encodeURIComponent(selected.dataset.webretro)+'&nobundle';
    game.appendChild(frame);
    document.getElementById('playerDisclaimer').textContent='WebRetro es otro reproductor web basado en RetroArch/WASM. Carga tu ROM desde el selector que aparece dentro del reproductor.';
  }
  function loadJsDos(file){
    activeBlobUrl=URL.createObjectURL(file); game.innerHTML='<div id="dos-player"></div>';
    document.getElementById('playerDisclaimer').textContent='js-dos reproduce bundles .jsdos. La compatibilidad móvil de la versión actual puede variar.';
    const css=document.createElement('link'); css.rel='stylesheet'; css.href='https://v8.js-dos.com/latest/js-dos.css'; document.head.appendChild(css);
    const script=document.createElement('script'); script.src='https://v8.js-dos.com/latest/js-dos.js';
    script.onload=()=>{
      if(typeof window.Dos!=='function'){game.innerHTML='<p class="loading-message">No se ha podido iniciar js-dos.</p>';return;}
      window.Dos(document.getElementById('dos-player'),{url:activeBlobUrl});
    };
    script.onerror=()=>{game.innerHTML='<p class="loading-message">No se pudo cargar js-dos. Comprueba tu conexión.</p>';};
    document.body.appendChild(script);
  }
  startButton.addEventListener('click',()=>{
    if(!selected||emulatorStarted)return;
    const engine=engineChoice.value,file=romInput.files&&romInput.files[0];
    if(engine!=='webretro'&&!file){engineHelp.textContent='Selecciona primero el archivo que quieres utilizar.';romInput.focus();return;}
    if(engine==='jsdos'&&!file.name.toLowerCase().endsWith('.jsdos')){engineHelp.textContent='js-dos necesita un bundle .jsdos.';return;}
    emulatorStarted=true;startButton.disabled=true;showPlayer();
    if(engine==='webretro')loadWebRetro();
    else if(engine==='jsdos')loadJsDos(file);
    else loadEmulatorJS(file);
  });
})();