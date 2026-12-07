(() => {
 const search=document.getElementById('search'), cards=[...document.querySelectorAll('.game')], filters=[...document.querySelectorAll('.filter')], empty=document.getElementById('empty');
 let active='all';
 function update(){const q=search.value.trim().toLocaleLowerCase();let shown=0;cards.forEach(card=>{const tags=card.dataset.tags||'', words=(card.dataset.search||'')+' '+card.innerText;const ok=(active==='all'||tags.split(' ').includes(active))&&(!q||words.toLocaleLowerCase().includes(q));card.hidden=!ok;if(ok)shown++});empty.style.display=shown?'none':'block'}
 search.addEventListener('input',update);filters.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;filters.forEach(b=>b.classList.toggle('active',b===btn));update()}));
})();