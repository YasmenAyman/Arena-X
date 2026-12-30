AOS.init({
  offset: 120, // distance from the trigger point
  delay: 0, // values from 0 to 3000
  duration: 600, // animation duration
  easing: 'linear', 
  once: true, // whether animation should happen only once
});

$(".logos_slider").owlCarousel({
  rtl: true,
  loop: true,
  margin: 20,
  nav: false,
  dots:false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 2
    },
    480: {
      items: 2
    },
    768: {
      items: 3
    },
    992: {
      items: 4
    },
    1200: {
      items: 5
    }
  }
});

$(".tour_slider").owlCarousel({
  rtl: true,
  loop: true,
  margin: 50,
  nav: false,
  dots:false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 2
    },
    480: {
      items: 2
    },
    768: {
      items: 3
    },
    992: {
      items: 4
    }
  }
});

$(".testimonial_slider").owlCarousel({
  rtl: true,
  loop: true,
  margin: 20,
  nav: true,
  dots:false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 1
    },
    768: {
      items: 2
    },
    991: {
      items: 3
    }
  }
});
