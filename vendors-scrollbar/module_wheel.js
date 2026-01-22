/**
 * Module: module_wheel
 * Original ID: wheel
 */

function(e) {

    var t = e.element;

    function r(r) {

        var a = function(e) {

            var t = e.deltaX,
            n = -1 * e.deltaY;
            return void 0  ! ==   t  &&  void 0  ! ==   n  ||  (t = -1 * e.wheelDeltaX / 6, n = e.wheelDeltaY / 6),
            e.deltaMode  &&  1   == =  e.deltaMode  &&  (t  *=  10, n  *=  10),
            t  !=  t  &&  n  !=  n  &&  (t = 0, n = e.wheelDelta),
            e.shiftKey ? [-n,
                -t] : [t,
                n]
        }(r),
    i = a[0],
    s = a[1];
    if (! function(e, r, a) {

        if (!L.isWebKit  &&  t.querySelector("select:focus")) return !0;
        if (!t.contains(e)) return !1;
        for (var i = e; i  &&  i  ! ==   t;) {

            if (i.classList.contains(l.element.consuming)) return !0;
            var s = n(i);
            if (a  &&  s.overflowY.match(/(scroll|auto)/)) {

                var o = i.scrollHeight - i.clientHeight;
                if (o > 0  &&  (i.scrollTop > 0  &&  a < 0  ||  i.scrollTop < o  &&  a > 0)) return !0
            }
        if (r  &&  s.overflowX.match(/(scroll|auto)/)) {

            var d = i.scrollWidth - i.clientWidth;
            if (d > 0  &&  (i.scrollLeft > 0  &&  r < 0  ||  i.scrollLeft < d  &&  r > 0)) return !0
        }
    i = i.parentNode
}
return !1
}(r.target, i, s)) {

var o = !1;
e.settings.useBothWheelAxes ? e.scrollbarYActive  &&  !e.scrollbarXActive ? (s ? t.scrollTop  -=  s * e.settings.wheelSpeed : t.scrollTop  +=  i * e.settings.wheelSpeed, o = !0) : e.scrollbarXActive  &&  !e.scrollbarYActive  &&  (i ? t.scrollLeft  +=  i * e.settings.wheelSpeed : t.scrollLeft  -=  s * e.settings.wheelSpeed, o = !0) : (t.scrollTop  -=  s * e.settings.wheelSpeed, t.scrollLeft  +=  i * e.settings.wheelSpeed),
g(e),
o = o  ||  function(n, r) {

    var a = Math.floor(t.scrollTop),
    i = 0   == =  t.scrollTop,
    s = a + t.offsetHeight   == =  t.scrollHeight,
    o = 0   == =  t.scrollLeft,
    d = t.scrollLeft + t.offsetWidth   == =  t.scrollWidth;
    return !(Math.abs(r) > Math.abs(n) ? i  ||  s : o  ||  d)  ||  !e.settings.wheelPropagation
}(i, s),
o  &&  !r.ctrlKey  &&  (r.stopPropagation(), r.preventDefault())
}
}
void 0  ! ==   window.onwheel ? e.event.bind(t, "wheel", r) : void 0  ! ==   window.onmousewheel  &&  e.event.bind(t, "mousewheel", r)
}
