new Swiper(".rv-swiper", {
  slidesPerView: 4,
  spaceBetween: 20,
  loop: true,               
  autoplay: {
    delay: 2500,            
    disableOnInteraction: false,
  },
  speed: 800,              
  breakpoints: {
    0: {
      slidesPerView: 1.2,
    },
    576: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});
new Swiper(".product-swiper", {
 slidesPerView: 4,
  loop: true,
  spaceBetween: 20,
  speed: 2500,
  autoplay: {
    delay: 0,             
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1.2,
    },
    576: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});


  const swiper = new Swiper(".testimonial-swiper", {
    loop: true,
    spaceBetween: 20,
    speed: 3000,
    autoplay: {
      delay: 0, 
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1.2,
      },
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
    },
  });

 const giftSwiper = new Swiper(".gift-swiper", {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 3,       // Default visible slides
  freeMode: true,          // Enables smooth continuous scrolling
  speed: 4000,             // Adjust speed for smoothness
  autoplay: {
    delay: 0,              // No delay, continuous movement
    disableOnInteraction: false,
    pauseOnMouseEnter: true, // Stops on hover
  },
  loopedSlides: 3,         // Match number of slides to prevent blank gaps
  breakpoints: {
    0: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
