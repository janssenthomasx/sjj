/**
 * Module: module_touch
 * Original ID: touch
 */

function(e) {

    if (L.supportsTouch  ||  L.supportsIePointer) {

        var t = e.element,
        r = {

            startOffset: {
            },
        startTime: 0,
        speed: {
        },
    easingLoop: null
};
L.supportsTouch ? (e.event.bind(t, "touchstart", o), e.event.bind(t, "touchmove", d), e.event.bind(t, "touchend", u)) : L.supportsIePointer  &&  (window.PointerEvent ? (e.event.bind(t, "pointerdown", o), e.event.bind(t, "pointermove", d), e.event.bind(t, "pointerup", u)) : window.MSPointerEvent  &&  (e.event.bind(t, "MSPointerDown", o), e.event.bind(t, "MSPointerMove", d), e.event.bind(t, "MSPointerUp", u)))
}

function a(n, r) {

    t.scrollTop  -=  r,
    t.scrollLeft  -=  n,
    g(e)
}

function i(e) {

    return e.targetTouches ? e.targetTouches[0] : e
}

function s(t) {

    return t.target  ! ==   e.scrollbarX  &&  t.target  ! ==   e.scrollbarY  &&  ((!t.pointerType  ||  "pen"  ! ==   t.pointerType  ||  0  ! ==   t.buttons)  &&  (!(!t.targetTouches  ||  1  ! ==   t.targetTouches.length)  ||  !(!t.pointerType  ||  "mouse"   == =  t.pointerType  ||  t.pointerType   == =  t.MSPOINTER_TYPE_MOUSE)))
}

function o(e) {

    if (s(e)) {

        var t = i(e);
        r.startOffset.pageX = t.pageX,
        r.startOffset.pageY = t.pageY,
        r.startTime = (new Date).getTime(),
        null  ! ==   r.easingLoop  &&  clearInterval(r.easingLoop)
    }
}

function d(o) {

    if (s(o)) {

        var d = i(o),
        u = {

            pageX: d.pageX,
            pageY: d.pageY
        },
    _ = u.pageX - r.startOffset.pageX,
    c = u.pageY - r.startOffset.pageY;
    if (function(e, r, a) {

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
}(o.target, _, c)) return;
a(_, c),
r.startOffset = u;
var m = (new Date).getTime(),
h = m - r.startTime;
h > 0  &&  (r.speed.x = _ / h, r.speed.y = c / h, r.startTime = m),
function(n, r) {

    var a = Math.floor(t.scrollTop),
    i = t.scrollLeft,
    s = Math.abs(n),
    o = Math.abs(r);
    if (o > s) {

        if (r < 0  &&  a   == =  e.contentHeight - e.containerHeight  ||  r > 0  &&  0   == =  a) return 0   == =  window.scrollY  &&  r > 0  &&  L.isChrome
    } else if (s > o  &&  (n < 0  &&  i   == =  e.contentWidth - e.containerWidth  ||  n > 0  &&  0   == =  i)) return !0;
return !0
}(_, c)  &&  o.cancelable  &&  o.preventDefault()
}
}

function u() {

    e.settings.swipeEasing  &&  (clearInterval(r.easingLoop), r.easingLoop = setInterval((function() {

        e.isInitialized ? clearInterval(r.easingLoop) : r.speed.x  ||  r.speed.y ? Math.abs(r.speed.x) < .01  &&  Math.abs(r.speed.y) < .01 ? clearInterval(r.easingLoop) : (a(30 * r.speed.x, 30 * r.speed.y), r.speed.x  *=  .8, r.speed.y  *=  .8) : clearInterval(r.easingLoop)
    }), 10))
}
}
