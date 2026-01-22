/**
 * Module: module_sRU7
 * Original ID: sRU7
 */

function(e, n, o) {

    "use strict";
    o.r(n),
    function(e) {

        o.d(n, "BoundingBox", (function() {

            return boundingBox
        })),
    o.d(n, "Font", (function() {

        return font
    })),
o.d(n, "Glyph", (function() {

    return glyph
})),
o.d(n, "Path", (function() {

    return path
})),
o.d(n, "_parse", (function() {

    return _parse
})),
o.d(n, "load", (function() {

    return load
})),
o.d(n, "loadSync", (function() {

    return loadSync
})),
o.d(n, "parse", (function() {

    return parse
})),
String.prototype.codePointAt  ||  function() {

    // Class: e
var e = function() {

        try {

            var e = {
            },
        t = Object.defineProperty,
        n = t(e, e, e)  &&  t
    } catch (e) {
}
return n
}(),
t = function(e) {

    if (null  ==  this) throw TypeError();
    var t = String(this),
    n = t.length,
    o = e ? Number(e) : 0;
    if (o  !=  o  &&  (o = 0), !(o < 0  ||  o  >=  n)) {

        var r,
        a = t.charCodeAt(o);
        return a  >=  55296  &&  a  <=  56319  &&  n > o + 1  &&  ((r = t.charCodeAt(o + 1))  >=  56320  &&  r  <=  57343) ? 1024 * (a - 55296) + r - 56320 + 65536 : a
    }
};
e ? e(String.prototype, "codePointAt", {

    value: t,
    configurable: !0,
    writable: !0
}) : String.prototype.codePointAt = t
}();
var r = 0,
a = -3;

function i() {

    this.table = new Uint16Array(16),
    this.trans = new Uint16Array(288)
}

function s(e, t) {

    this.source = e,
    this.sourceIndex = 0,
    this.tag = 0,
    this.bitcount = 0,
    this.dest = t,
    this.destLen = 0,
    this.ltree = new i,
    this.dtree = new i
}
var c = new i,
l = new i,
d = new Uint8Array(30),
u = new Uint16Array(30),
h = new Uint8Array(30),
f = new Uint16Array(30),
g = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
p = new i,
y = new Uint8Array(320);

function m(e, t, n, o) {

    var r,
    a;
    for (r = 0; r < n; ++r) e[r] = 0;
    for (r = 0; r < 30 - n; ++r) e[r + n] = r / n | 0;
    for (a = o, r = 0; r < 30; ++r) t[r] = a,
    a  +=  1 << e[r]
}
var b = new Uint16Array(16);

function v(e, t, n, o) {

    var r,
    a;
    for (r = 0; r < 16; ++r) e.table[r] = 0;
    for (r = 0; r < o; ++r) e.table[t[n + r]]++;
    for (e.table[0] = 0, a = 0, r = 0; r < 16; ++r) b[r] = a,
    a  +=  e.table[r];
    for (r = 0; r < o; ++r) t[n + r]  &&  (e.trans[b[t[n + r]]++] = r)
}

function T(e) {

    e.bitcount--  ||  (e.tag = e.source[e.sourceIndex++], e.bitcount = 7);
    var t = 1 & e.tag;
    return e.tag >> >=  1,
    t
}

function _(e, t, n) {

    if (!t) return n;
    for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount,
    e.bitcount  +=  8;
    var o = e.tag & 65535 >>> 16 - t;
    return e.tag >> >=  t,
    e.bitcount  -=  t,
    o + n
}

function C(e, t) {

    for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount,
    e.bitcount  +=  8;
    var n = 0,
    o = 0,
    r = 0,
    a = e.tag;
    do {

        o = 2 * o + (1 & a),
        a >> >=  1,
        ++r,
        n  +=  t.table[r],
        o  -=  t.table[r]
    } while (o  >=  0);
return e.tag = a,
e.bitcount  -=  r,
t.trans[n + o]
}

function E(e, t, n) {

    var o,
    r,
    a,
    i,
    s,
    c;
    for (o = _(e, 5, 257), r = _(e, 5, 1), a = _(e, 4, 4), i = 0; i < 19; ++i) y[i] = 0;
    for (i = 0; i < a; ++i) {

        var l = _(e, 3, 0);
        y[g[i]] = l
    }
for (v(p, y, 0, 19), s = 0; s < o + r;) {

    var d = C(e, p);
    switch (d) {

        case 16:
        var u = y[s - 1];
        for (c = _(e, 2, 3); c; --c) y[s++] = u;
        break;
        case 17:
        for (c = _(e, 3, 3); c; --c) y[s++] = 0;
        break;
        case 18:
        for (c = _(e, 7, 11); c; --c) y[s++] = 0;
        break;
        default:
        y[s++] = d
    }
}
v(t, y, 0, o),
v(n, y, o, r)
}

function x(e, t, n) {

    for (;;) {

        var o,
        a,
        i,
        s,
        c = C(e, t);
        if (256   == =  c) return r;
        if (c < 256) e.dest[e.destLen++] = c;
        else
        for (o = _(e, d[c  -=  257], u[c]), a = C(e, n), s = i = e.destLen - _(e, h[a], f[a]); s < i + o; ++s) e.dest[e.destLen++] = e.dest[s]
    }
}

function S(e) {

    for (var t, n; e.bitcount > 8;) e.sourceIndex--,
    e.bitcount  -=  8;
    if ((t = 256 * (t = e.source[e.sourceIndex + 1]) + e.source[e.sourceIndex])  ! ==   (65535 & ~(256 * e.source[e.sourceIndex + 3] + e.source[e.sourceIndex + 2]))) return a;
    for (e.sourceIndex  +=  4, n = t; n; --n) e.dest[e.destLen++] = e.source[e.sourceIndex++];
    return e.bitcount = 0,
    r
}(function(e, t) {

var n;
for (n = 0; n < 7; ++n) e.table[n] = 0;
for (e.table[7] = 24, e.table[8] = 152, e.table[9] = 112, n = 0; n < 24; ++n) e.trans[n] = 256 + n;
for (n = 0; n < 144; ++n) e.trans[24 + n] = n;
for (n = 0; n < 8; ++n) e.trans[168 + n] = 280 + n;
for (n = 0; n < 112; ++n) e.trans[176 + n] = 144 + n;
for (n = 0; n < 5; ++n) t.table[n] = 0;
for (t.table[5] = 32, n = 0; n < 32; ++n) t.trans[n] = n
})(c, l),
m(d, u, 4, 3),
m(h, f, 2, 1),
d[28] = 0,
u[28] = 258;
var I = function(e, t) {

    var n,
    o,
    i = new s(e, t);
    do {

        switch (n = T(i), _(i, 2, 0)) {

            case 0:
            o = S(i);
            break;
            case 1:
            o = x(i, c, l);
            break;
            case 2:
            E(i, i.ltree, i.dtree),
            o = x(i, i.ltree, i.dtree);
            break;
            default:
            o = a
        }
    if (o  ! ==   r) throw new Error("Data error")
} while (!n);
return i.destLen < i.dest.length ? "function"  ==  typeof i.dest.slice ? i.dest.slice(0, i.destLen) : i.dest.subarray(0, i.destLen) : i.dest
};

function P(e, t, n, o, r) {

    return Math.pow(1 - r, 3) * e + 3 * Math.pow(1 - r, 2) * r * t + 3 * (1 - r) * Math.pow(r, 2) * n + Math.pow(r, 3) * o
}

function boundingBox() {

    this.x1 = Number.NaN,
    this.y1 = Number.NaN,
    this.x2 = Number.NaN,
    this.y2 = Number.NaN
}

function path() {

    this.commands = [],
    this.fill = "black",
    this.stroke = null,
    this.strokeWidth = 1
}

function M(e) {

    throw new Error(e)
}

function L(e, t) {

    e  ||  M(t)
}
boundingBox.prototype.isEmpty = function() {

    return isNaN(this.x1)  ||  isNaN(this.y1)  ||  isNaN(this.x2)  ||  isNaN(this.y2)
},
boundingBox.prototype.addPoint = function(e, t) {

    "number"  ==  typeof e  &&  ((isNaN(this.x1)  ||  isNaN(this.x2))  &&  (this.x1 = e, this.x2 = e), e < this.x1  &&  (this.x1 = e), e > this.x2  &&  (this.x2 = e)),
    "number"  ==  typeof t  &&  ((isNaN(this.y1)  ||  isNaN(this.y2))  &&  (this.y1 = t, this.y2 = t), t < this.y1  &&  (this.y1 = t), t > this.y2  &&  (this.y2 = t))
},
boundingBox.prototype.addX = function(e) {

    this.addPoint(e, null)
},
boundingBox.prototype.addY = function(e) {

    this.addPoint(null, e)
},
boundingBox.prototype.addBezier = function(e, t, n, o, r, a, i, s) {

    var c = [e,
        t],
    l = [n,
        o],
    d = [r,
        a],
    u = [i,
        s];
    this.addPoint(e, t),
    this.addPoint(i, s);
    for (var h = 0; h  <=  1; h++) {

        var f = 6 * c[h] - 12 * l[h] + 6 * d[h],
        g = -3 * c[h] + 9 * l[h] - 9 * d[h] + 3 * u[h],
        p = 3 * l[h] - 3 * c[h];
        if (0  ! ==   g) {

            var y = Math.pow(f, 2) - 4 * p * g;
            if (!(y < 0)) {

                var m = (-f + Math.sqrt(y)) / (2 * g);
                0 < m  &&  m < 1  &&  (0   == =  h  &&  this.addX(P(c[h], l[h], d[h], u[h], m)), 1   == =  h  &&  this.addY(P(c[h], l[h], d[h], u[h], m)));
                var b = (-f - Math.sqrt(y)) / (2 * g);
                0 < b  &&  b < 1  &&  (0   == =  h  &&  this.addX(P(c[h], l[h], d[h], u[h], b)), 1   == =  h  &&  this.addY(P(c[h], l[h], d[h], u[h], b)))
            }
    } else {

    if (0   == =  f) continue;
    var v = -p / f;
    0 < v  &&  v < 1  &&  (0   == =  h  &&  this.addX(P(c[h], l[h], d[h], u[h], v)), 1   == =  h  &&  this.addY(P(c[h], l[h], d[h], u[h], v)))
}
}
},
boundingBox.prototype.addQuad = function(e, t, n, o, r, a) {

    var i = e + 2 / 3 * (n - e),
    s = t + 2 / 3 * (o - t),
    c = i + 1 / 3 * (r - e),
    l = s + 1 / 3 * (a - t);
    this.addBezier(e, t, i, s, c, l, r, a)
},
path.prototype.moveTo = function(e, t) {

    this.commands.push({

        type: "M",
        x: e,
        y: t
    })
},
path.prototype.lineTo = function(e, t) {

    this.commands.push({

        type: "L",
        x: e,
        y: t
    })
},
path.prototype.curveTo = path.prototype.bezierCurveTo = function(e, t, n, o, r, a) {

    this.commands.push({

        type: "C",
        x1: e,
        y1: t,
        x2: n,
        y2: o,
        x: r,
        y: a
    })
},
path.prototype.quadTo = path.prototype.quadraticCurveTo = function(e, t, n, o) {

    this.commands.push({

        type: "Q",
        x1: e,
        y1: t,
        x: n,
        y: o
    })
},
path.prototype.close = path.prototype.closePath = function() {

    this.commands.push({

        type: "Z"
    })
},
path.prototype.extend = function(e) {

    if (e.commands) e = e.commands;
    else if (e instanceof boundingBox) {

        var t = e;
        return this.moveTo(t.x1, t.y1),
        this.lineTo(t.x2, t.y1),
        this.lineTo(t.x2, t.y2),
        this.lineTo(t.x1, t.y2),
        void this.close()
    }
Array.prototype.push.apply(this.commands, e)
},
path.prototype.getBoundingBox = function() {

    for (var e = new boundingBox, t = 0, n = 0, o = 0, r = 0, a = 0; a < this.commands.length; a++) {

        var i = this.commands[a];
        switch (i.type) {

            case "M":
            e.addPoint(i.x, i.y),
            t = o = i.x,
            n = r = i.y;
            break;
            case "L":
            e.addPoint(i.x, i.y),
            o = i.x,
            r = i.y;
            break;
            case "Q":
            e.addQuad(o, r, i.x1, i.y1, i.x, i.y),
            o = i.x,
            r = i.y;
            break;
            case "C":
            e.addBezier(o, r, i.x1, i.y1, i.x2, i.y2, i.x, i.y),
            o = i.x,
            r = i.y;
            break;
            case "Z":
            o = t,
            r = n;
            break;
            default:
            throw new Error("Unexpected path command " + i.type)
        }
}
return e.isEmpty()  &&  e.addPoint(0, 0),
e
},
path.prototype.draw = function(e) {

    e.beginPath();
    for (var t = 0; t < this.commands.length; t  +=  1) {

        var n = this.commands[t];
        "M"   == =  n.type ? e.moveTo(n.x, n.y) : "L"   == =  n.type ? e.lineTo(n.x, n.y) : "C"   == =  n.type ? e.bezierCurveTo(n.x1, n.y1, n.x2, n.y2, n.x, n.y) : "Q"   == =  n.type ? e.quadraticCurveTo(n.x1, n.y1, n.x, n.y) : "Z"   == =  n.type  &&  e.closePath()
    }
this.fill  &&  (e.fillStyle = this.fill, e.fill()),
this.stroke  &&  (e.strokeStyle = this.stroke, e.lineWidth = this.strokeWidth, e.stroke())
},
path.prototype.toPathData = function(e) {

    function t(t) {

        return Math.round(t)   == =  t ? "" + Math.round(t) : t.toFixed(e)
    }

function n() {

    for (var e = arguments, n = "", o = 0; o < arguments.length; o  +=  1) {

        var r = e[o];
        r  >=  0  &&  o > 0  &&  (n  +=  " "),
        n  +=  t(r)
    }
return n
}
e = void 0  ! ==   e ? e : 2;
for (var o = "", r = 0; r < this.commands.length; r  +=  1) {

    var a = this.commands[r];
    "M"   == =  a.type ? o  +=  "M" + n(a.x, a.y) : "L"   == =  a.type ? o  +=  "L" + n(a.x, a.y) : "C"   == =  a.type ? o  +=  "C" + n(a.x1, a.y1, a.x2, a.y2, a.x, a.y) : "Q"   == =  a.type ? o  +=  "Q" + n(a.x1, a.y1, a.x, a.y) : "Z"   == =  a.type  &&  (o  +=  "Z")
}
return o
},
path.prototype.toSVG = function(e) {

    var t = '<path d="';
    return t  +=  this.toPathData(e),
    t  +=  '"',
    this.fill  &&  "black"  ! ==   this.fill  &&  (null   == =  this.fill ? t  +=  ' fill="none"' : t  +=  ' fill="' + this.fill + '"'),
    this.stroke  &&  (t  +=  ' stroke="' + this.stroke + '" stroke-width="' + this.strokeWidth + '"'),
    t  +=  "/>"
},
path.prototype.toDOMElement = function(e) {

    var t = this.toPathData(e),
    n = document.createElementNS("http://www.w3.org/2000/svg", "path");
    return n.setAttribute("d", t),
    n
};
var D = {

    fail: M,
    argument: L,
    assert: L
},
O = 2147483648,
A = {
},
B = {
},
F = {
};

function k(e) {

    return function() {

        return e
    }
}
B.BYTE = function(e) {

    return D.argument(e  >=  0  &&  e  <=  255, "Byte value should be between 0 and 255."),
    [e]
},
F.BYTE = k(1),
B.CHAR = function(e) {

    return [e.charCodeAt(0)]
},
F.CHAR = k(1),
B.CHARARRAY = function(e) {

    void 0   == =  e  &&  (e = "", console.warn("Undefined CHARARRAY encountered and treated as an empty string. This is probably caused by a missing glyph name."));
    for (var t = [], n = 0; n < e.length; n  +=  1) t[n] = e.charCodeAt(n);
    return t
},
F.CHARARRAY = function(e) {

    return void 0   == =  e ? 0 : e.length
},
B.USHORT = function(e) {

    return [e >> 8 & 255,
        255 & e]
},
F.USHORT = k(2),
B.SHORT = function(e) {

    return e  >=  32768  &&  (e = -(65536 - e)),
    [e >> 8 & 255,
        255 & e]
},
F.SHORT = k(2),
B.UINT24 = function(e) {

    return [e >> 16 & 255,
        e >> 8 & 255,
        255 & e]
},
F.UINT24 = k(3),
B.ULONG = function(e) {

    return [e >> 24 & 255,
        e >> 16 & 255,
        e >> 8 & 255,
        255 & e]
},
F.ULONG = k(4),
B.LONG = function(e) {

    return e  >=  O  &&  (e = -(2 * O - e)),
    [e >> 24 & 255,
        e >> 16 & 255,
        e >> 8 & 255,
        255 & e]
},
F.LONG = k(4),
B.FIXED = B.ULONG,
F.FIXED = F.ULONG,
B.FWORD = B.SHORT,
F.FWORD = F.SHORT,
B.UFWORD = B.USHORT,
F.UFWORD = F.USHORT,
B.LONGDATETIME = function(e) {

    return [0,
        0,
        0,
        0,
        e >> 24 & 255,
        e >> 16 & 255,
        e >> 8 & 255,
        255 & e]
},
F.LONGDATETIME = k(8),
B.TAG = function(e) {

    return D.argument(4   == =  e.length, "Tag should be exactly 4 ASCII characters."),
    [e.charCodeAt(0),
        e.charCodeAt(1),
        e.charCodeAt(2),
        e.charCodeAt(3)]
},
F.TAG = k(4),
B.Card8 = B.BYTE,
F.Card8 = F.BYTE,
B.Card16 = B.USHORT,
F.Card16 = F.USHORT,
B.OffSize = B.BYTE,
F.OffSize = F.BYTE,
B.SID = B.USHORT,
F.SID = F.USHORT,
B.NUMBER = function(e) {

    return e  >=  -107  &&  e  <=  107 ? [e + 139] : e  >=  108  &&  e  <=  1131 ? [247 + ((e  -=  108) >> 8),
        255 & e] : e  >=  -1131  &&  e  <=  -108 ? [251 + ((e = -e - 108) >> 8),
        255 & e] : e  >=  -32768  &&  e  <=  32767 ? B.NUMBER16(e) : B.NUMBER32(e)
},
F.NUMBER = function(e) {

    return B.NUMBER(e).length
},
B.NUMBER16 = function(e) {

    return [28,
        e >> 8 & 255,
        255 & e]
},
F.NUMBER16 = k(3),
B.NUMBER32 = function(e) {

    return [29,
        e >> 24 & 255,
        e >> 16 & 255,
        e >> 8 & 255,
        255 & e]
},
F.NUMBER32 = k(5),
B.REAL = function(e) {

    var t = e.toString(),
    n = /\.(\d*?)(?:9{
        5, 20
    }|0{
    5, 20
})\d{
0,
2
}(?:e(.+)|$)/.exec(t);
if (n) {

    var o = parseFloat("1e" + ((n[2] ? +n[2] : 0) + n[1].length));
    t = (Math.round(e * o) / o).toString()
}
for (var r = "", a = 0, i = t.length; a < i; a  +=  1) {

    var s = t[a];
    r  +=  "e"   == =  s ? "-"   == =  t[++a] ? "c" : "b" : "."   == =  s ? "a" : "-"   == =  s ? "e" : s
}
for (var c = [30], l = 0, d = (r  +=  1 & r.length ? "f" : "ff").length; l < d; l  +=  2) c.push(parseInt(r.substr(l, 2), 16));
return c
},
F.REAL = function(e) {

    return B.REAL(e).length
},
B.NAME = B.CHARARRAY,
F.NAME = F.CHARARRAY,
B.STRING = B.CHARARRAY,
F.STRING = F.CHARARRAY,
A.UTF8 = function(e, t, n) {

    for (var o = [], r = n, a = 0; a < r; a++, t  +=  1) o[a] = e.getUint8(t);
    return String.fromCharCode.apply(null, o)
},
A.UTF16 = function(e, t, n) {

    for (var o = [], r = n / 2, a = 0; a < r; a++, t  +=  2) o[a] = e.getUint16(t);
    return String.fromCharCode.apply(null, o)
},
B.UTF16 = function(e) {

    for (var t = [], n = 0; n < e.length; n  +=  1) {

        var o = e.charCodeAt(n);
        t[t.length] = o >> 8 & 255,
        t[t.length] = 255 & o
    }
return t
},
F.UTF16 = function(e) {

    return 2 * e.length
};
var N = {

    "x-mac-croatian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®Š™´¨≠ŽØ∞±≤≥∆µ∂∑∏š∫ªºΩžø¿¡¬√ƒ≈Ć«Č… ÀÃÕŒœĐ—“”‘’÷◊©⁄€‹›Æ»–·‚„‰ÂćÁčÈÍÎÏÌÓÔđÒÚÛÙıˆ˜¯πË˚¸Êæˇ",
    "x-mac-cyrillic": "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ†°Ґ£§•¶І®©™Ђђ≠Ѓѓ∞±≤≥іµґЈЄєЇїЉљЊњјЅ¬√ƒ≈∆«»… ЋћЌќѕ–—“”‘’÷„ЎўЏџ№Ёёяабвгдежзийклмнопрстуфхцчшщъыьэю",
    "x-mac-gaelic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØḂ±≤≥ḃĊċḊḋḞḟĠġṀæøṁṖṗɼƒſṠ«»… ÀÃÕŒœ–—“”‘’ṡẛÿŸṪ€‹›Ŷŷṫ·Ỳỳ⁊ÂÊÁËÈÍÎÏÌÓÔ♣ÒÚÛÙıÝýŴŵẄẅẀẁẂẃ",
    "x-mac-greek": "Ä¹²É³ÖÜ΅àâä΄¨çéèêë£™îï•½‰ôö¦€ùûü†ΓΔΘΛΞΠß®©ΣΪ§≠°·Α±≤≥¥ΒΕΖΗΙΚΜΦΫΨΩάΝ¬ΟΡ≈Τ«»… ΥΧΆΈœ–―“”‘’÷ΉΊΌΎέήίόΏύαβψδεφγηιξκλμνοπώρστθωςχυζϊϋΐΰ­",
    "x-mac-icelandic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûüÝ°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€ÐðÞþý·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-inuit": "ᐃᐄᐅᐆᐊᐋᐱᐲᐳᐴᐸᐹᑉᑎᑏᑐᑑᑕᑖᑦᑭᑮᑯᑰᑲᑳᒃᒋᒌᒍᒎᒐᒑ°ᒡᒥᒦ•¶ᒧ®©™ᒨᒪᒫᒻᓂᓃᓄᓅᓇᓈᓐᓯᓰᓱᓲᓴᓵᔅᓕᓖᓗᓘᓚᓛᓪᔨᔩᔪᔫᔭ… ᔮᔾᕕᕖᕗ–—“”‘’ᕘᕙᕚᕝᕆᕇᕈᕉᕋᕌᕐᕿᖀᖁᖂᖃᖄᖅᖏᖐᖑᖒᖓᖔᖕᙱᙲᙳᙴᙵᙶᖖᖠᖡᖢᖣᖤᖥᖦᕼŁł",
    "x-mac-_parse": "ÄĀāÉĄÖÜáąČäčĆćéŹźĎíďĒēĖóėôöõúĚěü†°Ę£§•¶ß®©™ę¨≠ģĮįĪ≤≥īĶ∂∑łĻļĽľĹĺŅņŃ¬√ńŇ∆«»… ňŐÕőŌ–—“”‘’÷◊ōŔŕŘ‹›řŖŗŠ‚„šŚśÁŤťÍŽžŪÓÔūŮÚůŰűŲųÝýķŻŁżĢˇ",
    macintosh: "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-romanian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ĂȘ∞±≤≥¥µ∂∑∏π∫ªºΩăș¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›Țț‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-turkish": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸĞğİıŞş‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙˆ˜¯˘˙˚¸˝˛ˇ"
};
A.MACSTRING = function(e, t, n, o) {

    var r = N[o];
    if (void 0  ! ==   r) {

        for (var a = "", i = 0; i < n; i++) {

            var s = e.getUint8(t + i);
            a  +=  s  <=  127 ? String.fromCharCode(s) : r[127 & s]
        }
    return a
}
};
var G,
U = "function"  ==  typeof WeakMap  &&  new WeakMap;

function z(e) {

    return e  >=  -128  &&  e  <=  127
}

function V(e, t, n) {

    for (var o = 0, r = e.length; t < r  &&  o < 64  &&  0   == =  e[t];) ++t,
    ++o;
    return n.push(128 | o - 1),
    t
}

function Y(e, t, n) {

    for (var o = 0, r = e.length, a = t; a < r  &&  o < 64;) {

        var i = e[a];
        if (!z(i)) break;
        if (0   == =  i  &&  a + 1 < r  &&  0   == =  e[a + 1]) break;
        ++a,
        ++o
    }
n.push(o - 1);
for (var s = t; s < a; ++s) n.push(e[s] + 256 & 255);
return a
}

function j(e, t, n) {

    for (var o = 0, r = e.length, a = t; a < r  &&  o < 64;) {

        var i = e[a];
        if (0   == =  i) break;
        if (z(i)  &&  a + 1 < r  &&  z(e[a + 1])) break;
        ++a,
        ++o
    }
n.push(64 | o - 1);
for (var s = t; s < a; ++s) {

    var c = e[s];
    n.push(c + 65536 >> 8 & 255, c + 256 & 255)
}
return a
}
B.MACSTRING = function(e, t) {

    // Class: n
var n = function(e) {

        if (!G)
        for (var t in G = {
        }, N) G[t] = new String(t);
    var n = G[e];
    if (void 0  ! ==   n) {

        if (U) {

            var o = U.get(n);
            if (void 0  ! ==   o) return o
        }
    var r = N[e];
    if (void 0  ! ==   r) {

        for (var a = {
        }, i = 0; i < r.length; i++) a[r.charCodeAt(i)] = i + 128;
    return U  &&  U.set(n, a),
    a
}
}
}(t);
if (void 0  ! ==   n) {

    for (var o = [], r = 0; r < e.length; r++) {

        var a = e.charCodeAt(r);
        if (a  >=  128  &&  void 0   == =  (a = n[a])) return;
        o[r] = a
    }
return o
}
},
F.MACSTRING = function(e, t) {

    var n = B.MACSTRING(e, t);
    return void 0  ! ==   n ? n.length : 0
},
B.VARDELTAS = function(e) {

    for (var t = 0, n = []; t < e.length;) {

        var o = e[t];
        t = 0   == =  o ? V(e, t, n) : o  >=  -128  &&  o  <=  127 ? Y(e, t, n) : j(e, t, n)
    }
return n
},
B.INDEX = function(e) {

    for (var t = 1, n = [t], o = [], r = 0; r < e.length; r  +=  1) {

        var a = B.OBJECT(e[r]);
        Array.prototype.push.apply(o, a),
        t  +=  a.length,
        n.push(t)
    }
if (0   == =  o.length) return [0,
    0];
for (var i = [], s = 1 + Math.floor(Math.log(t) / Math.log(2)) / 8 | 0, c = [void 0, B.BYTE, B.USHORT, B.UINT24, B.ULONG][s], l = 0; l < n.length; l  +=  1) {

    var d = c(n[l]);
    Array.prototype.push.apply(i, d)
}
return Array.prototype.concat(B.Card16(e.length), B.OffSize(s), i, o)
},
F.INDEX = function(e) {

    return B.INDEX(e).length
},
B.DICT = function(e) {

    for (var t = [], n = Object.keys(e), o = n.length, r = 0; r < o; r  +=  1) {

        var a = parseInt(n[r], 0),
        i = e[a];
        t = (t = t.concat(B.OPERAND(i.value, i.type))).concat(B.OPERATOR(a))
    }
return t
},
F.DICT = function(e) {

    return B.DICT(e).length
},
B.OPERATOR = function(e) {

    return e < 1200 ? [e] : [12,
        e - 1200]
},
B.OPERAND = function(e, t) {

    var n = [];
    if (Array.isArray(t))
    for (var o = 0; o < t.length; o  +=  1) D.argument(e.length   == =  t.length, "Not enough arguments given for type" + t),
    n = n.concat(B.OPERAND(e[o], t[o]));
    else if ("SID"   == =  t) n = n.concat(B.NUMBER(e));
    else if ("offset"   == =  t) n = n.concat(B.NUMBER32(e));
    else if ("number"   == =  t) n = n.concat(B.NUMBER(e));
    else {

        if ("real"  ! ==   t) throw new Error("Unknown operand type " + t);
        n = n.concat(B.REAL(e))
    }
return n
},
B.OP = B.BYTE,
F.OP = F.BYTE;
var X = "function"  ==  typeof WeakMap  &&  new WeakMap;

function H(e, t, n) {

    if (t.length  &&  ("coverageFormat"  ! ==   t[0].name  ||  1   == =  t[0].value))
    for (var o = 0; o < t.length; o  +=  1) {

        var r = t[o];
        this[r.name] = r.value
    }
if (this.tableName = e, this.fields = t, n)
for (var a = Object.keys(n), i = 0; i < a.length; i  +=  1) {

    var s = a[i],
    c = n[s];
    void 0  ! ==   this[s]  &&  (this[s] = c)
}
}

function W(e, t, n) {

    void 0   == =  n  &&  (n = t.length);
    var o = new Array(t.length + 1);
    o[0] = {

        name: e + "Count",
        type: "USHORT",
        value: n
    };
for (var r = 0; r < t.length; r++) o[r + 1] = {

    name: e + r,
    type: "USHORT",
    value: t[r]
};
return o
}

function Z(e, t, n) {

    var o = t.length,
    r = new Array(o + 1);
    r[0] = {

        name: e + "Count",
        type: "USHORT",
        value: o
    };
for (var a = 0; a < o; a++) r[a + 1] = {

    name: e + a,
    type: "TABLE",
    value: n(t[a], a)
};
return r
}

function K(e, t, n) {

    var o = t.length,
    r = [];
    r[0] = {

        name: e + "Count",
        type: "USHORT",
        value: o
    };
for (var a = 0; a < o; a++) r = r.concat(n(t[a], a));
return r
}

function q(e) {

    1   == =  e.format ? H.call(this, "coverageTable", [{

            name: "coverageFormat",
            type: "USHORT",
            value: 1
        }].concat(W("glyph", e.glyphs))) : 2   == =  e.format ? H.call(this, "coverageTable", [{

        name: "coverageFormat",
        type: "USHORT",
        value: 2
    }].concat(K("rangeRecord", e.ranges, (function(e) {

return [{

        name: "startGlyphID",
        type: "USHORT",
        value: e.start
    }, {

    name: "endGlyphID",
    type: "USHORT",
    value: e.end
}, {

name: "startCoverageIndex",
type: "USHORT",
value: e.index
}]
})))) : D.assert(!1, "Coverage format must be 1 or 2.")
}

function J(e) {

    H.call(this, "scriptListTable", K("scriptRecord", e, (function(e, t) {

        var n = e.script,
        o = n.defaultLangSys;
        return D.assert(!!o, "Unable to write GSUB: script " + e.tag + " has no default language system."), [{

                name: "scriptTag" + t,
                type: "TAG",
                value: e.tag
            }, {

            name: "script" + t,
            type: "TABLE",
            value: new H("scriptTable", [{

                    name: "defaultLangSys",
                    type: "TABLE",
                    value: new H("defaultLangSys", [{

                            name: "lookupOrder",
                            type: "USHORT",
                            value: 0
                        }, {

                        name: "reqFeatureIndex",
                        type: "USHORT",
                        value: o.reqFeatureIndex
                    }].concat(W("featureIndex", o.featureIndexes)))
        }].concat(K("langSys", n.langSysRecords, (function(e, t) {

    var n = e.langSys;
    return [{

            name: "langSysTag" + t,
            type: "TAG",
            value: e.tag
        }, {

        name: "langSys" + t,
        type: "TABLE",
        value: new H("langSys", [{

                name: "lookupOrder",
                type: "USHORT",
                value: 0
            }, {

            name: "reqFeatureIndex",
            type: "USHORT",
            value: n.reqFeatureIndex
        }].concat(W("featureIndex", n.featureIndexes)))
}]
}))))
}]
})))
}

function $(e) {

    H.call(this, "featureListTable", K("featureRecord", e, (function(e, t) {

        var n = e.feature;
        return [{

                name: "featureTag" + t,
                type: "TAG",
                value: e.tag
            }, {

            name: "feature" + t,
            type: "TABLE",
            value: new H("featureTable", [{

                    name: "featureParams",
                    type: "USHORT",
                    value: n.featureParams
                }].concat(W("lookupListIndex", n.lookupListIndexes)))
    }]
})))
}

function Q(e, t) {

    H.call(this, "lookupListTable", Z("lookup", e, (function(e) {

        var n = t[e.lookupType];
        return D.assert(!!n, "Unable to write GSUB lookup type " + e.lookupType + " tables."), new H("lookupTable", [{

                name: "lookupType",
                type: "USHORT",
                value: e.lookupType
            }, {

            name: "lookupFlag",
            type: "USHORT",
            value: e.lookupFlag
        }].concat(Z("subtable", e.subtables, n)))
})))
}
B.CHARSTRING = function(e) {

    if (X) {

        var t = X.get(e);
        if (void 0  ! ==   t) return t
    }
for (var n = [], o = e.length, r = 0; r < o; r  +=  1) {

    var a = e[r];
    n = n.concat(B[a.type](a.value))
}
return X  &&  X.set(e, n),
n
},
F.CHARSTRING = function(e) {

    return B.CHARSTRING(e).length
},
B.OBJECT = function(e) {

    var t = B[e.type];
    return D.argument(void 0  ! ==   t, "parse encoding function for type " + e.type),
    t(e.value)
},
F.OBJECT = function(e) {

    var t = F[e.type];
    return D.argument(void 0  ! ==   t, "parse sizeOf function for type " + e.type),
    t(e.value)
},
B.TABLE = function(e) {

    for (var t = [], n = e.fields.length, o = [], r = [], a = 0; a < n; a  +=  1) {

        var i = e.fields[a],
        s = B[i.type];
        D.argument(void 0  ! ==   s, "parse encoding function for field type " + i.type + " (" + i.name + ")");
        var c = e[i.name];
        void 0   == =  c  &&  (c = i.value);
        var l = s(c);
        "TABLE"   == =  i.type ? (r.push(t.length), t = t.concat([0, 0]), o.push(l)) : t = t.concat(l)
    }
for (var d = 0; d < o.length; d  +=  1) {

    var u = r[d],
    h = t.length;
    D.argument(h < 65536, "Table " + e.tableName + " too big."),
    t[u] = h >> 8,
    t[u + 1] = 255 & h,
    t = t.concat(o[d])
}
return t
},
F.TABLE = function(e) {

    for (var t = 0, n = e.fields.length, o = 0; o < n; o  +=  1) {

        var r = e.fields[o],
        a = F[r.type];
        D.argument(void 0  ! ==   a, "parse sizeOf function for field type " + r.type + " (" + r.name + ")");
        var i = e[r.name];
        void 0   == =  i  &&  (i = r.value),
        t  +=  a(i),
        "TABLE"   == =  r.type  &&  (t  +=  2)
    }
return t
},
B.RECORD = B.TABLE,
F.RECORD = F.TABLE,
B.LITERAL = function(e) {

    return e
},
F.LITERAL = function(e) {

    return e.length
},
H.prototype.encode = function() {

    return B.TABLE(this)
},
H.prototype.sizeOf = function() {

    return F.TABLE(this)
},
q.prototype = Object.create(H.prototype),
q.prototype.constructor = q,
J.prototype = Object.create(H.prototype),
J.prototype.constructor = J,
$.prototype = Object.create(H.prototype),
$.prototype.constructor = $,
Q.prototype = Object.create(H.prototype),
Q.prototype.constructor = Q;
var ee = {

    Table: H,
    Record: H,
    Coverage: q,
    ScriptList: J,
    FeatureList: $,
    LookupList: Q,
    ushortList: W,
    tableList: Z,
    recordList: K
};

function te(e, t) {

    return e.getUint8(t)
}

function ne(e, t) {

    return e.getUint16(t, !1)
}

function oe(e, t) {

    return e.getUint32(t, !1)
}

function re(e, t) {

    return e.getInt16(t, !1) + e.getUint16(t + 2, !1) / 65535
}
var ae = {

    byte: 1,
    uShort: 2,
    short: 2,
    uLong: 4,
    fixed: 4,
    longDateTime: 8,
    tag: 4
};

function ie(e, t) {

    this.data = e,
    this.offset = t,
    this.relativeOffset = 0
}
ie.prototype.parseByte = function() {

    var e = this.data.getUint8(this.offset + this.relativeOffset);
    return this.relativeOffset  +=  1,
    e
},
ie.prototype.parseChar = function() {

    var e = this.data.getInt8(this.offset + this.relativeOffset);
    return this.relativeOffset  +=  1,
    e
},
ie.prototype.parseCard8 = ie.prototype.parseByte,
ie.prototype.parseUShort = function() {

    var e = this.data.getUint16(this.offset + this.relativeOffset);
    return this.relativeOffset  +=  2,
    e
},
ie.prototype.parseCard16 = ie.prototype.parseUShort,
ie.prototype.parseSID = ie.prototype.parseUShort,
ie.prototype.parseOffset16 = ie.prototype.parseUShort,
ie.prototype.parseShort = function() {

    var e = this.data.getInt16(this.offset + this.relativeOffset);
    return this.relativeOffset  +=  2,
    e
},
ie.prototype.parseF2Dot14 = function() {

    var e = this.data.getInt16(this.offset + this.relativeOffset) / 16384;
    return this.relativeOffset  +=  2,
    e
},
ie.prototype.parseULong = function() {

    var e = oe(this.data, this.offset + this.relativeOffset);
    return this.relativeOffset  +=  4,
    e
},
ie.prototype.parseOffset32 = ie.prototype.parseULong,
ie.prototype.parseFixed = function() {

    var e = re(this.data, this.offset + this.relativeOffset);
    return this.relativeOffset  +=  4,
    e
},
ie.prototype.parseString = function(e) {

    var t = this.data,
    n = this.offset + this.relativeOffset,
    o = "";
    this.relativeOffset  +=  e;
    for (var r = 0; r < e; r++) o  +=  String.fromCharCode(t.getUint8(n + r));
    return o
},
ie.prototype.parseTag = function() {

    return this.parseString(4)
},
ie.prototype.parseLongDateTime = function() {

    var e = oe(this.data, this.offset + this.relativeOffset + 4);
    return e  -=  2082844800,
    this.relativeOffset  +=  8,
    e
},
ie.prototype.parseVersion = function(e) {

    var t = ne(this.data, this.offset + this.relativeOffset),
    n = ne(this.data, this.offset + this.relativeOffset + 2);
    return this.relativeOffset  +=  4,
    void 0   == =  e  &&  (e = 4096),
    t + n / e / 10
},
ie.prototype.skip = function(e, t) {

    void 0   == =  t  &&  (t = 1),
    this.relativeOffset  +=  ae[e] * t
},
ie.prototype.parseULongList = function(e) {

    void 0   == =  e  &&  (e = this.parseULong());
    for (var t = new Array(e), n = this.data, o = this.offset + this.relativeOffset, r = 0; r < e; r++) t[r] = n.getUint32(o),
    o  +=  4;
    return this.relativeOffset  +=  4 * e,
    t
},
ie.prototype.parseOffset16List = ie.prototype.parseUShortList = function(e) {

    void 0   == =  e  &&  (e = this.parseUShort());
    for (var t = new Array(e), n = this.data, o = this.offset + this.relativeOffset, r = 0; r < e; r++) t[r] = n.getUint16(o),
    o  +=  2;
    return this.relativeOffset  +=  2 * e,
    t
},
ie.prototype.parseShortList = function(e) {

    for (var t = new Array(e), n = this.data, o = this.offset + this.relativeOffset, r = 0; r < e; r++) t[r] = n.getInt16(o),
    o  +=  2;
    return this.relativeOffset  +=  2 * e,
    t
},
ie.prototype.parseByteList = function(e) {

    for (var t = new Array(e), n = this.data, o = this.offset + this.relativeOffset, r = 0; r < e; r++) t[r] = n.getUint8(o++);
    return this.relativeOffset  +=  e,
    t
},
ie.prototype.parseList = function(e, t) {

    t  ||  (t = e, e = this.parseUShort());
    for (var n = new Array(e), o = 0; o < e; o++) n[o] = t.call(this);
    return n
},
ie.prototype.parseList32 = function(e, t) {

    t  ||  (t = e, e = this.parseULong());
    for (var n = new Array(e), o = 0; o < e; o++) n[o] = t.call(this);
    return n
},
ie.prototype.parseRecordList = function(e, t) {

    t  ||  (t = e, e = this.parseUShort());
    for (var n = new Array(e), o = Object.keys(t), r = 0; r < e; r++) {

        for (var a = {
        }, i = 0; i < o.length; i++) {

        var s = o[i],
        c = t[s];
        a[s] = c.call(this)
    }
n[r] = a
}
return n
},
ie.prototype.parseRecordList32 = function(e, t) {

    t  ||  (t = e, e = this.parseULong());
    for (var n = new Array(e), o = Object.keys(t), r = 0; r < e; r++) {

        for (var a = {
        }, i = 0; i < o.length; i++) {

        var s = o[i],
        c = t[s];
        a[s] = c.call(this)
    }
n[r] = a
}
return n
},
ie.prototype.parseStruct = function(e) {

    if ("function"  ==  typeof e) return e.call(this);
    for (var t = Object.keys(e), n = {
    }, o = 0; o < t.length; o++) {

    var r = t[o],
    a = e[r];
    n[r] = a.call(this)
}
return n
},
ie.prototype.parseValueRecord = function(e) {

    if (void 0   == =  e  &&  (e = this.parseUShort()), 0  ! ==   e) {

        var t = {
        };
    return 1 & e  &&  (t.xPlacement = this.parseShort()),
    2 & e  &&  (t.yPlacement = this.parseShort()),
    4 & e  &&  (t.xAdvance = this.parseShort()),
    8 & e  &&  (t.yAdvance = this.parseShort()),
    16 & e  &&  (t.xPlaDevice = void 0, this.parseShort()),
    32 & e  &&  (t.yPlaDevice = void 0, this.parseShort()),
    64 & e  &&  (t.xAdvDevice = void 0, this.parseShort()),
    128 & e  &&  (t.yAdvDevice = void 0, this.parseShort()),
    t
}
},
ie.prototype.parseValueRecordList = function() {

    for (var e = this.parseUShort(), t = this.parseUShort(), n = new Array(t), o = 0; o < t; o++) n[o] = this.parseValueRecord(e);
    return n
},
ie.prototype.parsePointer = function(e) {

    var t = this.parseOffset16();
    if (t > 0) return new ie(this.data, this.offset + t).parseStruct(e)
},
ie.prototype.parsePointer32 = function(e) {

    var t = this.parseOffset32();
    if (t > 0) return new ie(this.data, this.offset + t).parseStruct(e)
},
ie.prototype.parseListOfLists = function(e) {

    for (var t = this.parseOffset16List(), n = t.length, o = this.relativeOffset, r = new Array(n), a = 0; a < n; a++) {

        var i = t[a];
        if (0  ! ==   i)
        if (this.relativeOffset = i, e) {

            for (var s = this.parseOffset16List(), c = new Array(s.length), l = 0; l < s.length; l++) this.relativeOffset = i + s[l],
            c[l] = e.call(this);
            r[a] = c
        } else r[a] = this.parseUShortList();
    else r[a] = void 0
}
return this.relativeOffset = o,
r
},
ie.prototype.parseCoverage = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort(),
    n = this.parseUShort();
    if (1   == =  t) return {

        format: 1,
        glyphs: this.parseUShortList(n)
    };
if (2   == =  t) {

    for (var o = new Array(n), r = 0; r < n; r++) o[r] = {

        start: this.parseUShort(),
        end: this.parseUShort(),
        index: this.parseUShort()
    };
return {

    format: 2,
    ranges: o
}
}
throw new Error("0x" + e.toString(16) + ": Coverage format must be 1 or 2.")
},
ie.prototype.parseClassDef = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    if (1   == =  t) return {

        format: 1,
        startGlyph: this.parseUShort(),
        classes: this.parseUShortList()
    };
if (2   == =  t) return {

    format: 2,
    ranges: this.parseRecordList({

        start: ie.uShort,
        end: ie.uShort,
        classId: ie.uShort
    })
};
throw new Error("0x" + e.toString(16) + ": ClassDef format must be 1 or 2.")
},
ie.list = function(e, t) {

    return function() {

        return this.parseList(e, t)
    }
},
ie.list32 = function(e, t) {

    return function() {

        return this.parseList32(e, t)
    }
},
ie.recordList = function(e, t) {

    return function() {

        return this.parseRecordList(e, t)
    }
},
ie.recordList32 = function(e, t) {

    return function() {

        return this.parseRecordList32(e, t)
    }
},
ie.pointer = function(e) {

    return function() {

        return this.parsePointer(e)
    }
},
ie.pointer32 = function(e) {

    return function() {

        return this.parsePointer32(e)
    }
},
ie.tag = ie.prototype.parseTag,
ie.byte = ie.prototype.parseByte,
ie.uShort = ie.offset16 = ie.prototype.parseUShort,
ie.uShortList = ie.prototype.parseUShortList,
ie.uLong = ie.offset32 = ie.prototype.parseULong,
ie.uLongList = ie.prototype.parseULongList,
ie.struct = ie.prototype.parseStruct,
ie.coverage = ie.prototype.parseCoverage,
ie.classDef = ie.prototype.parseClassDef;
var se = {

    reserved: ie.uShort,
    reqFeatureIndex: ie.uShort,
    featureIndexes: ie.uShortList
};
ie.prototype.parseScriptList = function() {

    return this.parsePointer(ie.recordList({

        tag: ie.tag,
        script: ie.pointer({

            defaultLangSys: ie.pointer(se),
            langSysRecords: ie.recordList({

                tag: ie.tag,
                langSys: ie.pointer(se)
            })
    })
}))  ||  []
},
ie.prototype.parseFeatureList = function() {

    return this.parsePointer(ie.recordList({

        tag: ie.tag,
        feature: ie.pointer({

            featureParams: ie.offset16,
            lookupListIndexes: ie.uShortList
        })
}))  ||  []
},
ie.prototype.parseLookupList = function(e) {

    return this.parsePointer(ie.list(ie.pointer((function() {

        var t = this.parseUShort();
        D.argument(1  <=  t  &&  t  <=  9, "GPOS/GSUB lookup type " + t + " unknown.");
        var n = this.parseUShort(),
        o = 16 & n;
        return {

            lookupType: t,
            lookupFlag: n,
            subtables: this.parseList(ie.pointer(e[t])),
            markFilteringSet: o ? this.parseUShort() : void 0
        }
}))))  ||  []
},
ie.prototype.parseFeatureVariationsList = function() {

    return this.parsePointer32((function() {

        var e = this.parseUShort(),
        t = this.parseUShort();
        return D.argument(1   == =  e  &&  t < 1, "GPOS/GSUB feature variations table unknown."), this.parseRecordList32({

            conditionSetOffset: ie.offset32,
            featureTableSubstitutionOffset: ie.offset32
        })
}))  ||  []
};
var _parse = {

    getByte: te,
    getCard8: te,
    getUShort: ne,
    getCard16: ne,
    getShort: function(e, t) {

        return e.getInt16(t, !1)
    },
getULong: oe,
getFixed: re,
getTag: function(e, t) {

    for (var n = "", o = t; o < t + 4; o  +=  1) n  +=  String.fromCharCode(e.getInt8(o));
    return n
},
getOffset: function(e, t, n) {

    for (var o = 0, r = 0; r < n; r  +=  1) o < <=  8,
    o  +=  e.getUint8(t + r);
    return o
},
getBytes: function(e, t, n) {

    for (var o = [], r = t; r < n; r  +=  1) o.push(e.getUint8(r));
    return o
},
bytesToString: function(e) {

    for (var t = "", n = 0; n < e.length; n  +=  1) t  +=  String.fromCharCode(e[n]);
    return t
},
Parser: ie
};

