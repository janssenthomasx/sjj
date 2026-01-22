/**
 * Module: module_47413
 * Original ID: 47413
 */

function(e) {

    "undefined"  !=  typeof self  &&  self,
    e.exports = function(e) {

        function t(o) {

            if (n[o]) return n[o].exports;
            var r = n[o] = {

                i: o,
                l: !1,
                exports: {
                }
        };
    return e[o].call(r.exports, r, r.exports, t),
    r.l = !0,
    r.exports
}
var n = {
};
return t.m = e,
t.c = n,
t.d = function(e, n, o) {

    t.o(e, n)  ||  Object.defineProperty(e, n, {

        configurable: !1,
        enumerable: !0,
        get: o
    })
},
t.n = function(e) {

    var n = e  &&  e.__esModule ? function() {

        return e.default
    } : function() {

    return e
};
return t.d(n, "a", n),
n
},
t.o = function(e, t) {

    return Object.prototype.hasOwnProperty.call(e, t)
},
t.p = "/dist/",
t(t.s = 6)
}([function(e, t, n) {

    "use strict";

    function o(e, t, n, o) {

        (n  ||  this._.texture).use(), this._.spareTexture.drawTo((function() {

            e.uniforms(t).drawRect()
        })), this._.spareTexture.swapWith(o  ||  this._.texture)
}

function r(e, t, n) {

    return Math.max(e, Math.min(t, n))
}

function a(e) {

    for (var t = new s.default(e), n = [], o = 0; o < 256; o++) n.push(r(0, Math.floor(256 * t.interpolate(o / 255)), 255));
    return n
}

function i(e, t, n) {

    var o = e.createShader(t);
    if (e.shaderSource(o, n), e.compileShader(o), !e.getShaderParameter(o, e.COMPILE_STATUS)) throw "compile error: " + e.getShaderInfoLog(o);
    return o
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.resizeImage = t.combineEntity = t.getIdMapJson = t.loadIdMap = t.loadImage = t.limitImage = t.getSourceNoWatermarkImage = t.getSourceUrl = t.isEditImage = void 0, t.simpleShader = o, t.clamp = r, t.splineInterpolate = a, t.compileSource = i;
var s = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(7)),
c = n(3),
l = n(8)(),
d = t.isEditImage = function(e) {

    return e.includes("_edit")
},
u = t.getSourceUrl = function(e) {

    if (d(e)) {

        var t = e.indexOf("_edit"),
        n = e.indexOf(".jpg");
        return "" + e.substr(0, t) + e.substr(n)
    }
return e
},
h = t.getSourceNoWatermarkImage = function(e) {

    var t = e.split("/"),
    n = t[t.length - 1],
    o = n.split(".")[0],
    r = void 0;
    try {

        r = l.toUUID(o)
    } catch (e) {

    r = o
}
return t[t.length - 1] = n.replace(o, r), t.join("/")
},
f = (t.limitImage = function(e, t, n) {

    return e.includes("?") ? e : e + "?x-oss-process=image/resize, w_" + t + ", h_" + n + "/format, webp"
}, function(e, t) {

var n = e.split("/");
return n[n.length - 1] = t, n.join("/")
}),
g = t.loadImage = function(e) {

    return new Promise((function(t, n) {

        var o = new Image;
        o.crossOrigin = "anonymous", o.src = e, o.onload = function() {

            t(o)
        }, o.onerror = n
}))
};
t.loadIdMap = function(e) {

    return new Promise((function(t, n) {

        g(f(e, "idmap.png")).then(t, (function() {

            g(h(u(e)).replace(".jpg", ".idmap.png")).then(t, n)
        }))
}))
}, t.getIdMapJson = function(e) {

try {

    return window.fetch(e.src.replace("idmap.png", "idmap.json")).then((function(e) {

        return e.json()
    })).then((function(e) {

    return e  &&  e.data  &&  e.data.length > 0 ? e.data : []
}))
} catch (e) {

return []
}
}, t.combineEntity = function(e, t) {

var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
},
o = [];
for (var r in n) ! function(e) {

    if (n[e]  &&  n[e].length > 0)
    for (var r = 0; r < n[e].length; r++) ! function(r) {

        var a = t.find((function(t) {

            return t.ids.instanceid   == =  e
        })),
    i = t.find((function(t) {

        return t.ids.instanceid   == =  n[e][r]
    }));
a  &&  i  &&  o.push({

    target: a.color,
    source: i.color
})
}(r)
}(r);
var a = "\n attribute vec2 vertex;
\n attribute vec2 _texCoord;
\n varying vec2 texCoord;
\n void main() {
    \n texCoord = _texCoord;
    \n gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
    \n
}\n ",
s = document.createElement("canvas");
s.width = e.width, s.height = e.height;
var l = s.getContext("webgl", {

    premultipliedAlpha: !1
}),
d = l.createProgram();
l.attachShader(d, i(l, l.VERTEX_SHADER, a)), l.attachShader(d, i(l, l.FRAGMENT_SHADER, "\n precision mediump float;
\n uniform sampler2D mapTexture;\n varying vec2 texCoord;\n void main() {
    \n gl_FragColor = texture2D(mapTexture, vec2(texCoord.x, texCoord.y));
    \n
}\n ")), l.linkProgram(d);
var u = l.createBuffer();
l.bindBuffer(l.ARRAY_BUFFER, u), l.bufferData(l.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), l.STATIC_DRAW);
var h = l.createBuffer();
l.bindBuffer(l.ARRAY_BUFFER, h), l.bufferData(l.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), l.STATIC_DRAW);
var f = l.getAttribLocation(d, "vertex");
l.enableVertexAttribArray(f);
var g = l.getAttribLocation(d, "_texCoord");
l.enableVertexAttribArray(g), l.useProgram(d), l.bindBuffer(l.ARRAY_BUFFER, u), l.vertexAttribPointer(f, 2, l.FLOAT, !1, 0, 0), l.bindBuffer(l.ARRAY_BUFFER, h), l.vertexAttribPointer(g, 2, l.FLOAT, !1, 0, 0);
var p = l.createTexture();
if (l.bindTexture(l.TEXTURE_2D, p), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MAG_FILTER, l.LINEAR), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MIN_FILTER, l.LINEAR), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_S, l.CLAMP_TO_EDGE), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_T, l.CLAMP_TO_EDGE), l.texImage2D(l.TEXTURE_2D, 0, l.RGBA, l.RGBA, l.UNSIGNED_BYTE, e), l.activeTexture(l.TEXTURE0), l.bindTexture(l.TEXTURE_2D, p), l.uniform1i(l.getUniformLocation(d, "mapTexture"), 0), l.blendFunc(l.SRC_ALPHA, l.ONE_MINUS_SRC_ALPHA), l.enable(l.BLEND), l.drawArrays(l.TRIANGLE_STRIP, 0, 4), o.length > 0) {

    var y = "\n precision mediump float;
    \n uniform sampler2D mapTexture;\n uniform vec3 target;\n uniform vec3 source;\n uniform float width;\n uniform float height;\n varying vec2 texCoord;\n\n " + c.nearEqual + "\n\n void main() {
        \n vec4 color = texture2D(mapTexture, vec2(texCoord.x, texCoord.y));
        \n if(\n nearEqual(color.r, source.r)  && \n nearEqual(color.g, source.g)  && \n nearEqual(color.b, source.b)\n ){
            \n gl_FragColor = vec4(target, 1.0);
            \n return;
            \n
        }\n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    \n
}\n ",
m = l.createProgram();
for (l.attachShader(m, i(l, l.VERTEX_SHADER, a)), l.attachShader(m, i(l, l.FRAGMENT_SHADER, y)), l.linkProgram(m), l.useProgram(m), l.uniform1f(l.getUniformLocation(m, "width"), s.width), l.uniform1f(l.getUniformLocation(m, "height"), s.height), r = 0; r < o.length; r++) {

    var b = o[r],
    v = b.target,
    T = b.source;
    l.uniform3f(l.getUniformLocation(m, "target"), v.r / 255, v.g / 255, v.b / 255), l.uniform3f(l.getUniformLocation(m, "source"), T.r / 255, T.g / 255, T.b / 255), l.drawArrays(l.TRIANGLE_STRIP, 0, 4)
}
}
var _ = new Uint8ClampedArray(4 * s.width * s.height);
l.readPixels(0, 0, s.width, s.height, l.RGBA, l.UNSIGNED_BYTE, _);
var C = new ImageData(_, s.width, s.height);
try {

    l.getExtension("WEBGL_lose_context").loseContext(), s = null
} catch (e) {
}
return C
}, t.resizeImage = function(e, t) {

if (new Date, e.width < t) return e;
var n = document.createElement("canvas");
n.width = e.width, n.height = e.height;
var o = n.getContext("2d");
o.drawImage(e, 0, 0, n.width, n.height);
for (var r = o.getImageData(0, 0, n.width, n.height), a = parseInt(t * e.height / e.width), i = e.width / t, s = new Uint8ClampedArray(4 * t * a), c = 0; c < t; c++)
for (var l = 0; l < a; l++) {

    var d = 4 * (parseInt(l * i) * parseInt(t * i) + parseInt(c * i)),
    u = 4 * (l * t + c);
    s[u] = r.data[d]  ||  0, s[u + 1] = r.data[d + 1]  ||  0, s[u + 2] = r.data[d + 2]  ||  0, s[u + 3] = r.data[d + 3]  ||  0
}
var h = new ImageData(s, t, a);
return h.src = e.src, h
}
}, function(e, t, n) {

"use strict";

function o(e) {

    a = Object.assign(a, e)
}

function r(e) {

    return a[e]
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.set = o, t.get = r;
var a = {
}
}, function(e, t, n) {

"use strict";

function o(e, t) {

    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function r(e) {

    return "[object Array]"  ==  Object.prototype.toString.call(e)
}

function a(e) {

    return "[object Number]"  ==  Object.prototype.toString.call(e)
}

function i(e, t) {

    var n = c.get("gl"),
    o = n.createShader(e);
    if (n.shaderSource(o, t), n.compileShader(o), !n.getShaderParameter(o, n.COMPILE_STATUS)) throw "compile error: " + n.getShaderInfoLog(o);
    return o
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var s = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var o = t[n];
            o.enumerable = o.enumerable  ||  !1, o.configurable = !0, "value" in o  &&  (o.writable = !0), Object.defineProperty(e, o.key, o)
        }
}
return function(t, n, o) {

    return n  &&  e(t.prototype, n), o  &&  e(t, o), t
}
}();
t.compileSource = i;
var c = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
l = "attribute vec2 vertex;
attribute vec2 _texCoord;
varying vec2 texCoord;
void main() {

    texCoord = _texCoord;
    gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
}",
d = "uniform sampler2D texture;varying vec2 texCoord;void main() {

    gl_FragColor = texture2D(texture, texCoord);
}",
u = function() {

    function e(t, n) {

        o(this, e);
        var r = c.get("gl");
        if (this.vertexAttribute = null, this.texCoordAttribute = null, this.program = r.createProgram(), t = t  ||  l, n = "precision highp float;
        " + (n = n  ||  d), r.attachShader(this.program, i(r.VERTEX_SHADER, t)), r.attachShader(this.program, i(r.FRAGMENT_SHADER, n)), r.linkProgram(this.program), !r.getProgramParameter(this.program, r.LINK_STATUS)) throw "link error: " + r.getProgramInfoLog(this.program)
    }
return s(e, null, [{

        key: "getDefaultShader",
        value: function() {

            var t = c.get("gl");
            return t.defaultShader = t.defaultShader  ||  new e, t.defaultShader
        }
}]), s(e, [{

key: "destroy",
value: function() {

    c.get("gl").deleteProgram(this.program), this.program = null
}
}, {

key: "uniforms",
value: function(e) {

    var t = c.get("gl");
    for (var n in t.useProgram(this.program), e)
    if (e.hasOwnProperty(n)) {

        var o = t.getUniformLocation(this.program, n);
        if (null  ! ==   o) {

            var i = e[n];
            if (r(i)) switch (i.length) {

                case 1:
                t.uniform1fv(o, new Float32Array(i));
                break;
                case 2:
                t.uniform2fv(o, new Float32Array(i));
                break;
                case 3:
                t.uniform3fv(o, new Float32Array(i));
                break;
                case 4:
                t.uniform4fv(o, new Float32Array(i));
                break;
                case 9:
                t.uniformMatrix3fv(o, !1, new Float32Array(i));
                break;
                case 16:
                t.uniformMatrix4fv(o, !1, new Float32Array(i));
                break;
                default:
                throw "dont't know how to load uniform \"" + n + '" of length ' + i.length
            } else {

            if (!a(i)) throw 'attempted to set uniform "' + n + '" to invalid value ' + (i  ||  "undefined").toString();
            t.uniform1f(o, i)
        }
}
}
return this
}
}, {

key: "textures",
value: function(e) {

    var t = c.get("gl");
    for (var n in t.useProgram(this.program), e) e.hasOwnProperty(n)  &&  t.uniform1i(t.getUniformLocation(this.program, n), e[n]);
    return this
}
}, {

key: "drawRect",
value: function(e, t, n, o) {

    var r = c.get("gl"),
    a = r.getParameter(r.VIEWPORT);
    t = void 0  ! ==   t ? (t - a[1]) / a[3] : 0, e = void 0  ! ==   e ? (e - a[0]) / a[2] : 0, n = void 0  ! ==   n ? (n - a[0]) / a[2] : 1, o = void 0  ! ==   o ? (o - a[1]) / a[3] : 1, null  ==  r.vertexBuffer  &&  (r.vertexBuffer = r.createBuffer()), r.bindBuffer(r.ARRAY_BUFFER, r.vertexBuffer), r.bufferData(r.ARRAY_BUFFER, new Float32Array([e, t, e, o, n, t, n, o]), r.STATIC_DRAW), null  ==  r.texCoordBuffer  &&  (r.texCoordBuffer = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, r.texCoordBuffer), r.bufferData(r.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), r.STATIC_DRAW)), null  ==  this.vertexAttribute  &&  (this.vertexAttribute = r.getAttribLocation(this.program, "vertex"), r.enableVertexAttribArray(this.vertexAttribute)), null  ==  this.texCoordAttribute  &&  (this.texCoordAttribute = r.getAttribLocation(this.program, "_texCoord"), r.enableVertexAttribArray(this.texCoordAttribute)), r.useProgram(this.program), r.bindBuffer(r.ARRAY_BUFFER, r.vertexBuffer), r.vertexAttribPointer(this.vertexAttribute, 2, r.FLOAT, !1, 0, 0), r.bindBuffer(r.ARRAY_BUFFER, r.texCoordBuffer), r.vertexAttribPointer(this.texCoordAttribute, 2, r.FLOAT, !1, 0, 0), r.drawArrays(r.TRIANGLE_STRIP, 0, 4)
}
}]), e
}();
t.default = u
}, function(e, t, n) {

"use strict";

function o(e, t) {

    return new r.default(null, e + " uniform sampler2D texture; uniform vec2 texSize; varying vec2 texCoord; void main() {

        vec2 coord = texCoord * texSize;
        " + t + " gl_FragColor = texture2D(texture, coord / texSize);
        vec2 clampedCoord = clamp(coord, vec2(0.0), texSize);
        if (coord  !=  clampedCoord) {

            /* fade to transparent if we are outside the image */ gl_FragColor.a  *=  max(0.0, 1.0 - length(coord - clampedCoord));

        }
}")
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.huesaturation = t.shadow = t.highlight = t.sharpen = t.sharpenAdvance = t.blur = t.getColorByOffset = t.exposure = t.getRgbByTemperature = t.clip = t.blurLow = t.isMapEdge = t.isEdage = t.toFixed = t.nearEqual = t.randomShaderFunc = void 0, t.warpShader = o;
var r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2));
t.randomShaderFunc = " float random(vec3 scale, float seed) {

    /* use the fragment position for a different seed per-pixel */ return fract(sin(dot(gl_FragCoord.xyz + seed, scale)) * 43758.5453 + seed);

}", t.nearEqual = "\n bool nearEqual(float a, float b){
\n return abs(a-b) < 0.0001;
\n
}\n", t.toFixed = function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1;
return (parseFloat(e)  ||  0).toFixed(t)
}, t.isEdage = "\n bool isEdage(\n vec4 color, sampler2D texture, vec2 texCoord, \n float imageWidth, float imageHeight, \n float r, float g, float b, \n float lineWidth\n ){
\n\n float widthMeta = 1.0 / imageWidth * lineWidth;
\n float heightMeta = 1.0 / imageHeight * lineWidth;
\n\n vec4 sum = vec4(0.0, 0.0, 0.0, 0.0);
\n\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y));
\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y + heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x, texCoord.y + heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y + heightMeta));
\n\n sum  /=  8.0;
\n return !nearEqual(sum.r, color.r)  ||  !nearEqual(sum.g, color.g)  ||  !nearEqual(sum.b, color.b);
\n
}\n", t.isMapEdge = "\n bool isEdage(\n vec4 color, samplerCube texture, vec3 texCoord, \n float imageWidth, float imageHeight, \n float r, float g, float b, \n float lineWidth\n ){
\n\n float widthMeta = 1.0 / imageWidth * lineWidth;
\n float heightMeta = 1.0 / imageHeight * lineWidth;
\n\n vec4 sum = vec4(0.0, 0.0, 0.0, 0.0);
\n\n sum  +=  textureCube(texture, vec3(texCoord.x - widthMeta, texCoord.y - heightMeta, texCoord.z));
\n sum  +=  textureCube(texture, vec3(texCoord.x + widthMeta, texCoord.y - heightMeta, texCoord.z));
\n sum  +=  textureCube(texture, vec3(texCoord.x - widthMeta, texCoord.y + heightMeta, texCoord.z));
\n sum  +=  textureCube(texture, vec3(texCoord.x + widthMeta, texCoord.y + heightMeta, texCoord.z));
\n\n sum  /=  4.0;
\n return !nearEqual(sum.r, color.r)  ||  !nearEqual(sum.g, color.g)  ||  !nearEqual(sum.b, color.b);
\n
}\n", t.blurLow = "\n vec4 blurLow(vec4 color, sampler2D texture, float imageWidth, float imageHeight){
\n float widthMeta = 1.0 / imageWidth ;
\n float heightMeta = 1.0 / imageHeight;
\n\n vec4 sum = vec4(0.0, 0.0, 0.0, 0.0);
\n\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y - heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y));
\n sum  +=  texture2D(texture, vec2(texCoord.x - widthMeta, texCoord.y + heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x, texCoord.y + heightMeta));
\n sum  +=  texture2D(texture, vec2(texCoord.x + widthMeta, texCoord.y + heightMeta));
\n\n sum  /=  8.0;
\n\n return sum;
\n
}\n", t.clip = "\n float clip(float num){
\n return min(max(num, -1.0), 1.0);
\n
}\n float clipOdd(float num){
\n return min(max(num, 0.0), 1.0);
\n
}\n vec4 clipColorOdd(vec4 color){
\n return vec4(\n clipOdd(color.r), \n clipOdd(color.g), \n clipOdd(color.b), \n color.a\n );
\n
}\n", t.getRgbByTemperature = function(e) {

