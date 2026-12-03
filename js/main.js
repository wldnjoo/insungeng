$(document).ready(function () {



  var vswiper = new Swiper('#visual_wrap', {
    mousewheel: false, // 외부 풀페이지에 간섭 안하도록
    effect: 'fade',
    spaceBetween: 0,
    centeredSlides: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
    },
    loop: false,
    speed: 500,


    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    scrollbar: {
      el: ".swiper-btn .btn_wrap .swiper-scrollbar",
      hide: true,
    },

  });



});



var dep1;
var dep2;

jQuery(function ($) {

  /* *********************** PC NAV ************************ */
  var $openMenu = $(".cm-top-menu");

  $openMenu.find(".snb").each(function () {
    $(this).find(".over").click(function () {
      $(this).toggleClass("open");
      $(this).siblings(".snb_con").toggle();

      return false;
    });
    // 2depth ON
    if ($(this).is(".snb1")) {
      $(this).find(".snb_con").find("li").eq(dep1 - 1).addClass("on");
    } else {
      $(this).find(".snb_con").find("li").eq(dep2 - 1).addClass("on");
    }
  });

  $(".snb").mouseleave(function () {
    if ($(this).find(".snb_con").css("display") == "block") {
      $(this).find(".over").removeClass("open");
      $(this).find(".snb_con").hide();
    }
  });
});
