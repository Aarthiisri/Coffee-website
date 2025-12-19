const menuOpenButton = document.querySelector("#menu-open-button");
const menuClosedButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click",() => {
    //toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

//close menu when the close button is clicked
menuClosedButton.addEventListener("click",()=> menuOpenButton.click ());

//Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grapCursor: true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
   
  //Responsive breakpoints
  breakpoints:{
    0:{
        slidesPreView:1
    },
    760:{
        slidesPreView:2
    },
    1024:{
        slidesPreView:3
    }
  }

});