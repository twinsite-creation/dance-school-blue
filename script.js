(function(){
  "use strict";

  /* Header scroll state */
  var header = document.getElementById('siteHeader');
  function onScroll(){
    if(window.scrollY > 40){ header.classList.add('is-scrolled'); }
    else{ header.classList.remove('is-scrolled'); }
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* Mobile menu */
  var burger = document.getElementById('burgerBtn');
  var menu = document.getElementById('mobileMenu');
  var body = document.body;
  function openMenu(){
    menu.classList.add('is-open'); burger.classList.add('is-open');
    burger.setAttribute('aria-expanded','true'); body.classList.add('menu-locked');
  }
  function closeMenu(){
    menu.classList.remove('is-open'); burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded','false'); body.classList.remove('menu-locked');
  }
  burger.addEventListener('click', function(){
    menu.classList.contains('is-open') ? closeMenu() : openMenu();
  });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
  });

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function(){
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach(function(openItem){
        if(openItem !== item){
          openItem.classList.remove('is-open');
          openItem.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if(isOpen){
        item.classList.remove('is-open'); a.style.maxHeight = null;
      } else {
        item.classList.add('is-open'); a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold:0.12, rootMargin:'0px 0px -40px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }
})();