var t = [
    [.6938992356355217, 2771.938810097467, 20999316.76110429, -4888943416.220841, -11899785.506796783, -47418.4276860992, 1, 3543.439433854626, -561593.5337912779, 273694671.37870544, 162958149.12940913, 439750.72422421846],
    [.9541742614121093, 2204.104328709886, -3014233.2673634286, -3511.198636768112, -5.703096952535426, .6181092690996202, 1, 1372.8609973644, 1309918.498757616, -2175.740445881632, -2.389245629251031, .8107901240129325],
    [-71151622540.8562, 0x77d39b35aab5b4, -7939618733886854e4, 29699115135330123e6, -9752039922173423e7, -0xfdb44941663d88000, 1, 0x3157ab2812ce70, 2389976514091455e4, 14583606312383295e7, 19766018324502894e6, 0x28cb39e7660b3200]
],
n = function(e, n) {

    var o = 1,
    r = 1;
    o = t[e][0];
    for (var a = 1; a < 6; a++) o = o * n + t[e][a];
    r = t[e][6];
    for (var i = 1; i < 6; i++) r = r * n + t[e][i + 6];
    return o / r
},
o = function(e) {

    var t = Math.max(Math.min(e, 12e4), 2e3);
    return [n(0, t), n(1, t), n(2, t)]
},
r = o(6500),
a = o(55 * e + 6500);
return [r[0] / a[0], r[1] / a[1], r[2] / a[2]]
}, t.exposure = "\n vec4 exposure(vec4 color, float adjust) {
\n float factor = 0.0;
\n adjust = -adjust / 50.0;
\n if(adjust < 0.0){
    \n factor = 1.0 - adjust * 0.33333;
    \n
} else {
\n factor = 1.0 / (1.0 + adjust);
\n
}\n return vec4(\n clipOdd(pow(color.r * 255.0, factor) / 255.0), \n clipOdd(pow(color.g * 255.0, factor) / 255.0), \n clipOdd(pow(color.b * 255.0, factor) / 255.0), \n color.a\n );
\n
}\n", t.getColorByOffset = "\n vec4 getColorByOffset(sampler2D texture, vec2 texCoord, float imageWidth, float imageHeight, float x, float y){
\n float metaWidth = 1.0 / imageWidth;
\n float metaHeight = 1.0 / imageHeight;
\n return texture2D(texture, vec2(texCoord.x+x*metaWidth, texCoord.y+y*metaHeight));
\n
}\n", t.blur = "\n int gaosVecBuild(int index){
\n if(index  ==  -2){

    return 1;

}\n if(index  ==  -1){

return 4;

}\n if(index  ==  0){

return 6;

}\n if(index  ==  -1) {

return 4;

}\n if(index  ==  -2) {

return 1;

}\n
}\n vec4 blur(sampler2D texture, vec2 texCoord, float imageWidth, float imageHeight){
\n\n vec4 temp = vec4(0.0, 0.0, 0.0, 0.0);
\n int sum = 0;
\n for(int i=-2;i <= 2;i++){
    \n for(int j=-2;j <= 2;j++){
        \n int m = gaosVecBuild(i) * gaosVecBuild(j);
        \n temp  +=  getColorByOffset(texture, texCoord, imageWidth, imageHeight, float(i), float(j)) * float(m);
        \n sum  +=  m;
        \n
    }\n
}\n\n return temp / float(sum);
\n
}\n", t.sharpenAdvance = "\n float sharpDiffNum(float p1, float p2, float sharpenIntensity, float threshold){
\n float diff = p1 - p2;
\n if(diff  >=  threshold){
    \n return p1 + sharpenIntensity * diff * 0.5;
    \n
} else if(diff  <=  -threshold){
\n return p1 + sharpenIntensity * diff;
\n
}\n return clipOdd(p1);
\n
}\n vec4 sharpen(sampler2D texture, sampler2D blurTexture, vec2 texCoord, float imageWidth, float imageHeight, float sharpenIntensity){
\n vec4 color = texture2D(texture, texCoord);
\n vec4 blurColor = texture2D(blurTexture, texCoord);
\n float threshold = 1.0 / 255.0;
\n return vec4(\n sharpDiffNum(color.r, blurColor.r, sharpenIntensity, threshold), \n sharpDiffNum(color.g, blurColor.g, sharpenIntensity, threshold), \n sharpDiffNum(color.b, blurColor.b, sharpenIntensity, threshold), \n color.a\n );
\n
}\n", t.sharpen = "\n float sharpDiffNum(float p1, float p2, float sharpenIntensity, float threshold){
\n float diff = p1 - p2;
\n if(diff  >=  threshold){
    \n return p1 + sharpenIntensity * diff * 0.5;
    \n
} else if(diff  <=  -threshold){
\n return p1 + sharpenIntensity * diff;
\n
}\n return clipOdd(p1);
\n
}\n vec4 sharpen(sampler2D texture, vec2 texCoord, float imageWidth, float imageHeight, float sharpenIntensity){
\n vec4 color = texture2D(texture, texCoord);
\n vec4 blurColor = blur(texture, texCoord, imageWidth, imageHeight);
\n float threshold = 1.0 / 255.0;
\n vec4 sharpenVec4 = vec4(\n sharpDiffNum(color.r, blurColor.r, sharpenIntensity, threshold), \n sharpDiffNum(color.g, blurColor.g, sharpenIntensity, threshold), \n sharpDiffNum(color.b, blurColor.b, sharpenIntensity, threshold), \n color.a\n );
\n return min(max(sharpenVec4, 0.0), 1.0);
\n
}\n", t.highlight = "\n float getHighlightCurve(float k, float amount){
\n float a = 12.0 - 16.0 * amount;
\n\t float b = -17.0 + 24.0 * amount;
\n\t float c = 6.0 - 8.0 * amount;
\n if(k  <=  0.5){
    \n return k;
    \n
} else {
\n return a * k * k + b * k + c;
\n
}\n
}\n vec4 highlight(vec4 color, float mount){
\n float m = max(max(color.r, color.g), color.b);
\n float amount = 0.0025 * mount + 0.75;
\n if(m  >=  0.5){
    \n float lum = getHighlightCurve(m, amount);
    \n color.r = color.r * lum / m + 0.5 / 255.0;
    \n color.g = color.g * lum / m + 0.5 / 255.0;
    \n color.b = color.b * lum / m + 0.5 / 255.0;
    \n\n return clipColorOdd(color);
    \n
}\n return color;
\n
}\n", t.shadow = "\n float getShadowCurve(float k, float amount){
\n float a = -16.0 * amount + 4.0;
\n \tfloat b = 8.0 * amount - 1.0;
\n \tfloat c = 0.0;
\n if(k  >=  0.5){
    \n return k;
    \n
} else {
\n return a * k * k + b * k + c;
\n
}\n
}\n vec4 shadow(vec4 color, float mount){
\n float m = max(max(color.r, color.g), color.b);
\n float amount = 0.0025 * mount + 0.25;
\n if(m  <=  0.5){
    \n float lum = getShadowCurve(m, amount);
    \n color.r = color.r * lum / m + 0.5 / 255.0;
    \n color.g = color.g * lum / m + 0.5 / 255.0;
    \n color.b = color.b * lum / m + 0.5 / 255.0;
    \n\n return clipColorOdd(color);
    \n
}\n return color;
\n
}\n", t.huesaturation = "\n vec4 huesaturation(vec4 color, float hue, float saturation){
\n float angle = hue * 3.14159265;
\n float s = sin(angle), c = cos(angle);
\n vec3 weights = (vec3(2.0 * c, -sqrt(3.0) * s - c, sqrt(3.0) * s - c) + 1.0) / 3.0;
\n float len = length(color.rgb);
\n color.rgb = vec3(\n dot(color.rgb, weights.xyz), \n dot(color.rgb, weights.zxy), \n dot(color.rgb, weights.yzx)\n );
\n\n float average = (color.r + color.g + color.b) / 3.0;
\n if (saturation > 0.0) {
    \n color.rgb  +=  (average - color.rgb) * (1.0 - 1.0 / (1.001 - saturation));
    \n
} else {
\n color.rgb  +=  (average - color.rgb) * (-saturation);
\n
}\n return color;
\n
}\n"
}, function(e, t, n) {

"use strict";

function o(e, t) {

    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function r(e) {

    null  ==  c  &&  (c = document.createElement("canvas")), c.width = e.width, c.height = e.height;
    var t = c.getContext("2d");
    return t.clearRect(0, 0, c.width, c.height), t
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var a = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var o = t[n];
            o.enumerable = o.enumerable  ||  !1, o.configurable = !0, "value" in o  &&  (o.writable = !0), Object.defineProperty(e, o.key, o)
        }
}
return function(t, n, o) {

    return n  &&  e(t.prototype, n), o  &&  e(t, o), t
}
}(),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
s = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
c = null,
l = function() {

    function e(t, n, r, a) {

        o(this, e);
        var s = i.get("gl");
        this.gl = s, this.id = s.createTexture(), this.width = t, this.height = n, this.format = r, this.type = a, s.bindTexture(s.TEXTURE_2D, this.id), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), t  &&  n  &&  s.texImage2D(s.TEXTURE_2D, 0, this.format, t, n, 0, this.format, this.type, null)
    }
