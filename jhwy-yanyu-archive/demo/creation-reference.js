/* Atlas-backed reconstruction of the verified default male / hair page only.
   UI slices remain separate real controls; no flattened screenshot click map. */
(function(){
const stage=document.querySelector('#creation-stage');
const atlas=document.createElement('div');atlas.className='reference-atlas';atlas.setAttribute('aria-hidden','true');
atlas.innerHTML='<div class="frame-art"></div><div class="red-top"></div><div class="red-bottom"></div><div class="red-left"></div><div class="red-right"></div><div class="logo-cover"></div>';
stage.prepend(atlas);
window.syncCreationReference=function(s){stage.classList.toggle('reference-default',s.step===0&&s.sex===0&&s.tab===0&&s.looks[0].every(n=>n===1));};
})();
