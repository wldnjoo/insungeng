$(function(){
    var hide_menu = false;
    var mouse_event = false;
    var oldX = oldY = 0;

    $(document).mousemove(function(e) {
        if(oldX == 0) {
            oldX = e.pageX;
            oldY = e.pageY;
        }

        if(oldX != e.pageX || oldY != e.pageY) {
            mouse_event = true;
        }
    });

    // 주메뉴
    var $gnb = $(".gnb_1dli > a");
    $gnb.mouseover(function() {
        if(mouse_event) {
            $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
            $(this).parent().addClass("gnb_1dli_over gnb_1dli_on");
            hide_menu = false;
        }
    });

    $gnb.mouseout(function() {
        hide_menu = true;
    });

    $(".gnb_2dli").mouseover(function() {
        hide_menu = false;
    });

    $(".gnb_2dli").mouseout(function() {
        hide_menu = true;
    });

    $gnb.focusin(function() {
        $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
        $(this).parent().addClass("gnb_1dli_over gnb_1dli_on");
        hide_menu = false;
    });

    $gnb.focusout(function() {
        hide_menu = true;
    });

    $(".gnb_2da").focusin(function() {
        $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
        var $gnb_li = $(this).closest(".gnb_1dli").addClass("gnb_1dli_over gnb_1dli_on");
        hide_menu = false;
    });

    $(".gnb_2da").focusout(function() {
        hide_menu = true;
    });

    $('#gnb_1dul>li').bind('mouseleave',function(){
        submenu_hide();
    });

    $(document).bind('click focusin',function(){
        if(hide_menu) {
            submenu_hide();
        }
    });
});

function submenu_hide() {
    $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
}



$(function(){
	if(typeof($navi) != 'undefined') {
		//왼쪽메뉴, 모바일메뉴
		var page   = $navi.split("_");
		var depth1 = page[0] - 1;
		var depth2 = page[1] - 1;
				
		var sub1   = depth1 + 1;
		var sub2   = depth2 + 1;
		
		var mGnbD1   = $('.total_m > ul > li:eq(' + depth1 + ')');
		var mGnbD2   = $('.total_m > ul > li:eq(' + depth1 + ') > ul > li:eq(' + depth2 + ')');
			
		if (page[1] != 0) {
			mGnbD1.addClass('open');
			mGnbD2.addClass('open');
		}
	}


	$('.total_m > ul > li.open > ul').css('display','block');
	$('.total_m > ul > li > ul > li.open > ul').css('display','block');
	$('.total_m > ul > li > ul > li > ul > li.open > ul').css('display','block');

	/* 모바일메뉴 */
	$('.total_m li.has-sub>button').on('click', function(){
		//$(this).removeAttr('href');
		var element = $(this).parent('li');
		if (element.hasClass('open')) {
			element.removeClass('open');
			element.find('li').removeClass('open');
			element.find('ul').slideUp('fast');
		}
		else {
			element.addClass('open');
			element.children('ul').slideDown('fast');
			element.siblings('li').children('ul').slideUp('fast');
			element.siblings('li').removeClass('open');
			element.siblings('li').find('li').removeClass('open');
			element.siblings('li').find('ul').slideUp('fast');
		}
		return false;
	});

	
	
	//모바일 좌측에서 우측으로 이동
	$(".btnMenu").click(function(){
		$(".fix_bg").show();
		$("#total_m_lay").stop().animate( { right: "0" }, 200, 'easeOutExpo' );
		$("#wrapper").addClass("wra_box");
		$("#total_m_lay").after('<button type="button" class="btnMenuClose"><span></span><span></span><span></span></button>').show();
		$(".fix_bg, .btnMenuClose").click(function(){
			$(".btnMenuClose").remove();
			$("#total_m_lay").stop().animate( { right: "-100%" }, 100, 'easeOutExpo' );
			$("#wrapper").removeClass("wra_box");
			$(".fix_bg").hide();
			return false;
		});
		return false;
	});




//탭메뉴
    $(".tab_content").hide();
    $(".tab_content:first").show();
    $("ul.tabs li").click(function () {
        $("ul.tabs li").removeClass("on");
        $(this).addClass("on");
        $(".tab_content").hide();

        var activeTab = $(this).attr("rel");
        $("#" + activeTab).show();
    });


//관련사이트
$('#site_sel1').on('click',function(){					
		 $('#site_list1').toggle();
		 return false;	 
	});	

$('#site_sel2').on('click',function(){					
		 $('#site_list2').toggle();
		 return false;	 
	});		
$('#site_sel3').on('click',function(){					
		 $('#site_list3').toggle();
		 return false;	 
	});		
});


// 페이지 이동
function goPage(targ,selObj,restore){
window.open(selObj.options[selObj.selectedIndex].value);
if (restore) selObj.selectedIndex=0;
}




//모바일 좌측메뉴

var dep1;
var dep2;

jQuery(function($){
	/* *********************** PC NAV ************************ */
	var $openMenu = $(".cm-top-menu");

	$openMenu.find(".snb").each(function  () {
		$(this).find(".over").click(function  () {
			$(this).toggleClass("open");
			$(this).siblings(".snb_con").toggle();

			return false;
		});
		// 2depth ON
		if ( $(this).is(".snb1") ) {
			$(this).find(".snb_con").find("li").eq(dep1-1).addClass("on");
		}else {
			$(this).find(".snb_con").find("li").eq(dep2-1).addClass("on");
		}
	});

	$(".snb").mouseleave(function  () {
		if ( $(this).find(".snb_con").css("display") == "block" ) {
			$(this).find(".over").removeClass("open");
			$(this).find(".snb_con").hide();
		}
	});

});