function le(e, t, n) {

    e.segments.push({

        end: t,
        start: t,
        delta: -(t - n),
        offset: 0,
        glyphIndex: n
    })
}
var de = {

    parse: function(e, t) {

        var n = {
        };
    n.version = _parse.getUShort(e, t),
    D.argument(0   == =  n.version, "cmap table version should be 0."),
    n.numTables = _parse.getUShort(e, t + 2);
    for (var o = -1, r = n.numTables - 1; r  >=  0; r  -=  1) {

        var a = _parse.getUShort(e, t + 4 + 8 * r),
        i = _parse.getUShort(e, t + 4 + 8 * r + 2);
        if (3   == =  a  &&  (0   == =  i  ||  1   == =  i  ||  10   == =  i)  ||  0   == =  a  &&  (0   == =  i  ||  1   == =  i  ||  2   == =  i  ||  3   == =  i  ||  4   == =  i)) {

            o = _parse.getULong(e, t + 4 + 8 * r + 4);
            break
        }
}
if (-1   == =  o) throw new Error("parse valid cmap sub-tables found.");
var s = new _parse.Parser(e, t + o);
if (n.format = s.parseUShort(), 12   == =  n.format) ! function(e, t) {

    var n;
    t.parseUShort(),
    e.length = t.parseULong(),
    e.language = t.parseULong(),
    e.groupCount = n = t.parseULong(),
    e.glyphIndexMap = {
    };
for (var o = 0; o < n; o  +=  1)
for (var r = t.parseULong(), a = t.parseULong(), i = t.parseULong(), s = r;
s  <=  a;
s  +=  1) e.glyphIndexMap[s] = i,
i++
}(n, s);
else {

    if (4  ! ==   n.format) throw new Error("Only format 4 and 12 cmap tables are supported (found format " + n.format + ").");
    ! function(e, t, n, o, r) {

        var a;
        e.length = t.parseUShort(),
        e.language = t.parseUShort(),
        e.segCount = a = t.parseUShort() >> 1,
        t.skip("uShort", 3),
        e.glyphIndexMap = {
        };
    for (var i = new _parse.Parser(n, o + r + 14), s = new _parse.Parser(n, o + r + 16 + 2 * a), c = new _parse.Parser(n, o + r + 16 + 4 * a), l = new _parse.Parser(n, o + r + 16 + 6 * a), d = o + r + 16 + 8 * a, u = 0; u < a - 1; u  +=  1)
    for (var h = void 0, f = i.parseUShort(), g = s.parseUShort(), p = c.parseShort(), y = l.parseUShort(), m = g; m  <=  f; m  +=  1) 0  ! ==   y ? (d = l.offset + l.relativeOffset - 2, d  +=  y, d  +=  2 * (m - g), 0  ! ==   (h = _parse.getUShort(n, d))  &&  (h = h + p & 65535)) : h = m + p & 65535,
    e.glyphIndexMap[m] = h
}(n, s, e, t, o)
}
return n
},
make: function(e) {

    var t,
    n = !0;
    for (t = e.length - 1; t > 0; t  -=  1) {

        if (e.get(t).unicode > 65535) {

            n = !1;
            break
        }
}
var o = [{

        name: "version",
        type: "USHORT",
        value: 0
    },
{

    name: "numTables",
    type: "USHORT",
    value: n ? 1 : 2
},
{

    name: "platformID",
    type: "USHORT",
    value: 3
},
{

    name: "encodingID",
    type: "USHORT",
    value: 1
},
{

    name: "offset",
    type: "ULONG",
    value: n ? 12 : 20
}];
n  ||  (o = o.concat([{

        name: "cmap12PlatformID",
        type: "USHORT",
        value: 3
    }, {

    name: "cmap12EncodingID",
    type: "USHORT",
    value: 10
}, {

name: "cmap12Offset",
type: "ULONG",
value: 0
}])),
o = o.concat([{

        name: "format",
        type: "USHORT",
        value: 4
    }, {

    name: "cmap4Length",
    type: "USHORT",
    value: 0
}, {

name: "language",
type: "USHORT",
value: 0
}, {

name: "segCountX2",
type: "USHORT",
value: 0
}, {

name: "searchRange",
type: "USHORT",
value: 0
}, {

name: "entrySelector",
type: "USHORT",
value: 0
}, {

name: "rangeShift",
type: "USHORT",
value: 0
}]);
var r = new ee.Table("cmap", o);
for (r.segments = [], t = 0; t < e.length; t  +=  1) {

    for (var a = e.get(t), i = 0;
    i < a.unicodes.length;
    i  +=  1) le(r, a.unicodes[i], t);
    r.segments = r.segments.sort((function(e, t) {

        return e.start - t.start
    }))
}! function(e) {

e.segments.push({

    end: 65535,
    start: 65535,
    delta: 1,
    offset: 0
})
}(r);
var s = r.segments.length,
c = 0,
l = [],
d = [],
u = [],
h = [],
f = [],
g = [];
for (t = 0; t < s; t  +=  1) {

    var p = r.segments[t];
    p.end  <=  65535  &&  p.start  <=  65535 ? (l = l.concat({

        name: "end_" + t,
        type: "USHORT",
        value: p.end
    }), d = d.concat({

    name: "start_" + t,
    type: "USHORT",
    value: p.start
}), u = u.concat({

name: "idDelta_" + t,
type: "SHORT",
value: p.delta
}), h = h.concat({

name: "idRangeOffset_" + t,
type: "USHORT",
value: p.offset
}), void 0  ! ==   p.glyphId  &&  (f = f.concat({

name: "glyph_" + t,
type: "USHORT",
value: p.glyphId
}))) : c  +=  1,
n  ||  void 0   == =  p.glyphIndex  ||  (g = (g = (g = g.concat({

    name: "cmap12Start_" + t,
    type: "ULONG",
    value: p.start
})).concat({

name: "cmap12End_" + t,
type: "ULONG",
value: p.end
})).concat({

name: "cmap12Glyph_" + t,
type: "ULONG",
value: p.glyphIndex
}))
}
if (r.segCountX2 = 2 * (s - c), r.searchRange = 2 * Math.pow(2, Math.floor(Math.log(s - c) / Math.log(2))), r.entrySelector = Math.log(r.searchRange / 2) / Math.log(2), r.rangeShift = r.segCountX2 - r.searchRange, r.fields = r.fields.concat(l), r.fields.push({

    name: "reservedPad",
    type: "USHORT",
    value: 0
}), r.fields = r.fields.concat(d), r.fields = r.fields.concat(u), r.fields = r.fields.concat(h), r.fields = r.fields.concat(f), r.cmap4Length = 14 + 2 * l.length + 2 + 2 * d.length + 2 * u.length + 2 * h.length + 2 * f.length, !n) {

var y = 16 + 4 * g.length;
r.cmap12Offset = 20 + r.cmap4Length,
r.fields = r.fields.concat([{

        name: "cmap12Format",
        type: "USHORT",
        value: 12
    }, {

    name: "cmap12Reserved",
    type: "USHORT",
    value: 0
}, {

name: "cmap12Length",
type: "ULONG",
value: y
}, {

name: "cmap12Language",
type: "ULONG",
value: 0
}, {

name: "cmap12nGroups",
type: "ULONG",
value: g.length / 3
}]),
r.fields = r.fields.concat(g)
}
return r
}
},
ue = [".notdef",
    "space",
    "exclam",
    "quotedbl",
    "numbersign",
    "dollar",
    "percent",
    "ampersand",
    "quoteright",
    "parenleft",
    "parenright",
    "asterisk",
    "plus",
    "comma",
    "hyphen",
    "period",
    "slash",
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "colon",
    "semicolon",
    "less",
    "equal",
    "greater",
    "question",
    "at",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "path",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "bracketleft",
    "backslash",
    "bracketright",
    "asciicircum",
    "underscore",
    "quoteleft",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "boundingBox",
    "x",
    "y",
    "z",
    "braceleft",
    "bar",
    "braceright",
    "asciitilde",
    "exclamdown",
    "cent",
    "sterling",
    "fraction",
    "yen",
    "florin",
    "section",
    "currency",
    "quotesingle",
    "quotedblleft",
    "guillemotleft",
    "guilsinglleft",
    "guilsinglright",
    "fi",
    "fl",
    "endash",
    "dagger",
    "daggerdbl",
    "periodcentered",
    "paragraph",
    "bullet",
    "quotesinglbase",
    "quotedblbase",
    "quotedblright",
    "guillemotright",
    "ellipsis",
    "perthousand",
    "questiondown",
    "grave",
    "acute",
    "circumflex",
    "tilde",
    "macron",
    "breve",
    "dotaccent",
    "dieresis",
    "ring",
    "cedilla",
    "hungarumlaut",
    "ogonek",
    "caron",
    "emdash",
    "AE",
    "ordfeminine",
    "Lslash",
    "Oslash",
    "OE",
    "ordmasculine",
    "ae",
    "dotlessi",
    "lslash",
    "oslash",
    "oe",
    "germandbls",
    "onesuperior",
    "logicalnot",
    "mu",
    "trademark",
    "Eth",
    "onehalf",
    "plusminus",
    "Thorn",
    "onequarter",
    "divide",
    "brokenbar",
    "degree",
    "thorn",
    "threequarters",
    "twosuperior",
    "registered",
    "minus",
    "eth",
    "multiply",
    "threesuperior",
    "copyright",
    "Aacute",
    "Acircumflex",
    "Adieresis",
    "Agrave",
    "Aring",
    "Atilde",
    "Ccedilla",
    "Eacute",
    "Ecircumflex",
    "Edieresis",
    "Egrave",
    "Iacute",
    "Icircumflex",
    "Idieresis",
    "Igrave",
    "Ntilde",
    "Oacute",
    "Ocircumflex",
    "Odieresis",
    "Ograve",
    "Otilde",
    "Scaron",
    "Uacute",
    "Ucircumflex",
    "Udieresis",
    "Ugrave",
    "Yacute",
    "Ydieresis",
    "Zcaron",
    "aacute",
    "acircumflex",
    "adieresis",
    "agrave",
    "aring",
    "atilde",
    "ccedilla",
    "eacute",
    "ecircumflex",
    "edieresis",
    "egrave",
    "iacute",
    "icircumflex",
    "idieresis",
    "igrave",
    "ntilde",
    "oacute",
    "ocircumflex",
    "odieresis",
    "ograve",
    "otilde",
    "scaron",
    "uacute",
    "ucircumflex",
    "udieresis",
    "ugrave",
    "yacute",
    "ydieresis",
    "zcaron",
    "exclamsmall",
    "Hungarumlautsmall",
    "dollaroldstyle",
    "dollarsuperior",
    "ampersandsmall",
    "Acutesmall",
    "parenleftsuperior",
    "parenrightsuperior",
    "266 ff",
    "onedotenleader",
    "zerooldstyle",
    "oneoldstyle",
    "twooldstyle",
    "threeoldstyle",
    "fouroldstyle",
    "fiveoldstyle",
    "sixoldstyle",
    "sevenoldstyle",
    "eightoldstyle",
    "nineoldstyle",
    "commasuperior",
    "threequartersemdash",
    "periodsuperior",
    "questionsmall",
    "asuperior",
    "bsuperior",
    "centsuperior",
    "dsuperior",
    "esuperior",
    "isuperior",
    "lsuperior",
    "msuperior",
    "nsuperior",
    "osuperior",
    "rsuperior",
    "ssuperior",
    "tsuperior",
    "ff",
    "ffi",
    "ffl",
    "parenleftinferior",
    "parenrightinferior",
    "Circumflexsmall",
    "hyphensuperior",
    "Gravesmall",
    "Asmall",
    "Bsmall",
    "Csmall",
    "Dsmall",
    "Esmall",
    "Fsmall",
    "Gsmall",
    "Hsmall",
    "Ismall",
    "Jsmall",
    "Ksmall",
    "Lsmall",
    "Msmall",
    "Nsmall",
    "Osmall",
    "Psmall",
    "Qsmall",
    "Rsmall",
    "Ssmall",
    "Tsmall",
    "Usmall",
    "Vsmall",
    "Wsmall",
    "Xsmall",
    "Ysmall",
    "Zsmall",
    "colonmonetary",
    "onefitted",
    "rupiah",
    "Tildesmall",
    "exclamdownsmall",
    "centoldstyle",
    "Lslashsmall",
    "Scaronsmall",
    "Zcaronsmall",
    "Dieresissmall",
    "Brevesmall",
    "Caronsmall",
    "Dotaccentsmall",
    "Macronsmall",
    "figuredash",
    "hypheninferior",
    "Ogoneksmall",
    "Ringsmall",
    "Cedillasmall",
    "questiondownsmall",
    "oneeighth",
    "threeeighths",
    "fiveeighths",
    "seveneighths",
    "onethird",
    "twothirds",
    "zerosuperior",
    "foursuperior",
    "fivesuperior",
    "sixsuperior",
    "sevensuperior",
    "eightsuperior",
    "ninesuperior",
    "zeroinferior",
    "oneinferior",
    "twoinferior",
    "threeinferior",
    "fourinferior",
    "fiveinferior",
    "sixinferior",
    "seveninferior",
    "eightinferior",
    "nineinferior",
    "centinferior",
    "dollarinferior",
    "periodinferior",
    "commainferior",
    "Agravesmall",
    "Aacutesmall",
    "Acircumflexsmall",
    "Atildesmall",
    "Adieresissmall",
    "Aringsmall",
    "AEsmall",
    "Ccedillasmall",
    "Egravesmall",
    "Eacutesmall",
    "Ecircumflexsmall",
    "Edieresissmall",
    "Igravesmall",
    "Iacutesmall",
    "Icircumflexsmall",
    "Idieresissmall",
    "Ethsmall",
    "Ntildesmall",
    "Ogravesmall",
    "Oacutesmall",
    "Ocircumflexsmall",
    "Otildesmall",
    "Odieresissmall",
    "OEsmall",
    "Oslashsmall",
    "Ugravesmall",
    "Uacutesmall",
    "Ucircumflexsmall",
    "Udieresissmall",
    "Yacutesmall",
    "Thornsmall",
    "Ydieresissmall",
    "001.000",
    "001.001",
    "001.002",
    "001.003",
    "Black",
    "Bold",
    "Book",
    "Light",
    "Medium",
    "Regular",
    "Roman",
    "Semibold"],
he = ["",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "space",
    "exclam",
    "quotedbl",
    "numbersign",
    "dollar",
    "percent",
    "ampersand",
    "quoteright",
    "parenleft",
    "parenright",
    "asterisk",
    "plus",
    "comma",
    "hyphen",
    "period",
    "slash",
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "colon",
    "semicolon",
    "less",
    "equal",
    "greater",
    "question",
    "at",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "path",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "bracketleft",
    "backslash",
    "bracketright",
    "asciicircum",
    "underscore",
    "quoteleft",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "boundingBox",
    "x",
    "y",
    "z",
    "braceleft",
    "bar",
    "braceright",
    "asciitilde",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "exclamdown",
    "cent",
    "sterling",
    "fraction",
    "yen",
    "florin",
    "section",
    "currency",
    "quotesingle",
    "quotedblleft",
    "guillemotleft",
    "guilsinglleft",
    "guilsinglright",
    "fi",
    "fl",
    "",
    "endash",
    "dagger",
    "daggerdbl",
    "periodcentered",
    "",
    "paragraph",
    "bullet",
    "quotesinglbase",
    "quotedblbase",
    "quotedblright",
    "guillemotright",
    "ellipsis",
    "perthousand",
    "",
    "questiondown",
    "",
    "grave",
    "acute",
    "circumflex",
    "tilde",
    "macron",
    "breve",
    "dotaccent",
    "dieresis",
    "",
    "ring",
    "cedilla",
    "",
    "hungarumlaut",
    "ogonek",
    "caron",
    "emdash",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "AE",
    "",
    "ordfeminine",
    "",
    "",
    "",
    "",
    "Lslash",
    "Oslash",
    "OE",
    "ordmasculine",
    "",
    "",
    "",
    "",
    "",
    "ae",
    "",
    "",
    "",
    "dotlessi",
    "",
    "",
    "lslash",
    "oslash",
    "oe",
    "germandbls"],
fe = ["",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "space",
    "exclamsmall",
    "Hungarumlautsmall",
    "",
    "dollaroldstyle",
    "dollarsuperior",
    "ampersandsmall",
    "Acutesmall",
    "parenleftsuperior",
    "parenrightsuperior",
    "twodotenleader",
    "onedotenleader",
    "comma",
    "hyphen",
    "period",
    "fraction",
    "zerooldstyle",
    "oneoldstyle",
    "twooldstyle",
    "threeoldstyle",
    "fouroldstyle",
    "fiveoldstyle",
    "sixoldstyle",
    "sevenoldstyle",
    "eightoldstyle",
    "nineoldstyle",
    "colon",
    "semicolon",
    "commasuperior",
    "threequartersemdash",
    "periodsuperior",
    "questionsmall",
    "",
    "asuperior",
    "bsuperior",
    "centsuperior",
    "dsuperior",
    "esuperior",
    "",
    "",
    "isuperior",
    "",
    "",
    "lsuperior",
    "msuperior",
    "nsuperior",
    "osuperior",
    "",
    "",
    "rsuperior",
    "ssuperior",
    "tsuperior",
    "",
    "ff",
    "fi",
    "fl",
    "ffi",
    "ffl",
    "parenleftinferior",
    "",
    "parenrightinferior",
    "Circumflexsmall",
    "hyphensuperior",
    "Gravesmall",
    "Asmall",
    "Bsmall",
    "Csmall",
    "Dsmall",
    "Esmall",
    "Fsmall",
    "Gsmall",
    "Hsmall",
    "Ismall",
    "Jsmall",
    "Ksmall",
    "Lsmall",
    "Msmall",
    "Nsmall",
    "Osmall",
    "Psmall",
    "Qsmall",
    "Rsmall",
    "Ssmall",
    "Tsmall",
    "Usmall",
    "Vsmall",
    "Wsmall",
    "Xsmall",
    "Ysmall",
    "Zsmall",
    "colonmonetary",
    "onefitted",
    "rupiah",
    "Tildesmall",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "exclamdownsmall",
    "centoldstyle",
    "Lslashsmall",
    "",
    "",
    "Scaronsmall",
    "Zcaronsmall",
    "Dieresissmall",
    "Brevesmall",
    "Caronsmall",
    "",
    "Dotaccentsmall",
    "",
    "",
    "Macronsmall",
    "",
    "",
    "figuredash",
    "hypheninferior",
    "",
    "",
    "Ogoneksmall",
    "Ringsmall",
    "Cedillasmall",
    "",
    "",
    "",
    "onequarter",
    "onehalf",
    "threequarters",
    "questiondownsmall",
    "oneeighth",
    "threeeighths",
    "fiveeighths",
    "seveneighths",
    "onethird",
    "twothirds",
    "",
    "",
    "zerosuperior",
    "onesuperior",
    "twosuperior",
    "threesuperior",
    "foursuperior",
    "fivesuperior",
    "sixsuperior",
    "sevensuperior",
    "eightsuperior",
    "ninesuperior",
    "zeroinferior",
    "oneinferior",
    "twoinferior",
    "threeinferior",
    "fourinferior",
    "fiveinferior",
    "sixinferior",
    "seveninferior",
    "eightinferior",
    "nineinferior",
    "centinferior",
    "dollarinferior",
    "periodinferior",
    "commainferior",
    "Agravesmall",
    "Aacutesmall",
    "Acircumflexsmall",
    "Atildesmall",
    "Adieresissmall",
    "Aringsmall",
    "AEsmall",
    "Ccedillasmall",
    "Egravesmall",
    "Eacutesmall",
    "Ecircumflexsmall",
    "Edieresissmall",
    "Igravesmall",
    "Iacutesmall",
    "Icircumflexsmall",
    "Idieresissmall",
    "Ethsmall",
    "Ntildesmall",
    "Ogravesmall",
    "Oacutesmall",
    "Ocircumflexsmall",
    "Otildesmall",
    "Odieresissmall",
    "OEsmall",
    "Oslashsmall",
    "Ugravesmall",
    "Uacutesmall",
    "Ucircumflexsmall",
    "Udieresissmall",
    "Yacutesmall",
    "Thornsmall",
    "Ydieresissmall"],
ge = [".notdef",
    ".null",
    "nonmarkingreturn",
    "space",
    "exclam",
    "quotedbl",
    "numbersign",
    "dollar",
    "percent",
    "ampersand",
    "quotesingle",
    "parenleft",
    "parenright",
    "asterisk",
    "plus",
    "comma",
    "hyphen",
    "period",
    "slash",
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "colon",
    "semicolon",
    "less",
    "equal",
    "greater",
    "question",
    "at",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "path",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "bracketleft",
    "backslash",
    "bracketright",
    "asciicircum",
    "underscore",
    "grave",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "boundingBox",
    "x",
    "y",
    "z",
    "braceleft",
    "bar",
    "braceright",
    "asciitilde",
    "Adieresis",
    "Aring",
    "Ccedilla",
    "Eacute",
    "Ntilde",
    "Odieresis",
    "Udieresis",
    "aacute",
    "agrave",
    "acircumflex",
    "adieresis",
    "atilde",
    "aring",
    "ccedilla",
    "eacute",
    "egrave",
    "ecircumflex",
    "edieresis",
    "iacute",
    "igrave",
    "icircumflex",
    "idieresis",
    "ntilde",
    "oacute",
    "ograve",
    "ocircumflex",
    "odieresis",
    "otilde",
    "uacute",
    "ugrave",
    "ucircumflex",
    "udieresis",
    "dagger",
    "degree",
    "cent",
    "sterling",
    "section",
    "bullet",
    "paragraph",
    "germandbls",
    "registered",
    "copyright",
    "trademark",
    "acute",
    "dieresis",
    "notequal",
    "AE",
    "Oslash",
    "infinity",
    "plusminus",
    "lessequal",
    "greaterequal",
    "yen",
    "mu",
    "partialdiff",
    "summation",
    "product",
    "pi",
    "integral",
    "ordfeminine",
    "ordmasculine",
    "Omega",
    "ae",
    "oslash",
    "questiondown",
    "exclamdown",
    "logicalnot",
    "radical",
    "florin",
    "approxequal",
    "Delta",
    "guillemotleft",
    "guillemotright",
    "ellipsis",
    "nonbreakingspace",
    "Agrave",
    "Atilde",
    "Otilde",
    "OE",
    "oe",
    "endash",
    "emdash",
    "quotedblleft",
    "quotedblright",
    "quoteleft",
    "quoteright",
    "divide",
    "lozenge",
    "ydieresis",
    "Ydieresis",
    "fraction",
    "currency",
    "guilsinglleft",
    "guilsinglright",
    "fi",
    "fl",
    "daggerdbl",
    "periodcentered",
    "quotesinglbase",
    "quotedblbase",
    "perthousand",
    "Acircumflex",
    "Ecircumflex",
    "Aacute",
    "Edieresis",
    "Egrave",
    "Iacute",
    "Icircumflex",
    "Idieresis",
    "Igrave",
    "Oacute",
    "Ocircumflex",
    "apple",
    "Ograve",
    "Uacute",
    "Ucircumflex",
    "Ugrave",
    "dotlessi",
    "circumflex",
    "tilde",
    "macron",
    "breve",
    "dotaccent",
    "ring",
    "cedilla",
    "hungarumlaut",
    "ogonek",
    "caron",
    "Lslash",
    "lslash",
    "Scaron",
    "scaron",
    "Zcaron",
    "zcaron",
    "brokenbar",
    "Eth",
    "eth",
    "Yacute",
    "yacute",
    "Thorn",
    "thorn",
    "minus",
    "multiply",
    "onesuperior",
    "twosuperior",
    "threesuperior",
    "onehalf",
    "onequarter",
    "threequarters",
    "franc",
    "Gbreve",
    "gbreve",
    "Idotaccent",
    "Scedilla",
    "scedilla",
    "Cacute",
    "cacute",
    "Ccaron",
    "ccaron",
    "dcroat"];

