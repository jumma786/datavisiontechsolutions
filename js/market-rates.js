// Export grades table (scrap-tyres.html), read from data/market-rates.json. If loading fails, the page's own text stays.
(function(){
  var root=document.getElementById('market-rates');if(!root||!window.fetch)return;
  function el(tag,text,cls){var x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x;}
  var HEAD=['Grade','Packaging','Estimated MT per 40ft HC','Price','Usual terms','Corridors','Notes'];
  function render(d){
    var cat='All',term='';
    var bar=el('div',null,'inco-filter');bar.setAttribute('role','group');bar.setAttribute('aria-label','Filter grades');
    var btns=['All','Rubber & Tyres','Metals','India Corridors'].map(function(n){var b=el('button',n);b.type='button';b.setAttribute('aria-pressed',n===cat);b.onclick=function(){cat=n;btns.forEach(function(x){x.setAttribute('aria-pressed',x===b);});draw();};bar.appendChild(b);return b;});
    var lab=el('label','Delivery term ','rate-term'),sel=el('select');sel.appendChild(new Option('Any term',''));
    d.incoterms_2020.forEach(function(t){sel.appendChild(new Option(t.code+' – '+t.name,t.code));});
    sel.onchange=function(){term=sel.value;draw();};lab.appendChild(sel);
    var count=el('p',null,'inco-count');count.setAttribute('aria-live','polite');
    var wrap=el('div',null,'inco-wrap'),table=el('table',null,'inco'),cap=el('caption','Export grades, updated '+new Date(d.last_updated+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),'inco-cap');
    var thead=el('thead'),hr=el('tr'),tb=el('tbody');HEAD.forEach(function(h){var t=el('th',h);t.scope='col';hr.appendChild(t);});
    thead.appendChild(hr);table.append(cap,thead,tb);wrap.appendChild(table);
    function draw(){
      tb.textContent='';
      var L=d.commodities.filter(function(c){
        var inCat=cat==='All'||c.category===cat||(cat==='India Corridors'&&/India|Mundra|Nhava|Pipavav|Chennai/.test(c.corridors.join()));
        return inCat&&(!term||c.supported_terms.indexOf(term)>-1);
      });
      L.forEach(function(c){
        var r=el('tr'),h=el('th');h.scope='row';h.appendChild(el('span',c.grade));h.appendChild(el('small',c.category+'. '+c.availability_status));r.appendChild(h);
        [c.default_packaging,c.est_mt_per_40hc?'About '+c.est_mt_per_40hc.replace('-','–')+' (indicative)':'Confirmed in quote',null,c.supported_terms.length>=d.incoterms_2020.length?'All 11 rules':c.supported_terms.join(', '),c.corridors.join(', '),c.notes].forEach(function(v,i){
          var td=el('td');td.setAttribute('data-label',HEAD[i+1]);
          if(i===2){var b=el('button',c.indicative_range,'rate-btn');b.type='button';b.setAttribute('data-quote-grade',c.grade);b.setAttribute('aria-label',c.indicative_range+' for '+c.grade);td.appendChild(b);}else td.appendChild(el('span',v));
          r.appendChild(td);});
        tb.appendChild(r);});
      count.textContent=L.length?'Showing '+L.length+' of '+d.commodities.length+' grades':'No grade usually ships on this term. Send an enquiry and we will confirm.';
    }
    draw();root.textContent='';root.append(bar,lab,count,wrap);
  }
  fetch(root.dataset.src).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(render).catch(function(){});
})();
