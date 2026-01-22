/**
 * Module: GL_LINE_LOOP
 * Original ID: 417100
 * Exports: Tesselator, DEFAULT_OPTIONS, GLU_TESS_WINDING_ABS_GEQ_TWO, GLU_TESS_WINDING_NEGATIVE, GLU_TESS_WINDING_POSITIVE, GLU_TESS_WINDING_NONZERO, GLU_TESS_WINDING_ODD, GL_TRIANGLE_FAN, GL_TRIANGLE_STRIP, GL_TRIANGLES, GL_LINE_LOOP
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Tesselator = t.DEFAULT_OPTIONS = t.GLU_TESS_WINDING_ABS_GEQ_TWO = t.GLU_TESS_WINDING_NEGATIVE = t.GLU_TESS_WINDING_POSITIVE = t.GLU_TESS_WINDING_NONZERO = t.GLU_TESS_WINDING_ODD = t.GL_TRIANGLE_FAN = t.GL_TRIANGLE_STRIP = t.GL_TRIANGLES = t.GL_LINE_LOOP = void 0;
var a = function(e, t) {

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
},
i = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}();
t.run = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : y,
    t = new M(e.vertexSize).run(e);
    return e.boundaryOnly ? t : t.map(L)
};
var s = n(85521),
o = n(416152);
var d = s.primitiveType.GL_LINE_LOOP,
l = s.primitiveType.GL_TRIANGLES,
u = s.primitiveType.GL_TRIANGLE_STRIP,
_ = s.primitiveType.GL_TRIANGLE_FAN;
t.GL_LINE_LOOP = d,
t.GL_TRIANGLES = l,
t.GL_TRIANGLE_STRIP = u,
t.GL_TRIANGLE_FAN = _;
var c = s.windingRule.GLU_TESS_WINDING_ODD,
m = s.windingRule.GLU_TESS_WINDING_NONZERO,
h = s.windingRule.GLU_TESS_WINDING_POSITIVE,
f = s.windingRule.GLU_TESS_WINDING_NEGATIVE,
p = s.windingRule.GLU_TESS_WINDING_ABS_GEQ_TWO;
t.GLU_TESS_WINDING_ODD = c,
t.GLU_TESS_WINDING_NONZERO = m,
t.GLU_TESS_WINDING_POSITIVE = h,
t.GLU_TESS_WINDING_NEGATIVE = f,
t.GLU_TESS_WINDING_ABS_GEQ_TWO = p;
var y = t.DEFAULT_OPTIONS = {

    polygons: [],
    holes: [],
    windingRule: h,
    boundaryOnly: !1,
    normal: null,
    autoWinding: !0
},
M = t.Tesselator = function(e) {

    function t() {

        var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 2;
        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var n = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this));
return n._vsize = e,
n._current = [],
n._out = [],
n._primitiveType = 0,
n.gluTessCallback(s.gluEnum.GLU_TESS_VERTEX_DATA, n._vertex),
n.gluTessCallback(s.gluEnum.GLU_TESS_BEGIN, n._begin),
n.gluTessCallback(s.gluEnum.GLU_TESS_END, n._end),
n.gluTessCallback(s.gluEnum.GLU_TESS_ERROR, n._error),
n.gluTessCallback(s.gluEnum.GLU_TESS_COMBINE, n._combine),
n.gluTessCallback(s.gluEnum.GLU_TESS_EDGE_FLAG, n._edge),
n
}
return function(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + r(t));
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}),
t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(t, e),
i(t, [{

        key: "start",
        value: function(e, t) {

            this._current = [], this._out = [], this.gluTessBeginPolygon();
            var n = !0,
            r = !1,
            a = void 0;
            try {

                for (var i, s = e[Symbol.iterator](); !(n = (i = s.next()).done); n = !0) {

                    var o = i.value;
                    this.gluTessBeginContour();
                    var d = !0,
                    l = !1,
                    u = void 0;
                    try {

                        for (var _, c = o[Symbol.iterator](); !(d = (_ = c.next()).done); d = !0) {

                            var m = _.value;
                            this.gluTessVertex(m, m)
                        }
                } catch (e) {

                l = !0, u = e
            } finally {

            try {

                !d  &&  c.return  &&  c.return()
            } finally {

            if (l) throw u
        }
}
this.gluTessEndContour()
}
} catch (e) {

r = !0, a = e
} finally {

try {

    !n  &&  s.return  &&  s.return()
} finally {

if (r) throw a
}
}
var h = !0,
f = !1,
p = void 0;
try {

    for (var y, M = t[Symbol.iterator](); !(h = (y = M.next()).done); h = !0) {

        var L = y.value;
        this.gluTessBeginContour();
        var g = !0,
        Y = !1,
        v = void 0;
        try {

            for (var b, w = L[Symbol.iterator](); !(g = (b = w.next()).done); g = !0) {

                var k = b.value;
                this.gluTessVertex(k, k)
            }
    } catch (e) {

    Y = !0, v = e
} finally {

try {

    !g  &&  w.return  &&  w.return()
} finally {

if (Y) throw v
}
}
this.gluTessEndContour()
}
} catch (e) {

f = !0, p = e
} finally {

try {

    !h  &&  M.return  &&  M.return()
} finally {

if (f) throw p
}
}
this.gluTessEndPolygon()
}
}, {

key: "run",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : y,
    t = Object.assign({
    }, y, e),
n = t.polygons,
r = t.holes,
i = t.autoWinding,
d = t.boundaryOnly;
if (!n  ||  !n.length) throw new Error("need at least a single polygon");
i  &&  (n = n.filter((function(e) {

    return Math.abs((0, o.area)(e)) > 0
})).map((function(e) {

return (0, o.is_cw)(e)  &&  e.reverse(), e
})), r = r.filter((function(e) {

return Math.abs((0, o.area)(e)) > 0
})).map((function(e) {

return (0, o.is_ccw)(e)  &&  e.reverse(), e
})));
var l = t.normal ? t.normal : (0, o.normal)(n[0], !0),
u = a(l, 3),
_ = u[0],
c = u[1],
m = u[2];
return this.gluTessNormal(_, c, m), this.gluTessProperty(s.gluEnum.GLU_TESS_BOUNDARY_ONLY, d), this.gluTessProperty(s.gluEnum.GLU_TESS_WINDING_RULE, t.windingRule), this.start(n, r), this._out
}
}, {

key: "_begin",
value: function(e) {

    this._primitiveType = e, this._current = []
}
}, {

key: "_end_fan",
value: function() {

    for (var e = this._current.shift(), t = this._current.shift(); this._current.length;) {

        var n = this._current.shift();
        this._out.push(e, t, n), t = n
    }
}
}, {

key: "_end_strip",
value: function() {

    for (var e = this._current.shift(), t = this._current.shift(); this._current.length;) {

        var n = this._current.shift();
        this._out.push(e, t, n), e = t, t = n
    }
}
}, {

key: "_end",
value: function() {

    switch (this._primitiveType) {

        case _:
        this._end_fan();
        break;
        case u:
        this._end_strip();
        break;
        default:
        this._out.push(this._current)
    }
}
}, {

key: "_vertex",
value: function(e) {

    this._current.push(e)
}
}, {

key: "_edge",
value: function() {
}
}, {

key: "_error",
value: function(e) {

    console.error("error number: " + e)
}
}, {

key: "_combine",
value: function(e, t, n) {

    for (var r = 0; r < 4; ++r)
    if (!t[r]) {

        t[r] = new Array(this._vsize);
        for (var a = 0; a < this._vsize; ++a) t[r][a] = 0
    }
for (var i = new Array(this._vsize), s = 0; s < this._vsize; ++s) i[s] = t[0][s] * n[0] + t[1][s] * n[1] + t[2][s] * n[2] + t[3][s] * n[3];
return i
}
}]),
t
}(s.GluTesselator);

function L(e) {

    for (var t = [], n = 0; n < e.length; n  +=  3) t.push([e[n], e[n + 1], e[n + 2]]);
    return t
}
}
