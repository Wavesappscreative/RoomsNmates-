(function(){
  var tries=0;
  function go(){
    var b=document.querySelector('[data-action="online"]');
    if(b){b.click();setTimeout(function(){document.body.classList.remove('web-boot')},120);return}
    if(++tries<40)setTimeout(go,50);else document.body.classList.remove('web-boot');
  }
  go();
})();
