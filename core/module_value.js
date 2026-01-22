/**
 * Module: module_value
 * Original ID: value
 */

function (e, t) {

    this._current = [],
    this._out = [],
    this.gluTessBeginPolygon();
    var o = !0,
    i = !1,
    n = void 0;
    try {

        for (var r, a = e[Symbol.iterator](); !(o = (r = a.next()).done); o = !0) {

            var s = r.value;
            this.gluTessBeginContour();
            var l = !0,
            c = !1,
            d = void 0;
            try {

                for (var h, u = s[Symbol.iterator](); !(l = (h = u.next()).done); l = !0) {

                    var g = h.value;
                    this.gluTessVertex(g, g)
                }
        } catch (e) {

        c = !0,
        d = e
    } finally {

    try {

        !l  &&  u.return  &&  u.return()
    } finally {

    if (c) throw d
}
}
this.gluTessEndContour()
}
} catch (e) {

i = !0,
n = e
} finally {

try {

    !o  &&  a.return  &&  a.return()
} finally {

if (i) throw n
}
}
var p = !0,
f = !1,
m = void 0;
try {

    for (var y, _ = t[Symbol.iterator](); !(p = (y = _.next()).done); p = !0) {

        var C = y.value;
        this.gluTessBeginContour();
        var S = !0,
        P = !1,
        E = void 0;
        try {

            for (var M, v = C[Symbol.iterator](); !(S = (M = v.next()).done); S = !0) {

                var b = M.value;
                this.gluTessVertex(b, b)
            }
    } catch (e) {

    P = !0,
    E = e
} finally {

try {

    !S  &&  v.return  &&  v.return()
} finally {

if (P) throw E
}
}
this.gluTessEndContour()
}
} catch (e) {

f = !0,
m = e
} finally {

try {

    !p  &&  _.return  &&  _.return()
} finally {

if (f) throw m
}
}
this.gluTessEndPolygon()
}
