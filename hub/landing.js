/* Trailer language toggle, shared by / and /he/. The page sets the first source. */
(function(){
  var video=document.getElementById('trailer-video');
  var sources={
    en:{src:'/assets/storytraileren.mp4',poster:'/assets/storytraileren-poster.jpg'},
    he:{src:'/assets/storytrailerhe.mp4',poster:'/assets/storytrailerhe-poster.jpg'}
  };
  var buttons=document.querySelectorAll('.lang button');
  buttons.forEach(function(button){
    button.addEventListener('click',function(){
      var s=sources[button.dataset.lang];
      if(video.getAttribute('src')===s.src){return;}
      var wasPlaying=!video.paused;
      video.setAttribute('poster',s.poster);
      video.setAttribute('src',s.src);
      video.load();
      buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});
      if(wasPlaying){video.play().catch(function(){});}
    });
  });
})();