return a(e, null, [{

        key: "fromElement",
        value: function(t) {

            var n = i.get("gl"),
            o = new e(0, 0, n.RGBA, n.UNSIGNED_BYTE);
            return o.loadContentsOf(t), o
        }
}]), a(e, [{

key: "loadContentsOf",
value: function(e) {

    var t = i.get("gl");
    this.width = e.width  ||  e.videoWidth, this.height = e.height  ||  e.videoHeight, t.bindTexture(t.TEXTURE_2D, this.id), t.texImage2D(t.TEXTURE_2D, 0, this.format, this.format, this.type, e)
}
}, {

key: "initFromBytes",
value: function(e, t, n) {

    var o = i.get("gl");
    this.width = e, this.height = t, this.format = o.RGBA, this.type = o.UNSIGNED_BYTE, o.bindTexture(o.TEXTURE_2D, this.id), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, e, t, 0, o.RGBA, this.type, new Uint8Array(n))
}
}, {

key: "destroy",
value: function() {

    i.get("gl").deleteTexture(this.id), this.id = null
}
}, {

key: "use",
value: function(e) {

    var t = i.get("gl");
    t.activeTexture(t.TEXTURE0 + (e  ||  0)), t.bindTexture(t.TEXTURE_2D, this.id)
}
}, {

key: "unuse",
value: function(e) {

    var t = i.get("gl");
    t.activeTexture(t.TEXTURE0 + (e  ||  0)), t.bindTexture(t.TEXTURE_2D, null)
}
}, {

key: "ensureFormat",
value: function(e, t, n, o) {

    if (1  ==  arguments.length) {

        var r = arguments[0];
        e = r.width, t = r.height, n = r.format, o = r.type
    }
if (e  !=  this.width  ||  t  !=  this.height  ||  n  !=  this.format  ||  o  !=  this.type) {

    var a = i.get("gl");
    this.width = e, this.height = t, this.format = n, this.type = o, a.bindTexture(a.TEXTURE_2D, this.id), a.texImage2D(a.TEXTURE_2D, 0, this.format, e, t, 0, this.format, this.type, null)
}
}
}, {

key: "drawTo",
value: function(e) {

    var t = i.get("gl");
    if (t.framebuffer = t.framebuffer  ||  t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, t.framebuffer), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, this.id, 0), t.checkFramebufferStatus(t.FRAMEBUFFER)  ! ==   t.FRAMEBUFFER_COMPLETE) throw new Error("incomplete framebuffer");
    t.viewport(0, 0, this.width, this.height), e(), t.bindFramebuffer(t.FRAMEBUFFER, null)
}
}, {

key: "fillUsingCanvas",
value: function(e) {

    e(r(this));
    var t = i.get("gl");
    return this.format = t.RGBA, this.type = t.UNSIGNED_BYTE, t.bindTexture(t.TEXTURE_2D, this.id), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, c), this
}
}, {

key: "toImage",
value: function(e) {

    this.use(), s.default.getDefaultShader().drawRect();
    var t = i.get("gl"),
    n = this.width * this.height * 4,
    o = new Uint8Array(n),
    a = r(this),
    l = a.createImageData(this.width, this.height);
    t.readPixels(0, 0, this.width, this.height, t.RGBA, t.UNSIGNED_BYTE, o);
    for (var d = 0; d < n; d++) l.data[d] = o[d];
    a.putImageData(l, 0, 0), e.src = c.toDataURL()
}
}, {

key: "swapWith",
value: function(e) {

    var t;
    t = e.id, e.id = this.id, this.id = t, t = e.width, e.width = this.width, this.width = t, t = e.height, e.height = this.height, this.height = t, t = e.format, e.format = this.format, this.format = t
}
}]), e
}();
t.default = l
}, function(e, t, n) {

"use strict";

function o(e, t, n, o, r, a, i, s) {

    var c = n - r,
    l = o - a,
    d = i - r,
    u = s - a,
    h = e - n + r - i,
    f = t - o + a - s,
    g = c * u - d * l,
    p = (h * u - d * f) / g,
    y = (c * f - h * l) / g;
    return [n - e + p * n, o - t + p * o, p, i - e + y * i, s - t + y * s, y, e, t, 1]
}

function r(e) {

    var t = e[0],
    n = e[1],
    o = e[2],
    r = e[3],
    a = e[4],
    i = e[5],
    s = e[6],
    c = e[7],
    l = e[8],
    d = t * a * l - t * i * c - n * r * l + n * i * s + o * r * c - o * a * s;
    return [(a * l - i * c) / d, (o * c - n * l) / d, (n * i - o * a) / d, (i * s - r * l) / d, (t * l - o * s) / d, (o * r - t * i) / d, (r * c - a * s) / d, (n * s - t * c) / d, (t * a - n * r) / d]
}

function a(e, t) {

    return [e[0] * t[0] + e[1] * t[3] + e[2] * t[6], e[0] * t[1] + e[1] * t[4] + e[2] * t[7], e[0] * t[2] + e[1] * t[5] + e[2] * t[8], e[3] * t[0] + e[4] * t[3] + e[5] * t[6], e[3] * t[1] + e[4] * t[4] + e[5] * t[7], e[3] * t[2] + e[4] * t[5] + e[5] * t[8], e[6] * t[0] + e[7] * t[3] + e[8] * t[6], e[6] * t[1] + e[7] * t[4] + e[8] * t[7], e[6] * t[2] + e[7] * t[5] + e[8] * t[8]]
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.getSquareToQuad = o, t.getInverse = r, t.multiply = a
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function r(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}

function a(e) {

    return {

        _: e,
        loadContentsOf: function(e) {

            y.set({

                gl: this._.gl
            }), this._.loadContentsOf(e)
    },
destroy: function() {

    y.set({

        gl: this._.gl
    }), this._.destroy()
}
}
}

function i(e) {

    return a(m.default.fromElement(e))
}

function s(e, t) {

    var n = y.get("gl"),
    o = n.UNSIGNED_BYTE;
    if (n.getExtension("OES_texture_float")  &&  n.getExtension("OES_texture_float_linear")) {

        var r = new m.default(100, 100, n.RGBA, n.FLOAT);
        try {

            r.drawTo((function() {

                o = n.FLOAT
            }))
    } catch (e) {
}
r.destroy()
}
this._.texture  &&  this._.texture.destroy(), this._.spareTexture  &&  this._.spareTexture.destroy(), this.width = e, this.height = t, this._.texture = new m.default(e, t, n.RGBA, o), this._.spareTexture = new m.default(e, t, n.RGBA, o), this._.extraTexture = this._.extraTexture  ||  new m.default(0, 0, n.RGBA, o), this._.flippedShader = this._.flippedShader  ||  new b.default(null, " uniform sampler2D texture; varying vec2 texCoord; void main() {

    gl_FragColor = texture2D(texture, vec2(texCoord.x, 1.0 - texCoord.y));

} "), this._.isInitialized = !0
}

function c(e, t, n) {

    return this._.isInitialized  &&  e._.width  ==  this.width  &&  e._.height  ==  this.height  ||  s.call(this, t  ||  e._.width, n  ||  e._.height), e._.use(), this._.texture.drawTo((function() {

        b.default.getDefaultShader().drawRect()
    })), this
}

function l() {

    return this._.texture.use(), this._.flippedShader.drawRect(), this
}

function d(e) {

    return e.parentNode.insertBefore(this, e), e.parentNode.removeChild(e), this
}

function u() {

    var e = y.get("gl"),
    t = new m.default(this._.texture.width, this._.texture.height, e.RGBA, e.UNSIGNED_BYTE);
    return this._.texture.use(), t.drawTo((function() {

        b.default.getDefaultShader().drawRect()
    })), a(t)
}

function h() {

    var e = y.get("gl"),
    t = this._.texture.width,
    n = this._.texture.height,
    o = new Uint8Array(t * n * 4);
    return this._.texture.drawTo((function() {

        e.readPixels(0, 0, t, n, e.RGBA, e.UNSIGNED_BYTE, o)
    })), o
}

function f(e) {

    return function() {

        return y.set({

            gl: this._.gl
        }), e.apply(this, arguments)
}
}

function g(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1;
    if (6   == =  e.length) {

        var n = this._.gl,
        o = a(new m.default(parseInt(2 * e[0].width * t), parseInt(e[0].height * t), n.RGBA, n.UNSIGNED_BYTE));
        return this.draw(o).fishEyeHandle(e).update()
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.splineInterpolate = void 0;
var p = n(0);
Object.defineProperty(t, "splineInterpolate", {

    enumerable: !0,
    get: function() {

        return p.splineInterpolate
    }
});
var y = r(n(1)),
m = o(n(4)),
b = o(n(2)),
v = r(n(14)),
T = o(n(49)),
_ = o(n(50)),
C = o(n(51));
t.default = {

    fishEyeV2: function(e) {

        var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1;
        if (6   == =  e.length) {

            var n = document.createElement("canvas"),
            o = Math.min(e[0].width * t, 3500);
            return n.width = parseInt(2 * o), n.height = parseInt(o), (0, T.default)(n, e), n
        }
},
pickImage: _.default,
pickPano: C.default,
canvas: function() {

    var e = document.createElement("canvas");
    try {

        y.set({

            gl: e.getContext("experimental-webgl", {

                premultipliedAlpha: !1
            })
    })
} catch (e) {

y.set({

    gl: null
})
}
var t = y.get("gl");
if (!t) throw "This browser does not support WebGL";
return e._ = {

    gl: t,
    isInitialized: !1,
    texture: null,
    spareTexture: null,
    flippedShader: null
}, e.texture = f(i), e.draw = f(c), e.update = f(l), e.replace = f(d), e.contents = f(u), e.getPixelArray = f(h), e.brightnessContrast = f(v.brightnessContrast), e.hexagonalPixelate = f(v.hexagonalPixelate), e.hueSaturation = f(v.hueSaturation), e.colorHalftone = f(v.colorHalftone), e.triangleBlur = f(v.triangleBlur), e.unsharpMask = f(v.unsharpMask), e.perspective = f(v.perspective), e.matrixWarp = f(v.matrixWarp), e.bulgePinch = f(v.bulgePinch), e.tiltShift = f(v.tiltShift), e.dotScreen = f(v.dotScreen), e.edgeWork = f(v.edgeWork), e.lensBlur = f(v.lensBlur), e.zoomBlur = f(v.zoomBlur), e.noise = f(v.noise), e.denoise = f(v.denoise), e.curves = f(v.curves), e.swirl = f(v.swirl), e.ink = f(v.ink), e.vignette = f(v.vignette), e.vibrance = f(v.vibrance), e.sepia = f(v.sepia), e.replace = f(v.replace), e.replaceAdvance = f(v.replaceAdvance), e.select = f(v.select), e.partFilter = f(v.partFilter), e.partFilterAdvance = f(v.partFilterAdvance), e.temperature = f(v.temperature), e.exposure = f(v.exposure), e.sharpen = f(v.sharpen), e.highlight = f(v.highlight), e.shadow = f(v.shadow), e.fishEyeHandle = f(v.fishEye), e.fishEye = f(g), e.bokeh = f(v.bokeh), e
}
}
}, function(e, t, n) {

"use strict";

function o(e, t) {

    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var r = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var o = t[n];
            o.enumerable = o.enumerable  ||  !1, o.configurable = !0, "value" in o  &&  (o.writable = !0), Object.defineProperty(e, o.key, o)
        }
}
return function(t, n, o) {

    return n  &&  e(t.prototype, n), o  &&  e(t, o), t
}
}(),
a = function() {

    function e(t) {

        o(this, e);
        var n = t.length;
        this.xa = [], this.ya = [], this.u = [], this.y2 = [], t.sort((function(e, t) {

            return e[0] - t[0]
        }));
    for (var r = 0; r < n; r++) this.xa.push(t[r][0]), this.ya.push(t[r][1]);
    for (this.u[0] = 0, this.y2[0] = 0, r = 1; r < n - 1; ++r) {

        var a = this.xa[r + 1] - this.xa[r - 1],
        i = (this.xa[r] - this.xa[r - 1]) / a,
        s = i * this.y2[r - 1] + 2;
        this.y2[r] = (i - 1) / s;
        var c = (this.ya[r + 1] - this.ya[r]) / (this.xa[r + 1] - this.xa[r]) - (this.ya[r] - this.ya[r - 1]) / (this.xa[r] - this.xa[r - 1]);
        this.u[r] = (6 * c / a - i * this.u[r - 1]) / s
    }
for (this.y2[n - 1] = 0, r = n - 2; r  >=  0; --r) this.y2[r] = this.y2[r] * this.y2[r + 1] + this.u[r]
}
return r(e, [{

        key: "interpolate",
        value: function(e) {

            for (var t = 0, n = this.ya.length - 1; n - t > 1;) {

                var o = n + t >> 1;
                this.xa[o] > e ? n = o : t = o
            }
        var r = this.xa[n] - this.xa[t],
        a = (this.xa[n] - e) / r,
        i = (e - this.xa[t]) / r;
        return a * this.ya[t] + i * this.ya[n] + ((a * a * a - a) * this.y2[t] + (i * i * i - i) * this.y2[n]) * (r * r) / 6
    }
}]), e
}();
t.default = a
}, function(e, t, n) {

e.exports = function() {

    function e(e, t) {

        return t(e.toLowerCase().replace(/-/g, ""))
    }

function t(e, t) {

    for (var n, o = t(e), r = "", a = 0, i = 32 - o.length; a < i; ++a) r  +=  "0";
    return [(n = (r + o).match(/(\w{
            8
        })(\w{
        4
    })(\w{
    4
})(\w{
4
})(\w{
12
})/))[1], n[2], n[3], n[4], n[5]].join("-")
}

function o(n) {

    var o = n  ||  i,
    s = r(r.HEX, o),
    c = r(o, r.HEX);
    return {

        new: function() {

            return e(a(), s)
        },
    uuid: a,
    fromUUID: function(t) {

        return e(t, s)
    },
toUUID: function(e) {

    return t(e, c)
},
alphabet: o
}
}
var r = n(9),
a = n(11),
i = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
return o.constants = {

    flickrBase58: i,
    cookieBase90: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+-./: <= >?@[]^_`{
        |
    }~"
}, o.uuid = a, o
}()
}, function(e, t, n) {

function o(e, t) {

    var n = new r(e, t);
    return function(e) {

        return n.convert(e)
    }
}
var r = n(10);
o.BIN = "01", o.OCT = "01234567", o.DEC = "0123456789", o.HEX = "0123456789abcdef", e.exports = o
}, function(e, t, n) {

"use strict";

function o(e, t) {

    if (!(e  &&  t  &&  e.length  &&  t.length)) throw new Error("Bad alphabet");
    this.srcAlphabet = e, this.dstAlphabet = t
}
o.prototype.convert = function(e) {

    var t, n, o, r = {
    },
a = this.srcAlphabet.length,
i = this.dstAlphabet.length,
s = e.length,
c = "string"  ==  typeof e ? "" : [];
if (!this.isValid(e)) throw new Error('Number "' + e + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return e;
for (t = 0; t < s; t++) r[t] = this.srcAlphabet.indexOf(e[t]);
do {

    for (n = 0, o = 0, t = 0; t < s; t++)(n = n * a + r[t])  >=  i ? (r[o++] = parseInt(n / i, 10), n %= i) : o > 0  &&  (r[o++] = 0);
    s = o, c = this.dstAlphabet.slice(n, n + 1).concat(c)
} while (0  ! ==   o);
return c
}, o.prototype.isValid = function(e) {

for (var t = 0; t < e.length; ++t)
if (-1   == =  this.srcAlphabet.indexOf(e[t])) return !1;
return !0
}, e.exports = o
}, function(e, t, n) {

function o(e, t, n) {

    var o = t  &&  n  ||  0;
    "string"  ==  typeof e  &&  (t = "binary"   == =  e ? new Array(16) : null, e = null);
    var i = (e = e  ||  {
    }).random  ||  (e.rng  ||  r)();
if (i[6] = 15 & i[6] | 64, i[8] = 63 & i[8] | 128, t)
for (var s = 0; s < 16; ++s) t[o + s] = i[s];
return t  ||  a(i)
}
var r = n(12),
a = n(13);
e.exports = o
}, function(e, t) {

var n = "undefined"  !=  typeof crypto  &&  crypto.getRandomValues  &&  crypto.getRandomValues.bind(crypto)  ||  "undefined"  !=  typeof msCrypto  &&  "function"  ==  typeof window.msCrypto.getRandomValues  &&  msCrypto.getRandomValues.bind(msCrypto);
if (n) {

    var o = new Uint8Array(16);
    e.exports = function() {

        return n(o), o
    }
} else {

var r = new Array(16);
e.exports = function() {

    for (var e, t = 0; t < 16; t++) 0  ==  (3 & t)  &&  (e = 4294967296 * Math.random()), r[t] = e >>> ((3 & t) << 3) & 255;
    return r
}
}
}, function(e, t) {

function n(e, t) {

    var n = t  ||  0,
    r = o;
    return [r[e[n++]], r[e[n++]], r[e[n++]], r[e[n++]], "-", r[e[n++]], r[e[n++]], "-", r[e[n++]], r[e[n++]], "-", r[e[n++]], r[e[n++]], "-", r[e[n++]], r[e[n++]], r[e[n++]], r[e[n++]], r[e[n++]], r[e[n++]]].join("")
}
for (var o = [], r = 0; r < 256; ++r) o[r] = (r + 256).toString(16).substr(1);
e.exports = n
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var r = n(15);
Object.defineProperty(t, "brightnessContrast", {

    enumerable: !0,
    get: function() {

        return o(r).default
    }
});
var a = n(16);
Object.defineProperty(t, "curves", {

    enumerable: !0,
    get: function() {

        return o(a).default
    }
});
var i = n(17);
Object.defineProperty(t, "denoise", {

    enumerable: !0,
    get: function() {

        return o(i).default
    }
});
var s = n(18);
Object.defineProperty(t, "hueSaturation", {

    enumerable: !0,
    get: function() {

        return o(s).default
    }
});
var c = n(19);
Object.defineProperty(t, "noise", {

    enumerable: !0,
    get: function() {

        return o(c).default
    }
});
var l = n(20);
Object.defineProperty(t, "sepia", {

    enumerable: !0,
    get: function() {

        return o(l).default
    }
});
var d = n(21);
Object.defineProperty(t, "unsharpMask", {

    enumerable: !0,
    get: function() {

        return o(d).default
    }
});
var u = n(22);
Object.defineProperty(t, "vibrance", {

    enumerable: !0,
    get: function() {

        return o(u).default
    }
});
var h = n(23);
Object.defineProperty(t, "vignette", {

    enumerable: !0,
    get: function() {

        return o(h).default
    }
});
var f = n(24);
Object.defineProperty(t, "lensBlur", {

    enumerable: !0,
    get: function() {

        return o(f).default
    }
});
var g = n(25);
Object.defineProperty(t, "tiltShift", {

    enumerable: !0,
    get: function() {

        return o(g).default
    }
});
var p = n(26);
Object.defineProperty(t, "triangleBlur", {

    enumerable: !0,
    get: function() {

        return o(p).default
    }
});
var y = n(27);
Object.defineProperty(t, "zoomBlur", {

    enumerable: !0,
    get: function() {

        return o(y).default
    }
});
var m = n(28);
Object.defineProperty(t, "colorHalftone", {

    enumerable: !0,
    get: function() {

        return o(m).default
    }
});
var b = n(29);
Object.defineProperty(t, "dotScreen", {

    enumerable: !0,
    get: function() {

        return o(b).default
    }
});
var v = n(30);
Object.defineProperty(t, "edgeWork", {

    enumerable: !0,
    get: function() {

        return o(v).default
    }
});
var T = n(31);
Object.defineProperty(t, "hexagonalPixelate", {

    enumerable: !0,
    get: function() {

        return o(T).default
    }
});
var _ = n(32);
Object.defineProperty(t, "ink", {

    enumerable: !0,
    get: function() {

        return o(_).default
    }
});
var C = n(33);
Object.defineProperty(t, "bulgePinch", {

    enumerable: !0,
    get: function() {

        return o(C).default
    }
});
var E = n(34);
Object.defineProperty(t, "matrixWarp", {

    enumerable: !0,
    get: function() {

        return o(E).default
    }
});
var x = n(35);
Object.defineProperty(t, "perspective", {

    enumerable: !0,
    get: function() {

        return o(x).default
    }
});
var S = n(36);
Object.defineProperty(t, "swirl", {

    enumerable: !0,
    get: function() {

        return o(S).default
    }
});
var I = n(37);
Object.defineProperty(t, "replace", {

    enumerable: !0,
    get: function() {

        return o(I).default
    }
});
var P = n(38);
Object.defineProperty(t, "replaceAdvance", {

    enumerable: !0,
    get: function() {

        return o(P).default
    }
});
var w = n(39);
Object.defineProperty(t, "select", {

    enumerable: !0,
    get: function() {

        return o(w).default
    }
});
var R = n(40);
Object.defineProperty(t, "partFilter", {

    enumerable: !0,
    get: function() {

        return o(R).default
    }
});
var M = n(41);
Object.defineProperty(t, "partFilterAdvance", {

    enumerable: !0,
    get: function() {

        return o(M).default
    }
});
var L = n(42);
Object.defineProperty(t, "temperature", {

    enumerable: !0,
    get: function() {

        return o(L).default
    }
});
var D = n(43);
Object.defineProperty(t, "exposure", {

    enumerable: !0,
    get: function() {

        return o(D).default
    }
});
var O = n(44);
Object.defineProperty(t, "sharpen", {

    enumerable: !0,
    get: function() {

        return o(O).default
    }
});
var A = n(45);
Object.defineProperty(t, "highlight", {

    enumerable: !0,
    get: function() {

        return o(A).default
    }
});
var B = n(46);
Object.defineProperty(t, "shadow", {

    enumerable: !0,
    get: function() {

        return o(B).default
    }
});
var F = n(47);
Object.defineProperty(t, "fishEye", {

    enumerable: !0,
    get: function() {

        return o(F).default
    }
});
var k = n(48);
Object.defineProperty(t, "bokeh", {

    enumerable: !0,
    get: function() {

        return o(k).default
    }
})
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n = a.get("gl");
return n.brightnessContrast = n.brightnessContrast  ||  new o.default(null, " uniform sampler2D texture; uniform float brightness; uniform float contrast; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    color.rgb  +=  brightness;
    if (contrast > 0.0) {

        color.rgb = (color.rgb - 0.5) / (1.0 - contrast) + 0.5;

    } else {

    color.rgb = (color.rgb - 0.5) * (1.0 + contrast) + 0.5;

} gl_FragColor = min(max(color, 0.0), 1.0);

} "), r.simpleShader.call(this, n.brightnessContrast, {

brightness: (0, r.clamp)(-1, e, 1),
contrast: (0, r.clamp)(-1, t, 1)
}), this
};
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
// Class: o
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var i = a.get("gl");
e = (0, r.splineInterpolate)(e), 1  ==  arguments.length ? t = n = e : (t = (0, r.splineInterpolate)(t), n = (0, r.splineInterpolate)(n));
for (var s = [], c = 0; c < 256; c++) s.splice(s.length, 0, e[c], t[c], n[c], 255);
return this._.extraTexture.initFromBytes(256, 1, s), this._.extraTexture.use(1), i.curves = i.curves  ||  new o.default(null, " uniform sampler2D texture; uniform sampler2D map; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    color.r = texture2D(map, vec2(color.r)).r;
    color.g = texture2D(map, vec2(color.g)).g;
    color.b = texture2D(map, vec2(color.b)).b;
    gl_FragColor = color;

} "), i.curves.textures({

map: 1
}), r.simpleShader.call(this, i.curves, {
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = a.get("gl");
t.denoise = t.denoise  ||  new o.default(null, " uniform sampler2D texture; uniform float exponent; uniform float strength; uniform vec2 texSize; varying vec2 texCoord; void main() {

    vec4 center = texture2D(texture, texCoord);
    vec4 color = vec4(0.0);
    float total = 0.0;
    for (float x = -4.0; x  <=  4.0; x  +=  1.0) {

        for (float y = -4.0; y  <=  4.0; y  +=  1.0) {

            vec4 sample = texture2D(texture, texCoord + vec2(x, y) / texSize);
            float weight = 1.0 - abs(dot(sample.rgb - center.rgb, vec3(0.25)));
            weight = pow(weight, exponent);
            color  +=  sample * weight;
            total  +=  weight;

        }
} gl_FragColor = color / total;

} ");
for (var n = 0; n < 2; n++) r.simpleShader.call(this, t.denoise, {

    exponent: Math.max(0, e),
    texSize: [this.width, this.height]
});
return this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n = a.get("gl");
return n.hueSaturation = n.hueSaturation  ||  new o.default(null, " uniform sampler2D texture; uniform float hue; uniform float saturation; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    /* hue adjustment, wolfram alpha: RotationTransform[angle, {
            1, 1, 1
        }][{
        x, y, z
    }] */ float angle = hue * 3.14159265; float s = sin(angle), c = cos(angle);
vec3 weights = (vec3(2.0 * c, -sqrt(3.0) * s - c, sqrt(3.0) * s - c) + 1.0) / 3.0;
float len = length(color.rgb);
color.rgb = vec3( dot(color.rgb, weights.xyz), dot(color.rgb, weights.zxy), dot(color.rgb, weights.yzx) );
/* saturation adjustment */ float average = (color.r + color.g + color.b) / 3.0;
if (saturation > 0.0) {

    color.rgb  +=  (average - color.rgb) * (1.0 - 1.0 / (1.001 - saturation));

} else {

color.rgb  +=  (average - color.rgb) * (-saturation);

} gl_FragColor = min(max(color, 0.0), 1.0);

} "), r.simpleShader.call(this, n.hueSaturation, {

hue: (0, r.clamp)(-1, e, 1),
saturation: (0, r.clamp)(-1, t, 1)
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = a.get("gl");
return t.noise = t.noise  ||  new o.default(null, " uniform sampler2D texture; uniform float amount; varying vec2 texCoord; float rand(vec2 co) {

    return fract(sin(dot(co.xy , vec2(12.9898, 78.233))) * 43758.5453);

} void main() {

vec4 color = texture2D(texture, texCoord);
float diff = (rand(texCoord) - 0.5) * amount;
color.r  +=  diff;
color.g  +=  diff;
color.b  +=  diff;
gl_FragColor = color;

} "), r.simpleShader.call(this, t.noise, {

amount: (0, r.clamp)(0, e, 1)
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = a.get("gl");
return t.sepia = t.sepia  ||  new o.default(null, " uniform sampler2D texture; uniform float amount; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    float r = color.r;
    float g = color.g;
    float b = color.b;
    color.r = min(1.0, (r * (1.0 - (0.607 * amount))) + (g * (0.769 * amount)) + (b * (0.189 * amount)));
    color.g = min(1.0, (r * 0.349 * amount) + (g * (1.0 - (0.314 * amount))) + (b * 0.168 * amount));
    color.b = min(1.0, (r * 0.272 * amount) + (g * 0.534 * amount) + (b * (1.0 - (0.869 * amount))));
    gl_FragColor = color;

} "), r.simpleShader.call(this, t.sepia, {

amount: (0, r.clamp)(0, e, 1)
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n = a.get("gl");
return n.unsharpMask = n.unsharpMask  ||  new o.default(null, " uniform sampler2D blurredTexture; uniform sampler2D originalTexture; uniform float strength; uniform float threshold; varying vec2 texCoord; void main() {

    vec4 blurred = texture2D(blurredTexture, texCoord);
    vec4 original = texture2D(originalTexture, texCoord);
    gl_FragColor = mix(blurred, original, 1.0 + strength);

} "), this._.extraTexture.ensureFormat(this._.texture), this._.texture.use(), this._.extraTexture.drawTo((function() {

o.default.getDefaultShader().drawRect()
})), this._.extraTexture.use(1), this.triangleBlur(e), n.unsharpMask.textures({

originalTexture: 1
}), r.simpleShader.call(this, n.unsharpMask, {

strength: t
}), this._.extraTexture.unuse(1), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = a.get("gl");
return t.vibrance = t.vibrance  ||  new o.default(null, " uniform sampler2D texture; uniform float amount; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    float average = (color.r + color.g + color.b) / 3.0;
    float mx = max(color.r, max(color.g, color.b));
    float amt = (mx - average) * (-amount * 3.0);
    color.rgb = mix(color.rgb, vec3(mx), amt);
    gl_FragColor = color;

} "), r.simpleShader.call(this, t.vibrance, {

amount: (0, r.clamp)(-1, e, 1)
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n = a.get("gl");
return n.vignette = n.vignette  ||  new o.default(null, " uniform sampler2D texture; uniform float size; uniform float amount; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    float dist = distance(texCoord, vec2(0.5, 0.5));
    color.rgb  *=  smoothstep(0.8, size * 0.799, dist * (amount + size));
    gl_FragColor = color;

} "), r.simpleShader.call(this, n.vignette, {

size: (0, r.clamp)(0, e, 1),
amount: (0, r.clamp)(0, t, 1)
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var s = i.get("gl");
s.lensBlurPrePass = s.lensBlurPrePass  ||  new o.default(null, " uniform sampler2D texture; uniform float power; varying vec2 texCoord; void main() {

    vec4 color = texture2D(texture, texCoord);
    color = pow(color, vec4(power));
    gl_FragColor = vec4(color);

} ");
var c = " uniform sampler2D texture0; uniform sampler2D texture1; uniform vec2 delta0; uniform vec2 delta1; uniform float power; varying vec2 texCoord; " + a.randomShaderFunc + " vec4 sample(vec2 delta) {

    /* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(delta, 151.7182), 0.0);
    vec4 color = vec4(0.0);
    float total = 0.0;
    for (float t = 0.0; t  <=  30.0; t++) {

        float percent = (t + offset) / 30.0;
        color  +=  texture2D(texture0, texCoord + delta * percent);
        total  +=  1.0;

    } return color / total;

} ";
s.lensBlur0 = s.lensBlur0  ||  new o.default(null, c + " void main() {

    gl_FragColor = sample(delta0);

} "), s.lensBlur1 = s.lensBlur1  ||  new o.default(null, c + " void main() {

gl_FragColor = (sample(delta0) + sample(delta1)) * 0.5;

} "), s.lensBlur2 = s.lensBlur2  ||  new o.default(null, c + " void main() {

vec4 color = (sample(delta0) + 2.0 * texture2D(texture1, texCoord)) / 3.0;
gl_FragColor = pow(color, vec4(power));

} ").textures({

texture1: 1
});
for (var l = [], d = 0; d < 3; d++) {

    var u = n + d * Math.PI * 2 / 3;
    l.push([e * Math.sin(u) / this.width, e * Math.cos(u) / this.height])
}
var h = Math.pow(10, (0, r.clamp)(-1, t, 1));
return r.simpleShader.call(this, s.lensBlurPrePass, {

    power: h
}), this._.extraTexture.ensureFormat(this._.texture), r.simpleShader.call(this, s.lensBlur0, {

delta0: l[0]
}, this._.texture, this._.extraTexture), r.simpleShader.call(this, s.lensBlur1, {

delta0: l[1],
delta1: l[2]
}, this._.extraTexture, this._.extraTexture), r.simpleShader.call(this, s.lensBlur0, {

delta0: l[1]
}), this._.extraTexture.use(1), r.simpleShader.call(this, s.lensBlur2, {

power: 1 / h,
delta0: l[2]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = n(3),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, s, c, l) {

var d = i.get("gl");
d.tiltShift = d.tiltShift  ||  new o.default(null, " uniform sampler2D texture; uniform float blurRadius; uniform float gradientRadius; uniform vec2 start; uniform vec2 end; uniform vec2 delta; uniform vec2 texSize; varying vec2 texCoord; " + a.randomShaderFunc + " void main() {

    vec4 color = vec4(0.0);
    float total = 0.0;
    /* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);
    vec2 normal = normalize(vec2(start.y - end.y, end.x - start.x));
    float radius = smoothstep(0.0, 1.0, abs(dot(texCoord * texSize - start, normal)) / gradientRadius) * blurRadius;
    for (float t = -30.0; t  <=  30.0; t++) {

        float percent = (t + offset - 0.5) / 30.0;
        float weight = 1.0 - abs(percent);
        vec4 sample = texture2D(texture, texCoord + delta / texSize * percent * radius);
        /* switch to pre-multiplied alpha to correctly blur transparent images */ sample.rgb  *=  sample.a;
        color  +=  sample * weight;
        total  +=  weight;

    } gl_FragColor = color / total;
/* switch back from pre-multiplied alpha */ gl_FragColor.rgb  /=  gl_FragColor.a + 0.00001;

} ");
var u = n - e,
h = s - t,
f = Math.sqrt(u * u + h * h);
return r.simpleShader.call(this, d.tiltShift, {

    blurRadius: c,
    gradientRadius: l,
    start: [e, t],
    end: [n, s],
    delta: [u / f, h / f],
    texSize: [this.width, this.height]
}), r.simpleShader.call(this, d.tiltShift, {

blurRadius: c,
gradientRadius: l,
start: [e, t],
end: [n, s],
delta: [-h / f, u / f],
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = n(3),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = i.get("gl");
return t.triangleBlur = t.triangleBlur  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 delta; varying vec2 texCoord; " + a.randomShaderFunc + " void main() {

    vec4 color = vec4(0.0);
    float total = 0.0;
    /* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);
    for (float t = -30.0; t  <=  30.0; t++) {

        float percent = (t + offset - 0.5) / 30.0;
        float weight = 1.0 - abs(percent);
        vec4 sample = texture2D(texture, texCoord + delta * percent);
        /* switch to pre-multiplied alpha to correctly blur transparent images */ sample.rgb  *=  sample.a;
        color  +=  sample * weight;
        total  +=  weight;

    } gl_FragColor = color / total;
/* switch back from pre-multiplied alpha */ gl_FragColor.rgb  /=  gl_FragColor.a + 0.00001;

} "), r.simpleShader.call(this, t.triangleBlur, {

delta: [e / this.width, 0]
}), r.simpleShader.call(this, t.triangleBlur, {

delta: [0, e / this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = n(3),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var s = i.get("gl");
return s.zoomBlur = s.zoomBlur  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 center; uniform float strength; uniform vec2 texSize; varying vec2 texCoord; " + a.randomShaderFunc + " void main() {

    vec4 color = vec4(0.0);
    float total = 0.0;
    vec2 toCenter = center - texCoord * texSize;
    /* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);
    for (float t = 0.0; t  <=  40.0; t++) {

        float percent = (t + offset) / 40.0;
        float weight = 4.0 * (percent - percent * percent);
        vec4 sample = texture2D(texture, texCoord + toCenter * percent * strength / texSize);
        /* switch to pre-multiplied alpha to correctly blur transparent images */ sample.rgb  *=  sample.a;
        color  +=  sample * weight;
        total  +=  weight;

    } gl_FragColor = color / total;
/* switch back from pre-multiplied alpha */ gl_FragColor.rgb  /=  gl_FragColor.a + 0.00001;

} "), r.simpleShader.call(this, s.zoomBlur, {

center: [e, t],
strength: n,
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = n(3),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, i) {

var s = a.get("gl");
return s.colorHalftone = s.colorHalftone  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 center; uniform float angle; uniform float scale; uniform vec2 texSize; varying vec2 texCoord; float pattern(float angle) {

    float s = sin(angle), c = cos(angle);
    vec2 tex = texCoord * texSize - center;
    vec2 point = vec2( c * tex.x - s * tex.y, s * tex.x + c * tex.y ) * scale;
    return (sin(point.x) * sin(point.y)) * 4.0;

} void main() {

vec4 color = texture2D(texture, texCoord);
vec3 cmy = 1.0 - color.rgb;
float k = min(cmy.x, min(cmy.y, cmy.z));
cmy = (cmy - k) / (1.0 - k);
cmy = clamp(cmy * 10.0 - 3.0 + vec3(pattern(angle + 0.26179), pattern(angle + 1.30899), pattern(angle)), 0.0, 1.0);
k = clamp(k * 10.0 - 5.0 + pattern(angle + 0.78539), 0.0, 1.0);
gl_FragColor = vec4(1.0 - cmy - k, color.a);

} "), r.simpleShader.call(this, s.colorHalftone, {

center: [e, t],
angle: n,
scale: Math.PI / i,
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, i) {

var s = a.get("gl");
return s.dotScreen = s.dotScreen  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 center; uniform float angle; uniform float scale; uniform vec2 texSize; varying vec2 texCoord; float pattern() {

    float s = sin(angle), c = cos(angle);
    vec2 tex = texCoord * texSize - center;
    vec2 point = vec2( c * tex.x - s * tex.y, s * tex.x + c * tex.y ) * scale;
    return (sin(point.x) * sin(point.y)) * 4.0;

} void main() {

vec4 color = texture2D(texture, texCoord);
float average = (color.r + color.g + color.b) / 3.0;
gl_FragColor = vec4(vec3(average * 10.0 - 5.0 + pattern()), color.a);

} "), r.simpleShader.call(this, s.dotScreen, {

center: [e, t],
angle: n,
scale: Math.PI / i,
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = i.get("gl");
return t.edgeWork1 = t.edgeWork1  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 delta; varying vec2 texCoord; " + a.randomShaderFunc + " void main() {

    vec2 color = vec2(0.0);
    vec2 total = vec2(0.0);
    /* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);
    for (float t = -30.0; t  <=  30.0; t++) {

        float percent = (t + offset - 0.5) / 30.0;
        float weight = 1.0 - abs(percent);
        vec3 sample = texture2D(texture, texCoord + delta * percent).rgb;
        float average = (sample.r + sample.g + sample.b) / 3.0;
        color.x  +=  average * weight;
        total.x  +=  weight;
        if (abs(t) < 15.0) {

            weight = weight * 2.0 - 1.0;
            color.y  +=  average * weight;
            total.y  +=  weight;

        }
} gl_FragColor = vec4(color / total, 0.0, 1.0);

} "), t.edgeWork2 = t.edgeWork2  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 delta; varying vec2 texCoord; " + a.randomShaderFunc + " void main() {

vec2 color = vec2(0.0);
vec2 total = vec2(0.0);
/* randomize the lookup values to hide the fixed number of samples */ float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);
for (float t = -30.0; t  <=  30.0; t++) {

    float percent = (t + offset - 0.5) / 30.0;
    float weight = 1.0 - abs(percent);
    vec2 sample = texture2D(texture, texCoord + delta * percent).xy;
    color.x  +=  sample.x * weight;
    total.x  +=  weight;
    if (abs(t) < 15.0) {

        weight = weight * 2.0 - 1.0;
        color.y  +=  sample.y * weight;
        total.y  +=  weight;

    }
} float c = clamp(10000.0 * (color.y / total.y - color.x / total.x) + 0.5, 0.0, 1.0);
gl_FragColor = vec4(c, c, c, 1.0);

} "), r.simpleShader.call(this, t.edgeWork1, {

delta: [e / this.width, 0]
}), r.simpleShader.call(this, t.edgeWork2, {

delta: [0, e / this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = n(3),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var i = a.get("gl");
return i.hexagonalPixelate = i.hexagonalPixelate  ||  new o.default(null, " uniform sampler2D texture; uniform vec2 center; uniform float scale; uniform vec2 texSize; varying vec2 texCoord; void main() {

    vec2 tex = (texCoord * texSize - center) / scale;
    tex.y  /=  0.866025404;
    tex.x  -=  tex.y * 0.5;
    vec2 a;
    if (tex.x + tex.y - floor(tex.x) - floor(tex.y) < 1.0) a = vec2(floor(tex.x), floor(tex.y));
    else a = vec2(ceil(tex.x), ceil(tex.y));
    vec2 b = vec2(ceil(tex.x), floor(tex.y));
    vec2 c = vec2(floor(tex.x), ceil(tex.y));
    vec3 TEX = vec3(tex.x, tex.y, 1.0 - tex.x - tex.y);
    vec3 A = vec3(a.x, a.y, 1.0 - a.x - a.y);
    vec3 B = vec3(b.x, b.y, 1.0 - b.x - b.y);
    vec3 C = vec3(c.x, c.y, 1.0 - c.x - c.y);
    float alen = length(TEX - A);
    float blen = length(TEX - B);
    float clen = length(TEX - C);
    vec2 choice;
    if (alen < blen) {

        if (alen < clen) choice = a;
        else choice = c;

    } else {

    if (blen < clen) choice = b;
    else choice = c;

} choice.x  +=  choice.y * 0.5;
choice.y  *=  0.866025404;
choice  *=  scale / texSize;
gl_FragColor = texture2D(texture, choice + center / texSize);

} "), r.simpleShader.call(this, i.hexagonalPixelate, {

center: [e, t],
scale: n,
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = a.get("gl");
return t.ink = t.ink  ||  new o.default(null, " uniform sampler2D texture; uniform float strength; uniform vec2 texSize; varying vec2 texCoord; void main() {

    vec2 dx = vec2(1.0 / texSize.x, 0.0);
    vec2 dy = vec2(0.0, 1.0 / texSize.y);
    vec4 color = texture2D(texture, texCoord);
    float bigTotal = 0.0;
    float smallTotal = 0.0;
    vec3 bigAverage = vec3(0.0);
    vec3 smallAverage = vec3(0.0);
    for (float x = -2.0; x  <=  2.0; x  +=  1.0) {

        for (float y = -2.0; y  <=  2.0; y  +=  1.0) {

            vec3 sample = texture2D(texture, texCoord + dx * x + dy * y).rgb;
            bigAverage  +=  sample;
            bigTotal  +=  1.0;
            if (abs(x) + abs(y) < 2.0) {

                smallAverage  +=  sample;
                smallTotal  +=  1.0;

            }
    }
} vec3 edge = max(vec3(0.0), bigAverage / bigTotal - smallAverage / smallTotal);
gl_FragColor = vec4(color.rgb - dot(edge, edge) * strength * 100000.0, color.a);

} "), r.simpleShader.call(this, t.ink, {

strength: e * e * e * e * e,
texSize: [this.width, this.height]
}), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, i) {

var s = a.get("gl");
return s.bulgePinch = s.bulgePinch  ||  (0, o.warpShader)(" uniform float radius; uniform float strength; uniform vec2 center; ", " coord  -=  center; float distance = length(coord);
if (distance < radius) {

    float percent = distance / radius;
    if (strength > 0.0) {

        coord  *=  mix(1.0, smoothstep(0.0, radius / distance, percent), strength * 0.75);

    } else {

    coord  *=  mix(1.0, pow(percent, 1.0 + strength * 0.75) * radius / distance, 1.0 - percent);

}
} coord  +=  center;
"), r.simpleShader.call(this, s.bulgePinch, {

    radius: n,
    strength: (0, r.clamp)(-1, i, 1),
    center: [e, t],
    texSize: [this.width, this.height]
}), this
};
var o = n(3),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var s = i.get("gl");
if (s.matrixWarp = s.matrixWarp  ||  (0, o.warpShader)(" uniform mat3 matrix; uniform bool useTextureSpace; ", " if (useTextureSpace) coord = coord / texSize * 2.0 - 1.0;
vec3 warp = matrix * vec3(coord, 1.0);
coord = warp.xy / warp.z;
if (useTextureSpace) coord = (coord * 0.5 + 0.5) * texSize;
"), 4  ==  (e = Array.prototype.concat.apply([], e)).length) e = [e[0], e[1], 0, e[2], e[3], 0, 0, 0, 1];
else if (9  !=  e.length) throw "can only warp with 2x2 or 3x3 matrix";
return a.simpleShader.call(this, s.matrixWarp, {

    matrix: t ? (0, r.getInverse)(e) : e,
    texSize: [this.width, this.height],
    useTextureSpace: 0 | n
}), this
};
var o = n(3),
r = n(5),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t) {

var n = o.getSquareToQuad.apply(null, t),
r = o.getSquareToQuad.apply(null, e),
a = (0, o.multiply)((0, o.getInverse)(n), r);
return this.matrixWarp(a)
};
var o = n(5)
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, i) {

var s = a.get("gl");
return s.swirl = s.swirl  ||  (0, o.warpShader)(" uniform float radius; uniform float angle; uniform vec2 center; ", " coord  -=  center; float distance = length(coord);
if (distance < radius) {

    float percent = (radius - distance) / radius;
    float theta = percent * percent * angle;
    float s = sin(theta);
    float c = cos(theta);
    coord = vec2( coord.x * c - coord.y * s, coord.x * s + coord.y * c );

} coord  +=  center;
"), r.simpleShader.call(this, s.swirl, {

    radius: n,
    center: [e, t],
    angle: i,
    texSize: [this.width, this.height]
}), this
};
var o = n(3),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var o = a.get("gl");
return this._.extraTexture.loadContentsOf(t), this._.extraTexture.use(1), o.replace = o.replace  ||  new r.default(null, "\n uniform sampler2D texture;\n uniform sampler2D mapTex;\n\n uniform float r;\n uniform float g;\n uniform float b;\n\n varying vec2 texCoord;\n\n bool nearEqual(float a, float b){
    \n return abs(a-b) < 0.001;
    \n
}\n\n void main(){
\n vec4 origin = texture2D(texture, texCoord);
\n vec4 mapColor = texture2D(mapTex, texCoord);
\n\n if( nearEqual(r, mapColor.r)  &&  nearEqual(g, mapColor.g)  &&  nearEqual(b, mapColor.b) ){
    \n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    \n return ;
    \n
}\n\n gl_FragColor = origin;
\n
}\n "), o.replace.textures({

mapTex: 1
}), i.simpleShader.call(this, o.replace, {

r: e.r / 255,
g: e.g / 255,
b: e.b / 255
}), this._.extraTexture.loadContentsOf(n), this._.extraTexture.use(1), o.replace1 = o.replace1  ||  new r.default(null, "\n uniform sampler2D texture;\n uniform sampler2D colorTex;\n\n varying vec2 texCoord;\n\n bool nearEqual(float a, float b){
\n return abs(a-b) < 0.001;
\n
}\n\n void main(){
\n vec4 origin = texture2D(texture, texCoord);
\n vec4 color = texture2D(colorTex, texCoord);
\n\n if( nearEqual(origin.a, 0.0) ){
    \n gl_FragColor = color;
    \n return ;
    \n
}\n\n gl_FragColor = origin;
\n
}\n "), o.replace1.textures({

colorTex: 1
}), i.simpleShader.call(this, o.replace1, {
}), this
};
var r = o((n(3), n(2))),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
i = (o(n(4)), n(0))
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n) {

var o = a.get("gl");
this._.extraTexture.loadContentsOf(t);
var c = new i.default(0, 0, o.RGBA, o.UNSIGNED_BYTE);
return c.loadContentsOf(n), o.replaceAdvance = o.replaceAdvance  ||  new r.default(null, "\n uniform sampler2D texture;\n uniform sampler2D mapTex;\n uniform sampler2D colorTex;\n\n uniform float r;\n uniform float g;\n uniform float b;\n\n varying vec2 texCoord;\n\n bool nearEqual(float a, float b){
    \n return abs(a-b) < 0.001;
    \n
}\n\n void main(){
\n vec4 origin = texture2D(texture, texCoord);
\n vec4 mapColor = texture2D(mapTex, texCoord);
\n vec4 color = texture2D(colorTex, texCoord);
\n\n if( nearEqual(r, mapColor.r)  &&  nearEqual(g, mapColor.g)  &&  nearEqual(b, mapColor.b) ){
    \n gl_FragColor = color;
    \n return ;
    \n
}\n\n gl_FragColor = origin;
\n
}\n "), o.replaceAdvance.textures({

mapTex: 1,
colorTex: 2
}), this._.extraTexture.use(1), c.use(2), s.simpleShader.call(this, o.replaceAdvance, {

r: e.r / 255,
g: e.g / 255,
b: e.b / 255
}), this
};
var r = o((n(3), n(2))),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
i = o(n(4)),
s = n(0)
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 2,
n = a.get("gl");
Array.isArray(e)  ||  (e = [e]);
var c = (e = s(e)).map((function(e) {

    var t = void 0   == =  e.lr ? 255 : e.lr,
    n = void 0   == =  e.lg ? 255 : e.lg,
    o = void 0   == =  e.lb ? 255 : e.lb,
    r = void 0   == =  e.la ? 255 : e.la;
    return "\n if(nearEqual(" + (0, i.toFixed)(e.r / 255, 5) + ", color.r)  &&  nearEqual(" + (0, i.toFixed)(e.g / 255, 5) + ", color.g)  &&  nearEqual(" + (0, i.toFixed)(e.b / 255, 5) + ", color.b)){
        \n if(isEdage(color, texture, texCoord, imageWidth, imageHeight, " + (0, i.toFixed)(e.r / 255, 5) + ", " + (0, i.toFixed)(e.g / 255, 5) + ", " + (0, i.toFixed)(e.b / 255, 5) + ", lineWidth)){
            \n gl_FragColor = vec4(" + (0, i.toFixed)(t / 255, 2) + ", " + (0, i.toFixed)(n / 255, 2) + ", " + (0, i.toFixed)(o / 255, 2) + ", " + (0, i.toFixed)(r / 255, 2) + ");
            \n return;
            \n
        }\n
}\n "
})).join(""),
l = "\n uniform sampler2D texture;\n uniform float imageWidth;\n uniform float imageHeight;\n uniform float lineWidth;\n varying vec2 texCoord;\n\n " + i.nearEqual + "\n " + i.isEdage + "\n\n void main(){
    \n vec4 color = texture2D(texture, texCoord);
    \n " + c + "\n gl_FragColor = vec4(0.5, 0.5, 0.5, 0.0);
    \n
}\n ";
return n.select = new o.default(null, l), r.simpleShader.call(this, n.select, {

    imageWidth: this.width,
    imageHeight: this.height,
    lineWidth: t
}), n.select.destroy(), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
i = n(3),
s = function(e) {

    var t = [];
    return e.filter((function(e) {

        var n = 256 * e.r * 256 + 256 * e.g + e.b;
        return -1   == =  t.indexOf(n)  &&  (t.push(n), !0)
    }))
}
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
n = s.get("gl"),
o = new a.default(this.width, this.height, n.RGBA, n.UNSIGNED_BYTE),
d = "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float width;\n uniform float height;\n\n " + c.getColorByOffset + "\n " + c.blur + "\n\n void main() {
    \n gl_FragColor = blur(texture, texCoord, width, height);
    \n
}\n\n ";
n.partSharpenBlur = n.partSharpenBlur  ||  new r.default(null, d), i.simpleShader.call(this, n.partSharpenBlur, {

    width: this.width,
    height: this.height
}, this._.texture, o), o.use(1);
var u = "\n\n uniform sampler2D texture;\n uniform sampler2D blurTexture;\n uniform sampler2D mask;\n uniform float imageWidth;\n uniform float imageHeight;\n uniform vec3 rgb;\n\n uniform float sharpenNum;\n uniform float brightness;\n uniform float contrast;\n uniform float hue;\n uniform float saturation;\n uniform vec3 temperatureRgb;\n uniform float highlightNum;\n uniform float shadowNum;\n uniform float exposureNum;\n\n varying vec2 texCoord;\n\n vec4 brightnessContrast(vec4 color, float brightness, float contrast){
    \n color.rgb  +=  brightness;
    \n color.rgb = min(max(color.rgb, 0.0), 1.0);
    \n if(contrast > 0.0){
        \n float diffContrast = min(max(0.001, 1.0 - contrast), 1.0);
        \n color.rgb = (color.rgb - 0.5) / diffContrast + 0.5;
        \n
    } else {
    \n color.rgb = (color.rgb - 0.5) * (1.0 + contrast) + 0.5;
    \n
}\n color.rgb = min(max(color.rgb, 0.0), 1.0);
\n return color;
\n
}\n " + c.clip + "\n " + c.nearEqual + "\n " + c.isEdage + "\n " + c.huesaturation + "\n " + c.sharpenAdvance + "\n " + c.highlight + "\n " + c.shadow + "\n " + c.exposure + "\n\n void main(){
\n vec4 color = texture2D(texture, texCoord);
\n vec4 maskColor = texture2D(mask, texCoord);
\n vec4 result = color;
\n if(\n nearEqual(rgb.r, maskColor.r)  && \n nearEqual(rgb.g, maskColor.g)  && \n nearEqual(rgb.b, maskColor.b)\n ){
    \n if (sharpenNum  !=  0.0) {
        \n result = sharpen(texture, blurTexture, texCoord, imageWidth, imageHeight, sharpenNum);
        \n
    }\n if (brightness  != 0.0  ||  contrast  !=  0.0) {
    \n result = brightnessContrast(result, brightness, contrast);
    \n
}\n if (hue  !=  0.0  ||  saturation  !=  0.0) {
\n result = huesaturation(result, hue, saturation);
\n
}\n result = clipColorOdd(\n vec4(\n result.r * temperatureRgb.r, \n result.g * temperatureRgb.g, \n result.b * temperatureRgb.b, \n 1.0\n )\n );
\n if (highlightNum  !=  0.0) {
    \n result = highlight(result, highlightNum);
    \n
}\n if (shadowNum  !=  0.0) {
\n result = shadow(result, shadowNum);
\n
}\n if (exposureNum  !=  0.0) {
\n result = exposure(result, exposureNum);
\n
}\n
}\n\n gl_FragColor = result;
\n
}\n ";
n.part = n.part  ||  new r.default(null, u), this._.extraTexture.use(2), this._.extraTexture.loadContentsOf(e), n.part.textures({

    mask: 2,
    blurTexture: 1
});
for (var h = 0; h < t.length; h++) {

    var f = [1, 1, 1];
    l(t[h].temperature)  &&  (f = (0, c.getRgbByTemperature)(t[h].temperature)), i.simpleShader.call(this, n.part, {

        imageWidth: this.width,
        imageHeight: this.height,
        rgb: [t[h].r / 255, t[h].g / 255, t[h].b / 255],
        sharpenNum: parseFloat(t[h].sharpen)  ||  0,
        brightness: parseFloat(t[h].brightness)  ||  0,
        contrast: parseFloat(t[h].contrast)  ||  0,
        hue: parseFloat(t[h].hue)  ||  0,
        saturation: parseFloat(t[h].saturation)  ||  0,
        temperatureRgb: f,
        highlightNum: parseFloat(t[h].highlight)  ||  0,
        shadowNum: parseFloat(t[h].shadow)  ||  0,
        exposureNum: parseFloat(t[h].exposure)  ||  0
    })
}
return o.destroy(), this
};
var r = o(n(2)),
a = o(n(4)),
i = n(0),
s = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
c = n(3),
l = function(e) {

    return void 0  ! ==   e  &&  0  ! ==   e  &&  "0"  ! ==   e
}
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = this,
n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [];
return a.get("gl"), this._.extraTexture.loadContentsOf(e), this._.extraTexture.use(1), n.forEach((function(e) {

    var n = "\n if(\n nearEqual(" + (0, i.toFixed)(e.r / 255, 5) + ", maskColor.r)  && \n nearEqual(" + (0, i.toFixed)(e.g / 255, 5) + ", maskColor.g)  && \n nearEqual(" + (0, i.toFixed)(e.b / 255, 5) + ", maskColor.b)\n ){
        \n ";
        if (s(e.sharpen)  &&  (n  +=  "\n result = sharpen(texture, texCoord, imageWidth, imageHeight, " + (0, i.toFixed)(e.sharpen  ||  0, 2) + ");\n "), (s(e.brightness)  ||  s(e.contrast))  &&  (n  +=  "\n result = brightnessContrast(result, " + (0, i.toFixed)(e.brightness  ||  0, 2) + ", " + (0, i.toFixed)(e.contrast  ||  0, 2) + ");\n "), (s(e.hue)  ||  s(e.saturation))  &&  (n  +=  "\n result = huesaturation(result, " + (0, i.toFixed)(e.hue  ||  0, 2) + ", " + (0, i.toFixed)(e.saturation  ||  0, 2) + ");\n "), s(e.temperature)) {

            var a = (0, i.getRgbByTemperature)(e.temperature);
            n  +=  "\n result = clipColorOdd(\n vec4(\n result.r * " + (0, i.toFixed)(a[0]  ||  0, 2) + ", \n result.g * " + (0, i.toFixed)(a[1]  ||  0, 2) + ", \n result.b * " + (0, i.toFixed)(a[2]  ||  0, 2) + ", \n 1.0\n )\n );\n "
        }
    s(e.highlight)  &&  (n  +=  "\n result = highlight(result, " + (0, i.toFixed)(e.highlight  ||  0, 2) + ");\n "), s(e.shadow)  &&  (n  +=  "\n result = shadow(result, " + (0, i.toFixed)(e.shadow  ||  0, 2) + ");\n "), s(e.exposure)  &&  (n  +=  "\n result = exposure(result, " + (0, i.toFixed)(e.exposure  ||  0, 2) + ");\n "), n  +=  "\n gl_FragColor = result;\n return;\n
}\n ";
var c = "\n uniform sampler2D texture;\n uniform sampler2D mask;\n uniform float imageWidth;\n uniform float imageHeight;\n varying vec2 texCoord;\n\n vec4 brightnessContrast(vec4 color, float brightness, float contrast){
    \n color.rgb  +=  brightness;\n color.rgb = min(max(color.rgb, 0.0), 1.0);\n if(contrast > 0.0){
        \n float diffContrast = min(max(0.001, 1.0 - contrast), 1.0);\n color.rgb = (color.rgb - 0.5) / diffContrast + 0.5;\n
    } else {
    \n color.rgb = (color.rgb - 0.5) * (1.0 + contrast) + 0.5;\n
}\n color.rgb = min(max(color.rgb, 0.0), 1.0);\n return color;\n
}\n " + i.getColorByOffset + "\n " + i.blur + "\n " + i.clip + "\n " + i.nearEqual + "\n " + i.isEdage + "\n " + i.huesaturation + "\n " + i.sharpen + "\n " + i.highlight + "\n " + i.shadow + "\n " + i.exposure + "\n\n void main(){
\n vec4 color = texture2D(texture, texCoord);\n vec4 maskColor = texture2D(mask, texCoord);\n vec4 result = color;\n " + n + "\n\n gl_FragColor = result;\n
}\n ",
l = new o.default(null, c);
l.textures({

    mask: 1
}), r.simpleShader.call(t, l, {

imageWidth: t.width,
imageHeight: t.height
}), l.destroy()
})), this
};
var o = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
r = n(0),
a = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
i = n(3),
s = function(e) {

    return void 0  ! ==   e  &&  0  ! ==   e  &&  "0"  ! ==   e
}
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = i.get("gl"),
n = (0, o.getRgbByTemperature)(e),
s = "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float adjust;\n " + o.clip + "\n\n void main(){
    \n vec4 color = texture2D(texture, texCoord);
    \n gl_FragColor = clipColorOdd(\n vec4(\n color.r * " + (0, o.toFixed)(n[0]  ||  0, 2) + ", \n color.g * " + (0, o.toFixed)(n[1]  ||  0, 2) + ", \n color.b * " + (0, o.toFixed)(n[2]  ||  0, 2) + ", \n 1.0\n )\n );
    \n
}\n ";
return t.temperature = new r.default(null, s), a.simpleShader.call(this, t.temperature, {

    adjust: e
}), t.temperature.destroy(), this
};
var o = n(3),
r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = i.get("gl");
return t.exposure = t.exposure  ||  new r.default(null, "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float adjust;\n\n " + o.clip + "\n " + o.exposure + "\n\n void main(){
    \n vec4 color = texture2D(texture, texCoord);
    \n gl_FragColor = exposure(color, adjust);
    \n
}\n "), a.simpleShader.call(this, t.exposure, {

adjust: e
}), this
};
var o = n(3),
r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = s.get("gl"),
n = "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float sharpenIntensity;\n uniform float width;\n uniform float height;\n\n " + r.clip + "\n " + r.getColorByOffset + "\n " + r.blur + "\n " + r.sharpen + "\n\n void main(){
    \n gl_FragColor = sharpen(texture, texCoord, width, height, sharpenIntensity);
    \n
}\n ";
return t.sharpen = t.sharpen  ||  new a.default(null, n), i.simpleShader.call(this, t.sharpen, {

    width: this.width,
    height: this.height,
    sharpenIntensity: e
}), this
};
var r = n(3),
a = o(n(2)),
i = (o(n(4)), n(0)),
s = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = i.get("gl");
return t.highlight = t.highlight  ||  new r.default(null, "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float mount;\n\n " + o.clip + "\n " + o.highlight + "\n\n void main(){
    \n vec4 color = texture2D(texture, texCoord);
    \n gl_FragColor = highlight(color, mount);
    \n
}\n "), a.simpleShader.call(this, t.highlight, {

mount: e
}), this
};
var o = n(3),
r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
t = i.get("gl");
return t.shadow = t.shadow  ||  new r.default(null, "\n uniform sampler2D texture;\n varying vec2 texCoord;\n uniform float mount;\n\n " + o.clip + "\n " + o.shadow + "\n\n void main(){
    \n vec4 color = texture2D(texture, texCoord);
    \n gl_FragColor = shadow(color, mount);
    \n
}\n "), a.simpleShader.call(this, t.shadow, {

mount: e
}), this
};
var o = n(3),
r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}(n(2)),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";

function o(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    o = e.createTexture();
    e.activeTexture(e.TEXTURE0 + n), e.bindTexture(e.TEXTURE_CUBE_MAP, o), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[0]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[1]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[2]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[3]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[4]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[5]), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE)
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e) {

var t = i.get("gl");
return o(t, e, 1), t.fishEye = t.fishEye  ||  new r.default(null, "\n uniform sampler2D texture;\n uniform samplerCube cube;\n varying vec2 texCoord;\n\n " + s + "\n\n void main(){
    \n vec3 dir = ConvertUVToVector(texCoord);
    \n gl_FragColor = textureCube(cube, dir);
    \n
}\n "), t.fishEye.textures({

cube: 1
}), a.simpleShader.call(this, t.fishEye), this
};
var r = function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}((n(3), n(2))),
a = n(0),
i = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1)),
s = "\n #ifndef CUBE_COMMON_H\n #define CUBE_COMMON_H\n\n #define PI \t\t3.14159265358979323846\n #define PI_2 6.28318530717958647692\n #define INV_PI 0.31830988618379067153\n\n float atan2(float y, float x)\n {
    \n return x  ==  0.0 ? sign(y)*PI / 2.0 : atan(y, x);
    \n
}\n\n // Convert cubemap vector (x, y, z) to latlong (u, v).\n vec2 LatLongFromVec(vec3 V)\n {
\n \tfloat Phi = atan2(V.x, V.z);
\n \tfloat Theta = acos(V.y);
\n\n \tvec2 Ret = vec2(0.0, 0.0);
\n \tRet.x = (PI + Phi) * (0.5 / PI);
\n \tRet.y = Theta * INV_PI;
\n \treturn Ret;
\n
}\n\n vec2 ConvertVectorToUV(vec3 v)\n {
\n \treturn LatLongFromVec(v);
\n
}\n\n vec3 VecFromLatLong(float U, float V)\n {
\n float Phi = U * PI_2;
\n float Theta = V * PI;
\n \tvec3 Ret = vec3(0.0, 0.0, 0.0);
\n Ret.x = -sin(Theta)*sin(Phi);
\n Ret.y = cos(Theta);
\n Ret.z = -sin(Theta)*cos(Phi);
\n \treturn Ret;
\n
}\n\n vec3 ConvertUVToVector(vec2 uv)\n {
\n \treturn VecFromLatLong(uv.x, uv.y);
\n
}\n\n #endif\n\n"
}, function(e, t, n) {

"use strict";

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}), t.default = function(e, t, n, o) {

var l = c.get("gl"),
d = new s.default(0, 0, l.RGBA, l.UNSIGNED_BYTE);
d.loadContentsOf(e), d.use(2);
var u = this.width / 3e3;
l.bokehPrePass = l.bokehPrePass  ||  new r.default(null, "\n uniform sampler2D texture;\n uniform float power;\n varying vec2 texCoord;\n void main() {
    \n vec4 color = texture2D(texture, texCoord);
    \n color = pow(color, vec4(power));
    \n gl_FragColor = vec4(color);
    \n
}\n ");
var h = "\n uniform sampler2D texture0;\n uniform sampler2D texture1;\n uniform sampler2D tDepth;\n uniform float aperture;\n uniform float focus;\n uniform vec2 delta0;\n uniform vec2 delta1;\n uniform float power;\n uniform float ratio;\n varying vec2 texCoord;\n " + i.randomShaderFunc + "\n vec4 sample(vec2 delta) {
    \n float viewZ = texture2D(tDepth, texCoord).x;
    // vray zdepth is linear, so no need to convert from nonelinear to linear\n float whitePoint = 1.0;
    // set the white point of the zdepth map, not calculated currently\n float factor = abs(viewZ - focus) * 0.4;
    // magic number\n if (factor<whitePoint){
        \n if (aperture>0.0){
            \n float factor2 = factor*factor/whitePoint;
            \n factor= mix(factor, factor2, aperture);
            \n
        }\n else{
        \n float factor2 = sqrt(factor*whitePoint);
        \n factor= mix(factor, factor2, -aperture);
        \n
    }\n
}\n\n /* randomize the lookup values to hide the fixed number of samples */\n float offset = random(vec3(delta, 151.7182), 0.0);
\n vec4 color = vec4(0.0);
\n float total = 0.0;
\n const float samples = 30.0;
\n for (float t = 0.0; t  <=  samples; t++) {
    \n float percent = (t + offset) / samples;
    \n color  +=  texture2D(texture0, texCoord + delta * percent * factor * ratio);
    \n total  +=  1.0;
    \n
}\n return clamp(color / total, vec4(0.0), vec4(1.0));
\n
}\n ";
l.bokeh0 = l.bokeh0  ||  new r.default(null, h + "\n void main() {
    \n gl_FragColor = sample(delta0);
    \n
}\n ").textures({

tDepth: 2
}), l.bokeh1 = l.bokeh1  ||  new r.default(null, h + "\n void main() {
\n gl_FragColor = (sample(delta0) + sample(delta1)) * 0.5;
\n
}\n ").textures({

tDepth: 2
}), l.bokeh2 = l.bokeh2  ||  new r.default(null, h + "\n void main() {
\n vec4 color = (sample(delta0) + 2.0 * texture2D(texture1, texCoord)) / 3.0;
\n gl_FragColor = clamp( pow(color, vec4(power)), vec4(0.0), vec4(1.0)) ;
\n
}\n ").textures({

texture1: 1,
tDepth: 2
});
for (var f = [], g = 0; g < 3; g++) {

    var p = 0 + g * Math.PI * 2 / 3;
    f.push([n * Math.sin(p) / this.width, n * Math.cos(p) / this.height])
}
var y = Math.pow(10, (0, a.clamp)(-1, .5, 1));
return a.simpleShader.call(this, l.bokehPrePass, {

    power: y
}), this._.extraTexture.ensureFormat(this._.texture), a.simpleShader.call(this, l.bokeh0, {

delta0: f[0],
aperture: o,
focus: t,
ratio: u
}, this._.texture, this._.extraTexture), a.simpleShader.call(this, l.bokeh1, {

delta0: f[1],
delta1: f[2],
aperture: o,
focus: t,
ratio: u
}, this._.extraTexture, this._.extraTexture), a.simpleShader.call(this, l.bokeh0, {

delta0: f[1],
aperture: o,
focus: t,
ratio: u
}), this._.extraTexture.use(1), a.simpleShader.call(this, l.bokeh2, {

power: 1 / y,
delta0: f[2],
aperture: o,
focus: t,
ratio: u
}), d.destroy(), this
};
var r = o(n(2)),
a = n(0),
i = n(3),
s = o(n(4)),
c = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e, t
}(n(1))
}, function(e, t, n) {

"use strict";

function o(e, t, n) {

    var o = e.createShader(t);
    if (e.shaderSource(o, n), e.compileShader(o), !e.getShaderParameter(o, e.COMPILE_STATUS)) throw "compile error: " + e.getShaderInfoLog(o);
    return o
}

function r(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    o = e.createTexture();
    e.activeTexture(e.TEXTURE0 + n), e.bindTexture(e.TEXTURE_CUBE_MAP, o), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[0]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[1]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[2]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[3]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[4]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[5]), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE)
}

function a(e, t) {

    var n = e.getContext("experimental-webgl", {

        premultipliedAlpha: !1
    }),
a = n.createProgram();
n.attachShader(a, o(n, n.VERTEX_SHADER, i)), n.attachShader(a, o(n, n.FRAGMENT_SHADER, s)), n.linkProgram(a);
var c = n.createBuffer();
n.bindBuffer(n.ARRAY_BUFFER, c), n.bufferData(n.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), n.STATIC_DRAW);
var l = n.createBuffer();
n.bindBuffer(n.ARRAY_BUFFER, l), n.bufferData(n.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), n.STATIC_DRAW);
var d = n.getAttribLocation(a, "vertex");
n.enableVertexAttribArray(d);
var u = n.getAttribLocation(a, "_texCoord");
n.enableVertexAttribArray(u), n.useProgram(a), n.bindBuffer(n.ARRAY_BUFFER, c), n.vertexAttribPointer(d, 2, n.FLOAT, !1, 0, 0), n.bindBuffer(n.ARRAY_BUFFER, l), n.vertexAttribPointer(u, 2, n.FLOAT, !1, 0, 0);
var h = n.createTexture();
return n.bindTexture(n.TEXTURE_2D, h), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t[0]), n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_2D, h), r(n, t, 1), n.uniform1i(n.getUniformLocation(a, "cube"), 1), n.drawArrays(n.TRIANGLE_STRIP, 0, 4), this
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var i = "\n attribute vec2 vertex;
\n attribute vec2 _texCoord;
\n varying vec2 texCoord;
\n void main() {
    \n texCoord = _texCoord;
    \n gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
    \n
}\n",
s = "\n precision highp float;
\n uniform sampler2D texture;\n uniform samplerCube cube;\n varying vec2 texCoord;\n\n #ifndef CUBE_COMMON_H\n #define CUBE_COMMON_H\n\n #define PI \t\t3.14159265358979323846\n #define PI_2 6.28318530717958647692\n #define INV_PI 0.31830988618379067153\n\n float atan2(float y, float x)\n {
    \n return x  ==  0.0 ? sign(y)*PI / 2.0 : atan(y, x);
    \n
}\n\n // Convert cubemap vector (x, y, z) to latlong (u, v).\n vec2 LatLongFromVec(vec3 V)\n {
\n \tfloat Phi = atan2(V.x, V.z);
\n \tfloat Theta = acos(V.y);
\n\n \tvec2 Ret = vec2(0.0, 0.0);
\n \tRet.x = (PI + Phi) * (0.5 / PI);
\n \tRet.y = Theta * INV_PI;
\n \treturn Ret;
\n
}\n\n vec2 ConvertVectorToUV(vec3 v)\n {
\n \treturn LatLongFromVec(v);
\n
}\n\n vec3 VecFromLatLong(float U, float V)\n {
\n float Phi = U * PI_2;
\n float Theta = V * PI;
\n \tvec3 Ret = vec3(0.0, 0.0, 0.0);
\n Ret.x = -sin(Theta)*sin(Phi);
\n Ret.y = cos(Theta);
\n Ret.z = -sin(Theta)*cos(Phi);
\n \treturn Ret;
\n
}\n\n vec3 ConvertUVToVector(vec2 uv)\n {
\n \treturn VecFromLatLong(uv.x, 1.0 - uv.y);
\n
}\n\n #endif\n\n void main() {
\n vec3 dir = ConvertUVToVector(texCoord);
\n gl_FragColor = textureCube(cube, dir);
\n
}\n";
t.default = a
}, function(e, t, n) {

"use strict";

function o(e) {

    if (Array.isArray(e)) {

        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
        return n
    }
return Array.from(e)
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var r = function() {

    function e(e, t) {

        var n = [],
        o = !0,
        r = !1,
        a = void 0;
        try {

            for (var i, s = e[Symbol.iterator](); !(o = (i = s.next()).done)  &&  (n.push(i.value), !t  ||  n.length  ! ==   t); o = !0);
        } catch (e) {

        r = !0, a = e
    } finally {

    try {

        !o  &&  s.return  &&  s.return()
    } finally {

    if (r) throw a
}
}
return n
}
return function(t, n) {

    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return e(t, n);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
}
}(),
a = n(0),
i = n(3),
s = "\n attribute vec2 vertex;
\n attribute vec2 _texCoord;
\n varying vec2 texCoord;
\n void main() {
    \n texCoord = _texCoord;
    \n gl_Position = vec4(vertex * 2.0 - 1.0, 0.0, 1.0);
    \n
}\n";
t.default = function(e, t, n) {

    var c = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {

        r: 0,
        g: 0,
        b: 255,
        a: 255,
        gizmoType: "line"
    },
l = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : {

    r: 255,
    g: 255,
    b: 255,
    a: 120,
    gizmoType: "face"
},
d = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : 3,
u = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : function() {

    return {
    }
};
return new Promise((function(h, f) {

    Promise.all([(0, a.loadImage)((0, a.limitImage)(e, t, n)), (0, a.loadIdMap)(e)]).then((function(e) {

        return (0, a.getIdMapJson)(e[1]).then((function(t) {

            return [].concat(o(e), [t])
        }))
})).then((function(e) {

var o = r(e, 3),
g = o[0],
p = o[1],
y = o[2];
if (!y  ||  0   == =  y.length) return f("idmap.json加载失败");
if (!g) return f("原始图片加载失败");
if (!p) return f("idmap.png加载失败");
var m = document.createElement("canvas"),
b = (0, a.combineEntity)(p, y, u(y)),
v = b;
v.width, v.height, m.width = t, m.height = n;
var T = m.getContext("webgl", {

    premultipliedAlpha: !1
}),
_ = T.createProgram();
T.attachShader(_, (0, a.compileSource)(T, T.VERTEX_SHADER, s)), T.attachShader(_, (0, a.compileSource)(T, T.FRAGMENT_SHADER, "\n precision mediump float;
\n uniform sampler2D texture;\n uniform sampler2D mapTexture;\n varying vec2 texCoord;\n void main() {
    \n gl_FragColor = texture2D(texture, vec2(texCoord.x, 1.0 - texCoord.y));
    \n
}\n")), T.linkProgram(_);
var C = T.createBuffer();
T.bindBuffer(T.ARRAY_BUFFER, C), T.bufferData(T.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), T.STATIC_DRAW);
var E = T.createBuffer();
T.bindBuffer(T.ARRAY_BUFFER, E), T.bufferData(T.ARRAY_BUFFER, new Float32Array([0, 0, 0, 1, 1, 0, 1, 1]), T.STATIC_DRAW);
var x = T.getAttribLocation(_, "vertex");
T.enableVertexAttribArray(x);
var S = T.getAttribLocation(_, "_texCoord");
T.enableVertexAttribArray(S), T.useProgram(_), T.bindBuffer(T.ARRAY_BUFFER, C), T.vertexAttribPointer(x, 2, T.FLOAT, !1, 0, 0), T.bindBuffer(T.ARRAY_BUFFER, E), T.vertexAttribPointer(S, 2, T.FLOAT, !1, 0, 0);
var I = T.createTexture();
T.bindTexture(T.TEXTURE_2D, I), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_MAG_FILTER, T.LINEAR), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_MIN_FILTER, T.LINEAR), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_WRAP_S, T.CLAMP_TO_EDGE), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_WRAP_T, T.CLAMP_TO_EDGE), T.texImage2D(T.TEXTURE_2D, 0, T.RGBA, T.RGBA, T.UNSIGNED_BYTE, g);
var P = T.createTexture();
T.bindTexture(T.TEXTURE_2D, P), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_MAG_FILTER, T.LINEAR), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_MIN_FILTER, T.LINEAR), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_WRAP_S, T.CLAMP_TO_EDGE), T.texParameteri(T.TEXTURE_2D, T.TEXTURE_WRAP_T, T.CLAMP_TO_EDGE), T.texImage2D(T.TEXTURE_2D, 0, T.RGBA, T.RGBA, T.UNSIGNED_BYTE, v), T.blendFunc(T.SRC_ALPHA, T.ONE_MINUS_SRC_ALPHA), T.enable(T.BLEND);
var w = function(e) {

    var t = T.createProgram();
    T.attachShader(t, (0, a.compileSource)(T, T.VERTEX_SHADER, s));
    var n = "\n precision mediump float;
    \n\n uniform sampler2D texture;\n uniform sampler2D mapTexture;\n uniform float width;\n uniform float height;\n uniform float lineWidth;\n uniform vec4 lineColor;\n uniform vec4 rgb;\n\n varying vec2 texCoord;\n\n " + i.nearEqual + "\n " + i.isEdage + "\n\n void main() {
        \n\n vec2 tex = vec2(texCoord.x, 1.0 - texCoord.y);
        \n vec4 mapColor = texture2D(mapTexture, tex);
        \n vec4 color = texture2D(texture, tex);
        \n\n if(\n nearEqual(lineColor.r, mapColor.r)  && \n nearEqual(lineColor.g, mapColor.g)  && \n nearEqual(lineColor.b, mapColor.b)\n ){
            \n\n if(isEdage(mapColor, mapTexture, tex, width, height, lineColor.r, lineColor.g, lineColor.b, lineWidth)){
                \n gl_FragColor = rgb;
                \n return;
                \n
            }\n
    }\n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
\n
}\n\n ";
return T.attachShader(t, (0, a.compileSource)(T, T.FRAGMENT_SHADER, n)), T.linkProgram(t), t
},
R = function(e) {

    var t = T.createProgram();
    T.attachShader(t, (0, a.compileSource)(T, T.VERTEX_SHADER, s));
    var n = "\n precision mediump float;
    \n\n uniform sampler2D texture;\n uniform sampler2D mapTexture;\n uniform vec4 faceColor;\n uniform vec4 rgb;\n\n varying vec2 texCoord;\n\n " + i.nearEqual + "\n\n void main() {
        \n vec2 tex = vec2(texCoord.x, 1.0 - texCoord.y);
        \n vec4 mapColor = texture2D(mapTexture, tex);
        \n vec4 color = texture2D(texture, tex);
        \n if(\n nearEqual(faceColor.r, mapColor.r)  && \n nearEqual(faceColor.g, mapColor.g)  && \n nearEqual(faceColor.b, mapColor.b)\n ){
            \n gl_FragColor = rgb;
            \n return ;
            \n
        }\n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    \n
}\n\n ";
return T.attachShader(t, (0, a.compileSource)(T, T.FRAGMENT_SHADER, n)), T.linkProgram(t), t
},
M = "face"   == =  c.gizmoType ? R() : w(),
L = "line"   == =  l.gizmoType ? w() : R();
m.highlight = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    o = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    r = y.filter((function(t) {

        return e.includes(t.ids.instanceid)
    })).map((function(e) {

    return e.color
})),
a = y.filter((function(e) {

    return o.includes(e.ids.instanceid)
})).map((function(e) {

return e.color
})),
i = T.getAttribLocation(_, "vertex");
T.enableVertexAttribArray(i);
var s = T.getAttribLocation(_, "_texCoord");
T.enableVertexAttribArray(s), T.useProgram(_), T.activeTexture(T.TEXTURE0), T.bindTexture(T.TEXTURE_2D, I), T.uniform1i(T.getUniformLocation(_, "texture"), 0), T.drawArrays(T.TRIANGLE_STRIP, 0, 4);
for (var u = function(e, o, r, a) {

    T.useProgram(r), T.activeTexture(T.TEXTURE0), T.bindTexture(T.TEXTURE_2D, I), T.uniform1i(T.getUniformLocation(r, "texture"), 0), T.activeTexture(T.TEXTURE0), T.bindTexture(T.TEXTURE_2D, P), T.uniform1i(T.getUniformLocation(r, "mapTexture"), 0);
    var i = "line"   == =  e ? "lineColor" : "faceColor";
    T.uniform4f(T.getUniformLocation(r, i), o.r / 255, o.g / 255, o.b / 255, o.a / 255), T.uniform4f(T.getUniformLocation(r, "rgb"), a.r / 255, a.g / 255, a.b / 255, a.a / 255), "line"   == =  e  &&  (T.uniform1f(T.getUniformLocation(r, "width"), t), T.uniform1f(T.getUniformLocation(r, "height"), n), T.uniform1f(T.getUniformLocation(r, "lineWidth"), d)), T.drawArrays(T.TRIANGLE_STRIP, 0, 4)
}, h = 0; h < a.length; h++) u("line"   == =  l.gizmoType ? "line" : "face", a[h], L, l);
for (var f = 0; f < r.length; f++) u("face"   == =  c.gizmoType ? "face" : "line", r[f], M, c)
}, m.highlight(), m.getIds = function(e, t) {

var n = m.getBoundingClientRect(),
o = b.width / n.width,
r = b.height / n.height,
a = e - n.x,
i = t - n.y;
return m.getIdsByRelative(parseInt(a * o), parseInt(i * r))
}, m.getIdsByRelative = function(e, t) {

var n = 4 * (b.width * parseInt(t) + parseInt(e)),
o = y.find((function(e) {

    return e.color.r   == =  b.data[n]  &&  e.color.g   == =  b.data[n + 1]  &&  e.color.b   == =  b.data[n + 2]
}));
return o ? o.ids : null
}, m.loseContext = function() {

try {

    T.getExtension("WEBGL_lose_context").loseContext(), m = null
} catch (e) {
}
}, h(m)
}), (function(e) {

f(e)
}))
}))
}
}, function(e, t, n) {

"use strict";

function o(e) {

    if (Array.isArray(e)) {

        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
        return n
    }
return Array.from(e)
}

function r(e, t, n) {

    var o = e.createShader(t);
    if (e.shaderSource(o, n), e.compileShader(o), !e.getShaderParameter(o, e.COMPILE_STATUS)) throw "compile error: " + e.getShaderInfoLog(o);
    return o
}

function a(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    o = e.createTexture();
    return e.activeTexture(e.TEXTURE0 + n), e.bindTexture(e.TEXTURE_CUBE_MAP, o), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[0]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[1]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_Z, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[2]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[3]), e.texImage2D(e.TEXTURE_CUBE_MAP_NEGATIVE_X, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[4]), e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_Y, 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, t[5]), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), o
}

function i(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    o = e.createTexture(),
    r = t.width / 6,
    a = t.height,
    i = [e.TEXTURE_CUBE_MAP_POSITIVE_X, e.TEXTURE_CUBE_MAP_NEGATIVE_X, e.TEXTURE_CUBE_MAP_POSITIVE_Y, e.TEXTURE_CUBE_MAP_NEGATIVE_Y, e.TEXTURE_CUBE_MAP_POSITIVE_Z, e.TEXTURE_CUBE_MAP_NEGATIVE_Z],
    s = [];
    e.activeTexture(e.TEXTURE0 + n), e.bindTexture(e.TEXTURE_CUBE_MAP, o);
    for (var c = 0; c < 6; c++) {

        var l = document.createElement("canvas");
        l.width = r, l.height = a, l.getContext("2d").drawImage(t, c * r, 0, r, a, 0, 0, r, a), e.texImage2D(i[c], 0, e.RGB, e.RGB, e.UNSIGNED_BYTE, l), s.push(l)
    }
return e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), {

    mapCube: o,
    mapCanvas: s
}
}
Object.defineProperty(t, "__esModule", {

    value: !0
});
var s = function() {

    function e(e, t) {

        var n = [],
        o = !0,
        r = !1,
        a = void 0;
        try {

            for (var i, s = e[Symbol.iterator](); !(o = (i = s.next()).done)  &&  (n.push(i.value), !t  ||  n.length  ! ==   t); o = !0);
        } catch (e) {

        r = !0, a = e
    } finally {

    try {

        !o  &&  s.return  &&  s.return()
    } finally {

    if (r) throw a
}
}
return n
}
return function(t, n) {

    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return e(t, n);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
}
}(),
c = n(0),
l = n(3),
d = ["front", "bottom", "back", "right", "left", "top"],
u = function(e, t) {

    return function(e, t) {

        var n = Math.cos(t),
        o = Math.sin(t),
        r = e[0],
        a = e[4],
        i = e[8];
        return e[0] = n * e[0] + o * e[2], e[4] = n * e[4] + o * e[6], e[8] = n * e[8] + o * e[10], e[2] = n * e[2] - o * r, e[6] = n * e[6] - o * a, e[10] = n * e[10] - o * i, e
    }(function(e, t) {

    var n = Math.cos(t),
    o = Math.sin(t),
    r = e[1],
    a = e[5],
    i = e[9];
    return e[1] = e[1] * n - e[2] * o, e[5] = e[5] * n - e[6] * o, e[9] = e[9] * n - e[10] * o, e[2] = e[2] * n + r * o, e[6] = e[6] * n + a * o, e[10] = e[10] * n + i * o, e
}([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e), t)
},
h = "\n attribute vec3 vertex;
\n varying vec3 position;
\n uniform mat4 rotate;\n\n void main() {
    \n vec4 rotateVec = rotate * vec4(vertex, 1.0);
    \n position = rotateVec.xyz;
    \n gl_Position = vec4(vertex, 1.0);
    \n
}\n",
f = "\n vec3 resultPosition = position;
\n if(aspect > 1.0){
    \n resultPosition.y  /=  aspect;
    \n
}\n if(aspect < 1.0){
\n resultPosition.x  *=  aspect;
\n
}\n float fovRadio = tan(fov / 2.0);
\n resultPosition.x  *=  fovRadio;
\n resultPosition.y  *=  fovRadio;
\n";
t.default = function(e, t, n) {

    var g = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {

        r: 0,
        g: 0,
        b: 255,
        a: 255,
        gizmoType: "line"
    },
p = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : {

    r: 255,
    g: 255,
    b: 255,
    a: 120,
    gizmoType: "face"
},
y = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : 3,
m = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : {
};
return new Promise((function(b, v) {

    Promise.all(d.map((function(t) {

        return e.replace(".front", "." + t)
    })).map((function(e) {

    return (0, c.limitImage)(e, Math.max(t, n), Math.max(t, n))
})).map(c.loadImage).concat([(0, c.loadIdMap)(e.replace(".front", "")).then((function(e) {

    return e.width > 15e3 ? (0, c.resizeImage)(e, 6e3) : e
}))])).then((function(e) {

return (0, c.getIdMapJson)(e[6]).then((function(t) {

    return [].concat(o(e), [t])
}))
})).then((function(e) {

var t = s(e, 8),
n = (t[0], t[1], t[2], t[3], t[4], t[5], t[6]),
r = t[7],
a = (0, c.combineEntity)(n, r, m(r));
return createImageBitmap(a).then((function(t) {

    return [].concat(o(e), [t])
}))
})).then((function(e) {

var o = s(e, 9),
c = o[0],
d = o[1],
m = o[2],
T = o[3],
_ = o[4],
C = o[5],
E = o[6],
x = o[7],
S = o[8];
if (!x  ||  0   == =  x.length) return v("idmap.json加载失败");
if (!c) return v("原始图片加载失败");
if (!E) return v("idmap.png加载失败");
var I = document.createElement("canvas");
I.width = t, I.height = n;
var P = new Uint8Array(4 * t * n),
w = t / n,
R = I.getContext("webgl", {

    premultipliedAlpha: !1
}),
M = R.createProgram();
R.attachShader(M, r(R, R.VERTEX_SHADER, h)), R.attachShader(M, r(R, R.FRAGMENT_SHADER, "\n precision highp float;
\n uniform samplerCube mapCube;\n uniform samplerCube cube;\n uniform bool drawMap;\n uniform float aspect;\n uniform float fov;\n varying vec3 position;\n\n void main() {
    \n\n \n vec3 resultPosition = position;
    \n if(aspect > 1.0){
        \n resultPosition.y  /=  aspect;
        \n
    }\n if(aspect < 1.0){
    \n resultPosition.x  *=  aspect;
    \n
}\n float fovRadio = tan(fov / 2.0);
\n resultPosition.x  *=  fovRadio;
\n resultPosition.y  *=  fovRadio;
\n\n vec4 color = textureCube(cube, vec3(resultPosition.x, resultPosition.y, -resultPosition.z));
\n vec4 mapColor = textureCube(mapCube, resultPosition);
\n\n if (drawMap) {
    \n gl_FragColor = mapColor;
    \n return ;
    \n
}\n\n gl_FragColor = color;
\n
}\n")), R.linkProgram(M);
var L = R.createBuffer();
R.bindBuffer(R.ARRAY_BUFFER, L), R.bufferData(R.ARRAY_BUFFER, new Float32Array([-1, -1, -1, -1, 1, -1, 1, 1, -1, 1, -1, -1]), R.STATIC_DRAW);
var D = R.getAttribLocation(M, "vertex");
R.enableVertexAttribArray(D), R.useProgram(M), R.bindBuffer(R.ARRAY_BUFFER, L), R.vertexAttribPointer(D, 3, R.FLOAT, !1, 0, 0);
var O = [0, 1, 2, 0, 2, 3],
A = R.createBuffer();
R.bindBuffer(R.ELEMENT_ARRAY_BUFFER, A), R.bufferData(R.ELEMENT_ARRAY_BUFFER, new Uint16Array(O), R.STATIC_DRAW);
var B = 0,
F = 0,
k = a(R, [c, d, m, T, _, C], 0);
R.uniform1i(R.getUniformLocation(M, "cube"), 0);
var N = i(R, S, 1).mapCube;
R.uniform1i(R.getUniformLocation(M, "mapCube"), 1), R.blendFunc(R.SRC_ALPHA, R.ONE_MINUS_SRC_ALPHA), R.enable(R.BLEND);
var G = function(e) {

    var t = R.createProgram();
    R.attachShader(t, r(R, R.VERTEX_SHADER, h));
    var n = "\n precision highp float;
    \n uniform samplerCube mapCube;\n uniform samplerCube cube;\n uniform float height;\n uniform float width;\n uniform vec4 lineColor;\n uniform vec4 rgb;\n uniform float lineWidth;\n uniform float aspect;\n uniform float fov;\n\n varying vec3 position;\n\n " + l.nearEqual + "\n " + l.isMapEdge + "\n\n void main() {
        \n " + f + "\n vec4 color = textureCube(cube, vec3(resultPosition.x, resultPosition.y, -resultPosition.z));
        \n vec4 mapColor = textureCube(mapCube, resultPosition);
        \n\n if(\n nearEqual(lineColor.r, mapColor.r)  && \n nearEqual(lineColor.g, mapColor.g)  && \n nearEqual(lineColor.b, mapColor.b)\n ){
            \n\n if(isEdage(mapColor, mapCube, resultPosition, width, height, lineColor.r, lineColor.g, lineColor.b, lineWidth * fovRadio)){
                \n gl_FragColor = rgb;
                \n return;
                \n
            }\n
    }\n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
\n
}\n\n ";
return R.attachShader(t, r(R, R.FRAGMENT_SHADER, n)), R.linkProgram(t), t
},
U = function(e) {

    var t = R.createProgram();
    R.attachShader(t, r(R, R.VERTEX_SHADER, h));
    var n = "\n precision highp float;
    \n uniform samplerCube mapCube;\n uniform samplerCube cube;\n uniform vec4 faceColor;\n uniform vec4 rgb;\n uniform float aspect;\n uniform float fov;\n\n varying vec3 position;\n\n " + l.nearEqual + "\n\n void main() {
        \n " + f + "\n vec4 color = textureCube(cube, vec3(resultPosition.x, resultPosition.y, -resultPosition.z));
        \n vec4 mapColor = textureCube(mapCube, resultPosition);
        \n if(\n nearEqual(faceColor.r, mapColor.r)  && \n nearEqual(faceColor.g, mapColor.g)  && \n nearEqual(faceColor.b, mapColor.b)\n ){
            \n gl_FragColor = rgb;
            \n return ;
            \n
        }\n gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    \n
}\n ";
return R.attachShader(t, r(R, R.FRAGMENT_SHADER, n)), R.linkProgram(t), t
},
z = "face"   == =  g.gizmoType ? U() : G(),
V = "line"   == =  p.gizmoType ? G() : U(),
Y = 0,
j = 0,
X = 0,
H = 0,
W = Math.PI / 2,
Z = 0,
K = [],
q = [],
J = 0,
$ = function() {

    var e = x.filter((function(e) {

        return K.includes(e.ids.instanceid)
    })).map((function(e) {

    return e.color
})),
o = x.filter((function(e) {

    return q.includes(e.ids.instanceid)
})).map((function(e) {

return e.color
}));
R.useProgram(M);
var r = R.getAttribLocation(M, "vertex");
R.enableVertexAttribArray(r);
var a = u(B, F);
R.uniformMatrix4fv(R.getUniformLocation(M, "rotate"), !1, a), R.uniform1f(R.getUniformLocation(M, "aspect"), w), R.uniform1f(R.getUniformLocation(M, "fov"), W), R.activeTexture(R.TEXTURE0), R.bindTexture(R.TEXTURE_CUBE_MAP, k), R.uniform1i(R.getUniformLocation(M, "cube"), 0), R.activeTexture(R.TEXTURE0 + 1), R.bindTexture(R.TEXTURE_CUBE_MAP, N), R.uniform1i(R.getUniformLocation(M, "mapCube"), 1), R.uniform1f(R.getUniformLocation(M, "drawMap"), !0), R.drawElements(R.TRIANGLES, O.length, R.UNSIGNED_SHORT, 0);
var i = Date.now();
i - J > 30  &&  (R.readPixels(0, 0, I.width, I.height, R.RGBA, R.UNSIGNED_BYTE, P), J = i), R.uniform1f(R.getUniformLocation(M, "drawMap"), !1), R.drawElements(R.TRIANGLES, O.length, R.UNSIGNED_SHORT, 0);
for (var s = function(e, o, r, a) {

    R.useProgram(r);
    var i = R.getAttribLocation(r, "vertex");
    R.enableVertexAttribArray(i);
    var s = u(B, F);
    R.uniformMatrix4fv(R.getUniformLocation(r, "rotate"), !1, s), R.uniform1f(R.getUniformLocation(r, "aspect"), w), R.uniform1f(R.getUniformLocation(r, "fov"), W), R.activeTexture(R.TEXTURE0), R.bindTexture(R.TEXTURE_CUBE_MAP, k), R.uniform1i(R.getUniformLocation(r, "cube"), 0), R.activeTexture(R.TEXTURE0 + 1), R.bindTexture(R.TEXTURE_CUBE_MAP, N), R.uniform1i(R.getUniformLocation(r, "mapCube"), 1);
    var c = "line"   == =  e ? "lineColor" : "faceColor";
    R.uniform4f(R.getUniformLocation(r, c), o.r / 255, o.g / 255, o.b / 255, o.a / 255), R.uniform4f(R.getUniformLocation(r, "rgb"), a.r / 255, a.g / 255, a.b / 255, a.a / 255), "line"   == =  e  &&  (R.uniform1f(R.getUniformLocation(r, "width"), t), R.uniform1f(R.getUniformLocation(r, "height"), n), R.uniform1f(R.getUniformLocation(r, "lineWidth"), y)), R.drawElements(R.TRIANGLES, O.length, R.UNSIGNED_SHORT, 0)
}, c = 0; c < e.length; c++) s("face"   == =  g.gizmoType ? "face" : "line", e[c], z, g);
for (var l = 0; l < o.length; l++) s("line"   == =  p.gizmoType ? "line" : "face", o[l], V, p)
};
$(), b(I);
var Q = function(e) {

    var t = e.pageX - Y,
    n = e.pageY - j,
    o = I.getBoundingClientRect();
    B = Math.max(Math.min(X + n / o.height * W, Math.PI / 2), -Math.PI / 2), F = H + t / o.width * W, $()
},
ee = function(e) {

    if (+new Date - Z > 200) {

        var t = document.createEvent("HTMLEvents");
        t.initEvent("updateImageData", !0, !0), I.dispatchEvent(t)
    }
I.removeEventListener("mousemove", Q)
};
I.addEventListener("mousedown", (function(e) {

    Y = e.pageX, j = e.pageY, X = B, H = F, Z = +new Date, I.addEventListener("mousemove", Q)
})), I.addEventListener("mouseup", ee), I.addEventListener("mouseout", ee), document.body.addEventListener("click", (function(e) {

e  &&  e.target   == =  I  &&  +new Date - Z > 200  &&  e.stopPropagation()
}), !0), I.highlight = function() {

K = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [], q = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [], $()
}, I.getIds = function(e, o) {

var r = I.getBoundingClientRect(),
a = t / r.width,
i = n / r.height,
s = e - r.x,
c = o - r.y;
return I.getIdsByRelative(parseInt(s * a), parseInt(c * i))
}, I.getIdsByRelative = function(e, o) {

var r = 4 * (t * (n - parseInt(o)) + parseInt(e)),
a = x.find((function(e) {

    return e.color.r   == =  P[r]  &&  e.color.g   == =  P[r + 1]  &&  e.color.b   == =  P[r + 2]
}));
return a ? a.ids : null
}, I.setFov = function(e) {

W = Math.max(Math.min(e, 2 * Math.PI / 3), Math.PI / 3), $()
}, I.loseContext = function() {

try {

    R.getExtension("WEBGL_lose_context").loseContext(), I = null
} catch (e) {
}
}
}), (function(e) {

v(e)
}))
}))
}
}])
}
