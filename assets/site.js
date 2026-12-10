
(function(){
  document.querySelectorAll('.secret-g').forEach(function(link){
    link.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
      e.preventDefault();
      const href=this.href;
      this.classList.remove('g-lit');
      void this.offsetWidth;
      this.classList.add('g-lit');
      setTimeout(function(){ window.location.href=href; },620);
    });
  });
})();