function pe(e) {

    this.font = e
}

function ye(e) {

    this.cmap = e
}

function me(e, t) {

    this.encoding = e,
    this.charset = t
}

function be(e) {

    switch (e.version) {

        case 1:
        this.names = ge.slice();
        break;
        case 2:
        this.names = new Array(e.numberOfGlyphs);
        for (var t = 0; t < e.numberOfGlyphs; t++) e.glyphNameIndex[t] < ge.length ? this.names[t] = ge[e.glyphNameIndex[t]] : this.names[t] = e.names[e.glyphNameIndex[t] - ge.length];
        break;
        case 2.5:
        this.names = new Array(e.numberOfGlyphs);
        for (var n = 0; n < e.numberOfGlyphs; n++) this.names[n] = ge[n + e.glyphNameIndex[n]];
        break;
        default:
        this.names = []
    }
}

function ve(e, t) {

    t.lowMemory ? function(e) {

        e._IndexToUnicodeMap = {
        };
    for (var t = e.tables.cmap.glyphIndexMap, n = Object.keys(t), o = 0; o < n.length; o  +=  1) {

        var r = n[o],
        a = t[r];
        void 0   == =  e._IndexToUnicodeMap[a] ? e._IndexToUnicodeMap[a] = {

            unicodes: [parseInt(r)]
        } : e._IndexToUnicodeMap[a].unicodes.push(parseInt(r))
}
}(e) : function(e) {

for (var t, n = e.tables.cmap.glyphIndexMap, o = Object.keys(n), r = 0; r < o.length; r  +=  1) {

    var a = o[r],
    i = n[a];
    (t = e.glyphs.get(i)).addUnicode(parseInt(a))
}
for (var s = 0; s < e.glyphs.length; s  +=  1) t = e.glyphs.get(s),
e.cffEncoding ? e.isCIDFont ? t.name = "gid" + s : t.name = e.cffEncoding.charset[s] : e.glyphNames.names  &&  (t.name = e.glyphNames.glyphIndexToName(s))
}(e)
}
pe.prototype.charToGlyphIndex = function(e) {

    var t = e.codePointAt(0),
    n = this.font.glyphs;
    if (n)
    for (var o = 0; o < n.length; o  +=  1)
    for (var r = n.get(o), a = 0; a < r.unicodes.length; a  +=  1)
    if (r.unicodes[a]   == =  t) return o;
    return null
},
ye.prototype.charToGlyphIndex = function(e) {

    return this.cmap.glyphIndexMap[e.codePointAt(0)]  ||  0
},
me.prototype.charToGlyphIndex = function(e) {

    var t = e.codePointAt(0),
    n = this.encoding[t];
    return this.charset.indexOf(n)
},
be.prototype.nameToGlyphIndex = function(e) {

    return this.names.indexOf(e)
},
be.prototype.glyphIndexToName = function(e) {

    return this.names[e]
};
var Te = {

    line: function(e, t, n, o, r) {

        e.beginPath(),
        e.moveTo(t, n),
        e.lineTo(o, r),
        e.stroke()
    }
};

function glyph(e) {

    this.bindConstructorValues(e)
}

function Ce(e, t, n) {

    Object.defineProperty(e, t, {

        get: function() {

            return e.path, e[n]
        },
    set: function(t) {

        e[n] = t
    },
enumerable: !0,
configurable: !0
})
}

function Ee(e, t) {

    if (this.font = e, this.glyphs = {
    }, Array.isArray(t))
for (var n = 0; n < t.length; n++) {

    var o = t[n];
    o.path.unitsPerEm = e.unitsPerEm,
    this.glyphs[n] = o
}
this.length = t  &&  t.length  ||  0
}
glyph.prototype.bindConstructorValues = function(e) {

    this.index = e.index  ||  0,
    this.name = e.name  ||  null,
    this.unicode = e.unicode  ||  void 0,
    this.unicodes = e.unicodes  ||  void 0  ! ==   e.unicode ? [e.unicode] : [],
    "xMin" in e  &&  (this.xMin = e.xMin),
    "yMin" in e  &&  (this.yMin = e.yMin),
    "xMax" in e  &&  (this.xMax = e.xMax),
    "yMax" in e  &&  (this.yMax = e.yMax),
    "advanceWidth" in e  &&  (this.advanceWidth = e.advanceWidth),
    Object.defineProperty(this, "path", function(e, t) {

        var n = t  ||  new path;
        return {

            configurable: !0,
            get: function() {

                return "function"  ==  typeof n  &&  (n = n()), n
            },
        set: function(e) {

            n = e
        }
}
}(0, e.path))
},
glyph.prototype.addUnicode = function(e) {

    0   == =  this.unicodes.length  &&  (this.unicode = e),
    this.unicodes.push(e)
},
glyph.prototype.getBoundingBox = function() {

    return this.path.getBoundingBox()
},
glyph.prototype.getPath = function(e, t, n, o, r) {

    var a,
    i;
    e = void 0  ! ==   e ? e : 0,
    t = void 0  ! ==   t ? t : 0,
    n = void 0  ! ==   n ? n : 72,
    o  ||  (o = {
    });
var s = o.xScale,
c = o.yScale;
if (o.hinting  &&  r  &&  r.hinting  &&  (i = this.path  &&  r.hinting.exec(this, n)), i) a = r.hinting.getCommands(i),
e = Math.round(e),
t = Math.round(t),
s = c = 1;
else {

    a = this.path.commands;
    var l = 1 / (this.path.unitsPerEm  ||  1e3) * n;
    void 0   == =  s  &&  (s = l),
    void 0   == =  c  &&  (c = l)
}
for (var d = new path, u = 0; u < a.length; u  +=  1) {

    var h = a[u];
    "M"   == =  h.type ? d.moveTo(e + h.x * s, t + -h.y * c) : "L"   == =  h.type ? d.lineTo(e + h.x * s, t + -h.y * c) : "Q"   == =  h.type ? d.quadraticCurveTo(e + h.x1 * s, t + -h.y1 * c, e + h.x * s, t + -h.y * c) : "C"   == =  h.type ? d.curveTo(e + h.x1 * s, t + -h.y1 * c, e + h.x2 * s, t + -h.y2 * c, e + h.x * s, t + -h.y * c) : "Z"   == =  h.type  &&  d.closePath()
}
return d
},
glyph.prototype.getContours = function() {

    if (void 0   == =  this.points) return [];
    for (var e = [], t = [], n = 0; n < this.points.length; n  +=  1) {

        var o = this.points[n];
        t.push(o),
        o.lastPointOfContour  &&  (e.push(t), t = [])
    }
return D.argument(0   == =  t.length, "There are still points left in the current contour."),
e
},
glyph.prototype.getMetrics = function() {

    for (var e = this.path.commands, t = [], n = [], o = 0; o < e.length; o  +=  1) {

        var r = e[o];
        "Z"  ! ==   r.type  &&  (t.push(r.x), n.push(r.y)),
        "Q"  ! ==   r.type  &&  "C"  ! ==   r.type  ||  (t.push(r.x1), n.push(r.y1)),
        "C"   == =  r.type  &&  (t.push(r.x2), n.push(r.y2))
    }
var a = {

    xMin: Math.min.apply(null, t),
    yMin: Math.min.apply(null, n),
    xMax: Math.max.apply(null, t),
    yMax: Math.max.apply(null, n),
    leftSideBearing: this.leftSideBearing
};
return isFinite(a.xMin)  ||  (a.xMin = 0),
isFinite(a.xMax)  ||  (a.xMax = this.advanceWidth),
isFinite(a.yMin)  ||  (a.yMin = 0),
isFinite(a.yMax)  ||  (a.yMax = 0),
a.rightSideBearing = this.advanceWidth - a.leftSideBearing - (a.xMax - a.xMin),
a
},
glyph.prototype.draw = function(e, t, n, o, r) {

    this.getPath(t, n, o, r).draw(e)
},
glyph.prototype.drawPoints = function(e, t, n, o) {

    function r(t, n, o, r) {

        e.beginPath();
        for (var a = 0; a < t.length; a  +=  1) e.moveTo(n + t[a].x * r, o + t[a].y * r),
        e.arc(n + t[a].x * r, o + t[a].y * r, 2, 0, 2 * Math.PI, !1);
        e.closePath(),
        e.fill()
    }
t = void 0  ! ==   t ? t : 0,
n = void 0  ! ==   n ? n : 0,
o = void 0  ! ==   o ? o : 24;
for (var a = 1 / this.path.unitsPerEm * o, i = [], s = [], c = this.path, l = 0; l < c.commands.length; l  +=  1) {

    var d = c.commands[l];
    void 0  ! ==   d.x  &&  i.push({

        x: d.x,
        y: -d.y
    }),
void 0  ! ==   d.x1  &&  s.push({

    x: d.x1,
    y: -d.y1
}),
void 0  ! ==   d.x2  &&  s.push({

    x: d.x2,
    y: -d.y2
})
}
e.fillStyle = "blue",
r(i, t, n, a),
e.fillStyle = "red",
r(s, t, n, a)
},
glyph.prototype.drawMetrics = function(e, t, n, o) {

    var r;
    t = void 0  ! ==   t ? t : 0,
    n = void 0  ! ==   n ? n : 0,
    o = void 0  ! ==   o ? o : 24,
    r = 1 / this.path.unitsPerEm * o,
    e.lineWidth = 1,
    e.strokeStyle = "black",
    Te.line(e, t, -1e4, t, 1e4),
    Te.line(e, -1e4, n, 1e4, n);
    var a = this.xMin  ||  0,
    i = this.yMin  ||  0,
    s = this.xMax  ||  0,
    c = this.yMax  ||  0,
    l = this.advanceWidth  ||  0;
    e.strokeStyle = "blue",
    Te.line(e, t + a * r, -1e4, t + a * r, 1e4),
    Te.line(e, t + s * r, -1e4, t + s * r, 1e4),
    Te.line(e, -1e4, n + -i * r, 1e4, n + -i * r),
    Te.line(e, -1e4, n + -c * r, 1e4, n + -c * r),
    e.strokeStyle = "green",
    Te.line(e, t + l * r, -1e4, t + l * r, 1e4)
},
Ee.prototype.get = function(e) {

    if (void 0   == =  this.glyphs[e]) {

        this.font._push(e),
        "function"  ==  typeof this.glyphs[e]  &&  (this.glyphs[e] = this.glyphs[e]());
        var t = this.glyphs[e],
        n = this.font._IndexToUnicodeMap[e];
        if (n)
        for (var o = 0; o < n.unicodes.length; o++) t.addUnicode(n.unicodes[o]);
        this.font.cffEncoding ? this.font.isCIDFont ? t.name = "gid" + e : t.name = this.font.cffEncoding.charset[e] : this.font.glyphNames.names  &&  (t.name = this.font.glyphNames.glyphIndexToName(e)),
        this.glyphs[e].advanceWidth = this.font._hmtxTableData[e].advanceWidth,
        this.glyphs[e].leftSideBearing = this.font._hmtxTableData[e].leftSideBearing
    } else "function"  ==  typeof this.glyphs[e]  &&  (this.glyphs[e] = this.glyphs[e]());
return this.glyphs[e]
},
Ee.prototype.push = function(e, t) {

    this.glyphs[e] = t,
    this.length++
};
var xe = {

    GlyphSet: Ee,
    glyphLoader: function(e, t) {

        return new glyph({

            index: t,
            font: e
        })
},
ttfGlyphLoader: function(e, t, n, o, r, a) {

    return function() {

        var i = new glyph({

            index: t,
            font: e
        });
    return i.path = function() {

        n(i, o, r);
        var t = a(e.glyphs, i);
        return t.unitsPerEm = e.unitsPerEm,
        t
    },
Ce(i, "xMin", "_xMin"),
Ce(i, "xMax", "_xMax"),
Ce(i, "yMin", "_yMin"),
Ce(i, "yMax", "_yMax"),
i
}
},
cffGlyphLoader: function(e, t, n, o) {

    return function() {

        var r = new glyph({

            index: t,
            font: e
        });
    return r.path = function() {

        var t = n(e, r, o);
        return t.unitsPerEm = e.unitsPerEm,
        t
    },
r
}
}
};

function Se(e, t) {

    if (e   == =  t) return !0;
    if (Array.isArray(e)  &&  Array.isArray(t)) {

        if (e.length  ! ==   t.length) return !1;
        for (var n = 0; n < e.length; n  +=  1)
        if (!Se(e[n], t[n])) return !1;
        return !0
    }
return !1
}

function Ie(e) {

    return e.length < 1240 ? 107 : e.length < 33900 ? 1131 : 32768
}

function Pe(e, t, n) {

    var o,
    r,
    a = [],
    i = [],
    s = _parse.getCard16(e, t);
    if (0  ! ==   s) {

        var c = _parse.getByte(e, t + 2);
        o = t + (s + 1) * c + 2;
        for (var l = t + 3, d = 0; d < s + 1; d  +=  1) a.push(_parse.getOffset(e, l, c)),
        l  +=  c;
        r = o + a[s]
    } else r = t + 2;
for (var u = 0; u < a.length - 1; u  +=  1) {

    var h = _parse.getBytes(e, o + a[u], o + a[u + 1]);
    n  &&  (h = n(h)),
    i.push(h)
}
return {

    objects: i,
    startOffset: t,
    endOffset: r
}
}

function we(e, t) {

    if (28   == =  t) return e.parseByte() << 8 | e.parseByte();
    if (29   == =  t) return e.parseByte() << 24 | e.parseByte() << 16 | e.parseByte() << 8 | e.parseByte();
    if (30   == =  t) return function(e) {

        for (var t = "", n = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "E", "E-", null, "-"];;) {

            var o = e.parseByte(),
            r = o >> 4,
            a = 15 & o;
            if (15   == =  r) break;
            if (t  +=  n[r], 15   == =  a) break;
            t  +=  n[a]
        }
    return parseFloat(t)
}(e);
if (t  >=  32  &&  t  <=  246) return t - 139;
if (t  >=  247  &&  t  <=  250) return 256 * (t - 247) + e.parseByte() + 108;
if (t  >=  251  &&  t  <=  254) return 256 * -(t - 251) - e.parseByte() - 108;
throw new Error("Invalid b0 " + t)
}

function Re(e, t, n) {

    t = void 0  ! ==   t ? t : 0;
    var o = new _parse.Parser(e, t),
    r = [],
    a = [];
    for (n = void 0  ! ==   n ? n : e.length; o.relativeOffset < n;) {

        var i = o.parseByte();
        i  <=  21 ? (12   == =  i  &&  (i = 1200 + o.parseByte()), r.push([i, a]), a = []) : a.push(we(o, i))
    }
return function(e) {

    for (var t = {
    }, n = 0; n < e.length; n  +=  1) {

    var o,
    r = e[n][0],
    a = e[n][1];
    if (o = 1   == =  a.length ? a[0] : a, t.hasOwnProperty(r)  &&  !isNaN(t[r])) throw new Error("Object " + t + " already has key " + r);
    t[r] = o
}
return t
}(r)
}

function Me(e, t) {

    return t = t  <=  390 ? ue[t] : e[t - 391]
}

function Le(e, t, n) {

    for (var o, r = {
    }, a = 0; a < t.length; a  +=  1) {

    var i = t[a];
    if (Array.isArray(i.type)) {

        var s = [];
        s.length = i.type.length;
        for (var c = 0; c < i.type.length; c++) void 0   == =  (o = void 0  ! ==   e[i.op] ? e[i.op][c] : void 0)  &&  (o = void 0  ! ==   i.value  &&  void 0  ! ==   i.value[c] ? i.value[c] : null),
        "SID"   == =  i.type[c]  &&  (o = Me(n, o)),
        s[c] = o;
        r[i.name] = s
    } else void 0   == =  (o = e[i.op])  &&  (o = void 0  ! ==   i.value ? i.value : null),
"SID"   == =  i.type  &&  (o = Me(n, o)),
r[i.name] = o
}
return r
}
var De = [{

        name: "version",
        op: 0,
        type: "SID"
    },
{

    name: "notice",
    op: 1,
    type: "SID"
},
{

    name: "copyright",
    op: 1200,
    type: "SID"
},
{

    name: "fullName",
    op: 2,
    type: "SID"
},
{

    name: "familyName",
    op: 3,
    type: "SID"
},
{

    name: "weight",
    op: 4,
    type: "SID"
},
{

    name: "isFixedPitch",
    op: 1201,
    type: "number",
    value: 0
},
{

    name: "italicAngle",
    op: 1202,
    type: "number",
    value: 0
},
{

    name: "underlinePosition",
    op: 1203,
    type: "number",
    value: -100
},
{

    name: "underlineThickness",
    op: 1204,
    type: "number",
    value: 50
},
{

    name: "paintType",
    op: 1205,
    type: "number",
    value: 0
},
{

    name: "charstringType",
    op: 1206,
    type: "number",
    value: 2
},
{

    name: "fontMatrix",
    op: 1207,
    type: ["real",
        "real",
        "real",
        "real",
        "real",
        "real"],
    value: [.001,
        0,
        0,
        .001,
        0,
        0]
},
{

    name: "uniqueId",
    op: 13,
    type: "number"
},
{

    name: "fontBBox",
    op: 5,
    type: ["number",
        "number",
        "number",
        "number"],
    value: [0,
        0,
        0,
        0]
},
{

    name: "strokeWidth",
    op: 1208,
    type: "number",
    value: 0
},
{

    name: "xuid",
    op: 14,
    type: [],
    value: null
},
{

    name: "charset",
    op: 15,
    type: "offset",
    value: 0
},
{

    name: "encoding",
    op: 16,
    type: "offset",
    value: 0
},
{

    name: "charStrings",
    op: 17,
    type: "offset",
    value: 0
},
{

    name: "private",
    op: 18,
    type: ["number",
        "offset"],
    value: [0,
        0]
},
{

    name: "ros",
    op: 1230,
    type: ["SID",
        "SID",
        "number"]
},
{

    name: "cidFontVersion",
    op: 1231,
    type: "number",
    value: 0
},
{

    name: "cidFontRevision",
    op: 1232,
    type: "number",
    value: 0
},
{

    name: "cidFontType",
    op: 1233,
    type: "number",
    value: 0
},
{

    name: "cidCount",
    op: 1234,
    type: "number",
    value: 8720
},
{

    name: "uidBase",
    op: 1235,
    type: "number"
},
{

    name: "fdArray",
    op: 1236,
    type: "offset"
},
{

    name: "fdSelect",
    op: 1237,
    type: "offset"
},
{

    name: "fontName",
    op: 1238,
    type: "SID"
}],
Oe = [{

        name: "subrs",
        op: 19,
        type: "offset",
        value: 0
    },
{

    name: "defaultWidthX",
    op: 20,
    type: "number",
    value: 0
},
{

    name: "nominalWidthX",
    op: 21,
    type: "number",
    value: 0
}];

function Ae(e, t) {

    return Le(Re(e, 0, e.byteLength), De, t)
}

function Be(e, t, n, o) {

    return Le(Re(e, t, n), Oe, o)
}

function Fe(e, t, n, o) {

    for (var r = [], a = 0; a < n.length; a  +=  1) {

        var i = Ae(new DataView(new Uint8Array(n[a]).buffer), o);
        i._subrs = [],
        i._subrsBias = 0,
        i._defaultWidthX = 0,
        i._nominalWidthX = 0;
        var s = i.private[0],
        c = i.private[1];
        if (0  ! ==   s  &&  0  ! ==   c) {

            var l = Be(e, c + t, s, o);
            if (i._defaultWidthX = l.defaultWidthX, i._nominalWidthX = l.nominalWidthX, 0  ! ==   l.subrs) {

                var d = Pe(e, c + l.subrs + t);
                i._subrs = d.objects,
                i._subrsBias = Ie(i._subrs)
            }
        i._privateDict = l
    }
r.push(i)
}
return r
}

function ke(e, t, n) {

    var o,
    r,
    a,
    i,
    s,
    c,
    l,
    d,
    u = new path,
    h = [],
    f = 0,
    g = !1,
    p = !1,
    y = 0,
    m = 0;
    if (e.isCIDFont) {

        var b = e.tables.cff.topDict._fdSelect[t.index],
        v = e.tables.cff.topDict._fdArray[b];
        s = v._subrs,
        c = v._subrsBias,
        l = v._defaultWidthX,
        d = v._nominalWidthX
    } else s = e.tables.cff.topDict._subrs,
c = e.tables.cff.topDict._subrsBias,
l = e.tables.cff.topDict._defaultWidthX,
d = e.tables.cff.topDict._nominalWidthX;
var T = l;

function _(e, t) {

    p  &&  u.closePath(),
    u.moveTo(e, t),
    p = !0
}

function C() {

    h.length % 2  !=  0  &&  !g  &&  (T = h.shift() + d),
    f  +=  h.length >> 1,
    h.length = 0,
    g = !0
}
return function n(l) {

    for (var b, v, E, x, S, I, P, boundingBox, path, M, L, D, O = 0; O < l.length;) {

        var A = l[O];
        switch (O  +=  1, A) {

            case 1:
            case 3:
            case 18:
            case 23:
            C();
            break;
            case 4:
            h.length > 1  &&  !g  &&  (T = h.shift() + d, g = !0),
            m  +=  h.pop(),
            _(y, m);
            break;
            case 5:
            for (; h.length > 0;) y  +=  h.shift(),
            m  +=  h.shift(),
            u.lineTo(y, m);
            break;
            case 6:
            for (; h.length > 0  &&  (y  +=  h.shift(), u.lineTo(y, m), 0  ! ==   h.length);) m  +=  h.shift(),
            u.lineTo(y, m);
            break;
            case 7:
            for (; h.length > 0  &&  (m  +=  h.shift(), u.lineTo(y, m), 0  ! ==   h.length);) y  +=  h.shift(),
            u.lineTo(y, m);
            break;
            case 8:
            for (; h.length > 0;) o = y + h.shift(),
            r = m + h.shift(),
            a = o + h.shift(),
            i = r + h.shift(),
            y = a + h.shift(),
            m = i + h.shift(),
            u.curveTo(o, r, a, i, y, m);
            break;
            case 10:
            S = h.pop() + c,
            (I = s[S])  &&  n(I);
            break;
            case 11:
            return;
            case 12:
            switch (A = l[O], O  +=  1, A) {

                case 35:
                o = y + h.shift(),
                r = m + h.shift(),
                a = o + h.shift(),
                i = r + h.shift(),
                P = a + h.shift(),
                boundingBox = i + h.shift(),
                path = P + h.shift(),
                M = boundingBox + h.shift(),
                L = path + h.shift(),
                D = M + h.shift(),
                y = L + h.shift(),
                m = D + h.shift(),
                h.shift(),
                u.curveTo(o, r, a, i, P, boundingBox),
                u.curveTo(path, M, L, D, y, m);
                break;
                case 34:
                o = y + h.shift(),
                r = m,
                a = o + h.shift(),
                i = r + h.shift(),
                P = a + h.shift(),
                boundingBox = i,
                path = P + h.shift(),
                M = i,
                L = path + h.shift(),
                D = m,
                y = L + h.shift(),
                u.curveTo(o, r, a, i, P, boundingBox),
                u.curveTo(path, M, L, D, y, m);
                break;
                case 36:
                o = y + h.shift(),
                r = m + h.shift(),
                a = o + h.shift(),
                i = r + h.shift(),
                P = a + h.shift(),
                boundingBox = i,
                path = P + h.shift(),
                M = i,
                L = path + h.shift(),
                D = M + h.shift(),
                y = L + h.shift(),
                u.curveTo(o, r, a, i, P, boundingBox),
                u.curveTo(path, M, L, D, y, m);
                break;
                case 37:
                o = y + h.shift(),
                r = m + h.shift(),
                a = o + h.shift(),
                i = r + h.shift(),
                P = a + h.shift(),
                boundingBox = i + h.shift(),
                path = P + h.shift(),
                M = boundingBox + h.shift(),
                L = path + h.shift(),
                D = M + h.shift(),
                Math.abs(L - y) > Math.abs(D - m) ? y = L + h.shift() : m = D + h.shift(),
                u.curveTo(o, r, a, i, P, boundingBox),
                u.curveTo(path, M, L, D, y, m);
                break;
                default:
                t.index,
                h.length = 0
            }
        break;
        case 14:
        h.length > 0  &&  !g  &&  (T = h.shift() + d, g = !0),
        p  &&  (u.closePath(), p = !1);
        break;
        case 19:
        case 20:
        C(),
        O  +=  f + 7 >> 3;
        break;
        case 21:
        h.length > 2  &&  !g  &&  (T = h.shift() + d, g = !0),
        m  +=  h.pop(),
        _(y  +=  h.pop(), m);
        break;
        case 22:
        h.length > 1  &&  !g  &&  (T = h.shift() + d, g = !0),
        _(y  +=  h.pop(), m);
        break;
        case 24:
        for (; h.length > 2;) o = y + h.shift(),
        r = m + h.shift(),
        a = o + h.shift(),
        i = r + h.shift(),
        y = a + h.shift(),
        m = i + h.shift(),
        u.curveTo(o, r, a, i, y, m);
        y  +=  h.shift(),
        m  +=  h.shift(),
        u.lineTo(y, m);
        break;
        case 25:
        for (; h.length > 6;) y  +=  h.shift(),
        m  +=  h.shift(),
        u.lineTo(y, m);
        o = y + h.shift(),
        r = m + h.shift(),
        a = o + h.shift(),
        i = r + h.shift(),
        y = a + h.shift(),
        m = i + h.shift(),
        u.curveTo(o, r, a, i, y, m);
        break;
        case 26:
        for (h.length % 2  &&  (y  +=  h.shift()); h.length > 0;) o = y,
        r = m + h.shift(),
        a = o + h.shift(),
        i = r + h.shift(),
        y = a,
        m = i + h.shift(),
        u.curveTo(o, r, a, i, y, m);
        break;
        case 27:
        for (h.length % 2  &&  (m  +=  h.shift()); h.length > 0;) o = y + h.shift(),
        r = m,
        a = o + h.shift(),
        i = r + h.shift(),
        y = a + h.shift(),
        m = i,
        u.curveTo(o, r, a, i, y, m);
        break;
        case 28:
        b = l[O],
        v = l[O + 1],
        h.push((b << 24 | v << 16) >> 16),
        O  +=  2;
        break;
        case 29:
        S = h.pop() + e.gsubrsBias,
        (I = e.gsubrs[S])  &&  n(I);
        break;
        case 30:
        for (; h.length > 0  &&  (o = y, r = m + h.shift(), a = o + h.shift(), i = r + h.shift(), y = a + h.shift(), m = i + (1   == =  h.length ? h.shift() : 0), u.curveTo(o, r, a, i, y, m), 0  ! ==   h.length);) o = y + h.shift(),
        r = m,
        a = o + h.shift(),
        i = r + h.shift(),
        m = i + h.shift(),
        y = a + (1   == =  h.length ? h.shift() : 0),
        u.curveTo(o, r, a, i, y, m);
        break;
        case 31:
        for (; h.length > 0  &&  (o = y + h.shift(), r = m, a = o + h.shift(), i = r + h.shift(), m = i + h.shift(), y = a + (1   == =  h.length ? h.shift() : 0), u.curveTo(o, r, a, i, y, m), 0  ! ==   h.length);) o = y,
        r = m + h.shift(),
        a = o + h.shift(),
        i = r + h.shift(),
        y = a + h.shift(),
        m = i + (1   == =  h.length ? h.shift() : 0),
        u.curveTo(o, r, a, i, y, m);
        break;
        default:
        A < 32 ? t.index : A < 247 ? h.push(A - 139) : A < 251 ? (b = l[O], O  +=  1, h.push(256 * (A - 247) + b + 108)) : A < 255 ? (b = l[O], O  +=  1, h.push(256 * -(A - 251) - b - 108)) : (b = l[O], v = l[O + 1], E = l[O + 2], x = l[O + 3], O  +=  4, h.push((b << 24 | v << 16 | E << 8 | x) / 65536))
    }
}
}(n),
t.advanceWidth = T,
u
}

function Ne(e, t) {

    var n,
    o = ue.indexOf(e);
    return o  >=  0  &&  (n = o),
    (o = t.indexOf(e))  >=  0 ? n = o + ue.length : (n = ue.length + t.length, t.push(e)),
    n
}

function Ge(e, t, n) {

    for (var o = {
    }, r = 0; r < e.length; r  +=  1) {

    var a = e[r],
    i = t[a.name];
    void 0   == =  i  ||  Se(i, a.value)  ||  ("SID"   == =  a.type  &&  (i = Ne(i, n)), o[a.op] = {

        name: a.name,
        type: a.type,
        value: i
    })
}
return o
}

function Ue(e, t) {

    var n = new ee.Record("Top DICT", [{

            name: "dict",
            type: "DICT",
            value: {
            }
    }]);
return n.dict = Ge(De, e, t),
n
}

function ze(e) {

    var t = new ee.Record("Top DICT INDEX", [{

            name: "topDicts",
            type: "INDEX",
            value: []
        }]);
return t.topDicts = [{

        name: "topDict_0",
        type: "TABLE",
        value: e
    }],
t
}

