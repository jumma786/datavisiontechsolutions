// Incoterms table filter (scrap-tyres.html). Without JavaScript, all 11 rules stay visible.
(function(){
  var bar=document.querySelector('#shipping .inco-filter'),rows=document.querySelectorAll('#shipping .inco tbody tr'),count=document.querySelector('#shipping .inco-count');
  if(!bar||!rows.length)return;
  var btns=bar.querySelectorAll('button');
  function show(f){
    var n=0;
    rows.forEach(function(r){var on=f==='all'||r.dataset.mode===f;r.hidden=!on;if(on)n++;});
    btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.filter===f);});
    if(count)count.textContent='Showing '+n+' of '+rows.length+' rules';
  }
  btns.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.filter);});});
  bar.hidden=false;show('all');
})();
