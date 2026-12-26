// Menu: phone button and drop-downs
(function(){
  var menu=document.getElementById('menu'),t=document.querySelector('.nav-toggle');
  if(!menu||!t)return;
  function close(x){menu.querySelectorAll('.dd.open').forEach(function(d){if(d!==x){d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded','false');}});}
  t.addEventListener('click',function(){var o=menu.classList.toggle('open');t.setAttribute('aria-expanded',o);if(!o)close();});
  menu.querySelectorAll('.dd-btn').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var d=b.parentElement;close(d);b.setAttribute('aria-expanded',d.classList.toggle('open'));});});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');t.setAttribute('aria-expanded','false');close();});});
  document.addEventListener('click',function(e){if(!menu.contains(e.target))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
