(() => {
  const search = document.getElementById('search');
  const cards = [...document.querySelectorAll('.game-row')];
  const filters = [...document.querySelectorAll('.filter')];
  const empty = document.getElementById('empty');
  let activeFilter = 'all';

  function filterGames() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').split(' ');
      const text = ((card.dataset.search || '') + ' ' + card.innerText).toLocaleLowerCase();
      const matches = (activeFilter === 'all' || tags.includes(activeFilter)) && (!query || text.includes(query));
      card.hidden = !matches;
      if (matches) visible++;
    });
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input', filterGames);
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => item.classList.toggle('active', item === button));
    filterGames();
  }));

  const launch = document.getElementById('launch');
  const romInput = document.getElementById('rom');
  const systemInput = document.getElementById('system');
  const status = document.getElementById('playerStatus');
  const game = document.getElementById('game');
  let romUrl = null;
  let loaderStarted = false;

  launch.addEventListener('click', () => {
    const file = romInput.files && romInput.files[0];
    if (!file) {
      status.textContent = 'Primero selecciona un archivo de juego.';
      romInput.focus();
      return;
    }
    if (loaderStarted) {
      status.textContent = 'Para cargar otro juego, actualiza la página y vuelve a elegir el archivo.';
      return;
    }
    const supported = ['nes','snes','gb','gba','segaMD'];
    const core = systemInput.value;
    if (!supported.includes(core)) {
      status.textContent = 'Ese sistema no está disponible en este reproductor.';
      return;
    }
    loaderStarted = true;
    launch.disabled = true;
    systemInput.disabled = true;
    romInput.disabled = true;
    status.textContent = 'Preparando el emulador… la primera carga puede tardar un poco.';
    game.innerHTML = '';
    romUrl = URL.createObjectURL(file);

    window.EJS_player = '#game';
    window.EJS_core = core;
    window.EJS_gameUrl = romUrl;
    window.EJS_gameName = file.name.replace(/\.[^.]+$/, '');
    window.EJS_pathtodata = 'https://cdn.emulatorjs.org/stable/data/';
    window.EJS_language = 'es-ES';
    window.EJS_color = '#b64e3d';
    window.EJS_startOnLoaded = true;
    window.EJS_gameID = Math.floor(Math.random() * 900000) + 100000;

    const loader = document.createElement('script');
    loader.src = window.EJS_pathtodata + 'loader.js';
    loader.async = true;
    loader.onload = () => { status.textContent = 'Motor cargado. Si el juego no arranca, comprueba el sistema y el formato del archivo.'; };
    loader.onerror = () => {
      status.textContent = 'No se pudo cargar EmulatorJS. Comprueba tu conexión y vuelve a intentarlo actualizando la página.';
      launch.disabled = false;
      loaderStarted = false;
    };
    document.body.appendChild(loader);
  });
})();