function Ve(e) {

    var t = [],
    n = e.path;
    t.push({

        name: "width",
        type: "NUMBER",
        value: e.advanceWidth
    });
for (var o = 0, r = 0, a = 0; a < n.commands.length; a  +=  1) {

    var i = void 0,
    s = void 0,
    c = n.commands[a];
    if ("Q"   == =  c.type) {

        var l = 1 / 3,
        d = 2 / 3;
        c = {

            type: "C",
            x: c.x,
            y: c.y,
            x1: Math.round(l * o + d * c.x1),
            y1: Math.round(l * r + d * c.y1),
            x2: Math.round(l * c.x + d * c.x1),
            y2: Math.round(l * c.y + d * c.y1)
        }
}
if ("M"   == =  c.type) i = Math.round(c.x - o),
s = Math.round(c.y - r),
t.push({

    name: "dx",
    type: "NUMBER",
    value: i
}),
t.push({

    name: "dy",
    type: "NUMBER",
    value: s
}),
t.push({

    name: "rmoveto",
    type: "OP",
    value: 21
}),
o = Math.round(c.x),
r = Math.round(c.y);
else if ("L"   == =  c.type) i = Math.round(c.x - o),
s = Math.round(c.y - r),
t.push({

    name: "dx",
    type: "NUMBER",
    value: i
}),
t.push({

    name: "dy",
    type: "NUMBER",
    value: s
}),
t.push({

    name: "rlineto",
    type: "OP",
    value: 5
}),
o = Math.round(c.x),
r = Math.round(c.y);
else if ("C"   == =  c.type) {

    var u = Math.round(c.x1 - o),
    h = Math.round(c.y1 - r),
    f = Math.round(c.x2 - c.x1),
    g = Math.round(c.y2 - c.y1);
    i = Math.round(c.x - c.x2),
    s = Math.round(c.y - c.y2),
    t.push({

        name: "dx1",
        type: "NUMBER",
        value: u
    }),
t.push({

    name: "dy1",
    type: "NUMBER",
    value: h
}),
t.push({

    name: "dx2",
    type: "NUMBER",
    value: f
}),
t.push({

    name: "dy2",
    type: "NUMBER",
    value: g
}),
t.push({

    name: "dx",
    type: "NUMBER",
    value: i
}),
t.push({

    name: "dy",
    type: "NUMBER",
    value: s
}),
t.push({

    name: "rrcurveto",
    type: "OP",
    value: 8
}),
o = Math.round(c.x),
r = Math.round(c.y)
}
}
return t.push({

    name: "endchar",
    type: "OP",
    value: 14
}),
t
}
var Ye = {

    parse: function(e, t, n, o) {

        n.tables.cff = {
        };
    var r = function(e, t) {

        var n = {
        };
    return n.formatMajor = _parse.getCard8(e, t),
    n.formatMinor = _parse.getCard8(e, t + 1),
    n.size = _parse.getCard8(e, t + 2),
    n.offsetSize = _parse.getCard8(e, t + 3),
    n.startOffset = t,
    n.endOffset = t + 4,
    n
}(e, t),
a = Pe(e, r.endOffset, _parse.bytesToString),
i = Pe(e, a.endOffset),
s = Pe(e, i.endOffset, _parse.bytesToString),
c = Pe(e, s.endOffset);
n.gsubrs = c.objects,
n.gsubrsBias = Ie(n.gsubrs);
var l = Fe(e, t, i.objects, s.objects);
if (1  ! ==   l.length) throw new Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = " + l.length);
var d = l[0];
if (n.tables.cff.topDict = d, d._privateDict  &&  (n.defaultWidthX = d._privateDict.defaultWidthX, n.nominalWidthX = d._privateDict.nominalWidthX), void 0  ! ==   d.ros[0]  &&  void 0  ! ==   d.ros[1]  &&  (n.isCIDFont = !0), n.isCIDFont) {

    var u = d.fdArray,
    h = d.fdSelect;
    if (0   == =  u  ||  0   == =  h) throw new Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");
    var f = Pe(e, u  +=  t),
    g = Fe(e, t, f.objects, s.objects);
    d._fdArray = g,
    h  +=  t,
    d._fdSelect = function(e, t, n, o) {

        var r,
        a = [],
        i = new _parse.Parser(e, t),
        s = i.parseCard8();
        if (0   == =  s)
        for (var c = 0; c < n; c++) {

            if ((r = i.parseCard8())  >=  o) throw new Error("CFF table CID Font FDSelect has bad FD index value " + r + " (FD count " + o + ")");
            a.push(r)
        } else {

        if (3  ! ==   s) throw new Error("CFF Table CID Font FDSelect table has unsupported format " + s);
        var l,
        d = i.parseCard16(),
        u = i.parseCard16();
        if (0  ! ==   u) throw new Error("CFF Table CID Font FDSelect format 3 range has bad initial GID " + u);
        for (var h = 0; h < d; h++) {

            if (r = i.parseCard8(), l = i.parseCard16(), r  >=  o) throw new Error("CFF table CID Font FDSelect has bad FD index value " + r + " (FD count " + o + ")");
            if (l > n) throw new Error("CFF Table CID Font FDSelect format 3 range has bad GID " + l);
            for (; u < l; u++) a.push(r);
            u = l
        }
    if (l  ! ==   n) throw new Error("CFF Table CID Font FDSelect format 3 range has bad final GID " + l)
}
return a
}(e, h, n.numGlyphs, g.length)
}
var p,
y = t + d.private[1],
m = Be(e, y, d.private[0], s.objects);
if (n.defaultWidthX = m.defaultWidthX, n.nominalWidthX = m.nominalWidthX, 0  ! ==   m.subrs) {

    var b = y + m.subrs,
    v = Pe(e, b);
    n.subrs = v.objects,
    n.subrsBias = Ie(n.subrs)
} else n.subrs = [],
n.subrsBias = 0;
o.lowMemory ? (p = function(e, t) {

    var n, o, r = [],
    a = _parse.getCard16(e, t);
    if (0  ! ==   a) {

        var i = _parse.getByte(e, t + 2);
        n = t + (a + 1) * i + 2;
        for (var s = t + 3, c = 0; c < a + 1; c  +=  1) r.push(_parse.getOffset(e, s, i)), s  +=  i;
        o = n + r[a]
    } else o = t + 2;
return {

    offsets: r,
    startOffset: t,
    endOffset: o
}
}(e, t + d.charStrings), n.nGlyphs = p.offsets.length) : (p = Pe(e, t + d.charStrings), n.nGlyphs = p.objects.length);
var T = function(e, t, n, o) {

    var r,
    a,
    i = new _parse.Parser(e, t);
    n  -=  1;
    var s = [".notdef"],
    c = i.parseCard8();
    if (0   == =  c)
    for (var l = 0; l < n; l  +=  1) r = i.parseSID(),
    s.push(Me(o, r));
    else if (1   == =  c)
    for (; s.length  <=  n;) {

        r = i.parseSID(),
        a = i.parseCard8();
        for (var d = 0; d  <=  a; d  +=  1) s.push(Me(o, r)),
        r  +=  1
    } else {

    if (2  ! ==   c) throw new Error("Unknown charset format " + c);
    for (; s.length  <=  n;) {

        r = i.parseSID(),
        a = i.parseCard16();
        for (var u = 0; u  <=  a; u  +=  1) s.push(Me(o, r)),
        r  +=  1
    }
}
return s
}(e, t + d.charset, n.nGlyphs, s.objects);
if (0   == =  d.encoding ? n.cffEncoding = new me(he, T) : 1   == =  d.encoding ? n.cffEncoding = new me(fe, T) : n.cffEncoding = function(e, t, n) {

    var o, r = {
    },
a = new _parse.Parser(e, t),
i = a.parseCard8();
if (0   == =  i)
for (var s = a.parseCard8(), c = 0; c < s; c  +=  1) r[o = a.parseCard8()] = c;
else {

    if (1  ! ==   i) throw new Error("Unknown encoding format " + i);
    var l = a.parseCard8();
    o = 1;
    for (var d = 0; d < l; d  +=  1)
    for (var u = a.parseCard8(), h = a.parseCard8(), f = u;
    f  <=  u + h;
    f  +=  1) r[f] = o, o  +=  1
}
return new me(r, n)
}(e, t + d.encoding, T), n.encoding = n.encoding  ||  n.cffEncoding, n.glyphs = new xe.GlyphSet(n), o.lowMemory) n._push = function(o) {

var r = function(e, t, n, o, r) {

    var a = _parse.getCard16(n, o),
    i = 0;
    0  ! ==   a  &&  (i = o + (a + 1) * _parse.getByte(n, o + 2) + 2);
    var s = _parse.getBytes(n, i + t[e], i + t[e + 1]);
    return r  &&  (s = r(s)),
    s
}(o, p.offsets, e, t + d.charStrings);
n.glyphs.push(o, xe.cffGlyphLoader(n, o, ke, r))
};
else
for (var _ = 0; _ < n.nGlyphs; _  +=  1) {

    var C = p.objects[_];
    n.glyphs.push(_, xe.cffGlyphLoader(n, _, ke, C))
}
},
make: function(e, t) {

    for (var n, o = new ee.Table("CFF ", [{

            name: "header",
            type: "RECORD"
        }, {

        name: "nameIndex",
        type: "RECORD"
    }, {

    name: "topDictIndex",
    type: "RECORD"
}, {

name: "stringIndex",
type: "RECORD"
}, {

name: "globalSubrIndex",
type: "RECORD"
}, {

name: "charsets",
type: "RECORD"
}, {

name: "charStringsIndex",
type: "RECORD"
}, {

name: "privateDict",
type: "RECORD"
}]), r = 1 / t.unitsPerEm, a = {

version: t.version,
fullName: t.fullName,
familyName: t.familyName,
weight: t.weightName,
fontBBox: t.fontBBox  ||  [0, 0, 0, 0],
fontMatrix: [r, 0, 0, r, 0, 0],
charset: 999,
encoding: 0,
charStrings: 999,
private: [0, 999]
}, i = [], s = 1; s < e.length; s  +=  1) n = e.get(s),
i.push(n.name);
var c = [];
o.header = new ee.Record("Header", [{

        name: "major",
        type: "Card8",
        value: 1
    }, {

    name: "minor",
    type: "Card8",
    value: 0
}, {

name: "hdrSize",
type: "Card8",
value: 4
}, {

name: "major",
type: "Card8",
value: 1
}]),
o.nameIndex = function(e) {

    var t = new ee.Record("Name INDEX", [{

            name: "names",
            type: "INDEX",
            value: []
        }]);
t.names = [];
for (var n = 0; n < e.length; n  +=  1) t.names.push({

    name: "name_" + n,
    type: "NAME",
    value: e[n]
});
return t
}([t.postScriptName]);
var l = Ue(a, c);
o.topDictIndex = ze(l),
o.globalSubrIndex = new ee.Record("Global Subr INDEX", [{

        name: "subrs",
        type: "INDEX",
        value: []
    }]),
o.charsets = function(e, t) {

    for (var n = new ee.Record("Charsets", [{

            name: "format",
            type: "Card8",
            value: 0
        }]), o = 0; o < e.length; o  +=  1) {

    var r = Ne(e[o], t);
    n.fields.push({

        name: "glyph_" + o,
        type: "SID",
        value: r
    })
}
return n
}(i, c),
o.charStringsIndex = function(e) {

    for (var t = new ee.Record("CharStrings INDEX", [{

            name: "charStrings",
            type: "INDEX",
            value: []
        }]), n = 0; n < e.length; n  +=  1) {

    var o = e.get(n),
    r = Ve(o);
    t.charStrings.push({

        name: o.name,
        type: "CHARSTRING",
        value: r
    })
}
return t
}(e),
o.privateDict = function(e, t) {

    var n = new ee.Record("Private DICT", [{

            name: "dict",
            type: "DICT",
            value: {
            }
    }]);
return n.dict = Ge(Oe, e, t),
n
}({
}, c),
o.stringIndex = function(e) {

    var t = new ee.Record("String INDEX", [{

            name: "strings",
            type: "INDEX",
            value: []
        }]);
t.strings = [];
for (var n = 0; n < e.length; n  +=  1) t.strings.push({

    name: "string_" + n,
    type: "STRING",
    value: e[n]
});
return t
}(c);
var d = o.header.sizeOf() + o.nameIndex.sizeOf() + o.topDictIndex.sizeOf() + o.stringIndex.sizeOf() + o.globalSubrIndex.sizeOf();
return a.charset = d,
a.encoding = 0,
a.charStrings = a.charset + o.charsets.sizeOf(),
a.private[1] = a.charStrings + o.charStringsIndex.sizeOf(),
l = Ue(a, c),
o.topDictIndex = ze(l),
o
}
};
var je = {

    parse: function(e, t) {

        var n = {
        },
    o = new _parse.Parser(e, t);
    return n.version = o.parseVersion(),
    n.fontRevision = Math.round(1e3 * o.parseFixed()) / 1e3,
    n.checkSumAdjustment = o.parseULong(),
    n.magicNumber = o.parseULong(),
    D.argument(1594834165   == =  n.magicNumber, "Font header has wrong magic number."),
    n.flags = o.parseUShort(),
    n.unitsPerEm = o.parseUShort(),
    n.created = o.parseLongDateTime(),
    n.modified = o.parseLongDateTime(),
    n.xMin = o.parseShort(),
    n.yMin = o.parseShort(),
    n.xMax = o.parseShort(),
    n.yMax = o.parseShort(),
    n.macStyle = o.parseUShort(),
    n.lowestRecPPEM = o.parseUShort(),
    n.fontDirectionHint = o.parseShort(),
    n.indexToLocFormat = o.parseShort(),
    n.glyphDataFormat = o.parseShort(),
    n
},
make: function(e) {

    var t = Math.round((new Date).getTime() / 1e3) + 2082844800,
    n = t;
    return e.createdTimestamp  &&  (n = e.createdTimestamp + 2082844800),
    new ee.Table("head", [{

            name: "version",
            type: "FIXED",
            value: 65536
        }, {

        name: "fontRevision",
        type: "FIXED",
        value: 65536
    }, {

    name: "checkSumAdjustment",
    type: "ULONG",
    value: 0
}, {

name: "magicNumber",
type: "ULONG",
value: 1594834165
}, {

name: "flags",
type: "USHORT",
value: 0
}, {

name: "unitsPerEm",
type: "USHORT",
value: 1e3
}, {

name: "created",
type: "LONGDATETIME",
value: n
}, {

name: "modified",
type: "LONGDATETIME",
value: t
}, {

name: "xMin",
type: "SHORT",
value: 0
}, {

name: "yMin",
type: "SHORT",
value: 0
}, {

name: "xMax",
type: "SHORT",
value: 0
}, {

name: "yMax",
type: "SHORT",
value: 0
}, {

name: "macStyle",
type: "USHORT",
value: 0
}, {

name: "lowestRecPPEM",
type: "USHORT",
value: 0
}, {

name: "fontDirectionHint",
type: "SHORT",
value: 2
}, {

name: "indexToLocFormat",
type: "SHORT",
value: 0
}, {

name: "glyphDataFormat",
type: "SHORT",
value: 0
}], e)
}
};
var Xe = {

    parse: function(e, t) {

        var n = {
        },
    o = new _parse.Parser(e, t);
    return n.version = o.parseVersion(),
    n.ascender = o.parseShort(),
    n.descender = o.parseShort(),
    n.lineGap = o.parseShort(),
    n.advanceWidthMax = o.parseUShort(),
    n.minLeftSideBearing = o.parseShort(),
    n.minRightSideBearing = o.parseShort(),
    n.xMaxExtent = o.parseShort(),
    n.caretSlopeRise = o.parseShort(),
    n.caretSlopeRun = o.parseShort(),
    n.caretOffset = o.parseShort(),
    o.relativeOffset  +=  8,
    n.metricDataFormat = o.parseShort(),
    n.numberOfHMetrics = o.parseUShort(),
    n
},
make: function(e) {

    return new ee.Table("hhea", [{

            name: "version",
            type: "FIXED",
            value: 65536
        }, {

        name: "ascender",
        type: "FWORD",
        value: 0
    }, {

    name: "descender",
    type: "FWORD",
    value: 0
}, {

name: "lineGap",
type: "FWORD",
value: 0
}, {

name: "advanceWidthMax",
type: "UFWORD",
value: 0
}, {

name: "minLeftSideBearing",
type: "FWORD",
value: 0
}, {

name: "minRightSideBearing",
type: "FWORD",
value: 0
}, {

name: "xMaxExtent",
type: "FWORD",
value: 0
}, {

name: "caretSlopeRise",
type: "SHORT",
value: 1
}, {

name: "caretSlopeRun",
type: "SHORT",
value: 0
}, {

name: "caretOffset",
type: "SHORT",
value: 0
}, {

name: "reserved1",
type: "SHORT",
value: 0
}, {

name: "reserved2",
type: "SHORT",
value: 0
}, {

name: "reserved3",
type: "SHORT",
value: 0
}, {

name: "reserved4",
type: "SHORT",
value: 0
}, {

name: "metricDataFormat",
type: "SHORT",
value: 0
}, {

name: "numberOfHMetrics",
type: "USHORT",
value: 0
}], e)
}
};
var He = {

    parse: function(e, t, n, o, r, a, i) {

        i.lowMemory ? function(e, t, n, o, r) {

            var a,
            i;
            e._hmtxTableData = {
            };
        for (var s = new _parse.Parser(t, n), c = 0; c < r; c  +=  1) c < o  &&  (a = s.parseUShort(), i = s.parseShort()),
        e._hmtxTableData[c] = {

            advanceWidth: a,
            leftSideBearing: i
        }
}(e, t, n, o, r) : function(e, t, n, o, r) {

for (var a, i, s = new _parse.Parser(e, t), c = 0; c < o; c  +=  1) {

    c < n  &&  (a = s.parseUShort(), i = s.parseShort());
    var l = r.get(c);
    l.advanceWidth = a,
    l.leftSideBearing = i
}
}(t, n, o, r, a)
},
make: function(e) {

    for (var t = new ee.Table("hmtx", []), n = 0; n < e.length; n  +=  1) {

        var o = e.get(n),
        r = o.advanceWidth  ||  0,
        a = o.leftSideBearing  ||  0;
        t.fields.push({

            name: "advanceWidth_" + n,
            type: "USHORT",
            value: r
        }),
    t.fields.push({

        name: "leftSideBearing_" + n,
        type: "SHORT",
        value: a
    })
}
return t
}
};
var We = {

    make: function(e) {

        for (var t = new ee.Table("ltag", [{

                name: "version",
                type: "ULONG",
                value: 1
            }, {

            name: "flags",
            type: "ULONG",
            value: 0
        }, {

        name: "numTags",
        type: "ULONG",
        value: e.length
    }]), n = "", o = 12 + 4 * e.length, r = 0; r < e.length; ++r) {

var a = n.indexOf(e[r]);
a < 0  &&  (a = n.length, n  +=  e[r]),
t.fields.push({

    name: "offset " + r,
    type: "USHORT",
    value: o + a
}),
t.fields.push({

    name: "length " + r,
    type: "USHORT",
    value: e[r].length
})
}
return t.fields.push({

    name: "stringPool",
    type: "CHARARRAY",
    value: n
}),
t
},
parse: function(e, t) {

    var n = new _parse.Parser(e, t),
    o = n.parseULong();
    D.argument(1   == =  o, "Unsupported ltag table version."),
    n.skip("uLong", 1);
    for (var r = n.parseULong(), a = [], i = 0; i < r; i++) {

        for (var s = "", c = t + n.parseUShort(), l = n.parseUShort(), d = c; d < c + l; ++d) s  +=  String.fromCharCode(e.getInt8(d));
        a.push(s)
    }
return a
}
};
var Ze = {

    parse: function(e, t) {

        var n = {
        },
    o = new _parse.Parser(e, t);
    return n.version = o.parseVersion(),
    n.numGlyphs = o.parseUShort(),
    1   == =  n.version  &&  (n.maxPoints = o.parseUShort(), n.maxContours = o.parseUShort(), n.maxCompositePoints = o.parseUShort(), n.maxCompositeContours = o.parseUShort(), n.maxZones = o.parseUShort(), n.maxTwilightPoints = o.parseUShort(), n.maxStorage = o.parseUShort(), n.maxFunctionDefs = o.parseUShort(), n.maxInstructionDefs = o.parseUShort(), n.maxStackElements = o.parseUShort(), n.maxSizeOfInstructions = o.parseUShort(), n.maxComponentElements = o.parseUShort(), n.maxComponentDepth = o.parseUShort()),
    n
},
make: function(e) {

    return new ee.Table("maxp", [{

            name: "version",
            type: "FIXED",
            value: 20480
        }, {

        name: "numGlyphs",
        type: "USHORT",
        value: e
    }])
}
},
Ke = ["copyright",
    "fontFamily",
    "fontSubfamily",
    "uniqueID",
    "fullName",
    "version",
    "postScriptName",
    "trademark",
    "manufacturer",
    "designer",
    "description",
    "manufacturerURL",
    "designerURL",
    "license",
    "licenseURL",
    "reserved",
    "preferredFamily",
    "preferredSubfamily",
    "compatibleFullName",
    "sampleText",
    "postScriptFindFontName",
    "wwsFamily",
    "wwsSubfamily"],
qe = {

    0: "en",
    1: "fr",
    2: "de",
    3: "it",
    4: "nl",
    5: "sv",
    6: "es",
    7: "da",
    8: "pt",
    9: "no",
    10: "he",
    11: "ja",
    12: "ar",
    13: "fi",
    14: "el",
    15: "is",
    16: "mt",
    17: "tr",
    18: "hr",
    19: "zh-Hant",
    20: "ur",
    21: "hi",
    22: "th",
    23: "ko",
    24: "lt",
    25: "pl",
    26: "hu",
    27: "es",
    28: "lv",
    29: "se",
    30: "fo",
    31: "fa",
    32: "ru",
    33: "zh",
    34: "nl-BE",
    35: "ga",
    36: "sq",
    37: "ro",
    38: "cz",
    39: "sk",
    40: "si",
    41: "yi",
    42: "sr",
    43: "mk",
    44: "bg",
    45: "uk",
    46: "be",
    47: "uz",
    48: "kk",
    49: "az-Cyrl",
    50: "az-Arab",
    51: "hy",
    52: "ka",
    53: "mo",
    54: "ky",
    55: "tg",
    56: "tk",
    57: "mn-CN",
    58: "mn",
    59: "ps",
    60: "ks",
    61: "ku",
    62: "sd",
    63: "bo",
    64: "ne",
    65: "sa",
    66: "mr",
    67: "bn",
    68: "as",
    69: "gu",
    70: "pa",
    71: "or",
    72: "ml",
    73: "kn",
    74: "ta",
    75: "te",
    76: "si",
    77: "my",
    78: "km",
    79: "lo",
    80: "vi",
    81: "id",
    82: "tl",
    83: "ms",
    84: "ms-Arab",
    85: "am",
    86: "ti",
    87: "om",
    88: "so",
    89: "sw",
    90: "rw",
    91: "rn",
    92: "ny",
    93: "mg",
    94: "eo",
    128: "cy",
    129: "eu",
    130: "ca",
    131: "la",
    132: "qu",
    133: "gn",
    134: "ay",
    135: "tt",
    136: "ug",
    137: "dz",
    138: "jv",
    139: "su",
    140: "gl",
    141: "af",
    142: "br",
    143: "iu",
    144: "gd",
    145: "gv",
    146: "ga",
    147: "to",
    148: "el-polyton",
    149: "kl",
    150: "az",
    151: "nn"
},
Je = {

    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
    10: 5,
    11: 1,
    12: 4,
    13: 0,
    14: 6,
    15: 0,
    16: 0,
    17: 0,
    18: 0,
    19: 2,
    20: 4,
    21: 9,
    22: 21,
    23: 3,
    24: 29,
    25: 29,
    26: 29,
    27: 29,
    28: 29,
    29: 0,
    30: 0,
    31: 4,
    32: 7,
    33: 25,
    34: 0,
    35: 0,
    36: 0,
    37: 0,
    38: 29,
    39: 29,
    40: 0,
    41: 5,
    42: 7,
    43: 7,
    44: 7,
    45: 7,
    46: 7,
    47: 7,
    48: 7,
    49: 7,
    50: 4,
    51: 24,
    52: 23,
    53: 7,
    54: 7,
    55: 7,
    56: 7,
    57: 27,
    58: 7,
    59: 4,
    60: 4,
    61: 4,
    62: 4,
    63: 26,
    64: 9,
    65: 9,
    66: 9,
    67: 13,
    68: 13,
    69: 11,
    70: 10,
    71: 12,
    72: 17,
    73: 16,
    74: 14,
    75: 15,
    76: 18,
    77: 19,
    78: 20,
    79: 22,
    80: 30,
    81: 0,
    82: 0,
    83: 0,
    84: 4,
    85: 28,
    86: 28,
    87: 28,
    88: 0,
    89: 0,
    90: 0,
    91: 0,
    92: 0,
    93: 0,
    94: 0,
    128: 0,
    129: 0,
    130: 0,
    131: 0,
    132: 0,
    133: 0,
    134: 0,
    135: 7,
    136: 4,
    137: 26,
    138: 0,
    139: 0,
    140: 0,
    141: 0,
    142: 0,
    143: 28,
    144: 0,
    145: 0,
    146: 0,
    147: 0,
    148: 6,
    149: 0,
    150: 0,
    151: 0
},
$e = {

    1078: "af",
    1052: "sq",
    1156: "gsw",
    1118: "am",
    5121: "ar-DZ",
    15361: "ar-BH",
    3073: "ar",
    2049: "ar-IQ",
    11265: "ar-JO",
    13313: "ar-KW",
    12289: "ar-LB",
    4097: "ar-LY",
    6145: "ary",
    8193: "ar-OM",
    16385: "ar-QA",
    1025: "ar-SA",
    10241: "ar-SY",
    7169: "aeb",
    14337: "ar-AE",
    9217: "ar-YE",
    1067: "hy",
    1101: "as",
    2092: "az-Cyrl",
    1068: "az",
    1133: "ba",
    1069: "eu",
    1059: "be",
    2117: "bn",
    1093: "bn-IN",
    8218: "bs-Cyrl",
    5146: "bs",
    1150: "br",
    1026: "bg",
    1027: "ca",
    3076: "zh-HK",
    5124: "zh-MO",
    2052: "zh",
    4100: "zh-SG",
    1028: "zh-TW",
    1155: "co",
    1050: "hr",
    4122: "hr-BA",
    1029: "cs",
    1030: "da",
    1164: "prs",
    1125: "dv",
    2067: "nl-BE",
    1043: "nl",
    3081: "en-AU",
    10249: "en-BZ",
    4105: "en-CA",
    9225: "en-029",
    16393: "en-IN",
    6153: "en-IE",
    8201: "en-JM",
    17417: "en-MY",
    5129: "en-NZ",
    13321: "en-PH",
    18441: "en-SG",
    7177: "en-ZA",
    11273: "en-TT",
    2057: "en-GB",
    1033: "en",
    12297: "en-ZW",
    1061: "et",
    1080: "fo",
    1124: "fil",
    1035: "fi",
    2060: "fr-BE",
    3084: "fr-CA",
    1036: "fr",
    5132: "fr-LU",
    6156: "fr-MC",
    4108: "fr-CH",
    1122: "fy",
    1110: "gl",
    1079: "ka",
    3079: "de-AT",
    1031: "de",
    5127: "de-LI",
    4103: "de-LU",
    2055: "de-CH",
    1032: "el",
    1135: "kl",
    1095: "gu",
    1128: "ha",
    1037: "he",
    1081: "hi",
    1038: "hu",
    1039: "is",
    1136: "ig",
    1057: "id",
    1117: "iu",
    2141: "iu-Latn",
    2108: "ga",
    1076: "xh",
    1077: "zu",
    1040: "it",
    2064: "it-CH",
    1041: "ja",
    1099: "kn",
    1087: "kk",
    1107: "km",
    1158: "quc",
    1159: "rw",
    1089: "sw",
    1111: "kok",
    1042: "ko",
    1088: "ky",
    1108: "lo",
    1062: "lv",
    1063: "lt",
    2094: "dsb",
    1134: "lb",
    1071: "mk",
    2110: "ms-BN",
    1086: "ms",
    1100: "ml",
    1082: "mt",
    1153: "mi",
    1146: "arn",
    1102: "mr",
    1148: "moh",
    1104: "mn",
    2128: "mn-CN",
    1121: "ne",
    1044: "nb",
    2068: "nn",
    1154: "oc",
    1096: "or",
    1123: "ps",
    1045: "pl",
    1046: "pt",
    2070: "pt-PT",
    1094: "pa",
    1131: "qu-BO",
    2155: "qu-EC",
    3179: "qu",
    1048: "ro",
    1047: "rm",
    1049: "ru",
    9275: "smn",
    4155: "smj-NO",
    5179: "smj",
    3131: "se-FI",
    1083: "se",
    2107: "se-SE",
    8251: "sms",
    6203: "sma-NO",
    7227: "sms",
    1103: "sa",
    7194: "sr-Cyrl-BA",
    3098: "sr",
    6170: "sr-Latn-BA",
    2074: "sr-Latn",
    1132: "nso",
    1074: "tn",
    1115: "si",
    1051: "sk",
    1060: "sl",
    11274: "es-AR",
    16394: "es-BO",
    13322: "es-CL",
    9226: "es-CO",
    5130: "es-CR",
    7178: "es-DO",
    12298: "es-EC",
    17418: "es-SV",
    4106: "es-GT",
    18442: "es-HN",
    2058: "es-MX",
    19466: "es-NI",
    6154: "es-PA",
    15370: "es-PY",
    10250: "es-PE",
    20490: "es-PR",
    3082: "es",
    1034: "es",
    21514: "es-US",
    14346: "es-UY",
    8202: "es-VE",
    2077: "sv-FI",
    1053: "sv",
    1114: "syr",
    1064: "tg",
    2143: "tzm",
    1097: "ta",
    1092: "tt",
    1098: "te",
    1054: "th",
    1105: "bo",
    1055: "tr",
    1090: "tk",
    1152: "ug",
    1058: "uk",
    1070: "hsb",
    1056: "ur",
    2115: "uz-Cyrl",
    1091: "uz",
    1066: "vi",
    1106: "cy",
    1160: "wo",
    1157: "sah",
    1144: "ii",
    1130: "font"
};

function Qe(e, t, n) {

    switch (e) {

        case 0:
        if (65535   == =  t) return "und";
        if (n) return n[t];
        break;
        case 1:
        return qe[t];
        case 3:
        return $e[t]
    }
}
var et = "utf-16",
tt = {

    0: "macintosh",
    1: "x-mac-japanese",
    2: "x-mac-chinesetrad",
    3: "x-mac-korean",
    6: "x-mac-greek",
    7: "x-mac-cyrillic",
    9: "x-mac-devanagai",
    10: "x-mac-gurmukhi",
    11: "x-mac-gujarati",
    12: "x-mac-oriya",
    13: "x-mac-bengali",
    14: "x-mac-tamil",
    15: "x-mac-telugu",
    16: "x-mac-kannada",
    17: "x-mac-malayalam",
    18: "x-mac-sinhalese",
    19: "x-mac-burmese",
    20: "x-mac-khmer",
    21: "x-mac-thai",
    22: "x-mac-lao",
    23: "x-mac-georgian",
    24: "x-mac-armenian",
    25: "x-mac-chinesesimp",
    26: "x-mac-tibetan",
    27: "x-mac-mongolian",
    28: "x-mac-ethiopic",
    29: "x-mac-_parse",
    30: "x-mac-vietnamese",
    31: "x-mac-extarabic"
},
nt = {

    15: "x-mac-icelandic",
    17: "x-mac-turkish",
    18: "x-mac-croatian",
    24: "x-mac-_parse",
    25: "x-mac-_parse",
    26: "x-mac-_parse",
    27: "x-mac-_parse",
    28: "x-mac-_parse",
    30: "x-mac-icelandic",
    37: "x-mac-romanian",
    38: "x-mac-_parse",
    39: "x-mac-_parse",
    40: "x-mac-_parse",
    143: "x-mac-inuit",
    146: "x-mac-gaelic"
};

function ot(e, t, n) {

    switch (e) {

        case 0:
        return et;
        case 1:
        return nt[n]  ||  tt[t];
        case 3:
        if (1   == =  t  ||  10   == =  t) return et
    }
}

function rt(e) {

    var t = {
    };
for (var n in e) t[e[n]] = parseInt(n);
return t
}

function at(e, t, n, o, r, a) {

    return new ee.Record("NameRecord", [{

            name: "platformID",
            type: "USHORT",
            value: e
        }, {

        name: "encodingID",
        type: "USHORT",
        value: t
    }, {

    name: "languageID",
    type: "USHORT",
    value: n
}, {

name: "nameID",
type: "USHORT",
value: o
}, {

name: "length",
type: "USHORT",
value: r
}, {

name: "offset",
type: "USHORT",
value: a
}])
}

