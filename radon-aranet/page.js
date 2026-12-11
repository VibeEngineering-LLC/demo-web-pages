(function(){
  var b=[].slice.call(document.querySelectorAll('.tabs .btn'));
  function show(id,push){
    b.forEach(function(x){var on=x.id==='t-'+id; x.setAttribute('aria-selected',on?'true':'false');
      document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on',on);});
    if(push) history.replaceState(null,'','#'+id);
  }
  b.forEach(function(x){x.addEventListener('click',function(){show(x.id.slice(2),true);});});
  var h=location.hash.slice(1); if(h&&document.getElementById('t-'+h)) show(h,false);
})();
