/**
 * Module: module_850300
 * Original ID: 850300
 */

(e, t, n) => {

    "use strict";
    var r = n(436476),
    a = n(391564),
    i = n(289929);
    e.exports = function(e) {

        ! function(e, t) {

            function n(e) {

                return e.getBoundingClientRect()
            }
        var r = function(e) {

            e.stopPropagation()
        };
    t.event.bind(t.scrollbarY, "click", r),
    t.event.bind(t.scrollbarYRail, "click", (function(r) {

        var s = r.pageY - window.pageYOffset - n(t.scrollbarYRail).top > t.scrollbarYTop ? 1 : -1;
        i(e, "top", e.scrollTop + s * t.containerHeight), a(e), r.stopPropagation()
    })),
t.event.bind(t.scrollbarX, "click", r),
t.event.bind(t.scrollbarXRail, "click", (function(r) {

    var s = r.pageX - window.pageXOffset - n(t.scrollbarXRail).left > t.scrollbarXLeft ? 1 : -1;
    i(e, "left", e.scrollLeft + s * t.containerWidth), a(e), r.stopPropagation()
}))
}(e, r.get(e))
}
}
