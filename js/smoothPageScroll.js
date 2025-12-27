var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
/* http://blog.bassta.bg/2013/05/smooth-page-scrolling-with-tweenmax/ */
jQuery.noConflict();
jQuery(function($){
	
	var $window = $(window);		//Window object
	
	var scrollTime = .5;			//Scroll time
	var scrollDistance = 250;		//Distance. Use smaller value for shorter scroll and greater value for longer scroll
	
	$window.on("mousewheel DOMMouseScroll", function(event){
		
		event.preventDefault();	
										
		var delta = event.originalEvent.wheelDelta/120 || -event.originalEvent.detail/3;
		var scrollTop = $window.scrollTop();
		var finalScroll = scrollTop - parseInt(delta*scrollDistance);
			
		TweenLite.to($window, scrollTime, {
			scrollTo : { y: finalScroll, autoKill:true },
				ease: Power1.easeOut,	//For more easing functions see http://api.greensock.com/js/com/greensock/easing/package-detail.html
				autoKill: true,
				overwrite: 5
			});
	});
	
});
}
/*
     FILE ARCHIVED ON 13:31:55 Apr 16, 2024 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 08:41:00 Dec 27, 2025.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.674
  exclusion.robots: 0.054
  exclusion.robots.policy: 0.044
  esindex: 0.01
  cdx.remote: 5.326
  LoadShardBlock: 77.357 (3)
  PetaboxLoader3.datanode: 141.365 (5)
  load_resource: 300.299
  PetaboxLoader3.resolve: 221.315
  loaddict: 56.425
*/