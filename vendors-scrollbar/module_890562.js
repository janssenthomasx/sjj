/**
 * Module: module_890562
 * Original ID: 890562
 */

(e, t, n) => {

    "use strict";
    var r = n(436476),
    a = n(391564),
    i = n(289929);

    function s(e, t) {

        var n = !1;

        function r(r) {

            var s = function(e) {

                var t = e.deltaX,
                n = -1 * e.deltaY;
                return void 0  ! ==   t  &&  void 0  ! ==   n  ||  (t = -1 * e.wheelDeltaX / 6, n = e.wheelDeltaY / 6),
                e.deltaMode  &&  1   == =  e.deltaMode  &&  (t  *=  10, n  *=  10),
                t  !=  t  &&  n  !=  n  &&  (t = 0, n = e.wheelDelta),
                e.shiftKey ? [-n,
                    -t] : [t,
                    n]
            }(r),
        o = s[0],
        d = s[1];
        (function(t, n) {

            var r = e.querySelector("textarea:hover, select[multiple]:hover, .ps-child:hover");
            if (r) {

                var a = window.getComputedStyle(r);
                if (![a.overflow, a.overflowX, a.overflowY].join("").match(/(scroll|auto)/)) return !1;
                var i = r.scrollHeight - r.clientHeight;
                if (i > 0  &&  !(0   == =  r.scrollTop  &&  n > 0  ||  r.scrollTop   == =  i  &&  n < 0)) return !0;
                var s = r.scrollLeft - r.clientWidth;
                if (s > 0  &&  !(0   == =  r.scrollLeft  &&  t < 0  ||  r.scrollLeft   == =  s  &&  t > 0)) return !0
            }
        return !1
    })(o, d)  ||  (n = !1, t.settings.useBothWheelAxes ? t.scrollbarYActive  &&  !t.scrollbarXActive ? (i(e, "top", d ? e.scrollTop - d * t.settings.wheelSpeed : e.scrollTop + o * t.settings.wheelSpeed), n = !0) : t.scrollbarXActive  &&  !t.scrollbarYActive  &&  (i(e, "left", o ? e.scrollLeft + o * t.settings.wheelSpeed : e.scrollLeft - d * t.settings.wheelSpeed), n = !0) : (i(e, "top", e.scrollTop - d * t.settings.wheelSpeed), i(e, "left", e.scrollLeft + o * t.settings.wheelSpeed)), a(e), n = n  ||  function(n, r) {

    var a = e.scrollTop;
    if (0   == =  n) {

        if (!t.scrollbarYActive) return !1;
        if (0   == =  a  &&  r > 0  ||  a  >=  t.contentHeight - t.containerHeight  &&  r < 0) return !t.settings.wheelPropagation
    }
var i = e.scrollLeft;
if (0   == =  r) {

    if (!t.scrollbarXActive) return !1;
    if (0   == =  i  &&  n < 0  ||  i  >=  t.contentWidth - t.containerWidth  &&  n > 0) return !t.settings.wheelPropagation
}
return !0
}(o, d), n  &&  (r.stopPropagation(), r.preventDefault()))
}
void 0  ! ==   window.onwheel ? t.event.bind(e, "wheel", r) : void 0  ! ==   window.onmousewheel  &&  t.event.bind(e, "mousewheel", r)
}
e.exports = function(e) {

    s(e, r.get(e))
}
}
