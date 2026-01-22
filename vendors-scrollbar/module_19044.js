/**
 * Module: module_19044
 * Original ID: 19044
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(436476),
    i = n(391564),
    s = n(289929);

    function o(e, t, n, r) {

        function o(t, n) {

            s(e, "top", e.scrollTop - n),
            s(e, "left", e.scrollLeft - t),
            i(e)
        }
    var d = {
    },
l = 0,
u = {
},
_ = null,
c = !1,
m = !1;

function h() {

    c = !0
}

function f() {

    c = !1
}

function p(e) {

    return e.targetTouches ? e.targetTouches[0] : e
}

function y(e) {

    return (!e.pointerType  ||  "pen"  ! ==   e.pointerType  ||  0  ! ==   e.buttons)  &&  (!(!e.targetTouches  ||  1  ! ==   e.targetTouches.length)  ||  !(!e.pointerType  ||  "mouse"   == =  e.pointerType  ||  e.pointerType   == =  e.MSPOINTER_TYPE_MOUSE))
}

function M(e) {

    if (y(e)) {

        m = !0;
        var t = p(e);
        d.pageX = t.pageX,
        d.pageY = t.pageY,
        l = (new Date).getTime(),
        null  ! ==   _  &&  clearInterval(_),
        e.stopPropagation()
    }
}

function L(n) {

    if (!m  &&  t.settings.swipePropagation  &&  M(n), !c  &&  m  &&  y(n)) {

        var r = p(n),
        a = {

            pageX: r.pageX,
            pageY: r.pageY
        },
    i = a.pageX - d.pageX,
    s = a.pageY - d.pageY;
    o(i, s),
    d = a;
    var _ = (new Date).getTime(),
    h = _ - l;
    h > 0  &&  (u.x = i / h, u.y = s / h, l = _),
    function(n, r) {

        var a = e.scrollTop,
        i = e.scrollLeft,
        s = Math.abs(n),
        o = Math.abs(r);
        if (o > s) {

            if (r < 0  &&  a   == =  t.contentHeight - t.containerHeight  ||  r > 0  &&  0   == =  a) return !t.settings.swipePropagation
        } else if (s > o  &&  (n < 0  &&  i   == =  t.contentWidth - t.containerWidth  ||  n > 0  &&  0   == =  i)) return !t.settings.swipePropagation;
    return !0
}(i, s)  &&  (n.stopPropagation(), n.preventDefault())
}
}

function g() {

    !c  &&  m  &&  (m = !1, t.settings.swipeEasing  &&  (clearInterval(_), _ = setInterval((function() {

        a.get(e)  &&  (u.x  ||  u.y) ? Math.abs(u.x) < .01  &&  Math.abs(u.y) < .01 ? clearInterval(_) : (o(30 * u.x, 30 * u.y), u.x  *=  .8, u.y  *=  .8) : clearInterval(_)
    }), 10)))
}
n ? (t.event.bind(window, "touchstart", h), t.event.bind(window, "touchend", f), t.event.bind(e, "touchstart", M), t.event.bind(e, "touchmove", L), t.event.bind(e, "touchend", g)) : r  &&  (window.PointerEvent ? (t.event.bind(window, "pointerdown", h), t.event.bind(window, "pointerup", f), t.event.bind(e, "pointerdown", M), t.event.bind(e, "pointermove", L), t.event.bind(e, "pointerup", g)) : window.MSPointerEvent  &&  (t.event.bind(window, "MSPointerDown", h), t.event.bind(window, "MSPointerUp", f), t.event.bind(e, "MSPointerDown", M), t.event.bind(e, "MSPointerMove", L), t.event.bind(e, "MSPointerUp", g)))
}
e.exports = function(e) {

    (r.env.supportsTouch  ||  r.env.supportsIePointer)  &&  o(e, a.get(e), r.env.supportsTouch, r.env.supportsIePointer)
}
}