function it(e, t) {

    // Class: n
var n = function(e, t) {

        var n = e.length,
        o = t.length - n + 1;
        e: for (var r = 0; r < o; r++)
        for (; r < o; r++) {

            for (var a = 0; a < n; a++)
            if (t[r + a]  ! ==   e[a]) continue e;
            return r
        }
    return -1
}(e, t);
if (n < 0) {

    n = t.length;
    for (var o = 0, r = e.length; o < r; ++o) t.push(e[o])
}
return n
}
var st = {

    parse: function(e, t, n) {

        for (var o = {
        }, r = new _parse.Parser(e, t), a = r.parseUShort(), i = r.parseUShort(), s = r.offset + r.parseUShort(), c = 0;
    c < i;
    c++) {

        var l = r.parseUShort(),
        d = r.parseUShort(),
        u = r.parseUShort(),
        h = r.parseUShort(),
        f = Ke[h]  ||  h,
        g = r.parseUShort(),
        p = r.parseUShort(),
        y = Qe(l, u, n),
        m = ot(l, d, u);
        if (void 0  ! ==   m  &&  void 0  ! ==   y) {

            var b;
            if (b = m   == =  et ? A.UTF16(e, s + p, g) : A.MACSTRING(e, s + p, g, m)) {

                var v = o[f];
                void 0   == =  v  &&  (v = o[f] = {
                }),
            v[y] = b
        }
}
}
return 1   == =  a  &&  r.parseUShort(),
o
},
make: function(e, t) {

    var n,
    o = [],
    r = {
    },
a = rt(Ke);
for (var i in e) {

    var s = a[i];
    if (void 0   == =  s  &&  (s = i), n = parseInt(s), isNaN(n)) throw new Error('Name table entry "' + i + '" does not exist, see nameTableNames for complete list.');
    r[n] = e[i],
    o.push(n)
}
for (var c = rt(qe), l = rt($e), d = [], u = [], h = 0;
h < o.length;
h++) {

    var f = r[n = o[h]];
    for (var g in f) {

        var p = f[g],
        y = 1,
        m = c[g],
        b = Je[m],
        v = ot(y, b, m),
        T = B.MACSTRING(p, v);
        void 0   == =  T  &&  (y = 0, (m = t.indexOf(g)) < 0  &&  (m = t.length, t.push(g)), b = 4, T = B.UTF16(p));
        var _ = it(T, u);
        d.push(at(y, b, m, n, T.length, _));
        var C = l[g];
        if (void 0  ! ==   C) {

            var E = B.UTF16(p),
            x = it(E, u);
            d.push(at(3, 1, C, n, E.length, x))
        }
}
}
d.sort((function(e, t) {

    return e.platformID - t.platformID  ||  e.encodingID - t.encodingID  ||  e.languageID - t.languageID  ||  e.nameID - t.nameID
}));
for (var S = new ee.Table("name", [{

        name: "format",
        type: "USHORT",
        value: 0
    }, {

    name: "count",
    type: "USHORT",
    value: d.length
}, {

name: "stringOffset",
type: "USHORT",
value: 6 + 12 * d.length
}]), I = 0; I < d.length; I++) S.fields.push({

name: "record_" + I,
type: "RECORD",
value: d[I]
});
return S.fields.push({

    name: "strings",
    type: "LITERAL",
    value: u
}),
S
}
},
ct = [{

        begin: 0,
        end: 127
    },
{

    begin: 128,
    end: 255
},
{

    begin: 256,
    end: 383
},
{

    begin: 384,
    end: 591
},
{

    begin: 592,
    end: 687
},
{

    begin: 688,
    end: 767
},
{

    begin: 768,
    end: 879
},
{

    begin: 880,
    end: 1023
},
{

    begin: 11392,
    end: 11519
},
{

    begin: 1024,
    end: 1279
},
{

    begin: 1328,
    end: 1423
},
{

    begin: 1424,
    end: 1535
},
{

    begin: 42240,
    end: 42559
},
{

    begin: 1536,
    end: 1791
},
{

    begin: 1984,
    end: 2047
},
{

    begin: 2304,
    end: 2431
},
{

    begin: 2432,
    end: 2559
},
{

    begin: 2560,
    end: 2687
},
{

    begin: 2688,
    end: 2815
},
{

    begin: 2816,
    end: 2943
},
{

    begin: 2944,
    end: 3071
},
{

    begin: 3072,
    end: 3199
},
{

    begin: 3200,
    end: 3327
},
{

    begin: 3328,
    end: 3455
},
{

    begin: 3584,
    end: 3711
},
{

    begin: 3712,
    end: 3839
},
{

    begin: 4256,
    end: 4351
},
{

    begin: 6912,
    end: 7039
},
{

    begin: 4352,
    end: 4607
},
{

    begin: 7680,
    end: 7935
},
{

    begin: 7936,
    end: 8191
},
{

    begin: 8192,
    end: 8303
},
{

    begin: 8304,
    end: 8351
},
{

    begin: 8352,
    end: 8399
},
{

    begin: 8400,
    end: 8447
},
{

    begin: 8448,
    end: 8527
},
{

    begin: 8528,
    end: 8591
},
{

    begin: 8592,
    end: 8703
},
{

    begin: 8704,
    end: 8959
},
{

    begin: 8960,
    end: 9215
},
{

    begin: 9216,
    end: 9279
},
{

    begin: 9280,
    end: 9311
},
{

    begin: 9312,
    end: 9471
},
{

    begin: 9472,
    end: 9599
},
{

    begin: 9600,
    end: 9631
},
{

    begin: 9632,
    end: 9727
},
{

    begin: 9728,
    end: 9983
},
{

    begin: 9984,
    end: 10175
},
{

    begin: 12288,
    end: 12351
},
{

    begin: 12352,
    end: 12447
},
{

    begin: 12448,
    end: 12543
},
{

    begin: 12544,
    end: 12591
},
{

    begin: 12592,
    end: 12687
},
{

    begin: 43072,
    end: 43135
},
{

    begin: 12800,
    end: 13055
},
{

    begin: 13056,
    end: 13311
},
{

    begin: 44032,
    end: 55215
},
{

    begin: 55296,
    end: 57343
},
{

    begin: 67840,
    end: 67871
},
{

    begin: 19968,
    end: 40959
},
{

    begin: 57344,
    end: 63743
},
{

    begin: 12736,
    end: 12783
},
{

    begin: 64256,
    end: 64335
},
{

    begin: 64336,
    end: 65023
},
{

    begin: 65056,
    end: 65071
},
{

    begin: 65040,
    end: 65055
},
{

    begin: 65104,
    end: 65135
},
{

    begin: 65136,
    end: 65279
},
{

    begin: 65280,
    end: 65519
},
{

    begin: 65520,
    end: 65535
},
{

    begin: 3840,
    end: 4095
},
{

    begin: 1792,
    end: 1871
},
{

    begin: 1920,
    end: 1983
},
{

    begin: 3456,
    end: 3583
},
{

    begin: 4096,
    end: 4255
},
{

    begin: 4608,
    end: 4991
},
{

    begin: 5024,
    end: 5119
},
{

    begin: 5120,
    end: 5759
},
{

    begin: 5760,
    end: 5791
},
{

    begin: 5792,
    end: 5887
},
{

    begin: 6016,
    end: 6143
},
{

    begin: 6144,
    end: 6319
},
{

    begin: 10240,
    end: 10495
},
{

    begin: 40960,
    end: 42127
},
{

    begin: 5888,
    end: 5919
},
{

    begin: 66304,
    end: 66351
},
{

    begin: 66352,
    end: 66383
},
{

    begin: 66560,
    end: 66639
},
{

    begin: 118784,
    end: 119039
},
{

    begin: 119808,
    end: 120831
},
{

    begin: 1044480,
    end: 1048573
},
{

    begin: 65024,
    end: 65039
},
{

    begin: 917504,
    end: 917631
},
{

    begin: 6400,
    end: 6479
},
{

    begin: 6480,
    end: 6527
},
{

    begin: 6528,
    end: 6623
},
{

    begin: 6656,
    end: 6687
},
{

    begin: 11264,
    end: 11359
},
{

    begin: 11568,
    end: 11647
},
{

    begin: 19904,
    end: 19967
},
{

    begin: 43008,
    end: 43055
},
{

    begin: 65536,
    end: 65663
},
{

    begin: 65856,
    end: 65935
},
{

    begin: 66432,
    end: 66463
},
{

    begin: 66464,
    end: 66527
},
{

    begin: 66640,
    end: 66687
},
{

    begin: 66688,
    end: 66735
},
{

    begin: 67584,
    end: 67647
},
{

    begin: 68096,
    end: 68191
},
{

    begin: 119552,
    end: 119647
},
{

    begin: 73728,
    end: 74751
},
{

    begin: 119648,
    end: 119679
},
{

    begin: 7040,
    end: 7103
},
{

    begin: 7168,
    end: 7247
},
{

    begin: 7248,
    end: 7295
},
{

    begin: 43136,
    end: 43231
},
{

    begin: 43264,
    end: 43311
},
{

    begin: 43312,
    end: 43359
},
{

    begin: 43520,
    end: 43615
},
{

    begin: 65936,
    end: 65999
},
{

    begin: 66e3,
    end: 66047
},
{

    begin: 66208,
    end: 66271
},
{

    begin: 127024,
    end: 127135
}];
var lt = {

    parse: function(e, t) {

        var n = {
        },
    o = new _parse.Parser(e, t);
    n.version = o.parseUShort(),
    n.xAvgCharWidth = o.parseShort(),
    n.usWeightClass = o.parseUShort(),
    n.usWidthClass = o.parseUShort(),
    n.fsType = o.parseUShort(),
    n.ySubscriptXSize = o.parseShort(),
    n.ySubscriptYSize = o.parseShort(),
    n.ySubscriptXOffset = o.parseShort(),
    n.ySubscriptYOffset = o.parseShort(),
    n.ySuperscriptXSize = o.parseShort(),
    n.ySuperscriptYSize = o.parseShort(),
    n.ySuperscriptXOffset = o.parseShort(),
    n.ySuperscriptYOffset = o.parseShort(),
    n.yStrikeoutSize = o.parseShort(),
    n.yStrikeoutPosition = o.parseShort(),
    n.sFamilyClass = o.parseShort(),
    n.panose = [];
    for (var r = 0; r < 10; r++) n.panose[r] = o.parseByte();
    return n.ulUnicodeRange1 = o.parseULong(),
    n.ulUnicodeRange2 = o.parseULong(),
    n.ulUnicodeRange3 = o.parseULong(),
    n.ulUnicodeRange4 = o.parseULong(),
    n.achVendID = String.fromCharCode(o.parseByte(), o.parseByte(), o.parseByte(), o.parseByte()),
    n.fsSelection = o.parseUShort(),
    n.usFirstCharIndex = o.parseUShort(),
    n.usLastCharIndex = o.parseUShort(),
    n.sTypoAscender = o.parseShort(),
    n.sTypoDescender = o.parseShort(),
    n.sTypoLineGap = o.parseShort(),
    n.usWinAscent = o.parseUShort(),
    n.usWinDescent = o.parseUShort(),
    n.version  >=  1  &&  (n.ulCodePageRange1 = o.parseULong(), n.ulCodePageRange2 = o.parseULong()),
    n.version  >=  2  &&  (n.sxHeight = o.parseShort(), n.sCapHeight = o.parseShort(), n.usDefaultChar = o.parseUShort(), n.usBreakChar = o.parseUShort(), n.usMaxContent = o.parseUShort()),
    n
},
make: function(e) {

    return new ee.Table("OS/2", [{

            name: "version",
            type: "USHORT",
            value: 3
        }, {

        name: "xAvgCharWidth",
        type: "SHORT",
        value: 0
    }, {

    name: "usWeightClass",
    type: "USHORT",
    value: 0
}, {

name: "usWidthClass",
type: "USHORT",
value: 0
}, {

name: "fsType",
type: "USHORT",
value: 0
}, {

name: "ySubscriptXSize",
type: "SHORT",
value: 650
}, {

name: "ySubscriptYSize",
type: "SHORT",
value: 699
}, {

name: "ySubscriptXOffset",
type: "SHORT",
value: 0
}, {

name: "ySubscriptYOffset",
type: "SHORT",
value: 140
}, {

name: "ySuperscriptXSize",
type: "SHORT",
value: 650
}, {

name: "ySuperscriptYSize",
type: "SHORT",
value: 699
}, {

name: "ySuperscriptXOffset",
type: "SHORT",
value: 0
}, {

name: "ySuperscriptYOffset",
type: "SHORT",
value: 479
}, {

name: "yStrikeoutSize",
type: "SHORT",
value: 49
}, {

name: "yStrikeoutPosition",
type: "SHORT",
value: 258
}, {

name: "sFamilyClass",
type: "SHORT",
value: 0
}, {

name: "bFamilyType",
type: "BYTE",
value: 0
}, {

name: "bSerifStyle",
type: "BYTE",
value: 0
}, {

name: "bWeight",
type: "BYTE",
value: 0
}, {

name: "bProportion",
type: "BYTE",
value: 0
}, {

name: "bContrast",
type: "BYTE",
value: 0
}, {

name: "bStrokeVariation",
type: "BYTE",
value: 0
}, {

name: "bArmStyle",
type: "BYTE",
value: 0
}, {

name: "bLetterform",
type: "BYTE",
value: 0
}, {

name: "bMidline",
type: "BYTE",
value: 0
}, {

name: "bXHeight",
type: "BYTE",
value: 0
}, {

name: "ulUnicodeRange1",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange2",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange3",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange4",
type: "ULONG",
value: 0
}, {

name: "achVendID",
type: "CHARARRAY",
value: "XXXX"
}, {

name: "fsSelection",
type: "USHORT",
value: 0
}, {

name: "usFirstCharIndex",
type: "USHORT",
value: 0
}, {

name: "usLastCharIndex",
type: "USHORT",
value: 0
}, {

name: "sTypoAscender",
type: "SHORT",
value: 0
}, {

name: "sTypoDescender",
type: "SHORT",
value: 0
}, {

name: "sTypoLineGap",
type: "SHORT",
value: 0
}, {

name: "usWinAscent",
type: "USHORT",
value: 0
}, {

name: "usWinDescent",
type: "USHORT",
value: 0
}, {

name: "ulCodePageRange1",
type: "ULONG",
value: 0
}, {

name: "ulCodePageRange2",
type: "ULONG",
value: 0
}, {

name: "sxHeight",
type: "SHORT",
value: 0
}, {

name: "sCapHeight",
type: "SHORT",
value: 0
}, {

name: "usDefaultChar",
type: "USHORT",
value: 0
}, {

name: "usBreakChar",
type: "USHORT",
value: 0
}, {

name: "usMaxContext",
type: "USHORT",
value: 0
}], e)
},
unicodeRanges: ct,
getUnicodeRange: function(e) {

    for (var t = 0; t < ct.length; t  +=  1) {

        var n = ct[t];
        if (e  >=  n.begin  &&  e < n.end) return t
    }
return -1
}
};
var dt = {

    parse: function(e, t) {

        var n = {
        },
    o = new _parse.Parser(e, t);
    switch (n.version = o.parseVersion(), n.italicAngle = o.parseFixed(), n.underlinePosition = o.parseShort(), n.underlineThickness = o.parseShort(), n.isFixedPitch = o.parseULong(), n.minMemType42 = o.parseULong(), n.maxMemType42 = o.parseULong(), n.minMemType1 = o.parseULong(), n.maxMemType1 = o.parseULong(), n.version) {

        case 1:
        n.names = ge.slice();
        break;
        case 2:
        n.numberOfGlyphs = o.parseUShort(),
        n.glyphNameIndex = new Array(n.numberOfGlyphs);
        for (var r = 0; r < n.numberOfGlyphs; r++) n.glyphNameIndex[r] = o.parseUShort();
        n.names = [];
        for (var a = 0; a < n.numberOfGlyphs; a++)
        if (n.glyphNameIndex[a]  >=  ge.length) {

            var i = o.parseChar();
            n.names.push(o.parseString(i))
        }
    break;
    case 2.5:
    n.numberOfGlyphs = o.parseUShort(),
    n.offset = new Array(n.numberOfGlyphs);
    for (var s = 0; s < n.numberOfGlyphs; s++) n.offset[s] = o.parseChar()
}
return n
},
make: function() {

    return new ee.Table("post", [{

            name: "version",
            type: "FIXED",
            value: 196608
        }, {

        name: "italicAngle",
        type: "FIXED",
        value: 0
    }, {

    name: "underlinePosition",
    type: "FWORD",
    value: 0
}, {

name: "underlineThickness",
type: "FWORD",
value: 0
}, {

name: "isFixedPitch",
type: "ULONG",
value: 0
}, {

name: "minMemType42",
type: "ULONG",
value: 0
}, {

name: "maxMemType42",
type: "ULONG",
value: 0
}, {

name: "minMemType1",
type: "ULONG",
value: 0
}, {

name: "maxMemType1",
type: "ULONG",
value: 0
}])
}
},
ut = new Array(9);
ut[1] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    return 1   == =  t ? {

        substFormat: 1,
        coverage: this.parsePointer(ie.coverage),
        deltaGlyphId: this.parseUShort()
    } : 2   == =  t ? {

    substFormat: 2,
    coverage: this.parsePointer(ie.coverage),
    substitute: this.parseOffset16List()
} : void D.assert(!1, "0x" + e.toString(16) + ": lookup type 1 format must be 1 or 2.")
},
ut[2] = function() {

    var e = this.parseUShort();
    return D.argument(1   == =  e, "GSUB Multiple Substitution Subtable identifier-format must be 1"),
    {

        substFormat: e,
        coverage: this.parsePointer(ie.coverage),
        sequences: this.parseListOfLists()
    }
},
ut[3] = function() {

    var e = this.parseUShort();
    return D.argument(1   == =  e, "GSUB Alternate Substitution Subtable identifier-format must be 1"),
    {

        substFormat: e,
        coverage: this.parsePointer(ie.coverage),
        alternateSets: this.parseListOfLists()
    }
},
ut[4] = function() {

    var e = this.parseUShort();
    return D.argument(1   == =  e, "GSUB ligature table identifier-format must be 1"),
    {

        substFormat: e,
        coverage: this.parsePointer(ie.coverage),
        ligatureSets: this.parseListOfLists((function() {

            return {

                ligGlyph: this.parseUShort(),
                components: this.parseUShortList(this.parseUShort() - 1)
            }
    }))
}
};
var ht = {

    sequenceIndex: ie.uShort,
    lookupListIndex: ie.uShort
};
ut[5] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    if (1   == =  t) return {

        substFormat: t,
        coverage: this.parsePointer(ie.coverage),
        ruleSets: this.parseListOfLists((function() {

            var e = this.parseUShort(),
            t = this.parseUShort();
            return {

                input: this.parseUShortList(e - 1),
                lookupRecords: this.parseRecordList(t, ht)
            }
    }))
};
if (2   == =  t) return {

    substFormat: t,
    coverage: this.parsePointer(ie.coverage),
    classDef: this.parsePointer(ie.classDef),
    classSets: this.parseListOfLists((function() {

        var e = this.parseUShort(),
        t = this.parseUShort();
        return {

            classes: this.parseUShortList(e - 1),
            lookupRecords: this.parseRecordList(t, ht)
        }
}))
};
if (3   == =  t) {

    var n = this.parseUShort(),
    o = this.parseUShort();
    return {

        substFormat: t,
        coverages: this.parseList(n, ie.pointer(ie.coverage)),
        lookupRecords: this.parseRecordList(o, ht)
    }
}
D.assert(!1, "0x" + e.toString(16) + ": lookup type 5 format must be 1, 2 or 3.")
},
ut[6] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    return 1   == =  t ? {

        substFormat: 1,
        coverage: this.parsePointer(ie.coverage),
        chainRuleSets: this.parseListOfLists((function() {

            return {

                backtrack: this.parseUShortList(),
                input: this.parseUShortList(this.parseShort() - 1),
                lookahead: this.parseUShortList(),
                lookupRecords: this.parseRecordList(ht)
            }
    }))
} : 2   == =  t ? {

substFormat: 2,
coverage: this.parsePointer(ie.coverage),
backtrackClassDef: this.parsePointer(ie.classDef),
inputClassDef: this.parsePointer(ie.classDef),
lookaheadClassDef: this.parsePointer(ie.classDef),
chainClassSet: this.parseListOfLists((function() {

    return {

        backtrack: this.parseUShortList(),
        input: this.parseUShortList(this.parseShort() - 1),
        lookahead: this.parseUShortList(),
        lookupRecords: this.parseRecordList(ht)
    }
}))
} : 3   == =  t ? {

substFormat: 3,
backtrackCoverage: this.parseList(ie.pointer(ie.coverage)),
inputCoverage: this.parseList(ie.pointer(ie.coverage)),
lookaheadCoverage: this.parseList(ie.pointer(ie.coverage)),
lookupRecords: this.parseRecordList(ht)
} : void D.assert(!1, "0x" + e.toString(16) + ": lookup type 6 format must be 1, 2 or 3.")
},
ut[7] = function() {

    var e = this.parseUShort();
    D.argument(1   == =  e, "GSUB Extension Substitution subtable identifier-format must be 1");
    var t = this.parseUShort(),
    n = new ie(this.data, this.offset + this.parseULong());
    return {

        substFormat: 1,
        lookupType: t,
        extension: ut[t].call(n)
    }
},
ut[8] = function() {

    var e = this.parseUShort();
    return D.argument(1   == =  e, "GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1"),
    {

        substFormat: e,
        coverage: this.parsePointer(ie.coverage),
        backtrackCoverage: this.parseList(ie.pointer(ie.coverage)),
        lookaheadCoverage: this.parseList(ie.pointer(ie.coverage)),
        substitutes: this.parseUShortList()
    }
};
var ft = new Array(9);
ft[1] = function(e) {

    return 1   == =  e.substFormat ? new ee.Table("substitutionTable", [{

            name: "substFormat",
            type: "USHORT",
            value: 1
        }, {

        name: "coverage",
        type: "TABLE",
        value: new ee.Coverage(e.coverage)
    }, {

    name: "deltaGlyphID",
    type: "USHORT",
    value: e.deltaGlyphId
}]) : new ee.Table("substitutionTable", [{

name: "substFormat",
type: "USHORT",
value: 2
}, {

name: "coverage",
type: "TABLE",
value: new ee.Coverage(e.coverage)
}].concat(ee.ushortList("substitute", e.substitute)))
},
ft[2] = function(e) {

    return D.assert(1   == =  e.substFormat, "Lookup type 2 substFormat must be 1."),
    new ee.Table("substitutionTable", [{

            name: "substFormat",
            type: "USHORT",
            value: 1
        }, {

        name: "coverage",
        type: "TABLE",
        value: new ee.Coverage(e.coverage)
    }].concat(ee.tableList("seqSet", e.sequences, (function(e) {

return new ee.Table("sequenceSetTable", ee.ushortList("sequence", e))
}))))
},
ft[3] = function(e) {

    return D.assert(1   == =  e.substFormat, "Lookup type 3 substFormat must be 1."),
    new ee.Table("substitutionTable", [{

            name: "substFormat",
            type: "USHORT",
            value: 1
        }, {

        name: "coverage",
        type: "TABLE",
        value: new ee.Coverage(e.coverage)
    }].concat(ee.tableList("altSet", e.alternateSets, (function(e) {

return new ee.Table("alternateSetTable", ee.ushortList("alternate", e))
}))))
},
ft[4] = function(e) {

    return D.assert(1   == =  e.substFormat, "Lookup type 4 substFormat must be 1."),
    new ee.Table("substitutionTable", [{

            name: "substFormat",
            type: "USHORT",
            value: 1
        }, {

        name: "coverage",
        type: "TABLE",
        value: new ee.Coverage(e.coverage)
    }].concat(ee.tableList("ligSet", e.ligatureSets, (function(e) {

return new ee.Table("ligatureSetTable", ee.tableList("ligature", e, (function(e) {

    return new ee.Table("ligatureTable", [{

            name: "ligGlyph",
            type: "USHORT",
            value: e.ligGlyph
        }].concat(ee.ushortList("component", e.components, e.components.length + 1)))
})))
}))))
},
ft[6] = function(e) {

    if (1   == =  e.substFormat) {

        var t = new ee.Table("chainContextTable", [{

                name: "substFormat",
                type: "USHORT",
                value: e.substFormat
            }, {

            name: "coverage",
            type: "TABLE",
            value: new ee.Coverage(e.coverage)
        }].concat(ee.tableList("chainRuleSet", e.chainRuleSets, (function(e) {

    return new ee.Table("chainRuleSetTable", ee.tableList("chainRule", e, (function(e) {

        var t = ee.ushortList("backtrackGlyph", e.backtrack, e.backtrack.length).concat(ee.ushortList("inputGlyph", e.input, e.input.length + 1)).concat(ee.ushortList("lookaheadGlyph", e.lookahead, e.lookahead.length)).concat(ee.ushortList("substitution", [], e.lookupRecords.length));
        return e.lookupRecords.forEach((function(e, n) {

            t = t.concat({

                name: "sequenceIndex" + n,
                type: "USHORT",
                value: e.sequenceIndex
            }).concat({

            name: "lookupListIndex" + n,
            type: "USHORT",
            value: e.lookupListIndex
        })
})), new ee.Table("chainRuleTable", t)
})))
}))));
return t
}
if (2   == =  e.substFormat) D.assert(!1, "lookup type 6 format 2 is not yet supported.");
else if (3   == =  e.substFormat) {

    var n = [{

            name: "substFormat",
            type: "USHORT",
            value: e.substFormat
        }];
return n.push({

    name: "backtrackGlyphCount",
    type: "USHORT",
    value: e.backtrackCoverage.length
}),
e.backtrackCoverage.forEach((function(e, t) {

    n.push({

        name: "backtrackCoverage" + t,
        type: "TABLE",
        value: new ee.Coverage(e)
    })
})),
n.push({

    name: "inputGlyphCount",
    type: "USHORT",
    value: e.inputCoverage.length
}),
e.inputCoverage.forEach((function(e, t) {

    n.push({

        name: "inputCoverage" + t,
        type: "TABLE",
        value: new ee.Coverage(e)
    })
})),
n.push({

    name: "lookaheadGlyphCount",
    type: "USHORT",
    value: e.lookaheadCoverage.length
}),
e.lookaheadCoverage.forEach((function(e, t) {

    n.push({

        name: "lookaheadCoverage" + t,
        type: "TABLE",
        value: new ee.Coverage(e)
    })
})),
n.push({

    name: "substitutionCount",
    type: "USHORT",
    value: e.lookupRecords.length
}),
e.lookupRecords.forEach((function(e, t) {

    n = n.concat({

        name: "sequenceIndex" + t,
        type: "USHORT",
        value: e.sequenceIndex
    }).concat({

    name: "lookupListIndex" + t,
    type: "USHORT",
    value: e.lookupListIndex
})
})),
new ee.Table("chainContextTable", n)
}
D.assert(!1, "lookup type 6 format must be 1, 2 or 3.")
};
var gt = {

    parse: function(e, t) {

        var n = new ie(e, t = t  ||  0),
        o = n.parseVersion(1);
        return D.argument(1   == =  o  ||  1.1   == =  o, "Unsupported GSUB table version."),
        1   == =  o ? {

            version: o,
            scripts: n.parseScriptList(),
            features: n.parseFeatureList(),
            lookups: n.parseLookupList(ut)
        } : {

        version: o,
        scripts: n.parseScriptList(),
        features: n.parseFeatureList(),
        lookups: n.parseLookupList(ut),
        variations: n.parseFeatureVariationsList()
    }
},
make: function(e) {

    return new ee.Table("GSUB", [{

            name: "version",
            type: "ULONG",
            value: 65536
        }, {

        name: "scripts",
        type: "TABLE",
        value: new ee.ScriptList(e.scripts)
    }, {

    name: "features",
    type: "TABLE",
    value: new ee.FeatureList(e.features)
}, {

name: "lookups",
type: "TABLE",
value: new ee.LookupList(e.lookups, ft)
}])
}
};
var pt = {

    parse: function(e, t) {

        var n = new _parse.Parser(e, t),
        o = n.parseULong();
        D.argument(1   == =  o, "Unsupported META table version."),
        n.parseULong(),
        n.parseULong();
        for (var r = n.parseULong(), a = {
        }, i = 0; i < r; i++) {

        var s = n.parseTag(),
        c = n.parseULong(),
        l = n.parseULong(),
        d = A.UTF8(e, t + c, l);
        a[s] = d
    }
return a
},
make: function(e) {

    var t = Object.keys(e).length,
    n = "",
    o = 16 + 12 * t,
    r = new ee.Table("meta", [{

            name: "version",
            type: "ULONG",
            value: 1
        }, {

        name: "flags",
        type: "ULONG",
        value: 0
    }, {

    name: "offset",
    type: "ULONG",
    value: o
}, {

name: "numTags",
type: "ULONG",
value: t
}]);
for (var a in e) {

    var i = n.length;
    n  +=  e[a],
    r.fields.push({

        name: "tag " + a,
        type: "TAG",
        value: a
    }),
r.fields.push({

    name: "offset " + a,
    type: "ULONG",
    value: o + i
}),
r.fields.push({

    name: "length " + a,
    type: "ULONG",
    value: e[a].length
})
}
return r.fields.push({

    name: "stringPool",
    type: "CHARARRAY",
    value: n
}),
r
}
};

function yt(e) {

    return Math.log(e) / Math.log(2) | 0
}

function mt(e) {

    for (; e.length % 4  !=  0;) e.push(0);
    for (var t = 0, n = 0; n < e.length; n  +=  4) t  +=  (e[n] << 24) + (e[n + 1] << 16) + (e[n + 2] << 8) + e[n + 3];
    return t %= Math.pow(2, 32)
}

function bt(e, t, n, o) {

    return new ee.Record("Table Record", [{

            name: "tag",
            type: "TAG",
            value: void 0  ! ==   e ? e : ""
        }, {

        name: "checkSum",
        type: "ULONG",
        value: void 0  ! ==   t ? t : 0
    }, {

    name: "offset",
    type: "ULONG",
    value: void 0  ! ==   n ? n : 0
}, {

name: "length",
type: "ULONG",
value: void 0  ! ==   o ? o : 0
}])
}

function vt(e) {

    var t = new ee.Table("sfnt", [{

            name: "version",
            type: "TAG",
            value: "OTTO"
        }, {

        name: "numTables",
        type: "USHORT",
        value: 0
    }, {

    name: "searchRange",
    type: "USHORT",
    value: 0
}, {

name: "entrySelector",
type: "USHORT",
value: 0
}, {

name: "rangeShift",
type: "USHORT",
value: 0
}]);
t.tables = e,
t.numTables = e.length;
var n = Math.pow(2, yt(t.numTables));
t.searchRange = 16 * n,
t.entrySelector = yt(n),
t.rangeShift = 16 * t.numTables - t.searchRange;
for (var o = [], r = [], a = t.sizeOf() + bt().sizeOf() * t.numTables; a % 4  !=  0;) a  +=  1,
r.push({

    name: "padding",
    type: "BYTE",
    value: 0
});
for (var i = 0; i < e.length; i  +=  1) {

    var s = e[i];
    D.argument(4   == =  s.tableName.length, "Table name" + s.tableName + " is invalid.");
    var c = s.sizeOf(),
    l = bt(s.tableName, mt(s.encode()), a, c);
    for (o.push({

        name: l.tag + " Table Record",
        type: "RECORD",
        value: l
    }), r.push({

    name: s.tableName + " table",
    type: "RECORD",
    value: s
}), a  +=  c, D.argument(!isNaN(a), "Something went wrong calculating the offset."); a % 4  !=  0;) a  +=  1,
r.push({

    name: "padding",
    type: "BYTE",
    value: 0
})
}
return o.sort((function(e, t) {

    return e.value.tag > t.value.tag ? 1 : -1
})),
t.fields = t.fields.concat(o),
t.fields = t.fields.concat(r),
t
}

function Tt(e, t, n) {

    for (var o = 0; o < t.length; o  +=  1) {

        var r = e.charToGlyphIndex(t[o]);
        if (r > 0) return e.glyphs.get(r).getMetrics()
    }
return n
}

function _t(e) {

    for (var t = 0, n = 0; n < e.length; n  +=  1) t  +=  e[n];
    return t / e.length
}
var Ct = {

    make: vt,
    fontToTable: function(e) {

        for (var t, n = [], o = [], r = [], a = [], i = [], s = [], c = [], l = 0, d = 0, u = 0, h = 0, f = 0, g = 0; g < e.glyphs.length; g  +=  1) {

            var p = e.glyphs.get(g),
            y = 0 | p.unicode;
            if (isNaN(p.advanceWidth)) throw new Error("Glyph " + p.name + " (" + g + "): advanceWidth is not a number.");
            (t > y  ||  void 0   == =  t)  &&  y > 0  &&  (t = y),
            l < y  &&  (l = y);
            var m = lt.getUnicodeRange(y);
            if (m < 32) d |= 1 << m;
            else if (m < 64) u |= 1 << m - 32;
            else if (m < 96) h |= 1 << m - 64;
            else {

                if (!(m < 123)) throw new Error("Unicode ranges bits > 123 are reserved for internal usage");
                f |= 1 << m - 96
            }
        if (".notdef"  ! ==   p.name) {

            var b = p.getMetrics();
            n.push(b.xMin),
            o.push(b.yMin),
            r.push(b.xMax),
            a.push(b.yMax),
            s.push(b.leftSideBearing),
            c.push(b.rightSideBearing),
            i.push(p.advanceWidth)
        }
}
var v = {

    xMin: Math.min.apply(null, n),
    yMin: Math.min.apply(null, o),
    xMax: Math.max.apply(null, r),
    yMax: Math.max.apply(null, a),
    advanceWidthMax: Math.max.apply(null, i),
    advanceWidthAvg: _t(i),
    minLeftSideBearing: Math.min.apply(null, s),
    maxLeftSideBearing: Math.max.apply(null, s),
    minRightSideBearing: Math.min.apply(null, c)
};
v.ascender = e.ascender,
v.descender = e.descender;
var T = je.make({

    flags: 3,
    unitsPerEm: e.unitsPerEm,
    xMin: v.xMin,
    yMin: v.yMin,
    xMax: v.xMax,
    yMax: v.yMax,
    lowestRecPPEM: 3,
    createdTimestamp: e.createdTimestamp
}),
_ = Xe.make({

    ascender: v.ascender,
    descender: v.descender,
    advanceWidthMax: v.advanceWidthMax,
    minLeftSideBearing: v.minLeftSideBearing,
    minRightSideBearing: v.minRightSideBearing,
    xMaxExtent: v.maxLeftSideBearing + (v.xMax - v.xMin),
    numberOfHMetrics: e.glyphs.length
}),
C = Ze.make(e.glyphs.length),
E = lt.make(Object.assign({

    xAvgCharWidth: Math.round(v.advanceWidthAvg),
    usFirstCharIndex: t,
    usLastCharIndex: l,
    ulUnicodeRange1: d,
    ulUnicodeRange2: u,
    ulUnicodeRange3: h,
    ulUnicodeRange4: f,
    sTypoAscender: v.ascender,
    sTypoDescender: v.descender,
    sTypoLineGap: 0,
    usWinAscent: v.yMax,
    usWinDescent: Math.abs(v.yMin),
    ulCodePageRange1: 1,
    sxHeight: Tt(e, "xyvw", {

        yMax: Math.round(v.ascender / 2)
    }).yMax,
sCapHeight: Tt(e, "HIKLEFJMNTZBDPRAGOQSUVWXY", v).yMax,
usDefaultChar: e.hasChar(" ") ? 32 : 0,
usBreakChar: e.hasChar(" ") ? 32 : 0
}, e.tables.os2)),
x = He.make(e.glyphs),
S = de.make(e.glyphs),
I = e.getEnglishName("fontFamily"),
P = e.getEnglishName("fontSubfamily"),
boundingBox = I + " " + P,
path = e.getEnglishName("postScriptName");
path  ||  (path = I.replace(/\s/g, "") + "-" + P);
var M = {
};
for (var L in e.names) M[L] = e.names[L];
M.uniqueID  ||  (M.uniqueID = {

    en: e.getEnglishName("manufacturer") + ":" + boundingBox
}),
M.postScriptName  ||  (M.postScriptName = {

    en: path
}),
M.preferredFamily  ||  (M.preferredFamily = e.names.fontFamily),
M.preferredSubfamily  ||  (M.preferredSubfamily = e.names.fontSubfamily);
var D = [],
O = st.make(M, D),
A = D.length > 0 ? We.make(D) : void 0,
B = dt.make(),
F = Ye.make(e.glyphs, {

    version: e.getEnglishName("version"),
    fullName: boundingBox,
    familyName: I,
    weightName: P,
    postScriptName: path,
    unitsPerEm: e.unitsPerEm,
    fontBBox: [0, v.yMin, v.ascender, v.advanceWidthMax]
}),
k = e.metas  &&  Object.keys(e.metas).length > 0 ? pt.make(e.metas) : void 0,
N = [T,
    _,
    C,
    E,
    O,
    S,
    B,
    F,
    x];
A  &&  N.push(A),
e.tables.gsub  &&  N.push(gt.make(e.tables.gsub)),
k  &&  N.push(k);
for (var G = vt(N), U = mt(G.encode()), z = G.fields, V = !1, Y = 0; Y < z.length; Y  +=  1)
if ("head table"   == =  z[Y].name) {

    z[Y].value.checkSumAdjustment = 2981146554 - U,
    V = !0;
    break
}
if (!V) throw new Error("Could not find head table with checkSum to adjust.");
return G
},
computeCheckSum: mt
};

function Et(e, t) {

    for (var n = 0, o = e.length - 1; n  <=  o;) {

        var r = n + o >>> 1,
        a = e[r].tag;
        if (a   == =  t) return r;
        a < t ? n = r + 1 : o = r - 1
    }
return -n - 1
}

function xt(e, t) {

    for (var n = 0, o = e.length - 1; n  <=  o;) {

        var r = n + o >>> 1,
        a = e[r];
        if (a   == =  t) return r;
        a < t ? n = r + 1 : o = r - 1
    }
return -n - 1
}

function St(e, t) {

    for (var n, o = 0, r = e.length - 1; o  <=  r;) {

        var a = o + r >>> 1,
        i = (n = e[a]).start;
        if (i   == =  t) return n;
        i < t ? o = a + 1 : r = a - 1
    }
if (o > 0) return t > (n = e[o - 1]).end ? 0 : n
}

function It(e, t) {

    this.font = e,
    this.tableName = t
}

function Pt(e) {

    It.call(this, e, "gpos")
}

function wt(e) {

    It.call(this, e, "gsub")
}

function Rt(e, t) {

    var n = e.length;
    if (n  ! ==   t.length) return !1;
    for (var o = 0; o < n; o++)
    if (e[o]  ! ==   t[o]) return !1;
    return !0
}

function Mt(e, t, n) {

    for (var o = e.subtables, r = 0; r < o.length; r++) {

        var a = o[r];
        if (a.substFormat   == =  t) return a
    }
if (n) return o.push(n),
n
}

function Lt(e) {

    for (var t = new ArrayBuffer(e.length), n = new Uint8Array(t), o = 0; o < e.length; ++o) n[o] = e[o];
    return t
}

function Dt(t) {

    for (var n = new e(t.byteLength), o = new Uint8Array(t), r = 0; r < n.length; ++r) n[r] = o[r];
    return n
}

function Ot(e, t) {

    if (!e) throw t
}

function At(e, t, n, o, r) {

    var a;
    return (t & o) > 0 ? (a = e.parseByte(), 0  ==  (t & r)  &&  (a = -a), a = n + a) : a = (t & r) > 0 ? n : n + e.parseShort(),
    a
}

function Bt(e, t, n) {

    var o,
    r,
    a = new _parse.Parser(t, n);
    if (e.numberOfContours = a.parseShort(), e._xMin = a.parseShort(), e._yMin = a.parseShort(), e._xMax = a.parseShort(), e._yMax = a.parseShort(), e.numberOfContours > 0) {

        for (var i = e.endPointIndices = [], s = 0; s < e.numberOfContours; s  +=  1) i.push(a.parseUShort());
        e.instructionLength = a.parseUShort(),
        e.instructions = [];
        for (var c = 0; c < e.instructionLength; c  +=  1) e.instructions.push(a.parseByte());
        var l = i[i.length - 1] + 1;
        o = [];
        for (var d = 0; d < l; d  +=  1)
        if (r = a.parseByte(), o.push(r), (8 & r) > 0)
        for (var u = a.parseByte(), h = 0; h < u; h  +=  1) o.push(r),
        d  +=  1;
        if (D.argument(o.length   == =  l, "Bad flags."), i.length > 0) {

            var f,
            g = [];
            if (l > 0) {

                for (var p = 0; p < l; p  +=  1) r = o[p],
                (f = {
                }).onCurve = !!(1 & r),
            f.lastPointOfContour = i.indexOf(p)  >=  0,
            g.push(f);
            for (var y = 0, m = 0; m < l; m  +=  1) r = o[m],
            (f = g[m]).x = At(a, r, y, 2, 16),
            y = f.x;
            for (var b = 0, v = 0; v < l; v  +=  1) r = o[v],
            (f = g[v]).y = At(a, r, b, 4, 32),
            b = f.y
        }
    e.points = g
} else e.points = []
} else if (0   == =  e.numberOfContours) e.points = [];
else {

    e.isComposite = !0,
    e.points = [],
    e.components = [];
    for (var T = !0; T;) {

        o = a.parseUShort();
        var _ = {

            glyphIndex: a.parseUShort(),
            xScale: 1,
            scale01: 0,
            scale10: 0,
            yScale: 1,
            dx: 0,
            dy: 0
        };
    (1 & o) > 0 ? (2 & o) > 0 ? (_.dx = a.parseShort(), _.dy = a.parseShort()) : _.matchedPoints = [a.parseUShort(),
        a.parseUShort()] : (2 & o) > 0 ? (_.dx = a.parseChar(), _.dy = a.parseChar()) : _.matchedPoints = [a.parseByte(),
        a.parseByte()],
    (8 & o) > 0 ? _.xScale = _.yScale = a.parseF2Dot14() : (64 & o) > 0 ? (_.xScale = a.parseF2Dot14(), _.yScale = a.parseF2Dot14()) : (128 & o) > 0  &&  (_.xScale = a.parseF2Dot14(), _.scale01 = a.parseF2Dot14(), _.scale10 = a.parseF2Dot14(), _.yScale = a.parseF2Dot14()),
    e.components.push(_),
    T = !!(32 & o)
}
if (256 & o) {

    e.instructionLength = a.parseUShort(),
    e.instructions = [];
    for (var C = 0; C < e.instructionLength; C  +=  1) e.instructions.push(a.parseByte())
}
}
}

