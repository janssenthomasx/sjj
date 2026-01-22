/**
 * Module: GL_LINE_LOOP
 * Original ID: 64082
 * Exports: Tesselator, DEFAULT_OPTIONS, GLU_TESS_WINDING_ABS_GEQ_TWO, GLU_TESS_WINDING_NEGATIVE, GLU_TESS_WINDING_POSITIVE, GLU_TESS_WINDING_NONZERO, GLU_TESS_WINDING_ODD, GL_TRIANGLE_FAN, GL_TRIANGLE_STRIP, GL_TRIANGLES, GL_LINE_LOOP
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Tesselator = t.DEFAULT_OPTIONS = t.GLU_TESS_WINDING_ABS_GEQ_TWO = t.GLU_TESS_WINDING_NEGATIVE = t.GLU_TESS_WINDING_POSITIVE = t.GLU_TESS_WINDING_NONZERO = t.GLU_TESS_WINDING_ODD = t.GL_TRIANGLE_FAN = t.GL_TRIANGLE_STRIP = t.GL_TRIANGLES = t.GL_LINE_LOOP = void 0;
var i = function () {

    function e(e, t) {

        for (var o = 0; o < t.length; o++) {

            var i = t[o];
            i.enumerable = i.enumerable  ||  !1,
            i.configurable = !0,
            "value" in i  &&  (i.writable = !0),
            Object.defineProperty(e, i.key, i)
        }
}
return function (t, o, i) {

    return o  &&  e(t.prototype, o),
    i  &&  e(t, i),
    t
}
}();
t.run = function () {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : f,
    t = new m(e.vertexSize).run(e);
    return e.boundaryOnly ? t : t.map(y)
};
var n = o(26743),
r = o(32482),
a = n.primitiveType.GL_LINE_LOOP,
s = n.primitiveType.GL_TRIANGLES,
l = n.primitiveType.GL_TRIANGLE_STRIP,
c = n.primitiveType.GL_TRIANGLE_FAN;
t.GL_LINE_LOOP = a,
t.GL_TRIANGLES = s,
t.GL_TRIANGLE_STRIP = l,
t.GL_TRIANGLE_FAN = c;
var d = n.windingRule.GLU_TESS_WINDING_ODD,
h = n.windingRule.GLU_TESS_WINDING_NONZERO,
u = n.windingRule.GLU_TESS_WINDING_POSITIVE,
g = n.windingRule.GLU_TESS_WINDING_NEGATIVE,
p = n.windingRule.GLU_TESS_WINDING_ABS_GEQ_TWO;
t.GLU_TESS_WINDING_ODD = d,
t.GLU_TESS_WINDING_NONZERO = h,
t.GLU_TESS_WINDING_POSITIVE = u,
t.GLU_TESS_WINDING_NEGATIVE = g,
t.GLU_TESS_WINDING_ABS_GEQ_TWO = p;
var f = t.DEFAULT_OPTIONS = {

    polygons: [],
    holes: [],
    windingRule: u,
    boundaryOnly: !1,
    normal: null,
    autoWinding: !0
},
m = t.Tesselator = function (e) {

    function t() {

        var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 2;
        ! function (e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var o = function (e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  !=  typeof t  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this));
return o._vsize = e,
o._current = [],
o._out = [],
o._primitiveType = 0,
o.gluTessCallback(n.gluEnum.GLU_TESS_VERTEX_DATA, o._vertex),
o.gluTessCallback(n.gluEnum.GLU_TESS_BEGIN, o._begin),
o.gluTessCallback(n.gluEnum.GLU_TESS_END, o._end),
o.gluTessCallback(n.gluEnum.GLU_TESS_ERROR, o._error),
o.gluTessCallback(n.gluEnum.GLU_TESS_COMBINE, o._combine),
o.gluTessCallback(n.gluEnum.GLU_TESS_EDGE_FLAG, o._edge),
o
}
return function (e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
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
        value: function (e, t) {

            this._current = [], this._out = [], this.gluTessBeginPolygon();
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

                c = !0, d = e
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

i = !0, n = e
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

    P = !0, E = e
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

f = !0, m = e
} finally {

try {

    !p  &&  _.return  &&  _.return()
} finally {

if (f) throw m
}
}
this.gluTessEndPolygon()
}
}, {

key: "run",
value: function () {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : f,
    t = Object.assign({
    }, f, e),
o = t.polygons,
i = t.holes,
a = t.autoWinding,
s = t.boundaryOnly;
if (!o  ||  !o.length) throw new Error("need at least a single polygon");
a  &&  (o = o.filter((function (e) {

    return Math.abs((0, r.area)(e)) > 0
})).map((function (e) {

return (0, r.is_cw)(e)  &&  e.reverse(), e
})), i = i.filter((function (e) {

return Math.abs((0, r.area)(e)) > 0
})).map((function (e) {

return (0, r.is_ccw)(e)  &&  e.reverse(), e
})));
var l = function (e, t) {

    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function (e, t) {

        var o = [],
        i = !0,
        n = !1,
        r = void 0;
        try {

            for (var a, s = e[Symbol.iterator](); !(i = (a = s.next()).done)  &&  (o.push(a.value), 3  ! ==   o.length); i = !0);
        } catch (e) {

        n = !0, r = e
    } finally {

    try {

        !i  &&  s.return  &&  s.return()
    } finally {

    if (n) throw r
}
}
return o
}(e);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
}(t.normal ? t.normal : (0, r.normal)(o[0], !0)),
c = l[0],
d = l[1],
h = l[2];
return this.gluTessNormal(c, d, h), this.gluTessProperty(n.gluEnum.GLU_TESS_BOUNDARY_ONLY, s), this.gluTessProperty(n.gluEnum.GLU_TESS_WINDING_RULE, t.windingRule), this.start(o, i), this._out
}
}, {

key: "_begin",
value: function (e) {

    this._primitiveType = e, this._current = []
}
}, {

key: "_end_fan",
value: function () {

    for (var e = this._current.shift(), t = this._current.shift(); this._current.length;) {

        var o = this._current.shift();
        this._out.push(e, t, o), t = o
    }
}
}, {

key: "_end_strip",
value: function () {

    for (var e = this._current.shift(), t = this._current.shift(); this._current.length;) {

        var o = this._current.shift();
        this._out.push(e, t, o), e = t, t = o
    }
}
}, {

key: "_end",
value: function () {

    switch (this._primitiveType) {

        case c:
        this._end_fan();
        break;
        case l:
        this._end_strip();
        break;
        default:
        this._out.push(this._current)
    }
}
}, {

key: "_vertex",
value: function (e) {

    this._current.push(e)
}
}, {

key: "_edge",
value: function () {

}
}, {

key: "_error",
value: function (e) {

    console.error("error number: " + e)
}
}, {

key: "_combine",
value: function (e, t, o) {

    for (var i = 0; i < 4; ++i)
    if (!t[i]) {

        t[i] = new Array(this._vsize);
        for (var n = 0; n < this._vsize; ++n) t[i][n] = 0
    }
for (var r = new Array(this._vsize), a = 0; a < this._vsize; ++a) r[a] = t[0][a] * o[0] + t[1][a] * o[1] + t[2][a] * o[2] + t[3][a] * o[3];
return r
}
}]),
t
}(n.GluTesselator);

function y(e) {

    for (var t = [], o = 0; o < e.length; o  +=  3) t.push([e[o], e[o + 1], e[o + 2]]);
    return t
}
}
