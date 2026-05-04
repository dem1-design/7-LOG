document.addEventListener('DOMContentLoaded', function() {
  const splide = new Splide('#offers-carousel', {
    type   : 'loop',
    drag   : 'free',
    focus  : 'center',
    
    /* Shows 1 full image and a 'peek' of the ones next to it */
    perPage: 1, 
    padding: '20%', 
    
    gap    : '20px',
    arrows : true,
    pagination: true,
    autoScroll: {
      speed: 0.8,
      pauseOnHover: true,
    },
    breakpoints: {
      /* When the phone is upright (portrait) */
      610: {
        padding: '10%',
        perPage: 1,
      }
    }
  });

  splide.mount( window.splide.Extensions );
});