function Ft(e, t) {

    for (var n = [], o = 0; o < e.length; o  +=  1) {

        var r = e[o],
        a = {

            x: t.xScale * r.x + t.scale01 * r.y + t.dx,
            y: t.scale10 * r.x + t.yScale * r.y + t.dy,
            onCurve: r.onCurve,
            lastPointOfContour: r.lastPointOfContour
        };
    n.push(a)
}
return n
}

function kt(e) {

    var t = new path;
    if (!e) return t;
    for (// Class: n
var n = function(e) {

        for (var t = [], n = [], o = 0; o < e.length; o  +=  1) {

            var r = e[o];
            n.push(r), r.lastPointOfContour  &&  (t.push(n), n = [])
        }
    return D.argument(0   == =  n.length, "There are still points left in the current contour."), t
}(e), o = 0; o < n.length; ++o) {

var r = n[o],
a = null,
i = r[r.length - 1],
s = r[0];
if (i.onCurve) t.moveTo(i.x, i.y);
else if (s.onCurve) t.moveTo(s.x, s.y);
else {

    var c = {

        x: .5 * (i.x + s.x),
        y: .5 * (i.y + s.y)
    };
t.moveTo(c.x, c.y)
}
for (var l = 0; l < r.length; ++l)
if (a = i, i = s, s = r[(l + 1) % r.length], i.onCurve) t.lineTo(i.x, i.y);
else {

    var d = s;
    a.onCurve  ||  (i.x, a.x, i.y, a.y),
    s.onCurve  ||  (d = {

        x: .5 * (i.x + s.x),
        y: .5 * (i.y + s.y)
    }),
t.quadraticCurveTo(i.x, i.y, d.x, d.y)
}
t.closePath()
}
return t
}

function Nt(e, t) {

    if (t.isComposite)
    for (var n = 0; n < t.components.length; n  +=  1) {

        var o = t.components[n],
        r = e.get(o.glyphIndex);
        if (r.getPath(), r.points) {

            var a = void 0;
            if (void 0   == =  o.matchedPoints) a = Ft(r.points, o);
            else {

                if (o.matchedPoints[0] > t.points.length - 1  ||  o.matchedPoints[1] > r.points.length - 1) throw Error("Matched points out of range in " + t.name);
                var i = t.points[o.matchedPoints[0]],
                s = r.points[o.matchedPoints[1]],
                c = {

                    xScale: o.xScale,
                    scale01: o.scale01,
                    scale10: o.scale10,
                    yScale: o.yScale,
                    dx: 0,
                    dy: 0
                };
            s = Ft([s], c)[0],
            c.dx = i.x - s.x,
            c.dy = i.y - s.y,
            a = Ft(r.points, c)
        }
    t.points = t.points.concat(a)
}
}
return kt(t.points)
}
It.prototype = {

    searchTag: Et,
    binSearch: xt,
    getTable: function(e) {

        var t = this.font.tables[this.tableName];
        return !t  &&  e  &&  (t = this.font.tables[this.tableName] = this.createDefaultTable()),
        t
    },
getScriptNames: function() {

    var e = this.getTable();
    return e ? e.scripts.map((function(e) {

        return e.tag
    })) : []
},
getDefaultScriptName: function() {

    var e = this.getTable();
    if (e) {

        for (var t = !1, n = 0; n < e.scripts.length; n++) {

            var o = e.scripts[n].tag;
            if ("DFLT"   == =  o) return o;
            "latn"   == =  o  &&  (t = !0)
        }
    return t ? "latn" : void 0
}
},
getScriptTable: function(e, t) {

    var n = this.getTable(t);
    if (n) {

        e = e  ||  "DFLT";
        var o = n.scripts,
        r = Et(n.scripts, e);
        if (r  >=  0) return o[r].script;
        if (t) {

            var a = {

                tag: e,
                script: {

                    defaultLangSys: {

                        reserved: 0,
                        reqFeatureIndex: 65535,
                        featureIndexes: []
                    },
                langSysRecords: []
            }
    };
return o.splice(-1 - r, 0, a),
a.script
}
}
},
getLangSysTable: function(e, t, n) {

    var o = this.getScriptTable(e, n);
    if (o) {

        if (!t  ||  "dflt"   == =  t  ||  "DFLT"   == =  t) return o.defaultLangSys;
        var r = Et(o.langSysRecords, t);
        if (r  >=  0) return o.langSysRecords[r].langSys;
        if (n) {

            var a = {

                tag: t,
                langSys: {

                    reserved: 0,
                    reqFeatureIndex: 65535,
                    featureIndexes: []
                }
        };
    return o.langSysRecords.splice(-1 - r, 0, a),
    a.langSys
}
}
},
getFeatureTable: function(e, t, n, o) {

    var r = this.getLangSysTable(e, t, o);
    if (r) {

        for (var a, i = r.featureIndexes, s = this.font.tables[this.tableName].features, c = 0; c < i.length; c++)
        if ((a = s[i[c]]).tag   == =  n) return a.feature;
        if (o) {

            var l = s.length;
            return D.assert(0   == =  l  ||  n  >=  s[l - 1].tag, "Features must be added in alphabetical order."),
            a = {

                tag: n,
                feature: {

                    params: 0,
                    lookupListIndexes: []
                }
        },
    s.push(a),
    i.push(l),
    a.feature
}
}
},
getLookupTables: function(e, t, n, o, r) {

    var a = this.getFeatureTable(e, t, n, r),
    i = [];
    if (a) {

        for (var s, c = a.lookupListIndexes, l = this.font.tables[this.tableName].lookups, d = 0; d < c.length; d++)(s = l[c[d]]).lookupType   == =  o  &&  i.push(s);
        if (0   == =  i.length  &&  r) {

            s = {

                lookupType: o,
                lookupFlag: 0,
                subtables: [],
                markFilteringSet: void 0
            };
        var u = l.length;
        return l.push(s),
        c.push(u),
        [s]
    }
}
return i
},
getGlyphClass: function(e, t) {

    switch (e.format) {

        case 1:
        return e.startGlyph  <=  t  &&  t < e.startGlyph + e.classes.length ? e.classes[t - e.startGlyph] : 0;
        case 2:
        var n = St(e.ranges, t);
        return n ? n.classId : 0
    }
},
getCoverageIndex: function(e, t) {

    switch (e.format) {

        case 1:
        var n = xt(e.glyphs, t);
        return n  >=  0 ? n : -1;
        case 2:
        var o = St(e.ranges, t);
        return o ? o.index + t - o.start : -1
    }
},
expandCoverage: function(e) {

    if (1   == =  e.format) return e.glyphs;
    for (var t = [], n = e.ranges, o = 0; o < n.length; o++)
    for (var r = n[o], a = r.start, i = r.end, s = a; s  <=  i; s++) t.push(s);
    return t
}
},
Pt.prototype = It.prototype,
Pt.prototype.init = function() {

    var e = this.getDefaultScriptName();
    this.defaultKerningTables = this.getKerningTables(e)
},
Pt.prototype.getKerningValue = function(e, t, n) {

    for (var o = 0; o < e.length; o++)
    for (var r = e[o].subtables, a = 0; a < r.length; a++) {

        var i = r[a],
        s = this.getCoverageIndex(i.coverage, t);
        if (!(s < 0)) switch (i.posFormat) {

            case 1:
            for (var c = i.pairSets[s], l = 0; l < c.length; l++) {

                var d = c[l];
                if (d.secondGlyph   == =  n) return d.value1  &&  d.value1.xAdvance  ||  0
            }
        break;
        case 2:
        var u = this.getGlyphClass(i.classDef1, t),
        h = this.getGlyphClass(i.classDef2, n),
        f = i.classRecords[u][h];
        return f.value1  &&  f.value1.xAdvance  ||  0
    }
}
return 0
},
Pt.prototype.getKerningTables = function(e, t) {

    if (this.font.tables.gpos) return this.getLookupTables(e, t, "kern", 2)
},
wt.prototype = It.prototype,
wt.prototype.createDefaultTable = function() {

    return {

        version: 1,
        scripts: [{

                tag: "DFLT",
                script: {

                    defaultLangSys: {

                        reserved: 0,
                        reqFeatureIndex: 65535,
                        featureIndexes: []
                    },
                langSysRecords: []
            }
    }],
features: [],
lookups: []
}
},
wt.prototype.getSingle = function(e, t, n) {

    for (var o = [], r = this.getLookupTables(t, n, e, 1), a = 0; a < r.length; a++)
    for (var i = r[a].subtables, s = 0; s < i.length; s++) {

        var c = i[s],
        l = this.expandCoverage(c.coverage),
        d = void 0;
        if (1   == =  c.substFormat) {

            var u = c.deltaGlyphId;
            for (d = 0; d < l.length; d++) {

                var h = l[d];
                o.push({

                    sub: h,
                    by: h + u
                })
        }
} else {

var f = c.substitute;
for (d = 0; d < l.length; d++) o.push({

    sub: l[d],
    by: f[d]
})
}
}
return o
},
wt.prototype.getMultiple = function(e, t, n) {

    for (var o = [], r = this.getLookupTables(t, n, e, 2), a = 0; a < r.length; a++)
    for (var i = r[a].subtables, s = 0; s < i.length; s++) {

        var c = i[s],
        l = this.expandCoverage(c.coverage),
        d = void 0;
        for (d = 0; d < l.length; d++) {

            var u = l[d],
            h = c.sequences[d];
            o.push({

                sub: u,
                by: h
            })
    }
}
return o
},
wt.prototype.getAlternates = function(e, t, n) {

    for (var o = [], r = this.getLookupTables(t, n, e, 3), a = 0; a < r.length; a++)
    for (var i = r[a].subtables, s = 0; s < i.length; s++)
    for (var c = i[s], l = this.expandCoverage(c.coverage), d = c.alternateSets, u = 0; u < l.length; u++) o.push({

        sub: l[u],
        by: d[u]
    });
return o
},
wt.prototype.getLigatures = function(e, t, n) {

    for (var o = [], r = this.getLookupTables(t, n, e, 4), a = 0; a < r.length; a++)
    for (var i = r[a].subtables, s = 0; s < i.length; s++)
    for (var c = i[s], l = this.expandCoverage(c.coverage), d = c.ligatureSets, u = 0; u < l.length; u++)
    for (var h = l[u], f = d[u], g = 0; g < f.length; g++) {

        var p = f[g];
        o.push({

            sub: [h].concat(p.components),
            by: p.ligGlyph
        })
}
return o
},
wt.prototype.addSingle = function(e, t, n, o) {

    var r = Mt(this.getLookupTables(n, o, e, 1, !0)[0], 2, {

        substFormat: 2,
        coverage: {

            format: 1,
            glyphs: []
        },
    substitute: []
});
D.assert(1   == =  r.coverage.format, "Single: unable to modify coverage table format " + r.coverage.format);
var a = t.sub,
i = this.binSearch(r.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, r.coverage.glyphs.splice(i, 0, a), r.substitute.splice(i, 0, 0)),
r.substitute[i] = t.by
},
wt.prototype.addMultiple = function(e, t, n, o) {

    D.assert(t.by instanceof Array  &&  t.by.length > 1, 'Multiple: "by" must be an array of two or more ids');
    var r = Mt(this.getLookupTables(n, o, e, 2, !0)[0], 1, {

        substFormat: 1,
        coverage: {

            format: 1,
            glyphs: []
        },
    sequences: []
});
D.assert(1   == =  r.coverage.format, "Multiple: unable to modify coverage table format " + r.coverage.format);
var a = t.sub,
i = this.binSearch(r.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, r.coverage.glyphs.splice(i, 0, a), r.sequences.splice(i, 0, 0)),
r.sequences[i] = t.by
},
wt.prototype.addAlternate = function(e, t, n, o) {

    var r = Mt(this.getLookupTables(n, o, e, 3, !0)[0], 1, {

        substFormat: 1,
        coverage: {

            format: 1,
            glyphs: []
        },
    alternateSets: []
});
D.assert(1   == =  r.coverage.format, "Alternate: unable to modify coverage table format " + r.coverage.format);
var a = t.sub,
i = this.binSearch(r.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, r.coverage.glyphs.splice(i, 0, a), r.alternateSets.splice(i, 0, 0)),
r.alternateSets[i] = t.by
},
wt.prototype.addLigature = function(e, t, n, o) {

    var r = this.getLookupTables(n, o, e, 4, !0)[0],
    a = r.subtables[0];
    a  ||  (a = {

        substFormat: 1,
        coverage: {

            format: 1,
            glyphs: []
        },
    ligatureSets: []
}, r.subtables[0] = a),
D.assert(1   == =  a.coverage.format, "Ligature: unable to modify coverage table format " + a.coverage.format);
var i = t.sub[0],
s = t.sub.slice(1),
c = {

    ligGlyph: t.by,
    components: s
},
l = this.binSearch(a.coverage.glyphs, i);
if (l  >=  0) {

    for (var d = a.ligatureSets[l], u = 0; u < d.length; u++)
    if (Rt(d[u].components, s)) return;
    d.push(c)
} else l = -1 - l,
a.coverage.glyphs.splice(l, 0, i),
a.ligatureSets.splice(l, 0, [c])
},
wt.prototype.getFeature = function(e, t, n) {

    if (/ss\d\d/.test(e)) return this.getSingle(e, t, n);
    switch (e) {

        case "aalt":
        case "salt":
        return this.getSingle(e, t, n).concat(this.getAlternates(e, t, n));
        case "dlig":
        case "liga":
        case "rlig":
        return this.getLigatures(e, t, n);
        case "ccmp":
        return this.getMultiple(e, t, n).concat(this.getLigatures(e, t, n));
        case "stch":
        return this.getMultiple(e, t, n)
    }
},
wt.prototype.add = function(e, t, n, o) {

    if (/ss\d\d/.test(e)) return this.addSingle(e, t, n, o);
    switch (e) {

        case "aalt":
        case "salt":
        return "number"  ==  typeof t.by ? this.addSingle(e, t, n, o) : this.addAlternate(e, t, n, o);
        case "dlig":
        case "liga":
        case "rlig":
        return this.addLigature(e, t, n, o);
        case "ccmp":
        return t.by instanceof Array ? this.addMultiple(e, t, n, o) : this.addLigature(e, t, n, o)
    }
};
var Gt,
Ut,
zt,
Vt,
Yt = {

    getPath: kt,
    parse: function(e, t, n, o, r) {

        return r.lowMemory ? function(e, t, n, o) {

            var r = new xe.GlyphSet(o);
            return o._push = function(a) {

                var i = n[a];
                i  ! ==   n[a + 1] ? r.push(a, xe.ttfGlyphLoader(o, a, Bt, e, t + i, Nt)) : r.push(a, xe.glyphLoader(o, a))
            },
        r
    }(e, t, n, o) : function(e, t, n, o) {

    for (var r = new xe.GlyphSet(o), a = 0; a < n.length - 1; a  +=  1) {

        var i = n[a];
        i  ! ==   n[a + 1] ? r.push(a, xe.ttfGlyphLoader(o, a, Bt, e, t + i, Nt)) : r.push(a, xe.glyphLoader(o, a))
    }
return r
}(e, t, n, o)
}
};

function jt(e) {

    this.font = e,
    this.getCommands = function(e) {

        return Yt.getPath(e).commands
    },
this._fpgmState = this._prepState = void 0,
this._errorState = 0
}

function Xt(e) {

    return e
}

function Ht(e) {

    return Math.sign(e) * Math.round(Math.abs(e))
}

function Wt(e) {

    return Math.sign(e) * Math.round(Math.abs(2 * e)) / 2
}

function Zt(e) {

    return Math.sign(e) * (Math.round(Math.abs(e) + .5) - .5)
}

function Kt(e) {

    return Math.sign(e) * Math.ceil(Math.abs(e))
}

function qt(e) {

    return Math.sign(e) * Math.floor(Math.abs(e))
}
var Jt = function(e) {

    var t = this.srPeriod,
    n = this.srPhase,
    o = 1;
    return e < 0  &&  (e = -e, o = -1),
    e  +=  this.srThreshold - n,
    e = Math.trunc(e / t) * t,
    (e  +=  n) < 0 ? n * o : e * o
},
$t = {

    x: 1,
    y: 0,
    axis: "x",
    distance: function(e, t, n, o) {

        return (n ? e.xo : e.x) - (o ? t.xo : t.x)
    },
interpolate: function(e, t, n, o) {

    var r,
    a,
    i,
    s,
    c,
    l,
    d;
    if (!o  ||  o   == =  this) return r = e.xo - t.xo,
    a = e.xo - n.xo,
    c = t.x - t.xo,
    l = n.x - n.xo,
    0   == =  (d = (i = Math.abs(r)) + (s = Math.abs(a))) ? void(e.x = e.xo + (c + l) / 2) : void(e.x = e.xo + (c * s + l * i) / d);
    r = o.distance(e, t, !0, !0),
    a = o.distance(e, n, !0, !0),
    c = o.distance(t, t, !1, !0),
    l = o.distance(n, n, !1, !0),
    0  ! ==   (d = (i = Math.abs(r)) + (s = Math.abs(a))) ? $t.setRelative(e, e, (c * s + l * i) / d, o, !0) : $t.setRelative(e, e, (c + l) / 2, o, !0)
},
normalSlope: Number.NEGATIVE_INFINITY,
setRelative: function(e, t, n, o, r) {

    if (o  &&  o  ! ==   this) {

        var a = r ? t.xo : t.x,
        i = r ? t.font : t.y,
        s = a + n * o.x,
        c = i + n * o.y;
        e.x = s + (e.y - c) / o.normalSlope
    } else e.x = (r ? t.xo : t.x) + n
},
slope: 0,
touch: function(e) {

    e.xTouched = !0
},
touched: function(e) {

    return e.xTouched
},
untouch: function(e) {

    e.xTouched = !1
}
},
Qt = {

    x: 0,
    y: 1,
    axis: "y",
    distance: function(e, t, n, o) {

        return (n ? e.font : e.y) - (o ? t.font : t.y)
    },
interpolate: function(e, t, n, o) {

    var r,
    a,
    i,
    s,
    c,
    l,
    d;
    if (!o  ||  o   == =  this) return r = e.font - t.font,
    a = e.font - n.font,
    c = t.y - t.font,
    l = n.y - n.font,
    0   == =  (d = (i = Math.abs(r)) + (s = Math.abs(a))) ? void(e.y = e.font + (c + l) / 2) : void(e.y = e.font + (c * s + l * i) / d);
    r = o.distance(e, t, !0, !0),
    a = o.distance(e, n, !0, !0),
    c = o.distance(t, t, !1, !0),
    l = o.distance(n, n, !1, !0),
    0  ! ==   (d = (i = Math.abs(r)) + (s = Math.abs(a))) ? Qt.setRelative(e, e, (c * s + l * i) / d, o, !0) : Qt.setRelative(e, e, (c + l) / 2, o, !0)
},
normalSlope: 0,
setRelative: function(e, t, n, o, r) {

    if (o  &&  o  ! ==   this) {

        var a = r ? t.xo : t.x,
        i = r ? t.font : t.y,
        s = a + n * o.x,
        c = i + n * o.y;
        e.y = c + o.normalSlope * (e.x - s)
    } else e.y = (r ? t.font : t.y) + n
},
slope: Number.POSITIVE_INFINITY,
touch: function(e) {

    e.yTouched = !0
},
touched: function(e) {

    return e.yTouched
},
untouch: function(e) {

    e.yTouched = !1
}
};

function en(e, t) {

    this.x = e,
    this.y = t,
    this.axis = void 0,
    this.slope = t / e,
    this.normalSlope = -e / t,
    Object.freeze(this)
}

function tn(e, t) {

    var n = Math.sqrt(e * e + t * t);
    return t  /=  n,
    1   == =  (e  /=  n)  &&  0   == =  t ? $t : 0   == =  e  &&  1   == =  t ? Qt : new en(e, t)
}

function nn(e, t, n, o) {

    this.x = this.xo = Math.round(64 * e) / 64,
    this.y = this.font = Math.round(64 * t) / 64,
    this.lastPointOfContour = n,
    this.onCurve = o,
    this.prevPointOnContour = void 0,
    this.nextPointOnContour = void 0,
    this.xTouched = !1,
    this.yTouched = !1,
    Object.preventExtensions(this)
}
Object.freeze($t),
Object.freeze(Qt),
en.prototype.distance = function(e, t, n, o) {

    return this.x * $t.distance(e, t, n, o) + this.y * Qt.distance(e, t, n, o)
},
en.prototype.interpolate = function(e, t, n, o) {

    var r,
    a,
    i,
    s,
    c,
    l,
    d;
    i = o.distance(e, t, !0, !0),
    s = o.distance(e, n, !0, !0),
    r = o.distance(t, t, !1, !0),
    a = o.distance(n, n, !1, !0),
    0  ! ==   (d = (c = Math.abs(i)) + (l = Math.abs(s))) ? this.setRelative(e, e, (r * l + a * c) / d, o, !0) : this.setRelative(e, e, (r + a) / 2, o, !0)
},
en.prototype.setRelative = function(e, t, n, o, r) {

    o = o  ||  this;
    var a = r ? t.xo : t.x,
    i = r ? t.font : t.y,
    s = a + n * o.x,
    c = i + n * o.y,
    l = o.normalSlope,
    d = this.slope,
    u = e.x,
    h = e.y;
    e.x = (d * u - l * s + c - h) / (d - l),
    e.y = d * (e.x - u) + h
},
en.prototype.touch = function(e) {

    e.xTouched = !0,
    e.yTouched = !0
},
nn.prototype.nextTouched = function(e) {

    for (var t = this.nextPointOnContour; !e.touched(t)  &&  t  ! ==   this;) t = t.nextPointOnContour;
    return t
},
nn.prototype.prevTouched = function(e) {

    for (var t = this.prevPointOnContour; !e.touched(t)  &&  t  ! ==   this;) t = t.prevPointOnContour;
    return t
};
var on = Object.freeze(new nn(0, 0)),
rn = {

    cvCutIn: 17 / 16,
    deltaBase: 9,
    deltaShift: .125,
    loop: 1,
    minDis: 1,
    autoFlip: !0
};

function an(e, t) {

    switch (this.env = e, this.stack = [], this.prog = t, e) {

        case "glyf":
        this.zp0 = this.zp1 = this.zp2 = 1,
        this.rp0 = this.rp1 = this.rp2 = 0;
        case "prep":
        this.fv = this.pv = this.dpv = $t,
        this.round = Ht
    }
}

function sn(e) {

    for (var t = e.tZone = new Array(e.gZone.length), n = 0; n < t.length; n++) t[n] = new nn(0, 0)
}

function cn(e, t) {

    var n,
    o = e.prog,
    r = e.ip,
    a = 1;
    do {

        if (88   == =  (n = o[++r])) a++;
        else if (89   == =  n) a--;
        else if (64   == =  n) r  +=  o[r + 1] + 1;
        else if (65   == =  n) r  +=  2 * o[r + 1] + 1;
        else if (n  >=  176  &&  n  <=  183) r  +=  n - 176 + 1;
        else if (n  >=  184  &&  n  <=  191) r  +=  2 * (n - 184 + 1);
        else if (t  &&  1   == =  a  &&  27   == =  n) break
    } while (a > 0);
e.ip = r
}

function ln(e, n) {

    t.DEBUG  &&  (n.step, e.axis),
    n.fv = n.pv = n.dpv = e
}

function dn(e, n) {

    t.DEBUG  &&  (n.step, e.axis),
    n.pv = n.dpv = e
}

function un(e, n) {

    t.DEBUG  &&  (n.step, e.axis),
    n.fv = e
}

function hn(e, n) {

    var o,
    r,
    a = n.stack,
    i = a.pop(),
    s = a.pop(),
    c = n.z2[i],
    l = n.z1[s];
    t.DEBUG,
    e ? (o = c.y - l.y, r = l.x - c.x) : (o = l.x - c.x, r = l.y - c.y),
    n.pv = n.dpv = tn(o, r)
}

function fn(e, n) {

    var o,
    r,
    a = n.stack,
    i = a.pop(),
    s = a.pop(),
    c = n.z2[i],
    l = n.z1[s];
    t.DEBUG,
    e ? (o = c.y - l.y, r = l.x - c.x) : (o = l.x - c.x, r = l.y - c.y),
    n.fv = tn(o, r)
}

function gn(e) {

    t.DEBUG  &&  e.step,
    e.stack.pop()
}

function pn(e, n) {

    var o = n.stack.pop(),
    r = n.z0[o],
    a = n.fv,
    i = n.pv;
    t.DEBUG  &&  n.step;
    var s = i.distance(r, on);
    e  &&  (s = n.round(s)),
    a.setRelative(r, on, s, i),
    a.touch(r),
    n.rp0 = n.rp1 = o
}

function yn(e, n) {

    var o,
    r,
    a,
    i = n.z2,
    s = i.length - 2;
    t.DEBUG  &&  (n.step, e.axis);
    for (var c = 0; c < s; c++) o = i[c],
    e.touched(o)  ||  (r = o.prevTouched(e))  ! ==   o  &&  (r   == =  (a = o.nextTouched(e))  &&  e.setRelative(o, o, e.distance(r, r, !1, !0), e, !0), e.interpolate(o, r, a, e))
}

function mn(e, n) {

    for (var o = n.stack, r = e ? n.rp1 : n.rp2, a = (e ? n.z0 : n.z1)[r], i = n.fv, s = n.pv, c = n.loop, l = n.z2; c--;) {

        var d = o.pop(),
        u = l[d],
        h = s.distance(a, a, !1, !0);
        i.setRelative(u, u, h, s),
        i.touch(u),
        t.DEBUG  &&  (n.step, n.loop > 1  &&  n.loop)
    }
n.loop = 1
}

function bn(e, n) {

    var o = n.stack,
    r = e ? n.rp1 : n.rp2,
    a = (e ? n.z0 : n.z1)[r],
    i = n.fv,
    s = n.pv,
    c = o.pop(),
    l = n.z2[n.contours[c]],
    d = l;
    t.DEBUG  &&  n.step;
    var u = s.distance(a, a, !1, !0);
    do {

        d  ! ==   a  &&  i.setRelative(d, d, u, s),
        d = d.nextPointOnContour
    } while (d  ! ==   l)
}

function vn(e, n) {

    var o,
    r,
    a = n.stack,
    i = e ? n.rp1 : n.rp2,
    s = (e ? n.z0 : n.z1)[i],
    c = n.fv,
    l = n.pv,
    d = a.pop();
    switch (t.DEBUG  &&  n.step, d) {

        case 0:
        o = n.tZone;
        break;
        case 1:
        o = n.gZone;
        break;
        default:
        throw new Error("Invalid zone")
    }
for (var u = l.distance(s, s, !1, !0), h = o.length - 2, f = 0; f < h; f++) r = o[f],
c.setRelative(r, r, u, l)
}

function Tn(e, n) {

    var o = n.stack,
    r = o.pop() / 64,
    a = o.pop(),
    i = n.z1[a],
    s = n.z0[n.rp0],
    c = n.fv,
    l = n.pv;
    c.setRelative(i, s, r, l),
    c.touch(i),
    t.DEBUG  &&  n.step,
    n.rp1 = n.rp0,
    n.rp2 = a,
    e  &&  (n.rp0 = a)
}

function _n(e, n) {

    var o = n.stack,
    r = o.pop(),
    a = o.pop(),
    i = n.z0[a],
    s = n.fv,
    c = n.pv,
    l = n.cvt[r];
    t.DEBUG  &&  n.step;
    var d = c.distance(i, on);
    e  &&  (Math.abs(d - l) < n.cvCutIn  &&  (d = l), d = n.round(d)),
    s.setRelative(i, on, d, c),
    0   == =  n.zp0  &&  (i.xo = i.x, i.font = i.y),
    s.touch(i),
    n.rp0 = n.rp1 = a
}

function Cn(e, n) {

    var o = n.stack,
    r = o.pop(),
    a = n.z2[r];
    t.DEBUG  &&  n.step,
    o.push(64 * n.dpv.distance(a, on, e, !1))
}

function En(e, n) {

    var o = n.stack,
    r = o.pop(),
    a = o.pop(),
    i = n.z1[r],
    s = n.z0[a],
    c = n.dpv.distance(s, i, e, e);
    t.DEBUG  &&  n.step,
    n.stack.push(Math.round(64 * c))
}

function xn(e, n) {

    var o = n.stack,
    r = o.pop(),
    a = n.fv,
    i = n.pv,
    s = n.ppem,
    c = n.deltaBase + 16 * (e - 1),
    l = n.deltaShift,
    d = n.z0;
    t.DEBUG  &&  n.step;
    for (var u = 0; u < r; u++) {

        var h = o.pop(),
        f = o.pop();
        if (c + ((240 & f) >> 4)   == =  s) {

            var g = (15 & f) - 8;
            g  >=  0  &&  g++,
            t.DEBUG  &&  n.step;
            var p = d[h];
            a.setRelative(p, p, g * l, i)
        }
}
}

function Sn(e, n) {

    var o = n.stack,
    r = o.pop();
    t.DEBUG  &&  n.step,
    o.push(64 * n.round(r / 64))
}

function In(e, n) {

    var o = n.stack,
    r = o.pop(),
    a = n.ppem,
    i = n.deltaBase + 16 * (e - 1),
    s = n.deltaShift;
    t.DEBUG  &&  n.step;
    for (var c = 0; c < r; c++) {

        var l = o.pop(),
        d = o.pop();
        if (i + ((240 & d) >> 4)   == =  a) {

            var u = (15 & d) - 8;
            u  >=  0  &&  u++;
            var h = u * s;
            t.DEBUG  &&  n.step,
            n.cvt[l]  +=  h
        }
}
}

function Pn(e, n) {

    var o,
    r,
    a = n.stack,
    i = a.pop(),
    s = a.pop(),
    c = n.z2[i],
    l = n.z1[s];
    t.DEBUG  &&  n.step,
    e ? (o = c.y - l.y, r = l.x - c.x) : (o = l.x - c.x, r = l.y - c.y),
    n.dpv = tn(o, r)
}

function wn(e, n) {

    var o = n.stack,
    r = n.prog,
    a = n.ip;
    t.DEBUG  &&  n.step;
    for (var i = 0; i < e; i++) o.push(r[++a]);
    n.ip = a
}

function Rn(e, n) {

    var o = n.ip,
    r = n.prog,
    a = n.stack;
    t.DEBUG  &&  n.ip;
    for (var i = 0; i < e; i++) {

        var s = r[++o] << 8 | r[++o];
        32768 & s  &&  (s = -(1 + (65535 ^ s))),
        a.push(s)
    }
n.ip = o
}

function Mn(e, n, o, r, a, i) {

    var s,
    c,
    l,
    d = i.stack,
    u = e  &&  d.pop(),
    h = d.pop(),
    f = i.rp0,
    g = i.z0[f],
    p = i.z1[h],
    y = i.minDis,
    m = i.fv,
    b = i.dpv;
    c = (s = b.distance(p, g, !0, !0))  >=  0 ? 1 : -1,
    s = Math.abs(s),
    e  &&  (l = i.cvt[u], r  &&  Math.abs(s - l) < i.cvCutIn  &&  (s = l)),
    o  &&  s < y  &&  (s = y),
    r  &&  (s = i.round(s)),
    m.setRelative(p, g, c * s, b),
    m.touch(p),
    t.DEBUG  &&  (i.step, e  &&  i.cvt[u]),
    i.rp1 = i.rp0,
    i.rp2 = h,
    n  &&  (i.rp0 = h)
}

function Ln(e) {

    this.char = e,
    this.state = {
    },
this.activeState = null
}

function Dn(e, t, n) {

    this.contextName = n,
    this.startIndex = e,
    this.endOffset = t
}

function On(e, t, n) {

    this.contextName = e,
    this.openRange = null,
    this.ranges = [],
    this.checkStart = t,
    this.checkEnd = n
}

function An(e, t) {

    this.context = e,
    this.index = t,
    this.length = e.length,
    this.current = e[t],
    this.backtrack = e.slice(0, t),
    this.lookahead = e.slice(t + 1)
}

function Bn(e) {

    this.eventId = e,
    this.subscribers = []
}

function Fn(e) {

    var t = this,
    n = ["start",
        "end",
        "next",
        "newToken",
        "contextStart",
        "contextEnd",
        "insertToken",
        "removeToken",
        "removeRange",
        "replaceToken",
        "replaceRange",
        "composeRUD",
        "updateContextsRanges"];
    n.forEach((function(e) {

        Object.defineProperty(t.events, e, {

            value: new Bn(e)
        })
})),
e  &&  n.forEach((function(n) {

    var o = e[n];
    "function"  ==  typeof o  &&  t.events[n].subscribe(o)
}));
["insertToken",
    "removeToken",
    "removeRange",
    "replaceToken",
    "replaceRange",
    "composeRUD"].forEach((function(e) {

    t.events[e].subscribe(t.updateContextsRanges)
}))
}

function kn(e) {

    this.tokens = [],
    this.registeredContexts = {
    },
this.contextCheckers = [],
this.events = {
},
this.registeredModifiers = [],
Fn.call(this, e)
}

