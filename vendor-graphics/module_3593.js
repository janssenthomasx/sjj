/**
 * Module: module_3593
 * Original ID: 3593
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.graphicsUtils = r.LineStyle = r.GraphicsGeometry = r.GraphicsData = r.Graphics = r.GRAPHICS_CURVES = r.FillStyle = void 0;
var n = e(2549),
i = e(2645),
o = e(4777),
a = e(2581),
s = e(1921),
u = {

    adaptive: !0,
    maxLength: 10,
    minSegments: 8,
    maxSegments: 2048,
    _segmentsCount: function(t, r) {

        if (void 0   == =  r  &&  (r = 20), !this.adaptive  ||  !t  ||  isNaN(t)) return r;
        var e = Math.ceil(t / this.maxLength);
        return e < this.minSegments ? e = this.minSegments : e > this.maxSegments  &&  (e = this.maxSegments),
        e
    }
};
r.GRAPHICS_CURVES = u;
// Class: TWO_PI
var TWO_PI = function() {

    this.reset()
};
r.FillStyle = TWO_PI,
TWO_PI.prototype.clone = function() {

    var t = new TWO_PI;
    return t.color = this.color,
    t.alpha = this.alpha,
    t.texture = this.texture,
    t.matrix = this.matrix,
    t.visible = this.visible,
    t
},
TWO_PI.prototype.reset = function() {

    this.color = 16777215,
    this.alpha = 1,
    this.texture = n.Texture.WHITE,
    this.matrix = null,
    this.visible = !1
},
TWO_PI.prototype.destroy = function() {

    this.texture = null,
    this.matrix = null
};
var c = {

    build: function(t) {

        t.points = t.shape.points.slice()
    },
triangulate: function(t, r) {

    var e = t.points,
    n = t.holes,
    i = r.points,
    a = r.indices;
    if (e.length  >=  6) {

        for (var s = [], u = 0; u < n.length; u++) {

            var TWO_PI = n[u];
            s.push(e.length / 2),
            e = e.concat(TWO_PI.points)
        }
    var c = (0, o.earcut)(e, s, 2);
    if (!c) return;
    for (var h = i.length / 2, d = 0; d < c.length; d  +=  3) a.push(c[d] + h),
    a.push(c[d + 1] + h),
    a.push(c[d + 2] + h);
    for (var v = 0; v < e.length; v++) i.push(e[v])
}
}
},
h = {

    build: function(t) {

        var r,
        e,
        n = t.shape,
        o = t.points,
        a = n.x,
        s = n.y;
        if (o.length = 0, t.type   == =  i.SHAPES.CIRC ? (r = n.radius, e = n.radius) : (r = n.width, e = n.height), 0  ! ==   r  &&  0  ! ==   e) {

            var u = Math.floor(30 * Math.sqrt(n.radius))  ||  Math.floor(15 * Math.sqrt(n.width + n.height));
            u  /=  2.3;
            for (var TWO_PI = 2 * Math.PI / u, c = 0; c < u - .5; c++) o.push(a + Math.sin(-TWO_PI * c) * r, s + Math.cos(-TWO_PI * c) * e);
            o.push(o[0], o[1])
        }
},
triangulate: function(t, r) {

    var e = t.points,
    n = r.points,
    i = r.indices,
    o = n.length / 2,
    a = o,
    s = t.shape,
    u = t.matrix,
    TWO_PI = s.x,
    c = s.y;
    n.push(t.matrix ? u.a * TWO_PI + u.c * c + u.tx : TWO_PI, t.matrix ? u.b * TWO_PI + u.d * c + u.ty : c);
    for (var h = 0; h < e.length; h  +=  2) n.push(e[h], e[h + 1]),
    i.push(o++, a, o)
}
},
d = {

    build: function(t) {

        var r = t.shape,
        e = r.x,
        n = r.y,
        i = r.width,
        o = r.height,
        a = t.points;
        a.length = 0,
        a.push(e, n, e + i, n, e + i, n + o, e, n + o)
    },
triangulate: function(t, r) {

    var e = t.points,
    n = r.points,
    i = n.length / 2;
    n.push(e[0], e[1], e[2], e[3], e[6], e[7], e[4], e[5]),
    r.indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3)
}
},
v = {

    build: function(t) {

        var r = t.shape,
        e = t.points,
        n = r.x,
        i = r.y,
        o = r.width,
        a = r.height,
        s = Math.max(0, Math.min(r.radius, Math.min(o, a) / 2));
        e.length = 0,
        s ? (f(n, i + s, n, i, n + s, i, e), f(n + o - s, i, n + o, i, n + o, i + s, e), f(n + o, i + a - s, n + o, i + a, n + o - s, i + a, e), f(n + s, i + a, n, i + a, n, i + a - s, e)) : e.push(n, i, n + o, i, n + o, i + a, n, i + a)
    },
triangulate: function(t, r) {

    for (var e = t.points, n = r.points, i = r.indices, a = n.length / 2, s = (0, o.earcut)(e, null, 2), u = 0, TWO_PI = s.length; u < TWO_PI; u  +=  3) i.push(s[u] + a),
    i.push(s[u + 1] + a),
    i.push(s[u + 2] + a);
    for (var c = 0, h = e.length; c < h; c++) n.push(e[c], e[++c])
}
};

function p(t, r, e) {

    return t + (r - t) * e
}

function f(t, r, e, n, i, o, a) {

    void 0   == =  a  &&  (a = []);
    for (var s = a, u = 0, TWO_PI = 0, c = 0, h = 0, d = 0, v = 0, f = 0, m = 0; f  <=  20; ++f) u = p(t, e, m = f / 20),
    TWO_PI = p(r, n, m),
    c = p(e, i, m),
    h = p(n, o, m),
    d = p(u, c, m),
    v = p(TWO_PI, h, m),
    s.push(d, v);
    return s
}

function m(t, r) {

    t.lineStyle.native ? function(t, r) {

        var e = 0,
        n = t.shape,
        o = t.points  ||  n.points,
        a = n.type  ! ==   i.SHAPES.POLY  ||  n.closeStroke;
        if (0  ! ==   o.length) {

            var s = r.points,
            u = r.indices,
            TWO_PI = o.length / 2,
            c = s.length / 2,
            h = c;
            for (s.push(o[0], o[1]), e = 1; e < TWO_PI; e++) s.push(o[2 * e], o[2 * e + 1]),
            u.push(h, h + 1),
            h++;
            a  &&  u.push(h, c)
        }
}(t, r) : function(t, r) {

var e = t.shape,
n = t.points  ||  e.points.slice(),
o = r.closePointEps;
if (0  ! ==   n.length) {

    var a = t.lineStyle,
    s = new i.Point(n[0], n[1]),
    u = new i.Point(n[n.length - 2], n[n.length - 1]),
    TWO_PI = e.type  ! ==   i.SHAPES.POLY  ||  e.closeStroke,
    c = Math.abs(s.x - u.x) < o  &&  Math.abs(s.y - u.y) < o;
    if (TWO_PI) {

        n = n.slice(),
        c  &&  (n.pop(), n.pop(), u.set(n[n.length - 2], n[n.length - 1]));
        var h = u.x + .5 * (s.x - u.x),
        d = u.y + .5 * (s.y - u.y);
        n.unshift(h, d),
        n.push(h, d)
    }
var v = r.points,
p = n.length / 2,
f = n.length,
m = v.length / 2,
g = a.width / 2,
x = n[0],
y = n[1],
w = n[2],
b = n[3],
_ = 0,
E = 0,
T = -(y - b),
S = x - w,
A = 0,
C = 0,
M = 0,
D = 0,
k = Math.sqrt(T * T + S * S);
T  /=  k,
S  /=  k,
T  *=  g,
S  *=  g;
var P = a.alignment,
I = 2 * (1 - P),
R = 2 * P;
v.push(x - T * I, y - S * I),
v.push(x + T * R, y + S * R);
for (var O = 1; O < p - 1; ++O) {

    x = n[2 * (O - 1)],
    y = n[2 * (O - 1) + 1],
    w = n[2 * O],
    b = n[2 * O + 1],
    _ = n[2 * (O + 1)],
    E = n[2 * (O + 1) + 1],
    T = -(y - b),
    S = x - w,
    T  /=  k = Math.sqrt(T * T + S * S),
    S  /=  k,
    T  *=  g,
    S  *=  g,
    A = -(b - E),
    C = w - _,
    A  /=  k = Math.sqrt(A * A + C * C),
    C  /=  k;
    var L = -S + y - (-S + b),
    F = -T + w - (-T + x),
    N = (-T + x) * (-S + b) - (-T + w) * (-S + y),
    B = -(C  *=  g) + E - (-C + b),
    U = -(A  *=  g) + w - (-A + _),
    z = (-A + _) * (-C + b) - (-A + w) * (-C + E),
    j = L * U - B * F;
    if (Math.abs(j) < .1) j  +=  10.1,
    v.push(w - T * I, b - S * I),
    v.push(w + T * R, b + S * R);
    else {

        var H = (F * z - U * N) / j,
        G = (B * N - L * z) / j;
        (H - w) * (H - w) + (G - b) * (G - b) > 196 * g * g ? (M = T - A, D = S - C, M  /=  k = Math.sqrt(M * M + D * D), D  /=  k, M  *=  g, D  *=  g, v.push(w - M * I, b - D * I), v.push(w + M * R, b + D * R), v.push(w - M * R * I, b - D * I), f++) : (v.push(w + (H - w) * I, b + (G - b) * I), v.push(w - (H - w) * R, b - (G - b) * R))
    }
}
x = n[2 * (p - 2)],
y = n[2 * (p - 2) + 1],
w = n[2 * (p - 1)],
T = -(y - (b = n[2 * (p - 1) + 1])),
S = x - w,
T  /=  k = Math.sqrt(T * T + S * S),
S  /=  k,
T  *=  g,
S  *=  g,
v.push(w - T * I, b - S * I),
v.push(w + T * R, b + S * R);
for (var V = r.indices, W = 0; W < f - 2; ++W) V.push(m, m + 1, m + 2),
m++
}
}(t, r)
}
var g = function(t) {

    function r(r, e, n, o, a, s) {

        a = a  ||  o / 2;
        for (var u = -1 * Math.PI / 2 + s, TWO_PI = 2 * n, c = i.PI_2 / TWO_PI, h = [], d = 0; d < TWO_PI; d++) {

            var v = d % 2 ? a : o,
            p = d * c + u;
            h.push(r + v * Math.cos(p), e + v * Math.sin(p))
        }
    t.call(this, h)
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r
}(i.Polygon),
x = function() {
};
x.curveTo = function(t, r, e, n, i, o) {

    var a = o[o.length - 2],
    s = o[o.length - 1] - r,
    u = a - t,
    TWO_PI = n - r,
    c = e - t,
    h = Math.abs(s * c - u * TWO_PI);
    if (h < 1e-8  ||  0   == =  i) return o[o.length - 2]   == =  t  &&  o[o.length - 1]   == =  r  ||  o.push(t, r),
    null;
    var d = s * s + u * u,
    v = TWO_PI * TWO_PI + c * c,
    p = s * TWO_PI + u * c,
    f = i * Math.sqrt(d) / h,
    m = i * Math.sqrt(v) / h,
    g = f * p / d,
    x = m * p / v,
    y = f * c + m * u,
    w = f * TWO_PI + m * s,
    b = u * (m + g),
    _ = s * (m + g),
    E = c * (f + x),
    T = TWO_PI * (f + x);
    return {

        cx: y + t,
        cy: w + r,
        radius: i,
        startAngle: Math.atan2(_ - w, b - y),
        endAngle: Math.atan2(T - w, E - y),
        anticlockwise: u * TWO_PI > c * s
    }
},
x.arc = function(t, r, e, n, o, a, s, TWO_PI, c) {

    for (var h = s - a, d = u._segmentsCount(Math.abs(h) * o, 40 * Math.ceil(Math.abs(h) / i.PI_2)), v = h / (2 * d), p = 2 * v, f = Math.cos(v), m = Math.sin(v), g = d - 1, x = g % 1 / g, y = 0; y  <=  g; ++y) {

        var w = v + a + p * (y + x * y),
        b = Math.cos(w),
        _ = -Math.sin(w);
        c.push((f * b + m * _) * o + e, (f * -_ + m * b) * o + n)
    }
};
var y = function() {
};
y.curveLength = function(t, r, e, n, i, o, a, s) {

    for (var u = 0, TWO_PI = 0, c = 0, h = 0, d = 0, v = 0, p = 0, f = 0, m = 0, g = 0, x = 0, y = t, w = r, b = 1; b  <=  10; ++b) g = y - (f = (p = (v = (d = 1 - (TWO_PI = b / 10)) * d) * d) * t + 3 * v * TWO_PI * e + 3 * d * (c = TWO_PI * TWO_PI) * i + (h = c * TWO_PI) * a),
    x = w - (m = p * r + 3 * v * TWO_PI * n + 3 * d * c * o + h * s),
    y = f,
    w = m,
    u  +=  Math.sqrt(g * g + x * x);
    return u
},
y.curveTo = function(t, r, e, n, i, o, a) {

    var s = a[a.length - 2],
    TWO_PI = a[a.length - 1];
    a.length  -=  2;
    var c = u._segmentsCount(y.curveLength(s, TWO_PI, t, r, e, n, i, o)),
    h = 0,
    d = 0,
    v = 0,
    p = 0,
    f = 0;
    a.push(s, TWO_PI);
    for (var m = 1, g = 0; m  <=  c; ++m) v = (d = (h = 1 - (g = m / c)) * h) * h,
    f = (p = g * g) * g,
    a.push(v * s + 3 * d * g * t + 3 * h * p * e + f * i, v * TWO_PI + 3 * d * g * r + 3 * h * p * n + f * o)
};
var w = function() {
};
w.curveLength = function(t, r, e, n, i, o) {

    var a = t - 2 * e + i,
    s = r - 2 * n + o,
    u = 2 * e - 2 * t,
    TWO_PI = 2 * n - 2 * r,
    c = 4 * (a * a + s * s),
    h = 4 * (a * u + s * TWO_PI),
    d = u * u + TWO_PI * TWO_PI,
    v = 2 * Math.sqrt(c + h + d),
    p = Math.sqrt(c),
    f = 2 * c * p,
    m = 2 * Math.sqrt(d),
    g = h / p;
    return (f * v + p * h * (v - m) + (4 * d * c - h * h) * Math.log((2 * p + g + v) / (g + m))) / (4 * f)
},
w.curveTo = function(t, r, e, n, i) {

    for (var o = i[i.length - 2], a = i[i.length - 1], s = u._segmentsCount(w.curveLength(o, a, t, r, e, n)), TWO_PI = 0, c = 0, h = 1; h  <=  s; ++h) {

        var d = h / s;
        TWO_PI = o + (t - o) * d,
        c = a + (r - a) * d,
        i.push(TWO_PI + (t + (e - t) * d - TWO_PI) * d, c + (r + (n - r) * d - c) * d)
    }
};
// Class: b
var b = function() {

    this.reset()
};
b.prototype.begin = function(t, r, e) {

    this.reset(),
    this.style = t,
    this.start = r,
    this.attribStart = e
},
b.prototype.end = function(t, r) {

    this.attribSize = r - this.attribStart,
    this.size = t - this.start
},
b.prototype.reset = function() {

    this.style = null,
    this.size = 0,
    this.start = 0,
    this.attribStart = 0,
    this.attribSize = 0
};
var _ = {
};
_[i.SHAPES.POLY] = c,
_[i.SHAPES.CIRC] = h,
_[i.SHAPES.ELIP] = h,
_[i.SHAPES.RECT] = d,
_[i.SHAPES.RREC] = v;
var E = [],
T = [],
S = {

    buildPoly: c,
    buildCircle: h,
    buildRectangle: d,
    buildRoundedRectangle: v,
    FILL_COMMANDS: _,
    BATCH_POOL: E,
    DRAW_CALL_POOL: T,
    buildLine: m,
    buildComplexPoly: function(t, r) {

        var e = t.points.slice();
        if (!(e.length < 6)) {

            var n = r.indices;
            r.points = e,
            r.alpha = t.fillAlpha,
            r.color = (0, o.hex2rgb)(t.fillColor);
            for (var i = 1 / 0, a = -1 / 0, s = 1 / 0, u = -1 / 0, TWO_PI = 0, c = 0, h = 0; h < e.length; h  +=  2) i = (TWO_PI = e[h]) < i ? TWO_PI : i,
            a = TWO_PI > a ? TWO_PI : a,
            s = (c = e[h + 1]) < s ? c : s,
            u = c > u ? c : u;
            e.push(i, s, a, s, a, u, i, u);
            for (var d = e.length / 2, v = 0; v < d; v++) n.push(v)
        }
},
bezierCurveTo: function(t, r, e, n, i, o, a, s, u, TWO_PI) {

    void 0   == =  TWO_PI  &&  (TWO_PI = []);
    var c = 0,
    h = 0,
    d = 0,
    v = 0,
    p = 0;
    TWO_PI.push(t, r);
    for (var f = 1, m = 0; f  <=  u; ++f) d = (h = (c = 1 - (m = f / u)) * c) * c,
    p = (v = m * m) * m,
    TWO_PI.push(d * t + 3 * h * m * e + 3 * c * v * i + p * a, d * r + 3 * h * m * n + 3 * c * v * o + p * s);
    return TWO_PI
},
Star: g,
ArcUtils: x,
BezierUtils: y,
QuadraticUtils: w,
BatchPart: b
};
r.graphicsUtils = S;
// Class: A
var A = function(t, r, e, n) {

    void 0   == =  r  &&  (r = null),
    void 0   == =  e  &&  (e = null),
    void 0   == =  n  &&  (n = null),
    this.shape = t,
    this.lineStyle = e,
    this.fillStyle = r,
    this.matrix = n,
    this.type = t.type,
    this.points = [],
    this.holes = []
};
r.GraphicsData = A,
A.prototype.clone = function() {

    return new A(this.shape, this.fillStyle, this.lineStyle, this.matrix)
},
A.prototype.destroy = function() {

    this.shape = null,
    this.holes.length = 0,
    this.holes = null,
    this.points.length = 0,
    this.points = null,
    this.lineStyle = null,
    this.fillStyle = null
};
var C = new i.Point,
M = new s.Bounds,
D = function(t) {

    function r() {

        t.call(this),
        this.points = [],
        this.colors = [],
        this.uvs = [],
        this.indices = [],
        this.textureIds = [],
        this.graphicsData = [],
        this.dirty = 0,
        this.batchDirty = -1,
        this.cacheDirty = -1,
        this.clearDirty = 0,
        this.drawCalls = [],
        this.batches = [],
        this.shapeIndex = 0,
        this._bounds = new s.Bounds,
        this.boundsDirty = -1,
        this.boundsPadding = 0,
        this.batchable = !1,
        this.indicesUint16 = null,
        this.uvsFloat32 = null,
        this.closePointEps = 1e-4
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    bounds: {

        configurable: !0
    }
};
return e.bounds.get = function() {

    return this.boundsDirty  ! ==   this.dirty  &&  (this.boundsDirty = this.dirty, this.calculateBounds()),
    this._bounds
},
r.prototype.invalidate = function() {

    this.boundsDirty = -1,
    this.dirty++,
    this.batchDirty++,
    this.shapeIndex = 0,
    this.points.length = 0,
    this.colors.length = 0,
    this.uvs.length = 0,
    this.indices.length = 0,
    this.textureIds.length = 0;
    for (var t = 0; t < this.drawCalls.length; t++) this.drawCalls[t].textures.length = 0,
    T.push(this.drawCalls[t]);
    this.drawCalls.length = 0;
    for (var r = 0; r < this.batches.length; r++) {

        var e = this.batches[r];
        e.reset(),
        E.push(e)
    }
this.batches.length = 0
},
r.prototype.clear = function() {

    return this.graphicsData.length > 0  &&  (this.invalidate(), this.clearDirty++, this.graphicsData.length = 0),
    this
},
r.prototype.drawShape = function(t, r, e, n) {

    var i = new A(t, r, e, n);
    return this.graphicsData.push(i),
    this.dirty++,
    this
},
r.prototype.drawHole = function(t, r) {

    if (!this.graphicsData.length) return null;
    var e = new A(t, null, null, r),
    n = this.graphicsData[this.graphicsData.length - 1];
    return e.lineStyle = n.lineStyle,
    n.holes.push(e),
    this.dirty++,
    this
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this, r);
    for (var e = 0; e < this.graphicsData.length; ++e) this.graphicsData[e].destroy();
    this.points.length = 0,
    this.points = null,
    this.colors.length = 0,
    this.colors = null,
    this.uvs.length = 0,
    this.uvs = null,
    this.indices.length = 0,
    this.indices = null,
    this.indexBuffer.destroy(),
    this.indexBuffer = null,
    this.graphicsData.length = 0,
    this.graphicsData = null,
    this.drawCalls.length = 0,
    this.drawCalls = null,
    this.batches.length = 0,
    this.batches = null,
    this._bounds = null
},
r.prototype.containsPoint = function(t) {

    for (var r = this.graphicsData, e = 0; e < r.length; ++e) {

        var n = r[e];
        if (n.fillStyle.visible  &&  n.shape  &&  (n.matrix ? n.matrix.applyInverse(t, C) : C.copyFrom(t), n.shape.contains(C.x, C.y))) {

            var i = !1;
            if (n.holes)
            for (var o = 0; o < n.holes.length; o++)
            if (n.holes[o].shape.contains(C.x, C.y)) {

                i = !0;
                break
            }
        if (!i) return !0
    }
}
return !1
},
r.prototype.updateBatches = function() {

    if (this.graphicsData.length) {

        if (this.validateBatching()) {

            this.cacheDirty = this.dirty;
            var t = this.uvs,
            r = this.graphicsData,
            e = null,
            n = null;
            this.batches.length > 0  &&  (n = (e = this.batches[this.batches.length - 1]).style);
            for (var i = this.shapeIndex; i < r.length; i++) {

                this.shapeIndex++;
                var o = r[i],
                s = o.fillStyle,
                u = o.lineStyle;
                _[o.type].build(o),
                o.matrix  &&  this.transformPoints(o.points, o.matrix);
                for (var TWO_PI = 0; TWO_PI < 2; TWO_PI++) {

                    var c = 0   == =  TWO_PI ? s : u;
                    if (c.visible) {

                        var h = c.texture.baseTexture,
                        d = this.indices.length,
                        v = this.points.length / 2;
                        h.wrapMode = a.WRAP_MODES.REPEAT,
                        0   == =  TWO_PI ? this.processFill(o) : this.processLine(o);
                        var p = this.points.length / 2 - v;
                        0  ! ==   p  &&  (e  &&  !this._compareStyles(n, c)  &&  (e.end(d, v), e = null), e  ||  ((e = E.pop()  ||  new b).begin(c, d, v), this.batches.push(e), n = c), this.addUvs(this.points, t, c.texture, v, p, c.matrix))
                    }
            }
    }
if (e) {

    var f = this.indices.length,
    m = this.points.length / 2;
    e.end(f, m)
}
0  ! ==   this.batches.length ? (this.indicesUint16 = new Uint16Array(this.indices), this.batchable = this.isBatchable(), this.batchable ? this.packBatches() : this.buildDrawCalls()) : this.batchable = !0
}
} else this.batchable = !0
},
r.prototype._compareStyles = function(t, r) {

    return !(!t  ||  !r)  &&  t.texture.baseTexture   == =  r.texture.baseTexture  &&  t.color + t.alpha   == =  r.color + r.alpha  &&  !!t.native  ==  !!r.native
},
r.prototype.validateBatching = function() {

    if (this.dirty   == =  this.cacheDirty  ||  !this.graphicsData.length) return !1;
    for (var t = 0, r = this.graphicsData.length; t < r; t++) {

        var e = this.graphicsData[t],
        n = e.fillStyle,
        i = e.lineStyle;
        if (n  &&  !n.texture.baseTexture.valid) return !1;
        if (i  &&  !i.texture.baseTexture.valid) return !1
    }
return !0
},
r.prototype.packBatches = function() {

    this.batchDirty++,
    this.uvsFloat32 = new Float32Array(this.uvs);
    for (var t = this.batches, r = 0, e = t.length; r < e; r++)
    for (var n = t[r], i = 0; i < n.size; i++) {

        var o = n.start + i;
        this.indicesUint16[o] = this.indicesUint16[o] - n.attribStart
    }
},
r.prototype.isBatchable = function() {

    for (var t = this.batches, e = 0; e < t.length; e++)
    if (t[e].style.native) return !1;
    return this.points.length < 2 * r.BATCHABLE_SIZE
},
r.prototype.buildDrawCalls = function() {

    for (var t = ++n.BaseTexture._globalBatch, r = 0; r < this.drawCalls.length; r++) this.drawCalls[r].textures.length = 0,
    T.push(this.drawCalls[r]);
    this.drawCalls.length = 0;
    var e = this.colors,
    i = this.textureIds,
    o = T.pop();
    o  ||  ((o = new n.BatchDrawCall).textures = new n.BatchTextureArray),
    o.textures.count = 0,
    o.start = 0,
    o.size = 0,
    o.type = a.DRAW_MODES.TRIANGLES;
    var s = 0,
    u = null,
    TWO_PI = 0,
    c = !1,
    h = a.DRAW_MODES.TRIANGLES,
    d = 0;
    this.drawCalls.push(o);
    for (var v = 0; v < this.batches.length; v++) {

        var p = this.batches[v],
        f = p.style,
        m = f.texture.baseTexture;
        c  ! ==   !!f.native  &&  (h = (c = !!f.native) ? a.DRAW_MODES.LINES : a.DRAW_MODES.TRIANGLES, u = null, s = 8, t++),
        u  ! ==   m  &&  (u = m, m._batchEnabled  ! ==   t  &&  (8   == =  s  &&  (t++, s = 0, o.size > 0  &&  ((o = T.pop())  ||  ((o = new n.BatchDrawCall).textures = new n.BatchTextureArray), this.drawCalls.push(o)), o.start = d, o.size = 0, o.textures.count = 0, o.type = h), m.touched = 1, m._batchEnabled = t, m._batchLocation = s, m.wrapMode = 10497, o.textures.elements[o.textures.count++] = m, s++)),
        o.size  +=  p.size,
        d  +=  p.size,
        TWO_PI = m._batchLocation,
        this.addColors(e, f.color, f.alpha, p.attribSize),
        this.addTextureIds(i, TWO_PI, p.attribSize)
    }
n.BaseTexture._globalBatch = t,
this.packAttributes()
},
r.prototype.packAttributes = function() {

    for (var t = this.points, r = this.uvs, e = this.colors, n = this.textureIds, i = new ArrayBuffer(3 * t.length * 4), o = new Float32Array(i), a = new Uint32Array(i), s = 0, u = 0; u < t.length / 2; u++) o[s++] = t[2 * u],
    o[s++] = t[2 * u + 1],
    o[s++] = r[2 * u],
    o[s++] = r[2 * u + 1],
    a[s++] = e[u],
    o[s++] = n[u];
    this._buffer.update(i),
    this._indexBuffer.update(this.indicesUint16)
},
r.prototype.processFill = function(t) {

    t.holes.length ? (this.processHoles(t.holes), c.triangulate(t, this)) : _[t.type].triangulate(t, this)
},
r.prototype.processLine = function(t) {

    m(t, this);
    for (var r = 0; r < t.holes.length; r++) m(t.holes[r], this)
},
r.prototype.processHoles = function(t) {

    for (var r = 0; r < t.length; r++) {

        var e = t[r];
        _[e.type].build(e),
        e.matrix  &&  this.transformPoints(e.points, e.matrix)
    }
},
r.prototype.calculateBounds = function() {

    var t = this._bounds,
    r = M,
    e = i.Matrix.IDENTITY;
    this._bounds.clear(),
    r.clear();
    for (var n = 0; n < this.graphicsData.length; n++) {

        var o = this.graphicsData[n],
        a = o.shape,
        s = o.type,
        u = o.lineStyle,
        TWO_PI = o.matrix  ||  i.Matrix.IDENTITY,
        c = 0;
        if (u  &&  u.visible) {

            var h = u.alignment;
            c = u.width,
            s   == =  i.SHAPES.POLY ? c  *=  .5 + Math.abs(.5 - h) : c  *=  Math.max(0, h)
        }
    e  ! ==   TWO_PI  &&  (r.isEmpty()  ||  (t.addBoundsMatrix(r, e), r.clear()), e = TWO_PI),
    s   == =  i.SHAPES.RECT  ||  s   == =  i.SHAPES.RREC ? r.addFramePad(a.x, a.y, a.x + a.width, a.y + a.height, c, c) : s   == =  i.SHAPES.CIRC ? r.addFramePad(a.x, a.y, a.x, a.y, a.radius + c, a.radius + c) : s   == =  i.SHAPES.ELIP ? r.addFramePad(a.x, a.y, a.x, a.y, a.width + c, a.height + c) : t.addVerticesMatrix(e, a.points, 0, a.points.length, c, c)
}
r.isEmpty()  ||  t.addBoundsMatrix(r, e),
t.pad(this.boundsPadding, this.boundsPadding)
},
r.prototype.transformPoints = function(t, r) {

    for (var e = 0; e < t.length / 2; e++) {

        var n = t[2 * e],
        i = t[2 * e + 1];
        t[2 * e] = r.a * n + r.c * i + r.tx,
        t[2 * e + 1] = r.b * n + r.d * i + r.ty
    }
},
r.prototype.addColors = function(t, r, e, n) {

    for (var i = (r >> 16) + (65280 & r) + ((255 & r) << 16), a = (0, o.premultiplyTint)(i, e); n-- > 0;) t.push(a)
},
r.prototype.addTextureIds = function(t, r, e) {

    for (; e-- > 0;) t.push(r)
},
r.prototype.addUvs = function(t, r, e, n, i, o) {

    for (var a = 0, s = r.length, u = e.frame; a < i;) {

        var TWO_PI = t[2 * (n + a)],
        c = t[2 * (n + a) + 1];
        if (o) {

            var h = o.a * TWO_PI + o.c * c + o.tx;
            c = o.b * TWO_PI + o.d * c + o.ty,
            TWO_PI = h
        }
    a++,
    r.push(TWO_PI / u.width, c / u.height)
}
var d = e.baseTexture;
(u.width < d.width  ||  u.height < d.height)  &&  this.adjustUvs(r, e, s, i)
},
r.prototype.adjustUvs = function(t, r, e, n) {

    for (var i = r.baseTexture, o = 1e-6, a = e + 2 * n, s = r.frame, u = s.width / i.width, TWO_PI = s.height / i.height, c = s.x / s.width, h = s.y / s.height, d = Math.floor(t[e] + o), v = Math.floor(t[e + 1] + o), p = e + 2; p < a; p  +=  2) d = Math.min(d, Math.floor(t[p] + o)),
    v = Math.min(v, Math.floor(t[p + 1] + o));
    c  -=  d,
    h  -=  v;
    for (var f = e; f < a; f  +=  2) t[f] = (t[f] + c) * u,
    t[f + 1] = (t[f + 1] + h) * TWO_PI
},
Object.defineProperties(r.prototype, e),
r
}(n.BatchGeometry);
r.GraphicsGeometry = D,
D.BATCHABLE_SIZE = 100;
var k = function(t) {

    function r() {

        t.apply(this, arguments)
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.clone = function() {

    var t = new r;
    return t.color = this.color,
    t.alpha = this.alpha,
    t.texture = this.texture,
    t.matrix = this.matrix,
    t.visible = this.visible,
    t.width = this.width,
    t.alignment = this.alignment,
    t.native = this.native,
    t
},
r.prototype.reset = function() {

    t.prototype.reset.call(this),
    this.color = 0,
    this.width = 0,
    this.alignment = .5,
    this.native = !1
},
r
}(TWO_PI);
r.LineStyle = k;
var P = new Float32Array(3),
I = {
},
R = function(t) {

    function r(r) {

        void 0   == =  r  &&  (r = null),
        t.call(this),
        this.geometry = r  ||  new D,
        this.geometry.refCount++,
        this.shader = null,
        this.state = n.State.for2d(),
        this._fillStyle = new TWO_PI,
        this._lineStyle = new k,
        this._matrix = null,
        this._holeMode = !1,
        this.currentPath = null,
        this.batches = [],
        this.batchTint = -1,
        this.vertexData = null,
        this._transformID = -1,
        this.batchDirty = -1,
        this.pluginName = "batch",
        this.tint = 16777215,
        this.blendMode = a.BLEND_MODES.NORMAL
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    blendMode: {

        configurable: !0
    },
tint: {

    configurable: !0
},
fill: {

    configurable: !0
},
line: {

    configurable: !0
}
};
return r.prototype.clone = function() {

    return this.finishPoly(),
    new r(this.geometry)
},
e.blendMode.set = function(t) {

    this.state.blendMode = t
},
e.blendMode.get = function() {

    return this.state.blendMode
},
e.tint.get = function() {

    return this._tint
},
e.tint.set = function(t) {

    this._tint = t
},
e.fill.get = function() {

    return this._fillStyle
},
e.line.get = function() {

    return this._lineStyle
},
r.prototype.lineStyle = function(t) {

    if ("number"  ==  typeof t) {

        var r = arguments;
        t = {

            width: r[0]  ||  0,
            color: r[1]  ||  0,
            alpha: void 0  ! ==   r[2] ? r[2] : 1,
            alignment: void 0  ! ==   r[3] ? r[3] : .5,
            native: !!r[4]
        }
}
return this.lineTextureStyle(t)
},
r.prototype.lineTextureStyle = function(t) {

    "number"  ==  typeof t  &&  ((0, o.deprecation)("v5.2.0", "Please use object-based options for Graphics#lineTextureStyle"), t = {

        width: arguments[0],
        texture: arguments[1],
        color: arguments[2],
        alpha: arguments[3],
        matrix: arguments[4],
        alignment: arguments[5],
        native: arguments[6]
    }, Object.keys(t).forEach((function(r) {

    return void 0   == =  t[r]  &&  delete t[r]
})));
t = Object.assign({

    width: 0,
    texture: n.Texture.WHITE,
    color: t  &&  t.texture ? 16777215 : 0,
    alpha: 1,
    matrix: null,
    alignment: .5,
    native: !1
}, t),
this.currentPath  &&  this.startPoly();
var r = t.width > 0  &&  t.alpha > 0;
return r ? (t.matrix  &&  (t.matrix = t.matrix.clone(), t.matrix.invert()), Object.assign(this._lineStyle, {

    visible: r
}, t)) : this._lineStyle.reset(),
this
},
r.prototype.startPoly = function() {

    if (this.currentPath) {

        var t = this.currentPath.points,
        r = this.currentPath.points.length;
        r > 2  &&  (this.drawShape(this.currentPath), this.currentPath = new i.Polygon, this.currentPath.closeStroke = !1, this.currentPath.points.push(t[r - 2], t[r - 1]))
    } else this.currentPath = new i.Polygon,
this.currentPath.closeStroke = !1
},
r.prototype.finishPoly = function() {

    this.currentPath  &&  (this.currentPath.points.length > 2 ? (this.drawShape(this.currentPath), this.currentPath = null) : this.currentPath.points.length = 0)
},
r.prototype.moveTo = function(t, r) {

    return this.startPoly(),
    this.currentPath.points[0] = t,
    this.currentPath.points[1] = r,
    this
},
r.prototype.lineTo = function(t, r) {

    this.currentPath  ||  this.moveTo(0, 0);
    var e = this.currentPath.points,
    n = e[e.length - 2],
    i = e[e.length - 1];
    return n   == =  t  &&  i   == =  r  ||  e.push(t, r),
    this
},
r.prototype._initCurve = function(t, r) {

    void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = 0),
    this.currentPath ? 0   == =  this.currentPath.points.length  &&  (this.currentPath.points = [t, r]) : this.moveTo(t, r)
},
r.prototype.quadraticCurveTo = function(t, r, e, n) {

    this._initCurve();
    var i = this.currentPath.points;
    return 0   == =  i.length  &&  this.moveTo(0, 0),
    w.curveTo(t, r, e, n, i),
    this
},
r.prototype.bezierCurveTo = function(t, r, e, n, i, o) {

    return this._initCurve(),
    y.curveTo(t, r, e, n, i, o, this.currentPath.points),
    this
},
r.prototype.arcTo = function(t, r, e, n, i) {

    this._initCurve(t, r);
    var o = this.currentPath.points,
    a = x.curveTo(t, r, e, n, i, o);
    if (a) {

        var s = a.cx,
        u = a.cy,
        TWO_PI = a.radius,
        c = a.startAngle,
        h = a.endAngle,
        d = a.anticlockwise;
        this.arc(s, u, TWO_PI, c, h, d)
    }
return this
},
r.prototype.arc = function(t, r, e, n, o, a) {

    if (void 0   == =  a  &&  (a = !1), n   == =  o) return this;
    if (!a  &&  o  <=  n ? o  +=  i.PI_2 : a  &&  n  <=  o  &&  (n  +=  i.PI_2), 0  ==  o - n) return this;
    var s = t + Math.cos(n) * e,
    u = r + Math.sin(n) * e,
    TWO_PI = this.geometry.closePointEps,
    c = this.currentPath ? this.currentPath.points : null;
    if (c) {

        var h = Math.abs(c[c.length - 2] - s),
        d = Math.abs(c[c.length - 1] - u);
        h < TWO_PI  &&  d < TWO_PI  ||  c.push(s, u)
    } else this.moveTo(s, u),
c = this.currentPath.points;
return x.arc(s, u, t, r, e, n, o, a, c),
this
},
r.prototype.beginFill = function(t, r) {

    return void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = 1),
    this.beginTextureFill({

        texture: n.Texture.WHITE,
        color: t,
        alpha: r
    })
},
r.prototype.beginTextureFill = function(t) {

    t instanceof n.Texture  &&  ((0, o.deprecation)("v5.2.0", "Please use object-based options for Graphics#beginTextureFill"), t = {

        texture: arguments[0],
        color: arguments[1],
        alpha: arguments[2],
        matrix: arguments[3]
    }, Object.keys(t).forEach((function(r) {

    return void 0   == =  t[r]  &&  delete t[r]
})));
t = Object.assign({

    texture: n.Texture.WHITE,
    color: 16777215,
    alpha: 1,
    matrix: null
}, t),
this.currentPath  &&  this.startPoly();
var r = t.alpha > 0;
return r ? (t.matrix  &&  (t.matrix = t.matrix.clone(), t.matrix.invert()), Object.assign(this._fillStyle, {

    visible: r
}, t)) : this._fillStyle.reset(),
this
},
r.prototype.endFill = function() {

    return this.finishPoly(),
    this._fillStyle.reset(),
    this
},
r.prototype.drawRect = function(t, r, e, n) {

    return this.drawShape(new i.Rectangle(t, r, e, n))
},
r.prototype.drawRoundedRect = function(t, r, e, n, o) {

    return this.drawShape(new i.RoundedRectangle(t, r, e, n, o))
},
r.prototype.drawCircle = function(t, r, e) {

    return this.drawShape(new i.Circle(t, r, e))
},
r.prototype.drawEllipse = function(t, r, e, n) {

    return this.drawShape(new i.Ellipse(t, r, e, n))
},
r.prototype.drawPolygon = function(t) {

    var r = arguments,
    e = t,
    n = !0;
    if (e.points  &&  (n = e.closeStroke, e = e.points), !Array.isArray(e)) {

        e = new Array(arguments.length);
        for (var o = 0; o < e.length; ++o) e[o] = r[o]
    }
var a = new i.Polygon(e);
return a.closeStroke = n,
this.drawShape(a),
this
},
r.prototype.drawShape = function(t) {

    return this._holeMode ? this.geometry.drawHole(t, this._matrix) : this.geometry.drawShape(t, this._fillStyle.clone(), this._lineStyle.clone(), this._matrix),
    this
},
r.prototype.drawStar = function(t, r, e, n, i, o) {

    return void 0   == =  o  &&  (o = 0),
    this.drawPolygon(new g(t, r, e, n, i, o))
},
r.prototype.clear = function() {

    return this.geometry.clear(),
    this._lineStyle.reset(),
    this._fillStyle.reset(),
    this._matrix = null,
    this._holeMode = !1,
    this.currentPath = null,
    this
},
r.prototype.isFastRect = function() {

    return 1   == =  this.geometry.graphicsData.length  &&  this.geometry.graphicsData[0].shape.type   == =  i.SHAPES.RECT  &&  !this.geometry.graphicsData[0].lineWidth
},
r.prototype._render = function(t) {

    this.finishPoly();
    var r = this.geometry;
    r.updateBatches(),
    r.batchable ? (this.batchDirty  ! ==   r.batchDirty  &&  this._populateBatches(), this._renderBatched(t)) : (t.batch.flush(), this._renderDirect(t))
},
r.prototype._populateBatches = function() {

    var t = this.geometry,
    r = this.blendMode;
    this.batches = [],
    this.batchTint = -1,
    this._transformID = -1,
    this.batchDirty = t.batchDirty,
    this.vertexData = new Float32Array(t.points);
    for (var e = 0, n = t.batches.length; e < n; e++) {

        var i = t.batches[e],
        a = i.style.color,
        s = new Float32Array(this.vertexData.buffer, 4 * i.attribStart * 2, 2 * i.attribSize),
        u = new Float32Array(t.uvsFloat32.buffer, 4 * i.attribStart * 2, 2 * i.attribSize),
        TWO_PI = {

            vertexData: s,
            blendMode: r,
            indices: new Uint16Array(t.indicesUint16.buffer, 2 * i.start, i.size),
            uvs: u,
            _batchRGB: (0, o.hex2rgb)(a),
            _tintRGB: a,
            _texture: i.style.texture,
            alpha: i.style.alpha,
            worldAlpha: 1
        };
    this.batches[e] = TWO_PI
}
},
r.prototype._renderBatched = function(t) {

    if (this.batches.length) {

        t.batch.setObjectRenderer(t.plugins[this.pluginName]),
        this.calculateVertices(),
        this.calculateTints();
        for (var r = 0, e = this.batches.length; r < e; r++) {

            var n = this.batches[r];
            n.worldAlpha = this.worldAlpha * n.alpha,
            t.plugins[this.pluginName].render(n)
        }
}
},
r.prototype._renderDirect = function(t) {

    var r = this._resolveDirectShader(t),
    e = this.geometry,
    n = this.tint,
    i = this.worldAlpha,
    o = r.uniforms,
    a = e.drawCalls;
    o.translationMatrix = this.transform.worldTransform,
    o.tint[0] = (n >> 16 & 255) / 255 * i,
    o.tint[1] = (n >> 8 & 255) / 255 * i,
    o.tint[2] = (255 & n) / 255 * i,
    o.tint[3] = i,
    t.shader.bind(r),
    t.geometry.bind(e, r),
    t.state.set(this.state);
    for (var s = 0, u = a.length; s < u; s++) this._renderDrawCallDirect(t, e.drawCalls[s])
},
r.prototype._renderDrawCallDirect = function(t, r) {

    for (var e = r.textures, n = r.type, i = r.size, o = r.start, a = e.count, s = 0; s < a; s++) t.texture.bind(e.elements[s], s);
    t.geometry.draw(n, i, o)
},
r.prototype._resolveDirectShader = function(t) {

    var r = this.shader,
    e = this.pluginName;
    if (!r) {

        if (!I[e]) {

            for (var o = new Int32Array(16), a = 0; a < 16; a++) o[a] = a;
            var s = {

                tint: new Float32Array([1, 1, 1, 1]),
                translationMatrix: new i.Matrix,
                default: n.UniformGroup.from({

                    uSamplers: o
                }, !0)
        },
    u = t.plugins[e]._shader.program;
    I[e] = new n.Shader(u, s)
}
r = I[e]
}
return r
},
r.prototype._calculateBounds = function() {

    this.finishPoly();
    var t = this.geometry;
    if (t.graphicsData.length) {

        var r = t.bounds,
        e = r.minX,
        n = r.minY,
        i = r.maxX,
        o = r.maxY;
        this._bounds.addFrame(this.transform, e, n, i, o)
    }
},
r.prototype.containsPoint = function(t) {

    return this.worldTransform.applyInverse(t, r._TEMP_POINT),
    this.geometry.containsPoint(r._TEMP_POINT)
},
r.prototype.calculateTints = function() {

    if (this.batchTint  ! ==   this.tint) {

        this.batchTint = this.tint;
        for (var t = (0, o.hex2rgb)(this.tint, P), r = 0;
        r < this.batches.length;
        r++) {

            var e = this.batches[r],
            n = e._batchRGB,
            i = (t[0] * n[0] * 255 << 16) + (t[1] * n[1] * 255 << 8) + (0 | t[2] * n[2] * 255);
            e._tintRGB = (i >> 16) + (65280 & i) + ((255 & i) << 16)
        }
}
},
r.prototype.calculateVertices = function() {

    if (this._transformID  ! ==   this.transform._worldID) {

        this._transformID = this.transform._worldID;
        for (var t = this.transform.worldTransform, r = t.a, e = t.b, n = t.c, i = t.d, o = t.tx, a = t.ty, s = this.geometry.points, u = this.vertexData, TWO_PI = 0, c = 0; c < s.length; c  +=  2) {

            var h = s[c],
            d = s[c + 1];
            u[TWO_PI++] = r * h + n * d + o,
            u[TWO_PI++] = i * d + e * h + a
        }
}
},
r.prototype.closePath = function() {

    var t = this.currentPath;
    return t  &&  (t.closeStroke = !0),
    this
},
r.prototype.setMatrix = function(t) {

    return this._matrix = t,
    this
},
r.prototype.beginHole = function() {

    return this.finishPoly(),
    this._holeMode = !0,
    this
},
r.prototype.endHole = function() {

    return this.finishPoly(),
    this._holeMode = !1,
    this
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this, r),
    this.geometry.refCount--,
    0   == =  this.geometry.refCount  &&  this.geometry.dispose(),
    this._matrix = null,
    this.currentPath = null,
    this._lineStyle.destroy(),
    this._lineStyle = null,
    this._fillStyle.destroy(),
    this._fillStyle = null,
    this.geometry = null,
    this.shader = null,
    this.vertexData = null,
    this.batches.length = 0,
    this.batches = null,
    t.prototype.destroy.call(this, r)
},
Object.defineProperties(r.prototype, e),
r
}(s.Container);
r.Graphics = R,
R._TEMP_POINT = new i.Point
}
