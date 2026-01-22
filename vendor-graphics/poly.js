/**
 * Module: POLY
 * Original ID: 2645
 * Exports: POLY, RECT, CIRC, ELIP, RREC, IDENTITY
 */

(t, r) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.groupD8 = r.Transform = r.SHAPES = r.RoundedRectangle = r.Rectangle = r.RAD_TO_DEG = r.Polygon = r.Point = r.PI_2 = r.ObservablePoint = r.Matrix = r.Ellipse = r.DEG_TO_RAD = r.Circle = void 0;
/*!
* @pixi/math - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/math is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
var e = function() {

    function t(t, r) {

        void 0   == =  t  &&  (t = 0),
        void 0   == =  r  &&  (r = 0),
        this.x = t,
        this.y = r
    }
return t.prototype.clone = function() {

    return new t(this.x, this.y)
},
t.prototype.copyFrom = function(t) {

    return this.set(t.x, t.y),
    this
},
t.prototype.copyTo = function(t) {

    return t.set(this.x, this.y),
    t
},
t.prototype.equals = function(t) {

    return t.x   == =  this.x  &&  t.y   == =  this.y
},
t.prototype.set = function(t, r) {

    return void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = t),
    this.x = t,
    this.y = r,
    this
},
t
}();
r.Point = e;
var n = function() {

    function t(t, r, e, n) {

        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = 0),
        this._x = e,
        this._y = n,
        this.cb = t,
        this.scope = r
    }
return t.prototype.clone = function(r, e) {

    return void 0   == =  r  &&  (r = this.cb),
    void 0   == =  e  &&  (e = this.scope),
    new t(r, e, this._x, this._y)
},
t.prototype.set = function(t, r) {

    return void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = t),
    this._x   == =  t  &&  this._y   == =  r  ||  (this._x = t, this._y = r, this.cb.call(this.scope)),
    this
},
t.prototype.copyFrom = function(t) {

    return this._x   == =  t.x  &&  this._y   == =  t.y  ||  (this._x = t.x, this._y = t.y, this.cb.call(this.scope)),
    this
},
t.prototype.copyTo = function(t) {

    return t.set(this._x, this._y),
    t
},
t.prototype.equals = function(t) {

    return t.x   == =  this._x  &&  t.y   == =  this._y
},
Object.defineProperty(t.prototype, "x", {

    get: function() {

        return this._x
    },
set: function(t) {

    this._x  ! ==   t  &&  (this._x = t, this.cb.call(this.scope))
},
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "y", {

    get: function() {

        return this._y
    },
set: function(t) {

    this._y  ! ==   t  &&  (this._y = t, this.cb.call(this.scope))
},
enumerable: !0,
configurable: !0
}),
t
}();
r.ObservablePoint = n;
var TWO_PI = 2 * Math.PI;
r.PI_2 = TWO_PI;
var o = 180 / Math.PI;
r.RAD_TO_DEG = o;
var a,
s = Math.PI / 180;
r.DEG_TO_RAD = s,
r.SHAPES = a,
function(t) {

    t[t.POLY = 0] = "POLY",
    t[t.RECT = 1] = "RECT",
    t[t.CIRC = 2] = "CIRC",
    t[t.ELIP = 3] = "ELIP",
    t[t.RREC = 4] = "RREC"
}(a  ||  (r.SHAPES = a = {
}));
var u = function() {

    function t(t, r, e, n, TWO_PI, o) {

        void 0   == =  t  &&  (t = 1),
        void 0   == =  r  &&  (r = 0),
        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = 1),
        void 0   == =  TWO_PI  &&  (TWO_PI = 0),
        void 0   == =  o  &&  (o = 0),
        this.array = null,
        this.a = t,
        this.b = r,
        this.c = e,
        this.d = n,
        this.tx = TWO_PI,
        this.ty = o
    }
return t.prototype.fromArray = function(t) {

    this.a = t[0],
    this.b = t[1],
    this.c = t[3],
    this.d = t[4],
    this.tx = t[2],
    this.ty = t[5]
},
t.prototype.set = function(t, r, e, n, TWO_PI, o) {

    return this.a = t,
    this.b = r,
    this.c = e,
    this.d = n,
    this.tx = TWO_PI,
    this.ty = o,
    this
},
t.prototype.toArray = function(t, r) {

    this.array  ||  (this.array = new Float32Array(9));
    var e = r  ||  this.array;
    return t ? (e[0] = this.a, e[1] = this.b, e[2] = 0, e[3] = this.c, e[4] = this.d, e[5] = 0, e[6] = this.tx, e[7] = this.ty, e[8] = 1) : (e[0] = this.a, e[1] = this.c, e[2] = this.tx, e[3] = this.b, e[4] = this.d, e[5] = this.ty, e[6] = 0, e[7] = 0, e[8] = 1),
    e
},
t.prototype.apply = function(t, r) {

    r = r  ||  new e;
    var n = t.x,
    TWO_PI = t.y;
    return r.x = this.a * n + this.c * TWO_PI + this.tx,
    r.y = this.b * n + this.d * TWO_PI + this.ty,
    r
},
t.prototype.applyInverse = function(t, r) {

    r = r  ||  new e;
    var n = 1 / (this.a * this.d + this.c * -this.b),
    TWO_PI = t.x,
    o = t.y;
    return r.x = this.d * n * TWO_PI + -this.c * n * o + (this.ty * this.c - this.tx * this.d) * n,
    r.y = this.a * n * o + -this.b * n * TWO_PI + (-this.ty * this.a + this.tx * this.b) * n,
    r
},
t.prototype.translate = function(t, r) {

    return this.tx  +=  t,
    this.ty  +=  r,
    this
},
t.prototype.scale = function(t, r) {

    return this.a  *=  t,
    this.d  *=  r,
    this.c  *=  t,
    this.b  *=  r,
    this.tx  *=  t,
    this.ty  *=  r,
    this
},
t.prototype.rotate = function(t) {

    var r = Math.cos(t),
    e = Math.sin(t),
    n = this.a,
    TWO_PI = this.c,
    o = this.tx;
    return this.a = n * r - this.b * e,
    this.b = n * e + this.b * r,
    this.c = TWO_PI * r - this.d * e,
    this.d = TWO_PI * e + this.d * r,
    this.tx = o * r - this.ty * e,
    this.ty = o * e + this.ty * r,
    this
},
t.prototype.append = function(t) {

    var r = this.a,
    e = this.b,
    n = this.c,
    TWO_PI = this.d;
    return this.a = t.a * r + t.b * n,
    this.b = t.a * e + t.b * TWO_PI,
    this.c = t.c * r + t.d * n,
    this.d = t.c * e + t.d * TWO_PI,
    this.tx = t.tx * r + t.ty * n + this.tx,
    this.ty = t.tx * e + t.ty * TWO_PI + this.ty,
    this
},
t.prototype.setTransform = function(t, r, e, n, TWO_PI, o, a, s, u) {

    return this.a = Math.cos(a + u) * TWO_PI,
    this.b = Math.sin(a + u) * TWO_PI,
    this.c = -Math.sin(a - s) * o,
    this.d = Math.cos(a - s) * o,
    this.tx = t - (e * this.a + n * this.c),
    this.ty = r - (e * this.b + n * this.d),
    this
},
t.prototype.prepend = function(t) {

    var r = this.tx;
    if (1  ! ==   t.a  ||  0  ! ==   t.b  ||  0  ! ==   t.c  ||  1  ! ==   t.d) {

        var e = this.a,
        n = this.c;
        this.a = e * t.a + this.b * t.c,
        this.b = e * t.b + this.b * t.d,
        this.c = n * t.a + this.d * t.c,
        this.d = n * t.b + this.d * t.d
    }
return this.tx = r * t.a + this.ty * t.c + t.tx,
this.ty = r * t.b + this.ty * t.d + t.ty,
this
},
t.prototype.decompose = function(t) {

    var r = this.a,
    e = this.b,
    n = this.c,
    o = this.d,
    a = -Math.atan2(-n, o),
    s = Math.atan2(e, r),
    u = Math.abs(a + s);
    return u < 1e-5  ||  Math.abs(TWO_PI - u) < 1e-5 ? (t.rotation = s, t.skew.x = t.skew.y = 0) : (t.rotation = 0, t.skew.x = a, t.skew.y = s),
    t.scale.x = Math.sqrt(r * r + e * e),
    t.scale.y = Math.sqrt(n * n + o * o),
    t.position.x = this.tx,
    t.position.y = this.ty,
    t
},
t.prototype.invert = function() {

    var t = this.a,
    r = this.b,
    e = this.c,
    n = this.d,
    TWO_PI = this.tx,
    o = t * n - r * e;
    return this.a = n / o,
    this.b = -r / o,
    this.c = -e / o,
    this.d = t / o,
    this.tx = (e * this.ty - n * TWO_PI) / o,
    this.ty = -(t * this.ty - r * TWO_PI) / o,
    this
},
t.prototype.identity = function() {

    return this.a = 1,
    this.b = 0,
    this.c = 0,
    this.d = 1,
    this.tx = 0,
    this.ty = 0,
    this
},
t.prototype.clone = function() {

    var r = new t;
    return r.a = this.a,
    r.b = this.b,
    r.c = this.c,
    r.d = this.d,
    r.tx = this.tx,
    r.ty = this.ty,
    r
},
t.prototype.copyTo = function(t) {

    return t.a = this.a,
    t.b = this.b,
    t.c = this.c,
    t.d = this.d,
    t.tx = this.tx,
    t.ty = this.ty,
    t
},
t.prototype.copyFrom = function(t) {

    return this.a = t.a,
    this.b = t.b,
    this.c = t.c,
    this.d = t.d,
    this.tx = t.tx,
    this.ty = t.ty,
    this
},
Object.defineProperty(t, "IDENTITY", {

    get: function() {

        return new t
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t, "TEMP_MATRIX", {

    get: function() {

        return new t
    },
enumerable: !0,
configurable: !0
}),
t
}();
r.Matrix = u;
var l = [1,
    1,
    0,
    -1,
    -1,
    -1,
    0,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    0,
    1],
c = [0,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    0,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1],
h = [0,
    -1,
    -1,
    -1,
    0,
    1,
    1,
    1,
    0,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1],
d = [1,
    1,
    0,
    -1,
    -1,
    -1,
    0,
    1,
    -1,
    -1,
    0,
    1,
    1,
    1,
    0,
    -1],
v = [],
p = [],
f = Math.sign;
! function() {

    for (var t = 0; t < 16; t++) {

        var r = [];
        v.push(r);
        for (var e = 0; e < 16; e++)
        for (var n = f(l[t] * l[e] + h[t] * c[e]), TWO_PI = f(c[t] * l[e] + d[t] * c[e]), o = f(l[t] * h[e] + h[t] * d[e]), a = f(c[t] * h[e] + d[t] * d[e]), s = 0; s < 16; s++)
        if (l[s]   == =  n  &&  c[s]   == =  TWO_PI  &&  h[s]   == =  o  &&  d[s]   == =  a) {

            r.push(s);
            break
        }
}
for (t = 0; t < 16; t++) {

    var m = new u;
    m.set(l[t], c[t], h[t], d[t], 0, 0),
    p.push(m)
}
}();
var m = {

    E: 0,
    SE: 1,
    S: 2,
    SW: 3,
    W: 4,
    NW: 5,
    N: 6,
    NE: 7,
    MIRROR_VERTICAL: 8,
    MAIN_DIAGONAL: 10,
    MIRROR_HORIZONTAL: 12,
    REVERSE_DIAGONAL: 14,
    uX: function(t) {

        return l[t]
    },
uY: function(t) {

    return c[t]
},
vX: function(t) {

    return h[t]
},
vY: function(t) {

    return d[t]
},
inv: function(t) {

    return 8 & t ? 15 & t : 7 & -t
},
add: function(t, r) {

    return v[t][r]
},
sub: function(t, r) {

    return v[t][m.inv(r)]
},
rotate180: function(t) {

    return 4 ^ t
},
isVertical: function(t) {

    return 2  ==  (3 & t)
},
byDirection: function(t, r) {

    return 2 * Math.abs(t)  <=  Math.abs(r) ? r  >=  0 ? m.S : m.N : 2 * Math.abs(r)  <=  Math.abs(t) ? t > 0 ? m.E : m.W : r > 0 ? t > 0 ? m.SE : m.SW : t > 0 ? m.NE : m.NW
},
matrixAppendRotationInv: function(t, r, e, n) {

    void 0   == =  e  &&  (e = 0),
    void 0   == =  n  &&  (n = 0);
    var TWO_PI = p[m.inv(r)];
    TWO_PI.tx = e,
    TWO_PI.ty = n,
    t.append(TWO_PI)
}
};
r.groupD8 = m;
var g = function() {

    function t() {

        this.worldTransform = new u,
        this.localTransform = new u,
        this.position = new n(this.onChange, this, 0, 0),
        this.scale = new n(this.onChange, this, 1, 1),
        this.pivot = new n(this.onChange, this, 0, 0),
        this.skew = new n(this.updateSkew, this, 0, 0),
        this._rotation = 0,
        this._cx = 1,
        this._sx = 0,
        this._cy = 0,
        this._sy = 1,
        this._localID = 0,
        this._currentLocalID = 0,
        this._worldID = 0,
        this._parentID = 0
    }
return t.prototype.onChange = function() {

    this._localID++
},
t.prototype.updateSkew = function() {

    this._cx = Math.cos(this._rotation + this.skew.y),
    this._sx = Math.sin(this._rotation + this.skew.y),
    this._cy = -Math.sin(this._rotation - this.skew.x),
    this._sy = Math.cos(this._rotation - this.skew.x),
    this._localID++
},
t.prototype.updateLocalTransform = function() {

    var t = this.localTransform;
    this._localID  ! ==   this._currentLocalID  &&  (t.a = this._cx * this.scale.x, t.b = this._sx * this.scale.x, t.c = this._cy * this.scale.y, t.d = this._sy * this.scale.y, t.tx = this.position.x - (this.pivot.x * t.a + this.pivot.y * t.c), t.ty = this.position.y - (this.pivot.x * t.b + this.pivot.y * t.d), this._currentLocalID = this._localID, this._parentID = -1)
},
t.prototype.updateTransform = function(t) {

    var r = this.localTransform;
    if (this._localID  ! ==   this._currentLocalID  &&  (r.a = this._cx * this.scale.x, r.b = this._sx * this.scale.x, r.c = this._cy * this.scale.y, r.d = this._sy * this.scale.y, r.tx = this.position.x - (this.pivot.x * r.a + this.pivot.y * r.c), r.ty = this.position.y - (this.pivot.x * r.b + this.pivot.y * r.d), this._currentLocalID = this._localID, this._parentID = -1), this._parentID  ! ==   t._worldID) {

        var e = t.worldTransform,
        n = this.worldTransform;
        n.a = r.a * e.a + r.b * e.c,
        n.b = r.a * e.b + r.b * e.d,
        n.c = r.c * e.a + r.d * e.c,
        n.d = r.c * e.b + r.d * e.d,
        n.tx = r.tx * e.a + r.ty * e.c + e.tx,
        n.ty = r.tx * e.b + r.ty * e.d + e.ty,
        this._parentID = t._worldID,
        this._worldID++
    }
},
t.prototype.setFromMatrix = function(t) {

    t.decompose(this),
    this._localID++
},
Object.defineProperty(t.prototype, "rotation", {

    get: function() {

        return this._rotation
    },
set: function(t) {

    this._rotation  ! ==   t  &&  (this._rotation = t, this.updateSkew())
},
enumerable: !0,
configurable: !0
}),
t.IDENTITY = new t,
t
}();
r.Transform = g;
var x = function() {

    function t(t, r, e, n) {

        void 0   == =  t  &&  (t = 0),
        void 0   == =  r  &&  (r = 0),
        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = 0),
        this.x = Number(t),
        this.y = Number(r),
        this.width = Number(e),
        this.height = Number(n),
        this.type = a.RECT
    }
return Object.defineProperty(t.prototype, "left", {

    get: function() {

        return this.x
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "right", {

    get: function() {

        return this.x + this.width
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "top", {

    get: function() {

        return this.y
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "bottom", {

    get: function() {

        return this.y + this.height
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t, "EMPTY", {

    get: function() {

        return new t(0, 0, 0, 0)
    },
enumerable: !0,
configurable: !0
}),
t.prototype.clone = function() {

    return new t(this.x, this.y, this.width, this.height)
},
t.prototype.copyFrom = function(t) {

    return this.x = t.x,
    this.y = t.y,
    this.width = t.width,
    this.height = t.height,
    this
},
t.prototype.copyTo = function(t) {

    return t.x = this.x,
    t.y = this.y,
    t.width = this.width,
    t.height = this.height,
    t
},
t.prototype.contains = function(t, r) {

    return !(this.width  <=  0  ||  this.height  <=  0)  &&  t  >=  this.x  &&  t < this.x + this.width  &&  r  >=  this.y  &&  r < this.y + this.height
},
t.prototype.pad = function(t, r) {

    return void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = t),
    this.x  -=  t,
    this.y  -=  r,
    this.width  +=  2 * t,
    this.height  +=  2 * r,
    this
},
t.prototype.fit = function(t) {

    var r = Math.max(this.x, t.x),
    e = Math.min(this.x + this.width, t.x + t.width),
    n = Math.max(this.y, t.y),
    TWO_PI = Math.min(this.y + this.height, t.y + t.height);
    return this.x = r,
    this.width = Math.max(e - r, 0),
    this.y = n,
    this.height = Math.max(TWO_PI - n, 0),
    this
},
t.prototype.ceil = function(t, r) {

    void 0   == =  t  &&  (t = 1),
    void 0   == =  r  &&  (r = .001);
    var e = Math.ceil((this.x + this.width - r) * t) / t,
    n = Math.ceil((this.y + this.height - r) * t) / t;
    return this.x = Math.floor((this.x + r) * t) / t,
    this.y = Math.floor((this.y + r) * t) / t,
    this.width = e - this.x,
    this.height = n - this.y,
    this
},
t.prototype.enlarge = function(t) {

    var r = Math.min(this.x, t.x),
    e = Math.max(this.x + this.width, t.x + t.width),
    n = Math.min(this.y, t.y),
    TWO_PI = Math.max(this.y + this.height, t.y + t.height);
    return this.x = r,
    this.width = e - r,
    this.y = n,
    this.height = TWO_PI - n,
    this
},
t
}();
r.Rectangle = x;
var y = function() {

    function t(t, r, e) {

        void 0   == =  t  &&  (t = 0),
        void 0   == =  r  &&  (r = 0),
        void 0   == =  e  &&  (e = 0),
        this.x = t,
        this.y = r,
        this.radius = e,
        this.type = a.CIRC
    }
return t.prototype.clone = function() {

    return new t(this.x, this.y, this.radius)
},
t.prototype.contains = function(t, r) {

    if (this.radius  <=  0) return !1;
    var e = this.radius * this.radius,
    n = this.x - t,
    TWO_PI = this.y - r;
    return (n  *=  n) + (TWO_PI  *=  TWO_PI)  <=  e
},
t.prototype.getBounds = function() {

    return new x(this.x - this.radius, this.y - this.radius, 2 * this.radius, 2 * this.radius)
},
t
}();
r.Circle = y;
var w = function() {

    function t(t, r, e, n) {

        void 0   == =  t  &&  (t = 0),
        void 0   == =  r  &&  (r = 0),
        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = 0),
        this.x = t,
        this.y = r,
        this.width = e,
        this.height = n,
        this.type = a.ELIP
    }
return t.prototype.clone = function() {

    return new t(this.x, this.y, this.width, this.height)
},
t.prototype.contains = function(t, r) {

    if (this.width  <=  0  ||  this.height  <=  0) return !1;
    var e = (t - this.x) / this.width,
    n = (r - this.y) / this.height;
    return (e  *=  e) + (n  *=  n)  <=  1
},
t.prototype.getBounds = function() {

    return new x(this.x - this.width, this.y - this.height, this.width, this.height)
},
t
}();
r.Ellipse = w;
var b = function() {

    function t() {

        for (var t = arguments, r = [], n = 0; n < arguments.length; n++) r[n] = t[n];
        if (Array.isArray(r[0])  &&  (r = r[0]), r[0] instanceof e) {

            for (var TWO_PI = [], o = 0, s = r.length; o < s; o++) TWO_PI.push(r[o].x, r[o].y);
            r = TWO_PI
        }
    this.points = r,
    this.type = a.POLY,
    this.closeStroke = !0
}
return t.prototype.clone = function() {

    var r = new t(this.points.slice());
    return r.closeStroke = this.closeStroke,
    r
},
t.prototype.contains = function(t, r) {

    for (var e = !1, n = this.points.length / 2, TWO_PI = 0, o = n - 1; TWO_PI < n; o = TWO_PI++) {

        var a = this.points[2 * TWO_PI],
        s = this.points[2 * TWO_PI + 1],
        u = this.points[2 * o],
        l = this.points[2 * o + 1];
        s > r  !=  l > r  &&  t < (r - s) / (l - s) * (u - a) + a  &&  (e = !e)
    }
return e
},
t
}();
r.Polygon = b;
var _ = function() {

    function t(t, r, e, n, TWO_PI) {

        void 0   == =  t  &&  (t = 0),
        void 0   == =  r  &&  (r = 0),
        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = 0),
        void 0   == =  TWO_PI  &&  (TWO_PI = 20),
        this.x = t,
        this.y = r,
        this.width = e,
        this.height = n,
        this.radius = TWO_PI,
        this.type = a.RREC
    }
return t.prototype.clone = function() {

    return new t(this.x, this.y, this.width, this.height, this.radius)
},
t.prototype.contains = function(t, r) {

    if (this.width  <=  0  ||  this.height  <=  0) return !1;
    if (t  >=  this.x  &&  t  <=  this.x + this.width  &&  r  >=  this.y  &&  r  <=  this.y + this.height) {

        if (r  >=  this.y + this.radius  &&  r  <=  this.y + this.height - this.radius  ||  t  >=  this.x + this.radius  &&  t  <=  this.x + this.width - this.radius) return !0;
        var e = t - (this.x + this.radius),
        n = r - (this.y + this.radius),
        TWO_PI = this.radius * this.radius;
        if (e * e + n * n  <=  TWO_PI) return !0;
        if ((e = t - (this.x + this.width - this.radius)) * e + n * n  <=  TWO_PI) return !0;
        if (e * e + (n = r - (this.y + this.height - this.radius)) * n  <=  TWO_PI) return !0;
        if ((e = t - (this.x + this.radius)) * e + n * n  <=  TWO_PI) return !0
    }
return !1
},
t
}();
r.RoundedRectangle = _
}