function Nn(e) {

    return /[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(e)
}

function Gn(e) {

    return /[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(e)
}

function Un(e) {

    return /[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(e)
}

function zn(e) {

    return /[A-z]/.test(e)
}

function Vn(e) {

    this.font = e,
    this.features = {
    }
}

function Yn(e) {

    this.id = e.id,
    this.tag = e.tag,
    this.substitution = e.substitution
}

function jn(e, t) {

    if (!e) return -1;
    switch (t.format) {

        case 1:
        return t.glyphs.indexOf(e);
        case 2:
        for (var n = t.ranges, o = 0; o < n.length; o++) {

            var r = n[o];
            if (e  >=  r.start  &&  e  <=  r.end) {

                var a = e - r.start;
                return r.index + a
            }
    }
break;
default:
return -1
}
return -1
}

function Xn(e, t) {

    return -1   == =  jn(e, t.coverage) ? null : e + t.deltaGlyphId
}

function Hn(e, t) {

    var n = jn(e, t.coverage);
    return -1   == =  n ? null : t.substitute[n]
}

function Wn(e, t) {

    for (var n = [], o = 0; o < e.length; o++) {

        var r = e[o],
        a = t.current,
        i = jn(a = Array.isArray(a) ? a[0] : a, r);
        - 1  ! ==   i  &&  n.push(i)
    }
return n.length  ! ==   e.length ? -1 : n
}

function Zn(e, t) {

    var n = t.inputCoverage.length + t.lookaheadCoverage.length + t.backtrackCoverage.length;
    if (e.context.length < n) return [];
    var o = Wn(t.inputCoverage, e);
    if (-1   == =  o) return [];
    var r = t.inputCoverage.length - 1;
    if (e.lookahead.length < t.lookaheadCoverage.length) return [];
    for (var a = e.lookahead.slice(r); a.length  &&  Un(a[0].char);) a.shift();
    var i = new An(a, 0),
    s = Wn(t.lookaheadCoverage, i),
    c = [].concat(e.backtrack);
    for (c.reverse(); c.length  &&  Un(c[0].char);) c.shift();
    if (c.length < t.backtrackCoverage.length) return [];
    var l = new An(c, 0),
    d = Wn(t.backtrackCoverage, l),
    u = [];
    if (o.length   == =  t.inputCoverage.length  &&  s.length   == =  t.lookaheadCoverage.length  &&  d.length   == =  t.backtrackCoverage.length)
    for (var h = 0; h < t.lookupRecords.length; h++)
    for (var f = t.lookupRecords[h].lookupListIndex, g = this.getLookupByIndex(f), p = 0; p < g.subtables.length; p++) {

        var y = g.subtables[p],
        m = this.getLookupMethod(g, y);
        if ("12"   == =  this.getSubstitutionType(g, y))
        for (var b = 0; b < o.length; b++) {

            var v = m(e.get(b));
            v  &&  u.push(v)
        }
}
return u
}

function Kn(e, t) {

    var n,
    o = jn(e.current, t.coverage);
    if (-1   == =  o) return null;
    for (var r = t.ligatureSets[o], a = 0; a < r.length; a++) {

        n = r[a];
        for (var i = 0; i < n.components.length; i++) {

            if (e.lookahead[i]  ! ==   n.components[i]) break;
            if (i   == =  n.components.length - 1) return n
        }
}
return null
}

function qn(e, t) {

    var n = jn(e, t.coverage);
    return -1   == =  n ? null : t.sequences[n]
}
jt.prototype.exec = function(e, n) {

    if ("number"  !=  typeof n) throw new Error("Point size is not a number!");
    if (!(this._errorState > 2)) {

        var o = this.font,
        r = this._prepState;
        if (!r  ||  r.ppem  ! ==   n) {

            var a = this._fpgmState;
            if (!a) {

                an.prototype = rn,
                (a = this._fpgmState = new an("fpgm", o.tables.fpgm)).funcs = [],
                a.font = o,
                t.DEBUG  &&  (a.step = -1);
                try {

                    Ut(a)
                } catch (e) {

                return void(this._errorState = 3)
            }
    }
an.prototype = a,
(r = this._prepState = new an("prep", o.tables.prep)).ppem = n;
var i = o.tables.cvt;
if (i)
for (var s = r.cvt = new Array(i.length), c = n / o.unitsPerEm, l = 0; l < i.length; l++) s[l] = i[l] * c;
else r.cvt = [];
t.DEBUG  &&  (r.step = -1);
try {

    Ut(r)
} catch (e) {

this._errorState,
this._errorState = 2
}
}
if (!(this._errorState > 1)) try {

    return zt(e, r)
} catch (e) {

return this._errorState,
void(this._errorState = 1)
}
}
},
zt = function(e, n) {

    var o,
    r,
    a,
    i = n.ppem / n.font.unitsPerEm,
    s = i,
    c = e.components;
    if (an.prototype = n, c) {

        var l = n.font;
        r = [],
        o = [];
        for (var d = 0; d < c.length; d++) {

            var u = c[d],
            h = l.glyphs.get(u.glyphIndex);
            a = new an("glyf", h.instructions),
            t.DEBUG  &&  (a.step = -1),
            Vt(h, a, i, s);
            for (var f = Math.round(u.dx * i), g = Math.round(u.dy * s), p = a.gZone, y = a.contours, m = 0; m < p.length; m++) {

                var b = p[m];
                b.xTouched = b.yTouched = !1,
                b.xo = b.x = b.x + f,
                b.font = b.y = b.y + g
            }
        var v = r.length;
        r.push.apply(r, p);
        for (var T = 0; T < y.length; T++) o.push(y[T] + v)
    }
e.instructions  &&  !a.inhibitGridFit  &&  ((a = new an("glyf", e.instructions)).gZone = a.z0 = a.z1 = a.z2 = r, a.contours = o, r.push(new nn(0, 0), new nn(Math.round(e.advanceWidth * i), 0)), t.DEBUG  &&  (a.step = -1), Ut(a), r.length  -=  2)
} else a = new an("glyf", e.instructions),
t.DEBUG  &&  (a.step = -1),
Vt(e, a, i, s),
r = a.gZone;
return r
},
Vt = function(e, n, o, r) {

    for (var a, i, s, c = e.points  ||  [], l = c.length, d = n.gZone = n.z0 = n.z1 = n.z2 = [], u = n.contours = [], h = 0; h < l; h++) a = c[h],
    d[h] = new nn(a.x * o, a.y * r, a.lastPointOfContour, a.onCurve);
    for (var f = 0; f < l; f++) a = d[f],
    i  ||  (i = a, u.push(f)),
    a.lastPointOfContour ? (a.nextPointOnContour = i, i.prevPointOnContour = a, i = void 0) : (s = d[f + 1], a.nextPointOnContour = s, s.prevPointOnContour = a);
    if (!n.inhibitGridFit) {

        if (t.DEBUG) {

            n.stack;
            for (var g = 0; g < l; g++) d[g].x,
            d[g].y
        }
    if (d.push(new nn(0, 0), new nn(Math.round(e.advanceWidth * o), 0)), Ut(n), d.length  -=  2, t.DEBUG) {

        n.stack;
        for (var p = 0; p < l; p++) d[p].x,
        d[p].y
    }
}
},
Ut = function(e) {

    var n = e.prog;
    if (n) {

        var o,
        r = n.length;
        for (e.ip = 0; e.ip < r; e.ip++) {

            if (t.DEBUG  &&  e.step++, !(o = Gt[n[e.ip]])) throw new Error("unknown instruction: 0x" + Number(n[e.ip]).toString(16));
            o(e)
        }
}
},
Gt = [ln.bind(void 0, Qt),
    ln.bind(void 0, $t),
    dn.bind(void 0, Qt),
    dn.bind(void 0, $t),
    un.bind(void 0, Qt),
    un.bind(void 0, $t),
    hn.bind(void 0, 0),
    hn.bind(void 0, 1),
    fn.bind(void 0, 0),
    fn.bind(void 0, 1),
    function(e) {

        var n = e.stack,
        o = n.pop(),
        r = n.pop();
        t.DEBUG  &&  e.step,
        e.pv = e.dpv = tn(r, o)
    },
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    e.fv = tn(r, o)
},
function(e) {

    var n = e.stack,
    o = e.pv;
    t.DEBUG  &&  e.step,
    n.push(16384 * o.x),
    n.push(16384 * o.y)
},
function(e) {

    var n = e.stack,
    o = e.fv;
    t.DEBUG  &&  e.step,
    n.push(16384 * o.x),
    n.push(16384 * o.y)
},
function(e) {

    e.fv = e.pv,
    t.DEBUG  &&  e.step
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop(),
    a = n.pop(),
    i = n.pop(),
    s = n.pop(),
    c = e.z0,
    l = e.z1,
    d = c[o],
    u = c[r],
    h = l[a],
    f = l[i],
    g = e.z2[s];
    t.DEBUG;
    var p = d.x,
    y = d.y,
    m = u.x,
    b = u.y,
    v = h.x,
    T = h.y,
    _ = f.x,
    C = f.y,
    E = (p - m) * (T - C) - (y - b) * (v - _),
    x = p * b - y * m,
    S = v * C - T * _;
    g.x = (x * (v - _) - S * (p - m)) / E,
    g.y = (x * (T - C) - S * (y - b)) / E
},
function(e) {

    e.rp0 = e.stack.pop(),
    t.DEBUG  &&  (e.step, e.rp0)
},
function(e) {

    e.rp1 = e.stack.pop(),
    t.DEBUG  &&  (e.step, e.rp1)
},
function(e) {

    e.rp2 = e.stack.pop(),
    t.DEBUG  &&  (e.step, e.rp2)
},
function(e) {

    var n = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.zp0 = n, n) {

        case 0:
        e.tZone  ||  sn(e),
        e.z0 = e.tZone;
        break;
        case 1:
        e.z0 = e.gZone;
        break;
        default:
        throw new Error("Invalid zone pointer")
    }
},
function(e) {

    var n = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.zp1 = n, n) {

        case 0:
        e.tZone  ||  sn(e),
        e.z1 = e.tZone;
        break;
        case 1:
        e.z1 = e.gZone;
        break;
        default:
        throw new Error("Invalid zone pointer")
    }
},
function(e) {

    var n = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.zp2 = n, n) {

        case 0:
        e.tZone  ||  sn(e),
        e.z2 = e.tZone;
        break;
        case 1:
        e.z2 = e.gZone;
        break;
        default:
        throw new Error("Invalid zone pointer")
    }
},
function(e) {

    var n = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.zp0 = e.zp1 = e.zp2 = n, n) {

        case 0:
        e.tZone  ||  sn(e),
        e.z0 = e.z1 = e.z2 = e.tZone;
        break;
        case 1:
        e.z0 = e.z1 = e.z2 = e.gZone;
        break;
        default:
        throw new Error("Invalid zone pointer")
    }
},
function(e) {

    e.loop = e.stack.pop(),
    t.DEBUG  &&  (e.step, e.loop)
},
function(e) {

    t.DEBUG  &&  e.step,
    e.round = Ht
},
function(e) {

    t.DEBUG  &&  e.step,
    e.round = Zt
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    e.minDis = n / 64
},
function(e) {

    t.DEBUG  &&  e.step,
    cn(e, !1)
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    e.ip  +=  n - 1
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    e.cvCutIn = n / 64
},
void 0,
void 0,
function(e) {

    var n = e.stack;
    t.DEBUG  &&  e.step,
    n.push(n[n.length - 1])
},
gn,
function(e) {

    t.DEBUG  &&  e.step,
    e.stack.length = 0
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o),
    n.push(r)
},
function(e) {

    var n = e.stack;
    t.DEBUG  &&  e.step,
    n.push(n.length)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(n[n.length - o])
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(n.splice(n.length - o, 1)[0])
},
void 0,
void 0,
void 0,
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step;
    var a = e.ip,
    i = e.prog;
    e.prog = e.funcs[o];
    for (var s = 0; s < r; s++) Ut(e),
    t.DEBUG  &&  ++e.step;
    e.ip = a,
    e.prog = i
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step;
    var o = e.ip,
    r = e.prog;
    e.prog = e.funcs[n],
    Ut(e),
    e.ip = o,
    e.prog = r,
    t.DEBUG  &&  ++e.step
},
function(e) {

    if ("fpgm"  ! ==   e.env) throw new Error("FDEF not allowed here");
    var n = e.stack,
    o = e.prog,
    r = e.ip,
    a = n.pop(),
    i = r;
    for (t.DEBUG  &&  e.step; 45  ! ==   o[++r];);
    e.ip = r,
    e.funcs[a] = o.slice(i + 1, r)
},
void 0,
pn.bind(void 0, 0),
pn.bind(void 0, 1),
yn.bind(void 0, Qt),
yn.bind(void 0, $t),
mn.bind(void 0, 0),
mn.bind(void 0, 1),
bn.bind(void 0, 0),
bn.bind(void 0, 1),
vn.bind(void 0, 0),
vn.bind(void 0, 1),
function(e) {

    for (var n = e.stack, o = e.loop, r = e.fv, a = n.pop() / 64, i = e.z2; o--;) {

        var s = n.pop(),
        c = i[s];
        t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop),
        r.setRelative(c, c, a),
        r.touch(c)
    }
e.loop = 1
},
function(e) {

    for (var n = e.stack, o = e.rp1, r = e.rp2, a = e.loop, i = e.z0[o], s = e.z1[r], c = e.fv, l = e.dpv, d = e.z2; a--;) {

        var u = n.pop(),
        h = d[u];
        t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop),
        c.interpolate(h, i, s, l),
        c.touch(h)
    }
e.loop = 1
},
Tn.bind(void 0, 0),
Tn.bind(void 0, 1),
function(e) {

    for (var n = e.stack, o = e.rp0, r = e.z0[o], a = e.loop, i = e.fv, s = e.pv, c = e.z1; a--;) {

        var l = n.pop(),
        d = c[l];
        t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop),
        i.setRelative(d, r, 0, s),
        i.touch(d)
    }
e.loop = 1
},
function(e) {

    t.DEBUG  &&  e.step,
    e.round = Wt
},
_n.bind(void 0, 0),
_n.bind(void 0, 1),
function(e) {

    var n = e.prog,
    o = e.ip,
    r = e.stack,
    a = n[++o];
    t.DEBUG  &&  e.step;
    for (var i = 0; i < a; i++) r.push(n[++o]);
    e.ip = o
},
function(e) {

    var n = e.ip,
    o = e.prog,
    r = e.stack,
    a = o[++n];
    t.DEBUG  &&  e.step;
    for (var i = 0; i < a; i++) {

        var s = o[++n] << 8 | o[++n];
        32768 & s  &&  (s = -(1 + (65535 ^ s))),
        r.push(s)
    }
e.ip = n
},
function(e) {

    var n = e.stack,
    o = e.store;
    o  ||  (o = e.store = []);
    var r = n.pop(),
    a = n.pop();
    t.DEBUG  &&  e.step,
    o[a] = r
},
function(e) {

    var n = e.stack,
    o = e.store,
    r = n.pop();
    t.DEBUG  &&  e.step;
    var a = o  &&  o[r]  ||  0;
    n.push(a)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    e.cvt[r] = o / 64
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(64 * e.cvt[o])
},
Cn.bind(void 0, 0),
Cn.bind(void 0, 1),
void 0,
En.bind(void 0, 0),
En.bind(void 0, 1),
function(e) {

    t.DEBUG  &&  e.step,
    e.stack.push(e.ppem)
},
void 0,
function(e) {

    t.DEBUG  &&  e.step,
    e.autoFlip = !0
},
void 0,
void 0,
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r < o ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r  <=  o ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r > o ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r  >=  o ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o   == =  r ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o  ! ==   r ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(Math.trunc(o) % 2 ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(Math.trunc(o) % 2 ? 0 : 1)
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    n  ||  (cn(e, !0), t.DEBUG  &&  e.step)
},
function(e) {

    t.DEBUG  &&  e.step
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o  &&  r ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o  ||  r ? 1 : 0)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(o ? 0 : 1)
},
xn.bind(void 0, 1),
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    e.deltaBase = n
},
function(e) {

    var n = e.stack.pop();
    t.DEBUG  &&  e.step,
    e.deltaShift = Math.pow(.5, n)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r + o)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r - o)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(64 * r / o)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r * o / 64)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(Math.abs(o))
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(-o)
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(64 * Math.floor(o / 64))
},
function(e) {

    var n = e.stack,
    o = n.pop();
    t.DEBUG  &&  e.step,
    n.push(64 * Math.ceil(o / 64))
},
Sn.bind(void 0, 0),
Sn.bind(void 0, 1),
Sn.bind(void 0, 2),
Sn.bind(void 0, 3),
void 0,
void 0,
void 0,
void 0,
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    e.cvt[r] = o * e.ppem / e.font.unitsPerEm
},
xn.bind(void 0, 2),
xn.bind(void 0, 3),
In.bind(void 0, 1),
In.bind(void 0, 2),
In.bind(void 0, 3),
function(e) {

    var n,
    o = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.round = Jt, 192 & o) {

        case 0:
        n = .5;
        break;
        case 64:
        n = 1;
        break;
        case 128:
        n = 2;
        break;
        default:
        throw new Error("invalid SROUND value")
    }
switch (e.srPeriod = n, 48 & o) {

    case 0:
    e.srPhase = 0;
    break;
    case 16:
    e.srPhase = .25 * n;
    break;
    case 32:
    e.srPhase = .5 * n;
    break;
    case 48:
    e.srPhase = .75 * n;
    break;
    default:
    throw new Error("invalid SROUND value")
}
o &= 15,
e.srThreshold = 0   == =  o ? 0 : (o / 8 - .5) * n
},
function(e) {

    var n,
    o = e.stack.pop();
    switch (t.DEBUG  &&  e.step, e.round = Jt, 192 & o) {

        case 0:
        n = Math.sqrt(2) / 2;
        break;
        case 64:
        n = Math.sqrt(2);
        break;
        case 128:
        n = 2 * Math.sqrt(2);
        break;
        default:
        throw new Error("invalid S45ROUND value")
    }
switch (e.srPeriod = n, 48 & o) {

    case 0:
    e.srPhase = 0;
    break;
    case 16:
    e.srPhase = .25 * n;
    break;
    case 32:
    e.srPhase = .5 * n;
    break;
    case 48:
    e.srPhase = .75 * n;
    break;
    default:
    throw new Error("invalid S45ROUND value")
}
o &= 15,
e.srThreshold = 0   == =  o ? 0 : (o / 8 - .5) * n
},
void 0,
void 0,
function(e) {

    t.DEBUG  &&  e.step,
    e.round = Xt
},
void 0,
function(e) {

    t.DEBUG  &&  e.step,
    e.round = Kt
},
function(e) {

    t.DEBUG  &&  e.step,
    e.round = qt
},
gn,
gn,
void 0,
void 0,
void 0,
void 0,
void 0,
function(e) {

    e.stack.pop(),
    t.DEBUG  &&  e.step
},
Pn.bind(void 0, 0),
Pn.bind(void 0, 1),
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = 0;
    t.DEBUG  &&  e.step,
    1 & o  &&  (r = 35),
    32 & o  &&  (r |= 4096),
    n.push(r)
},
void 0,
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop(),
    a = n.pop();
    t.DEBUG  &&  e.step,
    n.push(r),
    n.push(o),
    n.push(a)
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(Math.max(r, o))
},
function(e) {

    var n = e.stack,
    o = n.pop(),
    r = n.pop();
    t.DEBUG  &&  e.step,
    n.push(Math.min(r, o))
},
function(e) {

    e.stack.pop(),
    t.DEBUG  &&  e.step
},
function(e) {

    var n = e.stack.pop(),
    o = e.stack.pop();
    switch (t.DEBUG  &&  e.step, n) {

        case 1:
        return void(e.inhibitGridFit = !!o);
        case 2:
        return void(e.ignoreCvt = !!o);
        default:
        throw new Error("invalid INSTCTRL[] selector")
    }
},
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
wn.bind(void 0, 1),
wn.bind(void 0, 2),
wn.bind(void 0, 3),
wn.bind(void 0, 4),
wn.bind(void 0, 5),
wn.bind(void 0, 6),
wn.bind(void 0, 7),
wn.bind(void 0, 8),
Rn.bind(void 0, 1),
Rn.bind(void 0, 2),
Rn.bind(void 0, 3),
Rn.bind(void 0, 4),
Rn.bind(void 0, 5),
Rn.bind(void 0, 6),
Rn.bind(void 0, 7),
Rn.bind(void 0, 8),
Mn.bind(void 0, 0, 0, 0, 0, 0),
Mn.bind(void 0, 0, 0, 0, 0, 1),
Mn.bind(void 0, 0, 0, 0, 0, 2),
Mn.bind(void 0, 0, 0, 0, 0, 3),
Mn.bind(void 0, 0, 0, 0, 1, 0),
Mn.bind(void 0, 0, 0, 0, 1, 1),
Mn.bind(void 0, 0, 0, 0, 1, 2),
Mn.bind(void 0, 0, 0, 0, 1, 3),
Mn.bind(void 0, 0, 0, 1, 0, 0),
Mn.bind(void 0, 0, 0, 1, 0, 1),
Mn.bind(void 0, 0, 0, 1, 0, 2),
Mn.bind(void 0, 0, 0, 1, 0, 3),
Mn.bind(void 0, 0, 0, 1, 1, 0),
Mn.bind(void 0, 0, 0, 1, 1, 1),
Mn.bind(void 0, 0, 0, 1, 1, 2),
Mn.bind(void 0, 0, 0, 1, 1, 3),
Mn.bind(void 0, 0, 1, 0, 0, 0),
Mn.bind(void 0, 0, 1, 0, 0, 1),
Mn.bind(void 0, 0, 1, 0, 0, 2),
Mn.bind(void 0, 0, 1, 0, 0, 3),
Mn.bind(void 0, 0, 1, 0, 1, 0),
Mn.bind(void 0, 0, 1, 0, 1, 1),
Mn.bind(void 0, 0, 1, 0, 1, 2),
Mn.bind(void 0, 0, 1, 0, 1, 3),
Mn.bind(void 0, 0, 1, 1, 0, 0),
Mn.bind(void 0, 0, 1, 1, 0, 1),
Mn.bind(void 0, 0, 1, 1, 0, 2),
Mn.bind(void 0, 0, 1, 1, 0, 3),
Mn.bind(void 0, 0, 1, 1, 1, 0),
Mn.bind(void 0, 0, 1, 1, 1, 1),
Mn.bind(void 0, 0, 1, 1, 1, 2),
Mn.bind(void 0, 0, 1, 1, 1, 3),
Mn.bind(void 0, 1, 0, 0, 0, 0),
Mn.bind(void 0, 1, 0, 0, 0, 1),
Mn.bind(void 0, 1, 0, 0, 0, 2),
Mn.bind(void 0, 1, 0, 0, 0, 3),
Mn.bind(void 0, 1, 0, 0, 1, 0),
Mn.bind(void 0, 1, 0, 0, 1, 1),
Mn.bind(void 0, 1, 0, 0, 1, 2),
Mn.bind(void 0, 1, 0, 0, 1, 3),
Mn.bind(void 0, 1, 0, 1, 0, 0),
Mn.bind(void 0, 1, 0, 1, 0, 1),
Mn.bind(void 0, 1, 0, 1, 0, 2),
Mn.bind(void 0, 1, 0, 1, 0, 3),
Mn.bind(void 0, 1, 0, 1, 1, 0),
Mn.bind(void 0, 1, 0, 1, 1, 1),
Mn.bind(void 0, 1, 0, 1, 1, 2),
Mn.bind(void 0, 1, 0, 1, 1, 3),
Mn.bind(void 0, 1, 1, 0, 0, 0),
Mn.bind(void 0, 1, 1, 0, 0, 1),
Mn.bind(void 0, 1, 1, 0, 0, 2),
Mn.bind(void 0, 1, 1, 0, 0, 3),
Mn.bind(void 0, 1, 1, 0, 1, 0),
Mn.bind(void 0, 1, 1, 0, 1, 1),
Mn.bind(void 0, 1, 1, 0, 1, 2),
Mn.bind(void 0, 1, 1, 0, 1, 3),
Mn.bind(void 0, 1, 1, 1, 0, 0),
Mn.bind(void 0, 1, 1, 1, 0, 1),
Mn.bind(void 0, 1, 1, 1, 0, 2),
Mn.bind(void 0, 1, 1, 1, 0, 3),
Mn.bind(void 0, 1, 1, 1, 1, 0),
Mn.bind(void 0, 1, 1, 1, 1, 1),
Mn.bind(void 0, 1, 1, 1, 1, 2),
Mn.bind(void 0, 1, 1, 1, 1, 3)],
Ln.prototype.setState = function(e, t) {

    return this.state[e] = t,
    this.activeState = {

        key: e,
        value: this.state[e]
    },
this.activeState
},
Ln.prototype.getState = function(e) {

    return this.state[e]  ||  null
},
kn.prototype.inboundIndex = function(e) {

    return e  >=  0  &&  e < this.tokens.length
},
kn.prototype.composeRUD = function(e) {

    var t = this,
    n = e.map((function(e) {

        return t[e[0]].apply(t, e.slice(1).concat(true))
    })),
o = function(e) {

    return "object"  ==  typeof e  &&  e.hasOwnProperty("FAIL")
};
if (n.every(o)) return {

    FAIL: "composeRUD: one or more operations hasn't completed successfully",
    report: n.filter(o)
};
this.dispatch("composeRUD", [n.filter((function(e) {

        return !o(e)
    }))])
},
kn.prototype.replaceRange = function(e, t, n, o) {

    t = null  ! ==   t ? t : this.tokens.length;
    var r = n.every((function(e) {

        return e instanceof Ln
    }));
if (!isNaN(e)  &&  this.inboundIndex(e)  &&  r) {

    var a = this.tokens.splice.apply(this.tokens, [e, t].concat(n));
    return o  ||  this.dispatch("replaceToken", [e, t, n]),
    [a,
        n]
}
return {

    FAIL: "replaceRange: invalid tokens or startIndex."
}
},
kn.prototype.replaceToken = function(e, t, n) {

    if (!isNaN(e)  &&  this.inboundIndex(e)  &&  t instanceof Ln) {

        var o = this.tokens.splice(e, 1, t);
        return n  ||  this.dispatch("replaceToken", [e, t]),
        [o[0],
            t]
    }
return {

    FAIL: "replaceToken: invalid token or index."
}
},
kn.prototype.removeRange = function(e, t, n) {

    t = isNaN(t) ? this.tokens.length : t;
    var o = this.tokens.splice(e, t);
    return n  ||  this.dispatch("removeRange", [o, e, t]),
    o
},
kn.prototype.removeToken = function(e, t) {

    if (!isNaN(e)  &&  this.inboundIndex(e)) {

        var n = this.tokens.splice(e, 1);
        return t  ||  this.dispatch("removeToken", [n, e]),
        n
    }
return {

    FAIL: "removeToken: invalid token index."
}
},
kn.prototype.insertToken = function(e, t, n) {

    return e.every((function(e) {

        return e instanceof Ln
    })) ? (this.tokens.splice.apply(this.tokens, [t, 0].concat(e)), n  ||  this.dispatch("insertToken", [e, t]), e) : {

    FAIL: "insertToken: invalid token(s)."
}
},
kn.prototype.registerModifier = function(e, t, n) {

    this.events.newToken.subscribe((function(o, r) {

        var a = [o, r],
        i = [o, r];
        if (null   == =  t  ||  !0   == =  t.apply(this, a)) {

            var s = n.apply(this, i);
            o.setState(e, s)
        }
})),
this.registeredModifiers.push(e)
},
Bn.prototype.subscribe = function(e) {

    return "function"  ==  typeof e ? this.subscribers.push(e) - 1 : {

        FAIL: "invalid '" + this.eventId + "' event handler"
    }
},
Bn.prototype.unsubscribe = function(e) {

    this.subscribers.splice(e, 1)
},
An.prototype.setCurrentIndex = function(e) {

    this.index = e,
    this.current = this.context[e],
    this.backtrack = this.context.slice(0, e),
    this.lookahead = this.context.slice(e + 1)
},
An.prototype.get = function(e) {

    switch (!0) {

        case 0   == =  e:
        return this.current;
        case e < 0  &&  Math.abs(e)  <=  this.backtrack.length:
        return this.backtrack.slice(e)[0];
        case e > 0  &&  e  <=  this.lookahead.length:
        return this.lookahead[e - 1];
        default:
        return null
    }
},
kn.prototype.rangeToText = function(e) {

    if (e instanceof Dn) return this.getRangeTokens(e).map((function(e) {

        return e.char
    })).join("")
},
kn.prototype.getText = function() {

    return this.tokens.map((function(e) {

        return e.char
    })).join("")
},
kn.prototype.getContext = function(e) {

    return this.registeredContexts[e]  ||  null
},
kn.prototype.on = function(e, t) {

    var n = this.events[e];
    return n ? n.subscribe(t) : null
},
kn.prototype.dispatch = function(e, t) {

    var n = this,
    o = this.events[e];
    o instanceof Bn  &&  o.subscribers.forEach((function(e) {

        e.apply(n, t  ||  [])
    }))
},
kn.prototype.registerContextChecker = function(e, t, n) {

    if (this.getContext(e)) return {

        FAIL: "context name '" + e + "' is already registered."
    };
if ("function"  !=  typeof t) return {

    FAIL: "missing context start check."
};
if ("function"  !=  typeof n) return {

    FAIL: "missing context end check."
};
var o = new On(e, t, n);
return this.registeredContexts[e] = o,
this.contextCheckers.push(o),
o
},
kn.prototype.getRangeTokens = function(e) {

    var t = e.startIndex + e.endOffset;
    return [].concat(this.tokens.slice(e.startIndex, t))
},
kn.prototype.getContextRanges = function(e) {

    var t = this.getContext(e);
    return t ? t.ranges : {

        FAIL: "context checker '" + e + "' is not registered."
    }
},
kn.prototype.resetContextsRanges = function() {

    var e = this.registeredContexts;
    for (var t in e)
    if (e.hasOwnProperty(t)) {

        e[t].ranges = []
    }
},
kn.prototype.updateContextsRanges = function() {

    this.resetContextsRanges();
    for (var e = this.tokens.map((function(e) {

        return e.char
    })), t = 0; t < e.length; t++) {

    var n = new An(e, t);
    this.runContextCheck(n)
}
this.dispatch("updateContextsRanges", [this.registeredContexts])
},
kn.prototype.setEndOffset = function(e, t) {

    var n = new Dn(this.getContext(t).openRange.startIndex, e, t),
    o = this.getContext(t).ranges;
    return n.rangeId = t + "." + o.length,
    o.push(n),
    this.getContext(t).openRange = null,
    n
},
kn.prototype.runContextCheck = function(e) {

    var t = this,
    n = e.index;
    this.contextCheckers.forEach((function(o) {

        var r = o.contextName,
        a = t.getContext(r).openRange;
        if (!a  &&  o.checkStart(e)  &&  (a = new Dn(n, null, r), t.getContext(r).openRange = a, t.dispatch("contextStart", [r, n])), a  &&  o.checkEnd(e)) {

            var i = n - a.startIndex + 1,
            s = t.setEndOffset(i, r);
            t.dispatch("contextEnd", [r, s])
        }
}))
},
kn.prototype.tokenize = function(e) {

    this.tokens = [],
    this.resetContextsRanges();
    var t = Array.from(e);
    this.dispatch("start");
    for (var n = 0; n < t.length; n++) {

        var o = t[n],
        r = new An(t, n);
        this.dispatch("next", [r]),
        this.runContextCheck(r);
        var a = new Ln(o);
        this.tokens.push(a),
        this.dispatch("newToken", [a, r])
    }
return this.dispatch("end", [this.tokens]),
this.tokens
},
Vn.prototype.getDefaultScriptFeaturesIndexes = function() {

    for (var e = this.font.tables.gsub.scripts, t = 0; t < e.length; t++) {

        var n = e[t];
        if ("DFLT"   == =  n.tag) return n.script.defaultLangSys.featureIndexes
    }
return []
},
Vn.prototype.getScriptFeaturesIndexes = function(e) {

    if (!this.font.tables.gsub) return [];
    if (!e) return this.getDefaultScriptFeaturesIndexes();
    for (var t = this.font.tables.gsub.scripts, n = 0; n < t.length; n++) {

        var o = t[n];
        if (o.tag   == =  e  &&  o.script.defaultLangSys) return o.script.defaultLangSys.featureIndexes;
        var r = o.langSysRecords;
        if (r)
        for (var a = 0; a < r.length; a++) {

            var i = r[a];
            if (i.tag   == =  e) return i.langSys.featureIndexes
        }
}
return this.getDefaultScriptFeaturesIndexes()
},
Vn.prototype.mapTagsToFeatures = function(e, t) {

    for (var n = {
    }, o = 0; o < e.length; o++) {

    var r = e[o].tag,
    a = e[o].feature;
    n[r] = a
}
this.features[t].tags = n
},
Vn.prototype.getScriptFeatures = function(e) {

    var t = this.features[e];
    if (this.features.hasOwnProperty(e)) return t;
    var n = this.getScriptFeaturesIndexes(e);
    if (!n) return null;
    var o = this.font.tables.gsub;
    return t = n.map((function(e) {

        return o.features[e]
    })),
this.features[e] = t,
this.mapTagsToFeatures(t, e),
t
},
Vn.prototype.getSubstitutionType = function(e, t) {

    return e.lookupType.toString() + t.substFormat.toString()
},
Vn.prototype.getLookupMethod = function(e, t) {

    var n = this;
    switch (this.getSubstitutionType(e, t)) {

        case "11":
        return function(e) {

            return Xn.apply(n, [e, t])
        };
    case "12":
    return function(e) {

        return Hn.apply(n, [e, t])
    };
case "63":
return function(e) {

    return Zn.apply(n, [e, t])
};
case "41":
return function(e) {

    return Kn.apply(n, [e, t])
};
case "21":
return function(e) {

    return qn.apply(n, [e, t])
};
default:
throw new Error("lookupType: " + e.lookupType + " - substFormat: " + t.substFormat + " is not yet supported")
}
},
Vn.prototype.lookupFeature = function(e) {

    var t = e.contextParams,
    n = t.index,
    o = this.getFeature({

        tag: e.tag,
        script: e.script
    });
if (!o) return new Error("font '" + this.font.names.fullName.en + "' doesn't support feature '" + e.tag + "' for script '" + e.script + "'.");
for (var r = this.getFeatureLookups(o), a = [].concat(t.context), i = 0;
i < r.length;
i++)
for (var s = r[i], c = this.getLookupSubtables(s), l = 0; l < c.length; l++) {

    var d = c[l],
    u = this.getSubstitutionType(s, d),
    h = this.getLookupMethod(s, d),
    f = void 0;
    switch (u) {

        case "11":
        (f = h(t.current))  &&  a.splice(n, 1, new Yn({

            id: 11,
            tag: e.tag,
            substitution: f
        }));
    break;
    case "12":
    (f = h(t.current))  &&  a.splice(n, 1, new Yn({

        id: 12,
        tag: e.tag,
        substitution: f
    }));
break;
case "63":
f = h(t),
Array.isArray(f)  &&  f.length  &&  a.splice(n, 1, new Yn({

    id: 63,
    tag: e.tag,
    substitution: f
}));
break;
case "41":
(f = h(t))  &&  a.splice(n, 1, new Yn({

    id: 41,
    tag: e.tag,
    substitution: f
}));
break;
case "21":
(f = h(t.current))  &&  a.splice(n, 1, new Yn({

    id: 21,
    tag: e.tag,
    substitution: f
}))
}
t = new An(a, n),
Array.isArray(f)  &&  !f.length  ||  (f = null)
}
return a.length ? a : null
},
Vn.prototype.supports = function(e) {

    if (!e.script) return !1;
    this.getScriptFeatures(e.script);
    var t = this.features.hasOwnProperty(e.script);
    if (!e.tag) return t;
    var n = this.features[e.script].some((function(t) {

        return t.tag   == =  e.tag
    }));
return t  &&  n
},
Vn.prototype.getLookupSubtables = function(e) {

    return e.subtables  ||  null
},
Vn.prototype.getLookupByIndex = function(e) {

    return this.font.tables.gsub.lookups[e]  ||  null
},
Vn.prototype.getFeatureLookups = function(e) {

    return e.lookupListIndexes.map(this.getLookupByIndex.bind(this))
},
Vn.prototype.getFeature = function(e) {

    if (!this.font) return {

        FAIL: "parse font was found"
    };
this.features.hasOwnProperty(e.script)  ||  this.getScriptFeatures(e.script);
var t = this.features[e.script];
return t ? t.tags[e.tag] ? this.features[e.script].tags[e.tag] : null : {

    FAIL: "parse feature for script " + e.script
}
};
var Jn = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return null   == =  n  &&  Nn(t)  ||  !Nn(n)  &&  Nn(t)
    },
