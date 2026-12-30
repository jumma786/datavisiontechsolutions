// Export quote form (scrap-tyres.html). The enquiry goes to the address in the form's action attribute.
(function(){
  var form=document.getElementById('quote-form');if(!form)return;
  var TERMS={"EXW": {"name": "Ex Works", "sea": false, "freight": "Buyer", "ins": "No obligation on either party", "exp": "Buyer", "imp": "Buyer", "risk": "Goods placed at the buyer's disposal, not loaded"}, "FCA": {"name": "Free Carrier", "sea": false, "freight": "Buyer", "ins": "No obligation on either party", "exp": "Seller", "imp": "Buyer", "risk": "Loaded on the buyer's transport at the seller's premises, or handed to the buyer's carrier at another named place"}, "CPT": {"name": "Carriage Paid To", "sea": false, "freight": "Seller", "ins": "No obligation on either party", "exp": "Seller", "imp": "Buyer", "risk": "Handed to the first carrier"}, "CIP": {"name": "Carriage and Insurance Paid To", "sea": false, "freight": "Seller", "ins": "Seller, Institute Cargo Clauses (A)", "exp": "Seller", "imp": "Buyer", "risk": "Handed to the first carrier"}, "DAP": {"name": "Delivered at Place", "sea": false, "freight": "Seller", "ins": "No obligation on either party. Seller carries the transit risk", "exp": "Seller", "imp": "Buyer", "risk": "At the named place, ready for unloading"}, "DPU": {"name": "Delivered at Place Unloaded", "sea": false, "freight": "Seller", "ins": "No obligation on either party. Seller carries the transit risk", "exp": "Seller", "imp": "Buyer", "risk": "At the named place, once unloaded"}, "DDP": {"name": "Delivered Duty Paid", "sea": false, "freight": "Seller", "ins": "No obligation on either party. Seller carries the transit risk", "exp": "Seller", "imp": "Seller, including duties", "risk": "At the named place, ready for unloading"}, "FAS": {"name": "Free Alongside Ship", "sea": true, "freight": "Buyer", "ins": "No obligation on either party", "exp": "Seller", "imp": "Buyer", "risk": "Placed alongside the ship at the loading port"}, "FOB": {"name": "Free On Board", "sea": true, "freight": "Buyer", "ins": "No obligation on either party", "exp": "Seller", "imp": "Buyer", "risk": "On board the ship at the loading port"}, "CFR": {"name": "Cost and Freight", "sea": true, "freight": "Seller", "ins": "No obligation on either party", "exp": "Seller", "imp": "Buyer", "risk": "On board the ship at the loading port"}, "CIF": {"name": "Cost, Insurance and Freight", "sea": true, "freight": "Seller", "ins": "Seller, minimum Institute Cargo Clauses (C)", "exp": "Seller", "imp": "Buyer", "risk": "On board the ship at the loading port"}};
  var $=function(id){return document.getElementById(id);};
  var grade=$('qe-grade'),term=$('qe-term'),origin=$('qe-origin'),dest=$('qe-dest'),pack=$('qe-pack'),qty=$('qe-qty'),use=$('qe-use'),box=$('qe-summary'),status=$('qe-status'),btn=$('qe-submit');
  var CUSTOM=[[grade,'Other','qe-grade-custom'],[term,'CUSTOM','qe-term-custom'],[origin,'Other','qe-origin-custom'],[dest,'Other','qe-dest-custom'],[pack,'Custom','qe-pack-custom'],[$('qe-pay'),'Custom','qe-pay-custom']];
  form.noValidate=true;
  function opt(s){return s.options[s.selectedIndex]||{dataset:{}};}
  function show(el,on){el.hidden=!on;el.querySelectorAll('input,select').forEach(function(i){i.disabled=!on;});}
  function val(s,other,id){return s.value===other?$(id).value.trim():s.value;}
  function isTyre(){return opt(grade).dataset.kind==='tyre';}
  function toIndia(){return opt(dest).dataset.region==='india'||(dest.value==='Other'&&/india/i.test($('qe-dest-custom').value));}
  function bulk(){return pack.value.indexOf('Breakbulk')===0||pack.value==='Custom';}
  function blocker(){
    if(isTyre()&&toIndia()&&use.value.indexOf('Pyrolysis')===0)return 'India prohibits importing waste tyres for pyrolysis, so we cannot quote for this use.';
    if(isTyre()&&origin.value.indexOf('Nagaur')===0)return 'RA Recycle Service handles metal scrap only. Choose a UK origin for tyres.';
    return '';
  }
  function tonnage(){
    var n=parseInt(qty.value,10);if(!pack.value||!(n>0))return '';
    if(bulk())return n+' MT, as entered';
    var mt=opt(grade).dataset.mt;
    if(mt&&pack.value==='40ft HC'){var p=mt.split('-');return 'about '+n*p[0]+'–'+n*p[1]+' MT';}
    return 'confirmed in your quote';
  }
  function namedTerm(){
    var t=term.value;if(!t)return '';
    if(t==='CUSTOM')return $('qe-term-custom').value.trim();
    var place=/^[EF]/.test(t)?val(origin,'Other','qe-origin-custom'):val(dest,'Other','qe-dest-custom');
    return place?t+' '+place+', Incoterms® 2020':'';
  }
  function warnings(){
    var w=[],t=TERMS[term.value],b=blocker();if(b)w.push(b);
    if(t&&t.sea){
      var o=/^F/.test(term.value)?origin:dest,p=opt(o).dataset.port;
      if(o.value&&o.value!=='Other'&&p!=='1')w.push(term.value+' needs a named port. '+(o===origin?'Choose a port, or use FCA.':'Choose a port, or use '+(term.value==='CIF'?'CIP':'CPT')+'.'));
      if(pack.value&&!bulk())w.push('For containers, '+({FAS:'FCA',FOB:'FCA',CFR:'CPT',CIF:'CIP'})[term.value]+' usually fits better than '+term.value+'. We can quote either.');
    }
    if(isTyre()&&toIndia()&&term.value==='EXW')w.push('EXW leaves UK export clearance to the buyer, which rarely suits waste tyres. FCA is usually better.');
    if(isTyre()&&toIndia()&&term.value==='DDP')w.push('DDP makes the seller clear Indian customs, but the import permission belongs to the recycler. DAP is usually better.');
    if(isTyre()&&dest.value&&!toIndia())w.push('Waste tyre rules differ by country. We will confirm what your destination allows before quoting.');
    return w;
  }
  function add(parent,tag,text,cls){var x=document.createElement(tag);x.textContent=text;if(cls)x.className=cls;parent.appendChild(x);return x;}
  function row(dl,k,v){add(dl,'dt',k);add(dl,'dd',v);}
  function update(){
    CUSTOM.forEach(function(c){show(form.querySelector('[data-custom="'+c[2]+'"]'),c[0].value===c[1]);});
    show(form.querySelector('[data-tyre-india]'),isTyre()&&toIndia());
    $('qe-qty-label').textContent=bulk()?'Quantity (MT)':'Quantity (containers)';
    var t=TERMS[term.value],nt=namedTerm(),mt=tonnage(),w=warnings();
    $('qe-named').value=nt;$('qe-tonnage').value=mt;
    box.textContent='';box.hidden=!(term.value||(grade.value&&mt)||w.length);
    if(!box.hidden){
      add(box,'h3',nt||(t?term.value+' – '+t.name:'Your enquiry'));
      var dl=add(box,'dl','');
      if(grade.value&&mt)row(dl,bulk()?'Quantity':'Indicative estimate',mt);
      if(t){row(dl,'Main freight',t.freight);row(dl,'Cargo insurance',t.ins);row(dl,'Export clearance',t.exp);row(dl,'Import clearance and duties',t.imp);row(dl,'Risk passes to buyer',t.risk);}
      else if(term.value==='CUSTOM')row(dl,'Responsibilities','We will confirm freight, insurance, customs and risk in writing.');
      w.forEach(function(x){add(box,'p',x,'qe-warn');});
    }
    var L=['Hello, I would like an export quote.','Grade: '+val(grade,'Other','qe-grade-custom'),'Term: '+(nt||term.value),'Origin: '+val(origin,'Other','qe-origin-custom'),'Destination: '+val(dest,'Other','qe-dest-custom'),'Quantity: '+qty.value+(bulk()?' MT':' x '+pack.value)];
    if(isTyre()&&toIndia())L.push('End use: '+use.value,'Import permissions: '+$('qe-permits').value);
    $('qe-wa').href='https://wa.me/447442001088?text='+encodeURIComponent(L.join('\n'));
  }
  function check(i){
    var m='',v=i.value.trim(),need=i.required||/-custom$/.test(i.id)||i===use;
    if(i.disabled)m='';
    else if(need&&!v)m=i.tagName==='SELECT'?'Choose an option.':'Fill in this field.';
    else if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Enter a valid email address.';
    else if(i.type==='tel'&&!/^\+?[\d\s()-]{8,20}$/.test(v))m='Enter a phone number with its country code.';
    else if(i===qty&&!/^[1-9]\d*$/.test(v))m='Enter a whole number of 1 or more.';
    else if((i===use||i===origin)&&blocker()&&(i===use)===(use.value.indexOf('Pyrolysis')===0&&!use.disabled))m=blocker();
    var s=$(i.id+'-err');if(s)s.textContent=m;
    if(m){i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',i.id+'-err');}else{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');}
    return !m;
  }
  var fields=[].slice.call(form.querySelectorAll('.form-field input,.form-field select,.form-field textarea'));
  form.addEventListener('input',function(ev){update();if(ev.target.getAttribute('aria-invalid'))check(ev.target);});
  form.addEventListener('change',function(ev){update();if(fields.indexOf(ev.target)>-1&&ev.target.value)check(ev.target);});
  function say(text,kind){status.textContent=text;status.className='qe-status '+kind;}
  form.addEventListener('submit',function(ev){
    ev.preventDefault();update();
    var bad=fields.filter(function(i){return !check(i);});
    if(bad.length){say('Please check the marked fields.','bad');bad[0].focus();return;}
    var label=btn.innerHTML;btn.disabled=true;btn.textContent='Sending…';say('','');
    fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}}).then(function(r){
      if(!r.ok)throw new Error(r.status);
      form.reset();update();say('Thank you. We have your enquiry and will reply by email or WhatsApp.','good');status.focus();
    }).catch(function(){say('Your enquiry was not sent. Please try again, or use the WhatsApp link below.','bad');}).then(function(){btn.disabled=false;btn.innerHTML=label;});
  });
  // Grade buttons in the grades table fill in this form
  document.addEventListener('click',function(ev){
    var b=ev.target.closest&&ev.target.closest('[data-quote-grade]');if(!b)return;
    grade.value=b.getAttribute('data-quote-grade');update();$('india-quote').scrollIntoView();grade.focus({preventScroll:true});
  });
  update();
})();
