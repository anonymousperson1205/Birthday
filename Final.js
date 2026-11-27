
(() => {
 const cards=[...document.querySelectorAll('.memory-card')], roll=document.getElementById('memoryRoll');
 document.getElementById('galleryBack').onclick=()=>roll.scrollBy({left:-roll.clientWidth*.8,behavior:'smooth'});
 document.getElementById('galleryForward').onclick=()=>roll.scrollBy({left:roll.clientWidth*.8,behavior:'smooth'});
 const viewer=document.getElementById('viewer'), img=document.getElementById('viewerImg'), caption=document.getElementById('viewerCaption');
 let current=0,focus=null;
 function show(n){current=(n+cards.length)%cards.length;img.src=cards[current].querySelector('img').src;img.alt='Birthday memory '+(current+1);caption.textContent='Memory '+(current+1)+' of '+cards.length}
 function open(n){focus=document.activeElement;show(n);viewer.hidden=false;document.getElementById('viewerClose').focus()}
 function close(){viewer.hidden=true;if(focus)focus.focus()}
 cards.forEach((c,i)=>c.addEventListener('click',()=>open(i)));
 document.getElementById('viewerClose').onclick=close;document.getElementById('viewerPrev').onclick=()=>show(current-1);document.getElementById('viewerNext').onclick=()=>show(current+1);
 viewer.addEventListener('click',e=>{if(e.target===viewer)close()});
 document.addEventListener('keydown',e=>{if(viewer.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
 document.getElementById('wishBtn').onclick=()=>{document.getElementById('lastWish').hidden=false;document.getElementById('wishBtn').textContent='Wish sent with love 💗'};
})();
