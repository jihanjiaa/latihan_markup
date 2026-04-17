/*
 * Basic jQuery Slider v1.3
 * http://www.basic-slider.com
 */
;(function($) {
    $.fn.bjqs = function(options) {
        var settings = $.extend({
            'width' : 700,
            'height' : 300,
            'animation' : 'fade',
            'animationDuration' : 450,
            'centerControls' : true,
            'showControls' : true,
            'showMarkers' : true,
            'useCaptions' : true,
            'keyboardNav' : true,
            'loop' : true
        }, options);

        var $container = this,
            $slider = $container.find('ul.bjqs'),
            $slides = $slider.children('li'),
            $next, $prev, $markers;

        var setup = function() {
            $slides.addClass('bjqs-slide');
            $container.css({
                'width' : settings.width,
                'height' : settings.height,
                'position' : 'relative',
                'overflow' : 'hidden'
            });
            $slider.css({
                'width' : '100%',
                'height' : '100%',
                'display' : 'block'
            });
            $slides.css({
                'display' : 'none',
                'width' : '100%',
                'height' : '100%'
            });
            $slides.first().show();
        };

        var init = function() {
            setup();
            if (settings.showControls && $slides.length > 1) {
                $container.append('<ul class="bjqs-controls v-centered"><li class="bjqs-next"><a href="#" title="Next">Next</a></li><li class="bjqs-prev"><a href="#" title="Previous">Prev</a></li></ul>');
                $next = $container.find('.bjqs-next a');
                $prev = $container.find('.bjqs-prev a');
                $next.click(function(e) { e.preventDefault(); next(); });
                $prev.click(function(e) { e.preventDefault(); prev(); });
            }
        };

        var next = function() {
            var active = $slider.find('li.bjqs-slide:visible'),
                next = active.next('.bjqs-slide').length ? active.next('.bjqs-slide') : $slides.first();
            active.fadeOut(settings.animationDuration);
            next.fadeIn(settings.animationDuration);
        };

        var prev = function() {
            var active = $slider.find('li.bjqs-slide:visible'),
                prev = active.prev('.bjqs-slide').length ? active.prev('.bjqs-slide') : $slides.last();
            active.fadeOut(settings.animationDuration);
            prev.fadeIn(settings.animationDuration);
        };

        init();
        return this;
    };
})(jQuery);