/**
 * Module: WINDING_UNKNOWN
 * Original ID: 32482
 * Exports: WINDING_CW, WINDING_CCW, WINDING_UNKNOWN
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WINDING_CW = t.WINDING_CCW = t.WINDING_UNKNOWN = void 0;
var i = function (e, t) {

    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function (e, t) {

        var o = [],
        i = !0,
        n = !1,
        r = void 0;
        try {

            for (var a, s = e[Symbol.iterator](); !(i = (a = s.next()).done)  &&  (o.push(a.value), !t  ||  o.length  ! ==   t); i = !0);
        } catch (e) {

        n = !0,
        r = e
    } finally {

    try {

        !i  &&  s.return  &&  s.return()
    } finally {

    if (n) throw r
}
}
return o
}(e, t);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
};
t.ccw = function (e, t, o) {

    return (t[0] - e[0]) * (o[1] - e[1]) - (o[0] - e[0]) * (t[1] - e[1])
},
t.normal = d,
t.area = h,
t.centroid = function (e) {

    var t = e.reduce((function (t, o, n) {

        var r = i(t, 2),
        a = r[0],
        s = r[1],
        l = e[n + 1]  ||  e[0],
        c = o[0] * l[1] - l[0] * o[1];
        return [a + (o[0] + l[0]) * c, s + (o[1] + l[1]) * c]
    }), [0, 0]),
o = i(t, 2),
n = o[0],
r = o[1],
a = h(e);
return 0  ! ==   n  &&  (n  /=  6 * Math.abs(a)),
0  ! ==   r  &&  (r  /=  6 * Math.abs(a)),
a < 0  &&  (n = -n, r = -r),
[n,
    r]
},
t.is_ccw = u,
t.is_cw = g,
t.winding = function (e) {

    var t = h(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null);
    return t < 0 ? c : t > 0 ? l : s
},
t.bounds = p,
t.ensure_cw = f,
t.ensure_ccw = m,
t.triangulate = function (e, t) {

    if (!e  ||  e.length < 3) return e;
    var o = p(e),
    i = {

        polygons: [e],
        holes: t = t.filter((function (e) {

            var t = p(e);
            return !(t.xMin > o.xMax  ||  t.yMin > o.yMax  ||  t.xMax < o.xMin  ||  t.yMax < o.yMin)
        }))
};
return n.run(i).reduce((function (e, t) {

    return e.concat(t)
}), [])
},
t.subtract = function () {

    for (var e = arguments.length, t = Array(e), o = 0; o < e; o++) t[o] = arguments[o];
    var i = {

        polygons: [m(t[0])],
        holes: t.slice(1).map((function (e) {

            return f(e)
        })),
    boundaryOnly: !0,
    autoWinding: !1
};
return n.run(i)
},
t.union = function () {

    for (var e = arguments.length, t = Array(e), o = 0; o < e; o++) t[o] = arguments[o];
    var i = {

        polygons: t.map((function (e) {

            return m(e)
        })),
    boundaryOnly: !0,
    autoWinding: !1
};
return n.run(i)
},
t.intersection = function (e, t) {

    var o = {

        polygons: [m(e),
            m(t)],
        boundaryOnly: !0,
        windingRule: n.GLU_TESS_WINDING_ABS_GEQ_TWO,
        autoWinding: !1
    };
return n.run(o)
};
var n = a(o(64082)),
r = a(o(28670));

function a(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var o in e) Object.prototype.hasOwnProperty.call(e, o)  &&  (t[o] = e[o]);
return t.default = e,
t
}
var s = t.WINDING_UNKNOWN = 0,
l = t.WINDING_CCW = 1,
c = t.WINDING_CW = 2;

function d(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (e.length < 3) return null;
    var o = e.map((function (e) {

        return e.length  >=  3 ? e : [e[0], e[1], 0]
    }));
if (!t) {

    var n = i(o, 3),
    a = n[0],
    s = n[1],
    l = n[2],
    c = r.subtract(s, a),
    d = r.subtract(l, a),
    h = r.normalize(r.cross(c, d));
    if (!h.some((function (e) {

        return isNaN(e)
    }))) return h;
if (3   == =  e.length) return null
}
var u = [0,
    0,
    0];
return o.forEach((function (t, i) {

    var n = o[(i + 1) % e.length];
    u[0] = u[0] + (t[1] - n[1]) * (t[2] + n[2]), u[1] = u[1] + (t[2] - n[2]) * (t[0] + n[0]), u[2] = u[2] + (t[0] - n[0]) * (t[1] + n[1])
})),
(u = r.normalize(u)).some((function (e) {

    return isNaN(e)
})) ? null : u
}

function h(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null;
    if (e.length < 3) return 0;
    if (e[0].length < 3) return e.reduce((function (t, o, i) {

        var n = e[i + 1]  ||  e[0];
        return t + o[0] * n[1] - n[0] * o[1]
    }), 0) / 2;
var o = e.length,
i = t  ||  d(e),
n = [0,
    0,
    0];
if (!i) return 0;
for (var a = 0; a < o; ++a) {

    var s = e[a],
    l = e[(a + 1) % o];
    n = r.add(n, r.cross(s, l))
}
return r.dot(n, i) / 2
}

function u(e) {

    return h(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) > 0
}

function g(e) {

    return h(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null) < 0
}

function p(e) {

    var t = [Number.MAX_VALUE,
        Number.MAX_VALUE],
    o = [-Number.MAX_VALUE,
        -Number.MAX_VALUE];
    return e.forEach((function (e) {

        for (var i = 0; i < Math.min(3, e.length); ++i) t[i] = Math.min(t[i], e[i]), o[i] = Math.max(o[i], e[i])
    })),
{

    xMin: t[0],
    yMin: t[1],
    xMax: o[0],
    yMax: o[1]
}
}

function f(e) {

    return u(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  e.reverse(),
    e
}

function m(e) {

    return g(e, arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : null)  &&  e.reverse(),
    e
}
}
