  const KEY = "cookieConsent";

  function setConsent(v){
    document.cookie = KEY+"="+v+";max-age=2592000;path=/";
    document.getElementById("cookie").style.display="none";
  }

  function hasConsent(){
    return document.cookie.includes(KEY+"=");
  }

  if(!hasConsent()){
    document.getElementById("cookie").style.display="block";
  }