endCheck: function(e) {

    var t = e.get(1);
    return null   == =  t  ||  !Nn(t)
}
};
var $n = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return (Nn(t)  ||  Un(t))  &&  !Nn(n)
    },
endCheck: function(e) {

    var t = e.get(1);
    switch (!0) {

        case null   == =  t:
        return !0;
        case !Nn(t)  &&  !Un(t):
        // Class: n
var n = function(e) {

            return /\s/.test(e)
        }(t);
    if (!n) return !0;
    if (n) {

        if (!e.lookahead.some((function(e) {

            return Nn(e)  ||  Un(e)
        }))) return !0
}
break;
default:
return !1
}
}
};
var Qn = {

    11: function(e, t, n) {

        t[n].setState(e.tag, e.substitution)
    },
12: function(e, t, n) {

    t[n].setState(e.tag, e.substitution)
},
63: function(e, t, n) {

    e.substitution.forEach((function(o, r) {

        t[n + r].setState(e.tag, o)
    }))
},
41: function(e, t, n) {

    var o = t[n];
    o.setState(e.tag, e.substitution.ligGlyph);
    for (var r = e.substitution.components.length, a = 0; a < r; a++)(o = t[n + a + 1]).setState("deleted", !0)
}
};

function eo(e, t, n) {

    e instanceof Yn  &&  Qn[e.id]  &&  Qn[e.id](e, t, n)
}

function to(e) {

    var t = this,
    n = "arab",
    o = this.featuresTags[n],
    r = this.tokenizer.getRangeTokens(e);
    if (1  ! ==   r.length) {

        var a = new An(r.map((function(e) {

            return e.getState("glyphIndex")
        })), 0),
    i = new An(r.map((function(e) {

        return e.char
    })), 0);
r.forEach((function(e, s) {

    if (!Un(e.char)) {

        a.setCurrentIndex(s), i.setCurrentIndex(s);
        var c, l = 0;
        switch (function(e) {

            for (var t = [].concat(e.backtrack), n = t.length - 1; n  >=  0; n--) {

                var o = t[n],
                r = Gn(o),
                a = Un(o);
                if (!r  &&  !a) return !0;
                if (r) return !1
            }
        return !1
    }(i)  &&  (l |= 1), function(e) {

    if (Gn(e.current)) return !1;
    for (var t = 0; t < e.lookahead.length; t++)
    if (!Un(e.lookahead[t])) return !0;
    return !1
}(i)  &&  (l |= 2), l) {

case 1:
c = "fina";
break;
case 2:
c = "init";
break;
case 3:
c = "medi"
}
if (-1  ! ==   o.indexOf(c)) {

    var d = t.query.lookupFeature({

        tag: c,
        script: n,
        contextParams: a
    });
if (d instanceof Error) return console.info(d.message);
d.forEach((function(e, t) {

    e instanceof Yn  &&  (eo(e, r, t), a.context[t] = e.substitution)
}))
}
}
}))
}
}

function no(e, t) {

    return new An(e.map((function(e) {

        return e.activeState.value
    })), t  ||  0)
}

function oo(e) {

    var t = this,
    n = this.tokenizer.getRangeTokens(e),
    o = no(n);
    o.context.forEach((function(e, r) {

        o.setCurrentIndex(r);
        var a = t.query.lookupFeature({

            tag: "rlig",
            script: "arab",
            contextParams: o
        });
    a.length  &&  (a.forEach((function(e) {

        return eo(e, n, r)
    })), o = no(n))
}))
}
var ro = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return null   == =  n  &&  zn(t)  ||  !zn(n)  &&  zn(t)
    },
endCheck: function(e) {

    var t = e.get(1);
    return null   == =  t  ||  !zn(t)
}
};

function ao(e, t) {

    return new An(e.map((function(e) {

        return e.activeState.value
    })), t  ||  0)
}

function io(e) {

    var t = this,
    n = this.tokenizer.getRangeTokens(e),
    o = ao(n);
    o.context.forEach((function(e, r) {

        o.setCurrentIndex(r);
        var a = t.query.lookupFeature({

            tag: "liga",
            script: "latn",
            contextParams: o
        });
    a.length  &&  (a.forEach((function(e) {

        return eo(e, n, r)
    })), o = ao(n))
}))
}

function so(e) {

    this.baseDir = e  ||  "ltr",
    this.tokenizer = new kn,
    this.featuresTags = {
    }
}

function co(e) {

    var t = this.contextChecks[e + "Check"];
    return this.tokenizer.registerContextChecker(e, t.startCheck, t.endCheck)
}

function lo() {

    return co.call(this, "latinWord"),
    co.call(this, "arabicWord"),
    co.call(this, "arabicSentence"),
    this.tokenizer.tokenize(this.text)
}

function uo() {

    var e = this;
    this.tokenizer.getContextRanges("arabicSentence").forEach((function(t) {

        var n = e.tokenizer.getRangeTokens(t);
        e.tokenizer.replaceRange(t.startIndex, t.endOffset, n.reverse())
    }))
}

function ho() {

    if (-1   == =  this.tokenizer.registeredModifiers.indexOf("glyphIndex")) throw new Error("glyphIndex modifier is required to apply arabic presentation features.")
}

function fo() {

    var e = this;
    this.featuresTags.hasOwnProperty("arab")  &&  (ho.call(this), this.tokenizer.getContextRanges("arabicWord").forEach((function(t) {

        to.call(e, t)
    })))
}

function go() {

    var e = this,
    t = "arab";
    this.featuresTags.hasOwnProperty(t)  &&  (-1  ! ==   this.featuresTags[t].indexOf("rlig")  &&  (ho.call(this), this.tokenizer.getContextRanges("arabicWord").forEach((function(t) {

        oo.call(e, t)
    }))))
}

function po() {

    var e = this,
    t = "latn";
    this.featuresTags.hasOwnProperty(t)  &&  (-1  ! ==   this.featuresTags[t].indexOf("liga")  &&  (ho.call(this), this.tokenizer.getContextRanges("latinWord").forEach((function(t) {

        io.call(e, t)
    }))))
}

function font(e) {

    (e = e  ||  {
    }).tables = e.tables  ||  {
},
e.empty  ||  (Ot(e.familyName, "When creating a new Font object, familyName is required."), Ot(e.styleName, "When creating a new Font object, styleName is required."), Ot(e.unitsPerEm, "When creating a new Font object, unitsPerEm is required."), Ot(e.ascender, "When creating a new Font object, ascender is required."), Ot(e.descender  <=  0, "When creating a new Font object, negative descender value is required."), this.names = {

    fontFamily: {

        en: e.familyName  ||  " "
    },
fontSubfamily: {

    en: e.styleName  ||  " "
},
fullName: {

    en: e.fullName  ||  e.familyName + " " + e.styleName
},
postScriptName: {

    en: e.postScriptName  ||  (e.familyName + e.styleName).replace(/\s/g, "")
},
designer: {

    en: e.designer  ||  " "
},
designerURL: {

    en: e.designerURL  ||  " "
},
manufacturer: {

    en: e.manufacturer  ||  " "
},
manufacturerURL: {

    en: e.manufacturerURL  ||  " "
},
license: {

    en: e.license  ||  " "
},
licenseURL: {

    en: e.licenseURL  ||  " "
},
version: {

    en: e.version  ||  "Version 0.1"
},
description: {

    en: e.description  ||  " "
},
copyright: {

    en: e.copyright  ||  " "
},
trademark: {

    en: e.trademark  ||  " "
}
}, this.unitsPerEm = e.unitsPerEm  ||  1e3, this.ascender = e.ascender, this.descender = e.descender, this.createdTimestamp = e.createdTimestamp, this.tables = Object.assign(e.tables, {

os2: Object.assign({

    usWeightClass: e.weightClass  ||  this.usWeightClasses.MEDIUM,
    usWidthClass: e.widthClass  ||  this.usWidthClasses.MEDIUM,
    fsSelection: e.fsSelection  ||  this.fsSelectionValues.REGULAR
}, e.tables.os2)
})),
this.supported = !0,
this.glyphs = new xe.GlyphSet(this, e.glyphs  ||  []),
this.encoding = new pe(this),
this.position = new Pt(this),
this.substitution = new wt(this),
this.tables = this.tables  ||  {
},
this._push = null,
this._hmtxTableData = {
},
Object.defineProperty(this, "hinting", {

    get: function() {

        return this._hinting ? this._hinting : "truetype"   == =  this.outlinesFormat ? this._hinting = new jt(this) : void 0
    }
})
}

function mo(e, t) {

    var n = JSON.stringify(e),
    o = 256;
    for (var r in t) {

        var a = parseInt(r);
        if (a  &&  !(a < 256)) {

            if (JSON.stringify(t[r])   == =  n) return a;
            o  <=  a  &&  (o = a + 1)
        }
}
return t[o] = e,
o
}

function bo(e, t, n) {

    var o = mo(t.name, n);
    return [{

            name: "tag_" + e,
            type: "TAG",
            value: t.tag
        },
    {

        name: "minValue_" + e,
        type: "FIXED",
        value: t.minValue << 16
    },
{

    name: "defaultValue_" + e,
    type: "FIXED",
    value: t.defaultValue << 16
},
{

    name: "maxValue_" + e,
    type: "FIXED",
    value: t.maxValue << 16
},
{

    name: "flags_" + e,
    type: "USHORT",
    value: 0
},
{

    name: "nameID_" + e,
    type: "USHORT",
    value: o
}]
}

function vo(e, t, n) {

    var o = {
    },
r = new _parse.Parser(e, t);
return o.tag = r.parseTag(),
o.minValue = r.parseFixed(),
o.defaultValue = r.parseFixed(),
o.maxValue = r.parseFixed(),
r.skip("uShort", 1),
o.name = n[r.parseUShort()]  ||  {
},
o
}

function To(e, t, n, o) {

    for (var r = [{

            name: "nameID_" + e,
            type: "USHORT",
            value: mo(t.name, o)
        }, {

        name: "flags_" + e,
        type: "USHORT",
        value: 0
    }], a = 0; a < n.length; ++a) {

var i = n[a].tag;
r.push({

    name: "axis_" + e + " " + i,
    type: "FIXED",
    value: t.coordinates[i] << 16
})
}
return r
}

function _o(e, t, n, o) {

    var r = {
    },
a = new _parse.Parser(e, t);
r.name = o[a.parseUShort()]  ||  {
},
a.skip("uShort", 1),
r.coordinates = {
};
for (var i = 0; i < n.length; ++i) r.coordinates[n[i].tag] = a.parseFixed();
return r
}
so.prototype.setText = function(e) {

    this.text = e
},
so.prototype.contextChecks = {

    latinWordCheck: ro,
    arabicWordCheck: Jn,
    arabicSentenceCheck: $n
},
so.prototype.registerFeatures = function(e, t) {

    var n = this,
    o = t.filter((function(t) {

        return n.query.supports({

            script: e,
            tag: t
        })
}));
this.featuresTags.hasOwnProperty(e) ? this.featuresTags[e] = this.featuresTags[e].concat(o) : this.featuresTags[e] = o
},
so.prototype.applyFeatures = function(e, t) {

    if (!e) throw new Error("parse valid font was provided to apply features");
    this.query  ||  (this.query = new Vn(e));
    for (var n = 0; n < t.length; n++) {

        var o = t[n];
        this.query.supports({

            script: o.script
        })  &&  this.registerFeatures(o.script, o.tags)
}
},
so.prototype.registerModifier = function(e, t, n) {

    this.tokenizer.registerModifier(e, t, n)
},
so.prototype.checkContextReady = function(e) {

    return !!this.tokenizer.getContext(e)
},
so.prototype.applyFeaturesToContexts = function() {

    this.checkContextReady("arabicWord")  &&  (fo.call(this), go.call(this)),
    this.checkContextReady("latinWord")  &&  po.call(this),
    this.checkContextReady("arabicSentence")  &&  uo.call(this)
},
so.prototype.processText = function(e) {

    this.text  &&  this.text   == =  e  ||  (this.setText(e), lo.call(this), this.applyFeaturesToContexts())
},
so.prototype.getBidiText = function(e) {

    return this.processText(e),
    this.tokenizer.getText()
},
so.prototype.getTextGlyphs = function(e) {

    this.processText(e);
    for (var t = [], n = 0; n < this.tokenizer.tokens.length; n++) {

        var o = this.tokenizer.tokens[n];
        if (!o.state.deleted) {

            var r = o.activeState.value;
            t.push(Array.isArray(r) ? r[0] : r)
        }
}
return t
},
font.prototype.hasChar = function(e) {

    return null  ! ==   this.encoding.charToGlyphIndex(e)
},
font.prototype.charToGlyphIndex = function(e) {

    return this.encoding.charToGlyphIndex(e)
},
font.prototype.charToGlyph = function(e) {

    var t = this.charToGlyphIndex(e),
    n = this.glyphs.get(t);
    return n  ||  (n = this.glyphs.get(0)),
    n
},
font.prototype.updateFeatures = function(e) {

    return this.defaultRenderOptions.features.map((function(t) {

        return "latn"   == =  t.script ? {

            script: "latn",
            tags: t.tags.filter((function(t) {

                return e[t]
            }))
    } : t
}))
},
font.prototype.stringToGlyphs = function(e, t) {

    var n = this,
    o = new so;
    o.registerModifier("glyphIndex", null, (function(e) {

        return n.charToGlyphIndex(e.char)
    }));
var r = t ? this.updateFeatures(t.features) : this.defaultRenderOptions.features;
o.applyFeatures(this, r);
for (var a = o.getTextGlyphs(e), i = a.length, s = new Array(i), c = this.glyphs.get(0), l = 0; l < i; l  +=  1) s[l] = this.glyphs.get(a[l])  ||  c;
return s
},
font.prototype.nameToGlyphIndex = function(e) {

    return this.glyphNames.nameToGlyphIndex(e)
},
font.prototype.nameToGlyph = function(e) {

    var t = this.nameToGlyphIndex(e),
    n = this.glyphs.get(t);
    return n  ||  (n = this.glyphs.get(0)),
    n
},
font.prototype.glyphIndexToName = function(e) {

    return this.glyphNames.glyphIndexToName ? this.glyphNames.glyphIndexToName(e) : ""
},
font.prototype.getKerningValue = function(e, t) {

    e = e.index  ||  e,
    t = t.index  ||  t;
    var n = this.position.defaultKerningTables;
    return n ? this.position.getKerningValue(n, e, t) : this.kerningPairs[e + ", " + t]  ||  0
},
font.prototype.defaultRenderOptions = {

    kerning: !0,
    features: [{

            script: "arab",
            tags: ["init",
                "medi",
                "fina",
                "rlig"]
        },
    {

        script: "latn",
        tags: ["liga",
            "rlig"]
    }]
},
font.prototype.forEachGlyph = function(e, t, n, o, r, a) {

    t = void 0  ! ==   t ? t : 0,
    n = void 0  ! ==   n ? n : 0,
    o = void 0  ! ==   o ? o : 72,
    r = Object.assign({
    }, this.defaultRenderOptions, r);
var i,
s = 1 / this.unitsPerEm * o,
c = this.stringToGlyphs(e, r);
if (r.kerning) {

    var l = r.script  ||  this.position.getDefaultScriptName();
    i = this.position.getKerningTables(l, r.language)
}
for (var d = 0; d < c.length; d  +=  1) {

    var u = c[d];
    if (a.call(this, u, t, n, o, r), u.advanceWidth  &&  (t  +=  u.advanceWidth * s), r.kerning  &&  d < c.length - 1) t  +=  (i ? this.position.getKerningValue(i, u.index, c[d + 1].index) : this.getKerningValue(u, c[d + 1])) * s;
    r.letterSpacing ? t  +=  r.letterSpacing * o : r.tracking  &&  (t  +=  r.tracking / 1e3 * o)
}
return t
},
font.prototype.getPath = function(e, t, n, o, r) {

    var a = new path;
    return this.forEachGlyph(e, t, n, o, r, (function(e, t, n, o) {

        var i = e.getPath(t, n, o, r, this);
        a.extend(i)
    })),
a
},
font.prototype.getPaths = function(e, t, n, o, r) {

    var a = [];
    return this.forEachGlyph(e, t, n, o, r, (function(e, t, n, o) {

        var i = e.getPath(t, n, o, r, this);
        a.push(i)
    })),
a
},
font.prototype.getAdvanceWidth = function(e, t, n) {

    return this.forEachGlyph(e, 0, 0, t, n, (function() {
    }))
},
font.prototype.draw = function(e, t, n, o, r, a) {

    this.getPath(t, n, o, r, a).draw(e)
},
font.prototype.drawPoints = function(e, t, n, o, r, a) {

    this.forEachGlyph(t, n, o, r, a, (function(t, n, o, r) {

        t.drawPoints(e, n, o, r)
    }))
},
font.prototype.drawMetrics = function(e, t, n, o, r, a) {

    this.forEachGlyph(t, n, o, r, a, (function(t, n, o, r) {

        t.drawMetrics(e, n, o, r)
    }))
},
font.prototype.getEnglishName = function(e) {

    var t = this.names[e];
    if (t) return t.en
},
font.prototype.validate = function() {

    var e = this;

    function t(t) {

        var n = e.getEnglishName(t);
        n  &&  n.trim().length
    }
t("fontFamily"),
t("weightName"),
t("manufacturer"),
t("copyright"),
t("version"),
this.unitsPerEm
},
font.prototype.toTables = function() {

    return Ct.fontToTable(this)
},
font.prototype.toBuffer = function() {

    return console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead."),
    this.toArrayBuffer()
},
font.prototype.toArrayBuffer = function() {

    for (var e = this.toTables().encode(), t = new ArrayBuffer(e.length), n = new Uint8Array(t), o = 0; o < e.length; o++) n[o] = e[o];
    return t
},
font.prototype.download = function(e) {

    var t = this.getEnglishName("fontFamily"),
    n = this.getEnglishName("fontSubfamily");
    e = e  ||  t.replace(/\s/g, "") + "-" + n + ".otf";
    var r = this.toArrayBuffer();
    if ("undefined"  !=  typeof window)
    if (window.URL = window.URL  ||  window.webkitURL, window.URL) {

        var a = new DataView(r),
        i = new Blob([a], {

            type: "font/opentype"
        }),
    s = document.createElement("a");
    s.href = window.URL.createObjectURL(i),
    s.download = e;
    var c = document.createEvent("MouseEvents");
    c.initEvent("click", !0, !1),
    s.dispatchEvent(c)
} else console.warn("Font file could not be downloaded. Try using a different browser.");
else {

    var l = o(0),
    d = Dt(r);
    l.writeFileSync(e, d)
}
},
font.prototype.fsSelectionValues = {

    ITALIC: 1,
    UNDERSCORE: 2,
    NEGATIVE: 4,
    OUTLINED: 8,
    STRIKEOUT: 16,
    BOLD: 32,
    REGULAR: 64,
    USER_TYPO_METRICS: 128,
    WWS: 256,
    OBLIQUE: 512
},
font.prototype.usWidthClasses = {

    ULTRA_CONDENSED: 1,
    EXTRA_CONDENSED: 2,
    CONDENSED: 3,
    SEMI_CONDENSED: 4,
    MEDIUM: 5,
    SEMI_EXPANDED: 6,
    EXPANDED: 7,
    EXTRA_EXPANDED: 8,
    ULTRA_EXPANDED: 9
},
font.prototype.usWeightClasses = {

    THIN: 100,
    EXTRA_LIGHT: 200,
    LIGHT: 300,
    NORMAL: 400,
    MEDIUM: 500,
    SEMI_BOLD: 600,
    BOLD: 700,
    EXTRA_BOLD: 800,
    BLACK: 900
};
var Co = {

    make: function(e, t) {

        var n = new ee.Table("fvar", [{

                name: "version",
                type: "ULONG",
                value: 65536
            }, {

            name: "offsetToData",
            type: "USHORT",
            value: 0
        }, {

        name: "countSizePairs",
        type: "USHORT",
        value: 2
    }, {

    name: "axisCount",
    type: "USHORT",
    value: e.axes.length
}, {

name: "axisSize",
type: "USHORT",
value: 20
}, {

name: "instanceCount",
type: "USHORT",
value: e.instances.length
}, {

name: "instanceSize",
type: "USHORT",
value: 4 + 4 * e.axes.length
}]);
n.offsetToData = n.sizeOf();
for (var o = 0; o < e.axes.length; o++) n.fields = n.fields.concat(bo(o, e.axes[o], t));
for (var r = 0; r < e.instances.length; r++) n.fields = n.fields.concat(To(r, e.instances[r], e.axes, t));
return n
},
parse: function(e, t, n) {

    var o = new _parse.Parser(e, t),
    r = o.parseULong();
    D.argument(65536   == =  r, "Unsupported fvar table version.");
    var a = o.parseOffset16();
    o.skip("uShort", 1);
    for (var i = o.parseUShort(), s = o.parseUShort(), c = o.parseUShort(), l = o.parseUShort(), d = [], u = 0; u < i; u++) d.push(vo(e, t + a + u * s, n));
    for (var h = [], f = t + a + i * s, g = 0; g < c; g++) h.push(_o(e, f + g * l, d, n));
    return {

        axes: d,
        instances: h
    }
}
},
Eo = function() {

    return {

        coverage: this.parsePointer(ie.coverage),
        attachPoints: this.parseList(ie.pointer(ie.uShortList))
    }
},
xo = function() {

    var e = this.parseUShort();
    return D.argument(1   == =  e  ||  2   == =  e  ||  3   == =  e, "Unsupported CaretValue table version."),
    1   == =  e ? {

        coordinate: this.parseShort()
    } : 2   == =  e ? {

    pointindex: this.parseShort()
} : 3   == =  e ? {

coordinate: this.parseShort()
} : void 0
},
So = function() {

    return this.parseList(ie.pointer(xo))
},
Io = function() {

    return {

        coverage: this.parsePointer(ie.coverage),
        ligGlyphs: this.parseList(ie.pointer(So))
    }
},
Po = function() {

    return this.parseUShort(),
    this.parseList(ie.pointer(ie.coverage))
};
var wo = {

    parse: function(e, t) {

        var n = new ie(e, t = t  ||  0),
        o = n.parseVersion(1);
        D.argument(1   == =  o  ||  1.2   == =  o  ||  1.3   == =  o, "Unsupported GDEF table version.");
        var r = {

            version: o,
            classDef: n.parsePointer(ie.classDef),
            attachList: n.parsePointer(Eo),
            ligCaretList: n.parsePointer(Io),
            markAttachClassDef: n.parsePointer(ie.classDef)
        };
    return o  >=  1.2  &&  (r.markGlyphSets = n.parsePointer(Po)),
    r
}
},
Ro = new Array(10);
Ro[1] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    return 1   == =  t ? {

        posFormat: 1,
        coverage: this.parsePointer(ie.coverage),
        value: this.parseValueRecord()
    } : 2   == =  t ? {

    posFormat: 2,
    coverage: this.parsePointer(ie.coverage),
    values: this.parseValueRecordList()
} : void D.assert(!1, "0x" + e.toString(16) + ": GPOS lookup type 1 format must be 1 or 2.")
},
Ro[2] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    D.assert(1   == =  t  ||  2   == =  t, "0x" + e.toString(16) + ": GPOS lookup type 2 format must be 1 or 2.");
    var n = this.parsePointer(ie.coverage),
    o = this.parseUShort(),
    r = this.parseUShort();
    if (1   == =  t) return {

        posFormat: t,
        coverage: n,
        valueFormat1: o,
        valueFormat2: r,
        pairSets: this.parseList(ie.pointer(ie.list((function() {

            return {

                secondGlyph: this.parseUShort(),
                value1: this.parseValueRecord(o),
                value2: this.parseValueRecord(r)
            }
    }))))
};
if (2   == =  t) {

    var a = this.parsePointer(ie.classDef),
    i = this.parsePointer(ie.classDef),
    s = this.parseUShort(),
    c = this.parseUShort();
    return {

        posFormat: t,
        coverage: n,
        valueFormat1: o,
        valueFormat2: r,
        classDef1: a,
        classDef2: i,
        class1Count: s,
        class2Count: c,
        classRecords: this.parseList(s, ie.list(c, (function() {

            return {

                value1: this.parseValueRecord(o),
                value2: this.parseValueRecord(r)
            }
    })))
}
}
},
Ro[3] = function() {

    return {

        error: "GPOS Lookup 3 not supported"
    }
},
Ro[4] = function() {

    return {

        error: "GPOS Lookup 4 not supported"
    }
},
Ro[5] = function() {

    return {

        error: "GPOS Lookup 5 not supported"
    }
},
Ro[6] = function() {

    return {

        error: "GPOS Lookup 6 not supported"
    }
},
Ro[7] = function() {

    return {

        error: "GPOS Lookup 7 not supported"
    }
},
Ro[8] = function() {

    return {

        error: "GPOS Lookup 8 not supported"
    }
},
Ro[9] = function() {

    return {

        error: "GPOS Lookup 9 not supported"
    }
};
var Mo = new Array(10);
var Lo = {

    parse: function(e, t) {

        var n = new ie(e, t = t  ||  0),
        o = n.parseVersion(1);
        return D.argument(1   == =  o  ||  1.1   == =  o, "Unsupported GPOS table version " + o),
        1   == =  o ? {

            version: o,
            scripts: n.parseScriptList(),
            features: n.parseFeatureList(),
            lookups: n.parseLookupList(Ro)
        } : {

        version: o,
        scripts: n.parseScriptList(),
        features: n.parseFeatureList(),
        lookups: n.parseLookupList(Ro),
        variations: n.parseFeatureVariationsList()
    }
},
make: function(e) {

    return new ee.Table("GPOS", [{

            name: "version",
            type: "ULONG",
            value: 65536
        }, {

        name: "scripts",
        type: "TABLE",
        value: new ee.ScriptList(e.scripts)
    }, {

    name: "features",
    type: "TABLE",
    value: new ee.FeatureList(e.features)
}, {

name: "lookups",
type: "TABLE",
value: new ee.LookupList(e.lookups, Mo)
}])
}
};
var Do = {

    parse: function(e, t) {

        var n = new _parse.Parser(e, t),
        o = n.parseUShort();
        if (0   == =  o) return function(e) {

            var t = {
            };
        e.skip("uShort");
        var n = e.parseUShort();
        D.argument(0   == =  n, "Unsupported kern sub-table version."),
        e.skip("uShort", 2);
        var o = e.parseUShort();
        e.skip("uShort", 3);
        for (var r = 0; r < o; r  +=  1) {

            var a = e.parseUShort(),
            i = e.parseUShort(),
            s = e.parseShort();
            t[a + ", " + i] = s
        }
    return t
}(n);
if (1   == =  o) return function(e) {

    var t = {
    };
e.skip("uShort"),
e.parseULong() > 1  &&  console.warn("Only the first kern subtable is supported."),
e.skip("uLong");
var n = 255 & e.parseUShort();
if (e.skip("uShort"), 0   == =  n) {

    var o = e.parseUShort();
    e.skip("uShort", 3);
    for (var r = 0; r < o; r  +=  1) {

        var a = e.parseUShort(),
        i = e.parseUShort(),
        s = e.parseShort();
        t[a + ", " + i] = s
    }
}
return t
}(n);
throw new Error("Unsupported kern table version (" + o + ").")
}
};
var Oo = {

    parse: function(e, t, n, o) {

        for (var r = new _parse.Parser(e, t), a = o ? r.parseUShort : r.parseULong, i = [], s = 0; s < n + 1; s  +=  1) {

            var c = a.call(r);
            o  &&  (c  *=  2),
            i.push(c)
        }
    return i
}
};

function Ao(e, t) {

    o(0).readFile(e, (function(e, n) {

        if (e) return t(e.message);
        t(null, Lt(n))
    }))
}

function Bo(e, t) {

    var n = new XMLHttpRequest;
    n.open("get", e, !0),
    n.responseType = "arraybuffer",
    n.onload = function() {

        return n.response ? t(null, n.response) : t("Font could not be loaded: " + n.statusText)
    },
n.onerror = function() {

    t("Font could not be loaded")
},
n.send()
}

function Fo(e, t) {

    for (var n = [], o = 12, r = 0; r < t; r  +=  1) {

        var a = _parse.getTag(e, o),
        i = _parse.getULong(e, o + 4),
        s = _parse.getULong(e, o + 8),
        c = _parse.getULong(e, o + 12);
        n.push({

            tag: a,
            checksum: i,
            offset: s,
            length: c,
            compression: !1
        }),
    o  +=  16
}
return n
}

function ko(e, t) {

    if ("WOFF"   == =  t.compression) {

        var n = new Uint8Array(e.buffer, t.offset + 2, t.compressedLength - 2),
        o = new Uint8Array(t.length);
        if (I(n, o), o.byteLength  ! ==   t.length) throw new Error("Decompression error: " + t.tag + " decompressed length doesn't match recorded length");
        return {

            data: new DataView(o.buffer, 0),
            offset: 0
        }
}
return {

    data: e,
    offset: t.offset
}
}

function parse(e, t) {

    var n,
    o;
    t = null  ==  t ? {
    } : t;
var r,
a,
i,
s,
c,
l,
d,
u,
h,
f,
g,
p,
y,
m = new font({

    empty: !0
}),
b = new DataView(e, 0),
v = [],
T = _parse.getTag(b, 0);
if (T   == =  String.fromCharCode(0, 1, 0, 0)  ||  "true"   == =  T  ||  "typ1"   == =  T) m.outlinesFormat = "truetype",
v = Fo(b, r = _parse.getUShort(b, 4));
else if ("OTTO"   == =  T) m.outlinesFormat = "cff",
v = Fo(b, r = _parse.getUShort(b, 4));
else {

    if ("wOFF"  ! ==   T) throw new Error("Unsupported OpenType signature " + T);
    var _ = _parse.getTag(b, 4);
    if (_   == =  String.fromCharCode(0, 1, 0, 0)) m.outlinesFormat = "truetype";
    else {

        if ("OTTO"  ! ==   _) throw new Error("Unsupported OpenType flavor " + T);
        m.outlinesFormat = "cff"
    }
v = function(e, t) {

    for (var n = [], o = 44, r = 0; r < t; r  +=  1) {

        var a,
        i = _parse.getTag(e, o),
        s = _parse.getULong(e, o + 4),
        c = _parse.getULong(e, o + 8),
        l = _parse.getULong(e, o + 12);
        a = c < l  &&  "WOFF",
        n.push({

            tag: i,
            offset: s,
            compression: a,
            compressedLength: c,
            length: l
        }),
    o  +=  20
}
return n
}(b, r = _parse.getUShort(b, 12))
}
for (var C = 0; C < r; C  +=  1) {

    var E = v[C],
    x = void 0;
    switch (E.tag) {

        case "cmap":
        x = ko(b, E),
        m.tables.cmap = de.parse(x.data, x.offset),
        m.encoding = new ye(m.tables.cmap);
        break;
        case "cvt ":
        x = ko(b, E),
        y = new _parse.Parser(x.data, x.offset),
        m.tables.cvt = y.parseShortList(E.length / 2);
        break;
        case "fvar":
        i = E;
        break;
        case "fpgm":
        x = ko(b, E),
        y = new _parse.Parser(x.data, x.offset),
        m.tables.fpgm = y.parseByteList(E.length);
        break;
        case "head":
        x = ko(b, E),
        m.tables.head = je.parse(x.data, x.offset),
        m.unitsPerEm = m.tables.head.unitsPerEm,
        n = m.tables.head.indexToLocFormat;
        break;
        case "hhea":
        x = ko(b, E),
        m.tables.hhea = Xe.parse(x.data, x.offset),
        m.ascender = m.tables.hhea.ascender,
        m.descender = m.tables.hhea.descender,
        m.numberOfHMetrics = m.tables.hhea.numberOfHMetrics;
        break;
        case "hmtx":
        u = E;
        break;
        case "ltag":
        x = ko(b, E),
        o = We.parse(x.data, x.offset);
        break;
        case "maxp":
        x = ko(b, E),
        m.tables.maxp = Ze.parse(x.data, x.offset),
        m.numGlyphs = m.tables.maxp.numGlyphs;
        break;
        case "name":
        g = E;
        break;
        case "OS/2":
        x = ko(b, E),
        m.tables.os2 = lt.parse(x.data, x.offset);
        break;
        case "post":
        x = ko(b, E),
        m.tables.post = dt.parse(x.data, x.offset),
        m.glyphNames = new be(m.tables.post);
        break;
        case "prep":
        x = ko(b, E),
        y = new _parse.Parser(x.data, x.offset),
        m.tables.prep = y.parseByteList(E.length);
        break;
        case "glyf":
        s = E;
        break;
        case "loca":
        f = E;
        break;
        case "CFF ":
        a = E;
        break;
        case "kern":
        h = E;
        break;
        case "GDEF":
        c = E;
        break;
        case "GPOS":
        l = E;
        break;
        case "GSUB":
        d = E;
        break;
        case "meta":
        p = E
    }
}
var S = ko(b, g);
if (m.tables.name = st.parse(S.data, S.offset, o), m.names = m.tables.name, s  &&  f) {

    var I = 0   == =  n,
    P = ko(b, f),
    boundingBox = Oo.parse(P.data, P.offset, m.numGlyphs, I),
    path = ko(b, s);
    m.glyphs = Yt.parse(path.data, path.offset, boundingBox, m, t)
} else {

if (!a) throw new Error("Font doesn't contain TrueType or CFF outlines.");
var M = ko(b, a);
Ye.parse(M.data, M.offset, m, t)
}
var L = ko(b, u);
if (He.parse(m, L.data, L.offset, m.numberOfHMetrics, m.numGlyphs, m.glyphs, t), ve(m, t), h) {

    var D = ko(b, h);
    m.kerningPairs = Do.parse(D.data, D.offset)
} else m.kerningPairs = {
};
if (c) {

    var O = ko(b, c);
    m.tables.gdef = wo.parse(O.data, O.offset)
}
if (l) {

    var A = ko(b, l);
    m.tables.gpos = Lo.parse(A.data, A.offset),
    m.position.init()
}
if (d) {

    var B = ko(b, d);
    m.tables.gsub = gt.parse(B.data, B.offset)
}
if (i) {

    var F = ko(b, i);
    m.tables.fvar = Co.parse(F.data, F.offset, m.names)
}
if (p) {

    var k = ko(b, p);
    m.tables.meta = pt.parse(k.data, k.offset),
    m.metas = m.tables.meta
}
return m
}

function load(e, t, n) {

    n = null  ==  n ? {
    } : n;
var o = "undefined"  ==  typeof window  &&  !n.isUrl ? Ao : Bo;
return new Promise((function(r, a) {

    o(e, (function(e, o) {

        if (e) {

            if (t) return t(e);
            a(e)
        }
    var i;
    try {

        i = parse(o, n)
    } catch (e) {

    if (t) return t(e, null);
    a(e)
}
if (t) return t(null, i);
r(i)
}))
}))
}

function loadSync(e, t) {

    return parse(Lt(o(0).readFileSync(e)), t)
}
var zo = Object.freeze({

    __proto__: null,
    Font: font,
    Glyph: glyph,
    Path: path,
    BoundingBox: boundingBox,
    _parse: _parse,
    parse: parse,
    load: load,
    loadSync: loadSync
});
n.default = zo
}.call(this, o("GmLw").Buffer)
}
