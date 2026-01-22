/**
 * Module: b
 * Original ID: 38
 * Exports: b, a, c, e, d
 */

function(e, t, n) {

    "use strict";
    n.d(t, "b", (function() {

        return b
    }
)),
n.d(t, "a", (function() {

    return a
}
)),
n.d(t, "c", (function() {

    return c
}
)),
n.d(t, "e", (function() {

    return e
}
)),
n.d(t, "d", (function() {

    return d
}
)),
n = n(14);
const r = new Map
,
i = void 0  ! ==   n.a._global.PointerEvent;
function b(e) {

    return r.get(e)
}
function a(e) {

    return {

        evt: e,
        pointerId: e.pointerId
    }
}
function c(e, t) {

    return r.get(e)   == =  t
}
function e(e, t) {

    d(e),
    t.getStage()  &&  (r.set(e, t),
    i  &&  t._fire("gotpointercapture", a(new PointerEvent("gotpointercapture"))))
}
function d(e, t) {

    const n = r.get(e);
    var b;
    n  &&  ((b = n.getStage())  &&  b.content,
    r.delete(e),
    i  &&  n._fire("lostpointercapture", a(new PointerEvent("lostpointercapture"))))
}
}
