/**
 * Module: module_4777
 * Original ID: 4777
 */

(t, r, e) => {

    "use strict";
    var n = e(8983),
    i = e(426);
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.DATA_URI = r.CanvasRenderTarget = r.BaseTextureCache = void 0,
Object.defineProperty(r, "EventEmitter", {

    enumerable: !0,
    get: function() {

        return a.default
    }
}),
r.TextureCache = r.ProgramCache = void 0,
r.clearTextureCache = function() {

    var t;
    for (t in x) delete x[t];
    for (t in y) delete y[t]
},
r.correctBlendMode = function(t, r) {

    return v[r ? 1 : 0][t]
},
r.createIndicesForQuads = function(t, r) {

    void 0   == =  r  &&  (r = null);
    var e = 6 * t;
    if ((r = r  ||  new Uint16Array(e)).length  ! ==   e) throw new Error("Out buffer length is incorrect, got " + r.length + " and expected " + e);
    for (var n = 0, i = 0; n < e; n  +=  6, i  +=  4) r[n + 0] = i + 0,
    r[n + 1] = i + 1,
    r[n + 2] = i + 2,
    r[n + 3] = i + 0,
    r[n + 4] = i + 2,
    r[n + 5] = i + 3;
    return r
},
r.decomposeDataUri = function(t) {

    var r = _.exec(t);
    if (r) return {

        mediaType: r[1] ? r[1].toLowerCase() : void 0,
        subType: r[2] ? r[2].toLowerCase() : void 0,
        charset: r[3] ? r[3].toLowerCase() : void 0,
        encoding: r[4] ? r[4].toLowerCase() : void 0,
        data: r[5]
    }
},
r.deprecation = function(t, r, e) {

    if (void 0   == =  e  &&  (e = 3), !g[r]) {

        var n = (new Error).stack;
        void 0   == =  n ? console.warn("PixiJS Deprecation Warning: ", r + "\nDeprecated since v" + t) : (n = n.split("\n").splice(e).join("\n"), console.groupCollapsed ? (console.groupCollapsed("%cPixiJS Deprecation Warning: %c%s", "color:#614108;
        background:#fffbe6", "font-weight:normal;
        color:#614108;
        background:#fffbe6", r + "\nDeprecated since v" + t), console.warn(n), console.groupEnd()) : (console.warn("PixiJS Deprecation Warning: ", r + "\nDeprecated since v" + t), console.warn(n))),
        g[r] = !0
    }
},
r.destroyTextureCache = function() {

    var t;
    for (t in x) x[t].destroy();
    for (t in y) y[t].destroy()
},
r.determineCrossOrigin = function(t, r) {

    if (void 0   == =  r  &&  (r = window.location), 0   == =  t.indexOf("data:")) return "";
    r = r  ||  window.location,
    b  ||  (b = document.createElement("a")),
    b.href = t;
    var e = (0, u.parse)(b.href),
    n = !e.port  &&  ""   == =  r.port  ||  e.port   == =  r.port;
    return e.hostname   == =  r.hostname  &&  n  &&  e.protocol   == =  r.protocol ? "" : "anonymous"
},
Object.defineProperty(r, "earcut", {

    enumerable: !0,
    get: function() {

        return s.default
    }
}),
r.getBufferType = p,
r.getResolutionOfUrl = function(t, r) {

    var e = o.settings.RETINA_PREFIX.exec(t);
    return e ? parseFloat(e[1]) : void 0  ! ==   r ? r : 1
},
r.hex2rgb = function(t, r) {

    return (r = r  ||  [])[0] = (t >> 16 & 255) / 255,
    r[1] = (t >> 8 & 255) / 255,
    r[2] = (255 & t) / 255,
    r
},
r.hex2string = function(t) {

    var r = t.toString(16);
    return "#" + ("000000".substr(0, 6 - r.length) + r)
},
r.interleaveTypedArrays = function(t, r) {

    for (var e = 0, n = 0, i = {
    }, o = 0; o < t.length; o++) n  +=  r[o],
e  +=  t[o].length;
var a = new ArrayBuffer(4 * e),
s = null,
u = 0;
for (o = 0; o < t.length; o++) {

    var l = r[o],
    c = t[o],
    h = p(c);
    i[h]  ||  (i[h] = new f[h](a)),
    s = i[h];
    for (var d = 0; d < c.length; d++) s[(d / l | 0) * n + u + d % l] = c[d];
    u  +=  l
}
return new Float32Array(a)
},
Object.defineProperty(r, "isMobile", {

    enumerable: !0,
    get: function() {

        return o.isMobile
    }
}),
r.isPow2 = function(t) {

    return !(t & t - 1  ||  !t)
},
r.isWebGLSupported = function() {

    return void 0   == =  h  &&  (h = function() {

        var t = {

            stencil: !0,
            failIfMajorPerformanceCaveat: o.settings.FAIL_IF_MAJOR_PERFORMANCE_CAVEAT
        };
    try {

        if (!window.WebGLRenderingContext) return !1;
        var r = document.createElement("canvas"),
        e = r.getContext("webgl", t)  ||  r.getContext("experimental-webgl", t),
        n = !(!e  ||  !e.getContextAttributes().stencil);
        if (e) {

            var i = e.getExtension("WEBGL_lose_context");
            i  &&  i.loseContext()
        }
    return e = null, n
} catch (t) {

return !1
}
}()),
h
},
r.log2 = function(t) {

    var r = (t > 65535 ? 1 : 0) << 4,
    e = ((t >> >=  r) > 255 ? 1 : 0) << 3;
    return r |= e,
    r |= e = ((t >> >=  e) > 15 ? 1 : 0) << 2,
    (r |= e = ((t >> >=  e) > 3 ? 1 : 0) << 1) | (t >> >=  e) >> 1
},
r.nextPow2 = function(t) {

    return t  +=  0   == =  t ? 1 : 0,
    --t,
    t |= t >>> 1,
    t |= t >>> 2,
    t |= t >>> 4,
    t |= t >>> 8,
    1 + (t |= t >>> 16)
},
r.premultiplyBlendMode = void 0,
r.premultiplyRgba = function(t, r, e, n) {

    return e = e  ||  new Float32Array(4),
    n  ||  void 0   == =  n ? (e[0] = t[0] * r, e[1] = t[1] * r, e[2] = t[2] * r) : (e[0] = t[0], e[1] = t[1], e[2] = t[2]),
    e[3] = r,
    e
},
r.premultiplyTint = function(t, r) {

    if (1   == =  r) return (255 * r << 24) + t;
    if (0   == =  r) return 0;
    var e = t >> 16 & 255,
    n = t >> 8 & 255,
    i = 255 & t;
    return (255 * r << 24) + ((e = e * r + .5 | 0) << 16) + ((n = n * r + .5 | 0) << 8) + (i * r + .5 | 0)
},
r.premultiplyTintToRgba = function(t, r, e, n) {

    return (e = e  ||  new Float32Array(4))[0] = (t >> 16 & 255) / 255,
    e[1] = (t >> 8 & 255) / 255,
    e[2] = (255 & t) / 255,
    (n  ||  void 0   == =  n)  &&  (e[0]  *=  r, e[1]  *=  r, e[2]  *=  r),
    e[3] = r,
    e
},
r.removeItems = function(t, r, e) {

    var n,
    i = t.length;
    if (!(r  >=  i  ||  0   == =  e)) {

        var o = i - (e = r + e > i ? i - r : e);
        for (n = r; n < o; ++n) t[n] = t[n + e];
        t.length = o
    }
},
r.rgb2hex = function(t) {

    return (255 * t[0] << 16) + (255 * t[1] << 8) + (255 * t[2] | 0)
},
r.sayHello = function(t) {

    var r;
    if (!d) {

        if (navigator.userAgent.toLowerCase().indexOf("chrome") > -1) {

            var e = ["\n %c %c %c PixiJS 5.2.4 - ✰ " + t + " ✰ %c %c http://www.pixijs.com/ %c %c ♥%c♥%c♥ \n\n",
                "background: #ff66a5;
                padding:5px 0;
                ",
                "background: #ff66a5;
                padding:5px 0;
                ",
                "color: #ff66a5;
                background: #030307;
                padding:5px 0;
                ",
                "background: #ff66a5;
                padding:5px 0;
                ",
                "background: #ffc3dc;
                padding:5px 0;
                ",
                "background: #ff66a5;
                padding:5px 0;
                ",
                "color: #ff2424;
                background: #fff;
                padding:5px 0;
                ",
                "color: #ff2424;
                background: #fff;
                padding:5px 0;
                ",
                "color: #ff2424;
                background: #fff;
                padding:5px 0;
                "];
            (r = window.console).log.apply(r, e)
        } else window.console  &&  window.console.log("PixiJS 5.2.4 - " + t + " - http://www.pixijs.com/");
    d = !0
}
},
r.sign = function(t) {

    return 0   == =  t ? 0 : t < 0 ? -1 : 1
},
r.skipHello = function() {

    d = !0
},
r.string2hex = function(t) {

    return "string"  ==  typeof t  &&  "#"   == =  t[0]  &&  (t = t.substr(1)),
    parseInt(t, 16)
},
r.trimCanvas = function(t) {

    var r,
    e,
    n,
    i = t.width,
    o = t.height,
    a = t.getContext("2d"),
    s = a.getImageData(0, 0, i, o).data,
    u = s.length,
    l = {

        top: null,
        left: null,
        right: null,
        bottom: null
    },
c = null;
for (r = 0; r < u; r  +=  4) 0  ! ==   s[r + 3]  &&  (e = r / 4 % i, n = ~~(r / 4 / i), null   == =  l.top  &&  (l.top = n), (null   == =  l.left  ||  e < l.left)  &&  (l.left = e), (null   == =  l.right  ||  l.right < e)  &&  (l.right = e + 1), (null   == =  l.bottom  ||  l.bottom < n)  &&  (l.bottom = n));
return null  ! ==   l.top  &&  (i = l.right - l.left, o = l.bottom - l.top + 1, c = a.getImageData(l.left, l.top, i, o)),
{

    height: o,
    width: i,
    data: c
}
},
r.uid = function() {

    return ++m
},
Object.defineProperty(r, "url", {

    enumerable: !0,
    get: function() {

        return u.default
    }
});
var o = e(3722),
a = n(e(5954)),
s = n(e(8997)),
u = function(t, r) {

    if (t  &&  t.__esModule) return t;
    if (null   == =  t  ||  "object"  ! ==   i(t)  &&  "function"  !=  typeof t) return {

        default: t
    };
var e = c(r);
if (e  &&  e.has(t)) return e.get(t);
var n = {
},
o = Object.defineProperty  &&  Object.getOwnPropertyDescriptor;
for (var a in t)
if ("default"  ! ==   a  &&  Object.prototype.hasOwnProperty.call(t, a)) {

    var s = o ? Object.getOwnPropertyDescriptor(t, a) : null;
    s  &&  (s.get  ||  s.set) ? Object.defineProperty(n, a, s) : n[a] = t[a]
}
return n.default = t,
e  &&  e.set(t, n),
n
}
/*!
* @pixi/utils - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/utils is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
(e(278)),
l = e(2581);

function c(t) {

    if ("function"  !=  typeof WeakMap) return null;
    var r = new WeakMap,
    e = new WeakMap;
    return (c = function(t) {

        return t ? e : r
    })(t)
}
o.settings.RETINA_PREFIX = /@([0-9\.]+)x/,
o.settings.FAIL_IF_MAJOR_PERFORMANCE_CAVEAT = !0;
var h,
d = !1,
v = function() {

    for (var t = [], r = [], e = 0; e < 32; e++) t[e] = e,
    r[e] = e;
    t[l.BLEND_MODES.NORMAL_NPM] = l.BLEND_MODES.NORMAL,
    t[l.BLEND_MODES.ADD_NPM] = l.BLEND_MODES.ADD,
    t[l.BLEND_MODES.SCREEN_NPM] = l.BLEND_MODES.SCREEN,
    r[l.BLEND_MODES.NORMAL] = l.BLEND_MODES.NORMAL_NPM,
    r[l.BLEND_MODES.ADD] = l.BLEND_MODES.ADD_NPM,
    r[l.BLEND_MODES.SCREEN] = l.BLEND_MODES.SCREEN_NPM;
    var n = [];
    return n.push(r),
    n.push(t),
    n
}();

function p(t) {

    if (4   == =  t.BYTES_PER_ELEMENT) return t instanceof Float32Array ? "Float32Array" : t instanceof Uint32Array ? "Uint32Array" : "Int32Array";
    if (2   == =  t.BYTES_PER_ELEMENT) {

        if (t instanceof Uint16Array) return "Uint16Array"
    } else if (1   == =  t.BYTES_PER_ELEMENT  &&  t instanceof Uint8Array) return "Uint8Array";
return null
}
r.premultiplyBlendMode = v;
var f = {

    Float32Array,
    Uint32Array,
    Int32Array,
    Uint8Array
},
m = 0,
g = {
};
r.ProgramCache = {
};
var x = Object.create(null);
r.TextureCache = x;
var y = Object.create(null);
r.BaseTextureCache = y;
var w = function() {

    function t(t, r, e) {

        this.canvas = document.createElement("canvas"),
        this.context = this.canvas.getContext("2d"),
        this.resolution = e  ||  o.settings.RESOLUTION,
        this.resize(t, r)
    }
return t.prototype.clear = function() {

    this.context.setTransform(1, 0, 0, 1, 0, 0),
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height)
},
t.prototype.resize = function(t, r) {

    this.canvas.width = t * this.resolution,
    this.canvas.height = r * this.resolution
},
t.prototype.destroy = function() {

    this.context = null,
    this.canvas = null
},
Object.defineProperty(t.prototype, "width", {

    get: function() {

        return this.canvas.width
    },
set: function(t) {

    this.canvas.width = t
},
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "height", {

    get: function() {

        return this.canvas.height
    },
set: function(t) {

    this.canvas.height = t
},
enumerable: !0,
configurable: !0
}),
t
}();
r.CanvasRenderTarget = w;
var b,
_ = /^\s*data:(?:([\w-]+)\/([\w+.-]+))?(?:;
charset=([\w-]+))?(?:;
(base64))?,
(.*)/i;
r.DATA_URI = _
}
