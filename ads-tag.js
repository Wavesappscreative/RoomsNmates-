(function(){
  var ID='AW-18492876283',SIGNUP=ID+'/BbcxCO2Czc8dEPvLi_JE',SUB=ID+'/OIGqCPCCzc8dEPvLi_JE';
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
  gtag('js',new Date());
  gtag('config',ID,{allow_ad_personalization_signals:false});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  window.rnmTrack=function(kind){
    try{
      if(kind==='signup')gtag('event','conversion',{send_to:SIGNUP});
      if(kind==='subscribe')gtag('event','conversion',{send_to:SUB,value:7.99,currency:'USD'});
    }catch(e){}
  };
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('billing')==='success'&&!localStorage.getItem('rnm_sub_tracked_'+(q.get('cs')||'x'))){
      localStorage.setItem('rnm_sub_tracked_x','1');window.rnmTrack('subscribe');
    }
  }catch(e){}
})();
