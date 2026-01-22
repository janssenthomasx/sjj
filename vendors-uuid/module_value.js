/**
 * Module: module_value
 * Original ID: value
 */

function(t, e) {

    this._current = [],
    this._out = [],
    this.gluTessBeginPolygon();
    var n = !0,
    o = !1,
    r = void 0;
    try {

        for (var i, a = t[Symbol.iterator](); !(n = (i = a.next()).done); n = !0) {

            var s = i.value;
            this.gluTessBeginContour();
            var l = !0,
            c = !1,
            u = void 0;
            try {

                for (var h, p = s[Symbol.iterator](); !(l = (h = p.next()).done); l = !0) {

                    var d = h.value;
                    this.gluTessVertex(d, d)
                }
        } catch (t) {

        c = !0,
        u = t
    } finally {

    try {

        !l  &&  p.return  &&  p.return()
    } finally {

    if (c) throw u
}
}
this.gluTessEndContour()
}
} catch (t) {

o = !0,
r = t
} finally {

try {

    !n  &&  a.return  &&  a.return()
} finally {

if (o) throw r
}
}
var f = !0,
m = !1,
g = void 0;
try {

    for (var v, y = e[Symbol.iterator](); !(f = (v = y.next()).done); f = !0) {

        var b = v.value;
        this.gluTessBeginContour();
        var x = !0,
        w = !1,
        P = void 0;
        try {

            for (var E, S = b[Symbol.iterator](); !(x = (E = S.next()).done); x = !0) {

                var D = E.value;
                this.gluTessVertex(D, D)
            }
    } catch (t) {

    w = !0,
    P = t
} finally {

try {

    !x  &&  S.return  &&  S.return()
} finally {

if (w) throw P
}
}
this.gluTessEndContour()
}
} catch (t) {

m = !0,
g = t
} finally {

try {

    !f  &&  y.return  &&  y.return()
} finally {

if (m) throw g
}
}
this.gluTessEndPolygon()
}
