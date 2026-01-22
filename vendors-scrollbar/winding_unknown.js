/**
 * Module: WINDING_UNKNOWN
 * Original ID: 416152
 * Exports: WINDING_CW, WINDING_CCW, WINDING_UNKNOWN
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WINDING_CW = t.WINDING_CCW = t.WINDING_UNKNOWN = void 0;
var r = function(e, t) {

    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {

        var n = [],
        r = !0,
        a = !1,
        i = void 0;
        try {

            for (var s, o = e[Symbol.iterator](); !(r = (s = o.next()).done)  &&  (n.push(s.value), !t  ||  n.length  ! ==   t); r = !0);
        } catch (e) {

        a = !0,
        i = e
    } finally {

    try {

        !r  &&  o.return  &&  o.return()
    } finally {

    if (a) throw i
}
}
return n
}(e, t);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
t.ccw = function(e, t, n) {

    return (t[0] - e[0]) * (n[1] - e[1]) - (n[0] - e[0]) * (t[1] - e[1])
},
t.normal = u,
t.area = _,
t.centroid = function(e) {

    var t = e.reduce((function(t, n, a) {

        var i = r(t, 2),
        s = i[0],
        o = i[1],
        d = e[a + 1]  ||  e[0],
        l = n[0] * d[1] - d[0] * n[1];
        return [s + (n[0] + d[0]) * l, o + (n[1] + d[1]) * l]
    }), [0, 0]),
n = r(t, 2),
a = n[0],
i = n[1],
s = _(e);
0  ! ==   a  &&  (a  /=  6 * Math.abs(s));
0  ! ==   i  &&  (i  /=  6 * Math.abs(s));
s < 0  &&  (a = -a, i = -i);
return [a,
    i]
},
t.is_ccw = c,
t.is_cw = m,
t.winding = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null,
    n = _(e, t);
    return n < 0 ? l : n > 0 ? d : o
},
t.bounds = h,
t.ensure_cw = f,
t.ensure_ccw = p,
t.triangulate = function(e, t) {

    if (!e  ||  e.length < 3) return e;
    var n = h(e);
    t = t.filter((function(e) {

        var t = h(e);
        return !(t.xMin > n.xMax  ||  t.yMin > n.yMax  ||  t.xMax < n.xMin  ||  t.yMax < n.yMin)
    }));
var r = {

    polygons: [e],
    holes: t
};
return a.run(r).reduce((function(e, t) {

    return e.concat(t)
}), [])
},
t.subtract = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    var r = {

        polygons: [p(t[0])],
        holes: t.slice(1).map((function(e) {

            return f(e)
        })),
    boundaryOnly: !0,
    autoWinding: !1
};
return a.run(r)
},
t.union = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    var r = {

        polygons: t.map((function(e) {

            return p(e)
        })),
    boundaryOnly: !0,
    autoWinding: !1
};
return a.run(r)
},
t.intersection = function(e, t) {

    var n = {

        polygons: [p(e),
            p(t)],
        boundaryOnly: !0,
        windingRule: a.GLU_TESS_WINDING_ABS_GEQ_TWO,
        autoWinding: !1
    };
return a.run(n)
};
var a = s(n(417100)),
i = s(n(535756));

function s(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}
var o = t.WINDING_UNKNOWN = 0,
d = t.WINDING_CCW = 1,
l = t.WINDING_CW = 2;

function u(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (e.length < 3) return null;
    var n = e.map((function(e) {

        return e.length  >=  3 ? e : [e[0], e[1], 0]
    }));
if (!t) {

    var a = r(n, 3),
    s = a[0],
    o = a[1],
    d = a[2],
    l = i.subtract(o, s),
    u = i.subtract(d, s),
    _ = i.normalize(i.cross(l, u));
    if (!_.some((function(e) {

        return isNaN(e)
    }))) return _;
if (3   == =  e.length) return null
}
var c = [0,
    0,
    0];
return n.forEach((function(t, r) {

    var a = n[(r + 1) % e.length];
    c[0] = c[0] + (t[1] - a[1]) * (t[2] + a[2]), c[1] = c[1] + (t[2] - a[2]) * (t[0] + a[0]), c[2] = c[2] + (t[0] - a[0]) * (t[1] + a[1])
})),
(c = i.normalize(c)).some((function(e) {

    return isNaN(e)
})) ? null : c
}

function _(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
    if (e.length < 3) return 0;
    if (e[0].length < 3) return e.reduce((function(t, n, r) {

        var a = e[r + 1]  ||  e[0];
        return t + n[0] * a[1] - a[0] * n[1]
    }), 0) / 2;
var n = e.length,
r = t  ||  u(e),
a = [0,
    0,
    0];
if (!r) return 0;
for (var s = 0; s < n; ++s) {

    var o = e[s],
    d = e[(s + 1) % n];
    a = i.add(a, i.cross(o, d))
}
return i.dot(a, r) / 2
}

function c(e) {

    return _(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) > 0
}

function m(e) {

    return _(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) < 0
}

function h(e) {

    var t = [Number.MAX_VALUE,
        Number.MAX_VALUE],
    n = [-Number.MAX_VALUE,
        -Number.MAX_VALUE];
    return e.forEach((function(e) {

        for (var r = 0; r < Math.min(3, e.length); ++r) t[r] = Math.min(t[r], e[r]), n[r] = Math.max(n[r], e[r])
    })),
{

    xMin: t[0],
    yMin: t[1],
    xMax: n[0],
    yMax: n[1]
}
}

function f(e) {

    return c(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  e.reverse(),
    e
}

function p(e) {

    return m(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  e.reverse(),
    e
}
}
