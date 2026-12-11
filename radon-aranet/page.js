(function(){
  var b=[].slice.call(document.querySelectorAll('.tabs .btn'));
  function show(id,push){
    b.forEach(function(x){var on=x.id==='t-'+id; x.setAttribute('aria-selected',on?'true':'false');
      document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on',on);});
    if(push) history.replaceState(null,'','#'+id);
  }
  b.forEach(function(x){x.addEventListener('click',function(){show(x.id.slice(2),true);});});
  [].slice.call(document.querySelectorAll('.tabpanel table')).forEach(function(t){
    var hs=t.querySelectorAll('thead th'), rows=t.querySelectorAll('tbody tr');
    [].forEach.call(hs,function(th,i){
      var all=rows.length>0; [].forEach.call(rows,function(r){var c=r.cells[i]; if(!c||!c.classList.contains('num')) all=false;});
      if(all) th.classList.add('num');
    });
  });
  var h=location.hash.slice(1); if(h&&document.getElementById('t-'+h)) show(h,false);
})();
