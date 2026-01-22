/**
 * Module: module_n_Jb
 * Original ID: n+Jb
 */

function(module, exports, __nested_webpack_require_508380__) {

    "use strict";
    (function(global) {

        var numeric = exports;
        void 0  ! ==   global  &&  (global.numeric = numeric), numeric.version = "1.2.6", numeric.bench = function(e, t) {

            var n, o, a;
            for (void 0   == =  t  &&  (t = 15), o = .5, n = new Date;;) {

                for (a = o  *=  2; a > 3; a  -=  4) e(), e(), e(), e();
                for (; a > 0;) e(), a--;
                if (new Date - n > t) break
            }
        for (a = o; a > 3; a  -=  4) e(), e(), e(), e();
        for (; a > 0;) e(), a--;
        return 1e3 * (3 * o - 1) / (new Date - n)
    }, numeric._myIndexOf = function(e) {

    var t, n = this.length;
    for (t = 0; t < n; ++t)
    if (this[t]   == =  e) return t;
    return -1
}, numeric.myIndexOf = Array.prototype.indexOf ? Array.prototype.indexOf : numeric._myIndexOf, numeric.Function = Function, numeric.precision = 4, numeric.largeArray = 50, numeric.prettyPrint = function(e) {

function t(e) {

    if (0   == =  e) return "0";
    if (isNaN(e)) return "NaN";
    if (e < 0) return "-" + t(-e);
    if (isFinite(e)) {

        var n = Math.floor(Math.log(e) / Math.log(10)),
        o = e / Math.pow(10, n),
        a = o.toPrecision(numeric.precision);
        return 10   == =  parseFloat(a)  &&  (n++, a = (o = 1).toPrecision(numeric.precision)), parseFloat(a).toString() + "e" + n.toString()
    }
return "Infinity"
}
var n = [];
return function e(o) {

    var a;
    if (void 0   == =  o) return n.push(Array(numeric.precision + 8).join(" ")), !1;
    if ("string"  ==  typeof o) return n.push('"' + o + '"'), !1;
    if ("boolean"  ==  typeof o) return n.push(o.toString()), !1;
    if ("number"  ==  typeof o) {

        var r = t(o),
        i = o.toPrecision(numeric.precision),
        s = parseFloat(o.toString()).toString(),
        c = [r, i, s, parseFloat(i).toString(), parseFloat(s).toString()];
        for (a = 1; a < c.length; a++) c[a].length < r.length  &&  (r = c[a]);
        return n.push(Array(numeric.precision + 8 - r.length).join(" ") + r), !1
    }
if (null   == =  o) return n.push("null"), !1;
if ("function"  ==  typeof o) {

    n.push(o.toString());
    var l = !1;
    for (a in o) o.hasOwnProperty(a)  &&  (l ? n.push(", \n") : n.push("\n{
        "), l = !0, n.push(a), n.push(": \n"), e(o[a]));
        return l  &&  n.push("
    }\n"), !0
}
if (o instanceof Array) {

    if (o.length > numeric.largeArray) return n.push("...Large Array..."), !0;
    for (l = !1, n.push("["), a = 0; a < o.length; a++) a > 0  &&  (n.push(", "), l  &&  n.push("\n ")), l = e(o[a]);
        return n.push("]"), !0
}
for (a in n.push("{
    "), l = !1, o) o.hasOwnProperty(a)  &&  (l  &&  n.push(", \n"), l = !0, n.push(a), n.push(": \n"), e(o[a]));
    return n.push("
}"), !0
}(e), n.join("")
}, numeric.parseDate = function(e) {

return function e(t) {

    if ("string"  ==  typeof t) return Date.parse(t.replace(/-/g, "/"));
    if (!(t instanceof Array)) throw new Error("parseDate: parameter must be arrays of strings");
    var n, o = [];
    for (n = 0; n < t.length; n++) o[n] = e(t[n]);
    return o
}(e)
}, numeric.parseFloat = function(e) {

return function e(t) {

    if ("string"  ==  typeof t) return parseFloat(t);
    if (!(t instanceof Array)) throw new Error("parseFloat: parameter must be arrays of strings");
    var n, o = [];
    for (n = 0; n < t.length; n++) o[n] = e(t[n]);
    return o
}(e)
}, numeric.parseCSV = function(e) {

var t, n, o = e.split("\n"),
a = [],
r = /(([^'", ]*)|('[^']*')|("[^"]*")), /g,
i = /^\s*(([+-]?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)|([+-]?[0-9]*(\.[0-9]+)?(e[+-]?[0-9]+)?))\s*$/,
s = function(e) {

    return e.substr(0, e.length - 1)
},
c = 0;
for (n = 0; n < o.length; n++) {

    var l, d = (o[n] + ", ").match(r);
    if (d.length > 0) {

        for (a[c] = [], t = 0; t < d.length; t++) l = s(d[t]), i.test(l) ? a[c][t] = parseFloat(l) : a[c][t] = l;
        c++
    }
}
return a
}, numeric.toCSV = function(e) {

var t, n, o, a, r, i = numeric.dim(e);
for (o = i[0], i[1], r = [], t = 0; t < o; t++) {

    for (a = [], n = 0; n < o; n++) a[n] = e[t][n].toString();
    r[t] = a.join(", ")
}
return r.join("\n") + "\n"
}, numeric.getURL = function(e) {

var t = new XMLHttpRequest;
return t.open("GET", e, !1), t.send(), t
}, numeric.imageURL = function(e) {

function t(e, t, n) {

    void 0   == =  t  &&  (t = 0), void 0   == =  n  &&  (n = e.length);
    var o, a = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117],
    r = -1;
    for (e.length, o = t; o < n; o++) r = r >>> 8 ^ a[255 & (r ^ e[o])];
    return -1 ^ r
}
var n, o, a, r, i, s, c, l, d, g, u = e[0].length,
p = e[0][0].length,
h = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, p >> 24 & 255, p >> 16 & 255, p >> 8 & 255, 255 & p, u >> 24 & 255, u >> 16 & 255, u >> 8 & 255, 255 & u, 8, 2, 0, 0, 0, -1, -2, -3, -4, -5, -6, -7, -8, 73, 68, 65, 84, 8, 29];
for (g = t(h, 12, 29), h[29] = g >> 24 & 255, h[30] = g >> 16 & 255, h[31] = g >> 8 & 255, h[32] = 255 & g, n = 1, o = 0, c = 0; c < u; c++) {

    for (c < u - 1 ? h.push(0) : h.push(1), i = 3 * p + 1 + (0   == =  c) & 255, s = 3 * p + 1 + (0   == =  c) >> 8 & 255, h.push(i), h.push(s), h.push(255 & ~i), h.push(255 & ~s), 0   == =  c  &&  h.push(0), l = 0; l < p; l++)
    for (a = 0; a < 3; a++) o = (o + (n = (n + (i = (i = e[a][c][l]) > 255 ? 255 : i < 0 ? 0 : Math.round(i))) % 65521)) % 65521, h.push(i);
    h.push(0)
}
return d = (o << 16) + n, h.push(d >> 24 & 255), h.push(d >> 16 & 255), h.push(d >> 8 & 255), h.push(255 & d), r = h.length - 41, h[33] = r >> 24 & 255, h[34] = r >> 16 & 255, h[35] = r >> 8 & 255, h[36] = 255 & r, g = t(h, 37), h.push(g >> 24 & 255), h.push(g >> 16 & 255), h.push(g >> 8 & 255), h.push(255 & g), h.push(0), h.push(0), h.push(0), h.push(0), h.push(73), h.push(69), h.push(78), h.push(68), h.push(174), h.push(66), h.push(96), h.push(130), "data:image/png;
base64, " + function(e) {

    var t, n, o, a, r, i, s, c = e.length,
    l = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
    d = "";
    for (t = 0; t < c; t  +=  3) r = ((3 & (n = e[t])) << 4) + ((o = e[t + 1]) >> 4), i = ((15 & o) << 2) + ((a = e[t + 2]) >> 6), s = 63 & a, t + 1  >=  c ? i = s = 64 : t + 2  >=  c  &&  (s = 64), d  +=  l.charAt(n >> 2) + l.charAt(r) + l.charAt(i) + l.charAt(s);
    return d
}(h)
}, numeric._dim = function(e) {

for (var t = [];
"object"  ==  typeof e;) t.push(e.length), e = e[0];
return t
}, numeric.dim = function(e) {

var t;
return "object"  ==  typeof e ? "object"  ==  typeof(t = e[0]) ? "object"  ==  typeof t[0] ? numeric._dim(e) : [e.length, t.length] : [e.length] : []
}, numeric.mapreduce = function(e, t) {

return Function("x", "accum", "_s", "_k", 'if(typeof accum   == =  "undefined") accum = ' + t + ';
\nif(typeof x   == =  "number") {

    var xi = x;
    ' + e + ';
    return accum;

}\nif(typeof _s   == =  "undefined") _s = numeric.dim(x);
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar i, xi;
\nif(_k < _s.length-1) {
    \n for(i=_n-1;i >= 0;i--) {
        \n accum = arguments.callee(x[i], accum, _s, _k+1);
        \n
    } return accum;
\n
}\nfor(i=_n-1;i >= 1;i -= 2) {

\n xi = x[i];
\n ' + e + ";
\n xi = x[i-1];
\n " + e + ";
\n
}\nif(i   == =  0) {
\n xi = x[i];
\n " + e + "\n
}\nreturn accum;
")
}, numeric.mapreduce2 = function(e, t) {

return Function("x", "var n = x.length;
\nvar i, xi;
\n" + t + ";
\nfor(i=n-1;i ! ==  -1;--i) {

    \n xi = x[i];
    \n " + e + ";
    \n
}\nreturn accum;
")
}, numeric.same = function e(t, n) {

var o, a;
if (!(t instanceof Array  &&  n instanceof Array)) return !1;
if ((a = t.length)  ! ==   n.length) return !1;
for (o = 0; o < a; o++)
if (t[o]  ! ==   n[o]) {

    if ("object"  !=  typeof t[o]) return !1;
    if (!e(t[o], n[o])) return !1
}
return !0
}, numeric.rep = function(e, t, n) {

void 0   == =  n  &&  (n = 0);
var o, a = e[n],
r = Array(a);
if (n   == =  e.length - 1) {

    for (o = a - 2; o  >=  0; o  -=  2) r[o + 1] = t, r[o] = t;
    return -1   == =  o  &&  (r[0] = t), r
}
for (o = a - 1; o  >=  0; o--) r[o] = numeric.rep(e, t, n + 1);
return r
}, numeric.dotMMsmall = function(e, t) {

var n, o, a, r, i, s, c, l, d, g, u;
for (r = e.length, i = t.length, s = t[0].length, c = Array(r), n = r - 1; n  >=  0; n--) {

    for (l = Array(s), d = e[n], a = s - 1; a  >=  0; a--) {

        for (g = d[i - 1] * t[i - 1][a], o = i - 2; o  >=  1; o  -=  2) u = o - 1, g  +=  d[o] * t[o][a] + d[u] * t[u][a];
        0   == =  o  &&  (g  +=  d[0] * t[0][a]), l[a] = g
    }
c[n] = l
}
return c
}, numeric._getCol = function(e, t, n) {

var o;
for (o = e.length - 1; o > 0; --o) n[o] = e[o][t], n[--o] = e[o][t];
0   == =  o  &&  (n[0] = e[0][t])
}, numeric.dotMMbig = function(e, t) {

var n, o, a, r = numeric._getCol,
i = t.length,
s = Array(i),
c = e.length,
l = t[0].length,
d = new Array(c),
g = numeric.dotVV;
for (--i, o = --c; - 1  ! ==   o; --o) d[o] = Array(l);
for (o = --l; - 1  ! ==   o; --o)
for (r(t, o, s), a = c; - 1  ! ==   a; --a) n = e[a], d[a][o] = g(n, s);
return d
}, numeric.dotMV = function(e, t) {

var n, o = e.length,
a = (t.length, Array(o)),
r = numeric.dotVV;
for (n = o - 1; n  >=  0; n--) a[n] = r(e[n], t);
return a
}, numeric.dotVM = function(e, t) {

var n, o, a, r, i, s, c;
for (a = e.length, r = t[0].length, i = Array(r), o = r - 1; o  >=  0; o--) {

    for (s = e[a - 1] * t[a - 1][o], n = a - 2; n  >=  1; n  -=  2) c = n - 1, s  +=  e[n] * t[n][o] + e[c] * t[c][o];
    0   == =  n  &&  (s  +=  e[0] * t[0][o]), i[o] = s
}
return i
}, numeric.dotVV = function(e, t) {

var n, o, a = e.length,
r = e[a - 1] * t[a - 1];
for (n = a - 2; n  >=  1; n  -=  2) o = n - 1, r  +=  e[n] * t[n] + e[o] * t[o];
return 0   == =  n  &&  (r  +=  e[0] * t[0]), r
}, numeric.dot = function(e, t) {

var n = numeric.dim;
switch (1e3 * n(e).length + n(t).length) {

    case 2002:
    return t.length < 10 ? numeric.dotMMsmall(e, t) : numeric.dotMMbig(e, t);
    case 2001:
    return numeric.dotMV(e, t);
    case 1002:
    return numeric.dotVM(e, t);
    case 1001:
    return numeric.dotVV(e, t);
    case 1e3:
    return numeric.mulVS(e, t);
    case 1:
    return numeric.mulSV(e, t);
    case 0:
    return e * t;
    default:
    throw new Error("numeric.dot only works on vectors and matrices")
}
}, numeric.diag = function(e) {

var t, n, o, a, r = e.length,
i = Array(r);
for (t = r - 1; t  >=  0; t--) {

    for (a = Array(r), n = t + 2, o = r - 1; o  >=  n; o  -=  2) a[o] = 0, a[o - 1] = 0;
    for (o > t  &&  (a[o] = 0), a[t] = e[t], o = t - 1; o  >=  1; o  -=  2) a[o] = 0, a[o - 1] = 0;
    0   == =  o  &&  (a[0] = 0), i[t] = a
}
return i
}, numeric.getDiag = function(e) {

var t, n = Math.min(e.length, e[0].length),
o = Array(n);
for (t = n - 1; t  >=  1; --t) o[t] = e[t][t], o[--t] = e[t][t];
return 0   == =  t  &&  (o[0] = e[0][0]), o
}, numeric.identity = function(e) {

return numeric.diag(numeric.rep([e], 1))
}, numeric.pointwise = function(e, t, n) {

void 0   == =  n  &&  (n = "");
var o, a, r = [],
i = /\[i\]$/,
s = "",
c = !1;
for (o = 0; o < e.length; o++) i.test(e[o]) ? s = a = e[o].substring(0, e[o].length - 3) : a = e[o], "ret"   == =  a  &&  (c = !0), r.push(a);
return r[e.length] = "_s", r[e.length + 1] = "_k", r[e.length + 2] = 'if(typeof _s   == =  "undefined") _s = numeric.dim(' + s + ');
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar i' + (c ? "" : ", ret = Array(_n)") + ";
\nif(_k < _s.length-1) {
    \n for(i=_n-1;i >= 0;i--) ret[i] = arguments.callee(" + e.join(", ") + ", _s, _k+1);
    \n return ret;
    \n
}\n" + n + "\nfor(i=_n-1;i ! ==  -1;--i) {
\n " + t + "\n
}\nreturn ret;
", Function.apply(null, r)
}, numeric.pointwise2 = function(e, t, n) {

void 0   == =  n  &&  (n = "");
var o, a, r = [],
i = /\[i\]$/,
s = "",
c = !1;
for (o = 0; o < e.length; o++) i.test(e[o]) ? s = a = e[o].substring(0, e[o].length - 3) : a = e[o], "ret"   == =  a  &&  (c = !0), r.push(a);
return r[e.length] = "var _n = " + s + ".length;
\nvar i" + (c ? "" : ", ret = Array(_n)") + ";
\n" + n + "\nfor(i=_n-1;i ! ==  -1;--i) {
    \n" + t + "\n
}\nreturn ret;
", Function.apply(null, r)
}, numeric._biforeach = function e(t, n, o, a, r) {

var i;
if (a  ! ==   o.length - 1)
for (i = o[a] - 1; i  >=  0; i--) e("object"  ==  typeof t ? t[i] : t, "object"  ==  typeof n ? n[i] : n, o, a + 1, r);
else r(t, n)
}, numeric._biforeach2 = function e(t, n, o, a, r) {

if (a   == =  o.length - 1) return r(t, n);
var i, s = o[a],
c = Array(s);
for (i = s - 1; i  >=  0; --i) c[i] = e("object"  ==  typeof t ? t[i] : t, "object"  ==  typeof n ? n[i] : n, o, a + 1, r);
return c
}, numeric._foreach = function e(t, n, o, a) {

var r;
if (o  ! ==   n.length - 1)
for (r = n[o] - 1; r  >=  0; r--) e(t[r], n, o + 1, a);
else a(t)
}, numeric._foreach2 = function e(t, n, o, a) {

if (o   == =  n.length - 1) return a(t);
var r, i = n[o],
s = Array(i);
for (r = i - 1; r  >=  0; r--) s[r] = e(t[r], n, o + 1, a);
return s
}, numeric.ops2 = {

add: "+",
sub: "-",
mul: "*",
div: "/",
mod: "%",
and: " && ",
or: " || ",
eq: "  == = ",
neq: " ! ==  ",
lt: "<",
gt: ">",
leq: " <= ",
geq: " >= ",
band: "&",
bor: "|",
bxor: "^",
lshift: "<<",
rshift: ">>",
rrshift: ">>>"
}, numeric.opseq = {

addeq: " += ",
subeq: " -= ",
muleq: " *= ",
diveq: " /= ",
modeq: "%=",
lshifteq: "< <= ",
rshifteq: "> >= ",
rrshifteq: ">> >= ",
bandeq: "&=",
boreq: "|=",
bxoreq: "^="
}, numeric.mathfuns = ["abs", "acos", "asin", "atan", "ceil", "cos", "exp", "floor", "log", "round", "sin", "sqrt", "tan", "isNaN", "isFinite"], numeric.mathfuns2 = ["atan2", "pow", "max", "min"], numeric.ops1 = {

neg: "-",
not: "!",
bnot: "~",
clone: ""
}, numeric.mapreducers = {

any: ["if(xi) return true;
    ", "var accum = false;
    "],
all: ["if(!xi) return false;
    ", "var accum = true;
    "],
sum: ["accum  +=  xi;
    ", "var accum = 0;
    "],
prod: ["accum  *=  xi;
    ", "var accum = 1;
    "],
norm2Squared: ["accum  +=  xi*xi;
    ", "var accum = 0;
    "],
norminf: ["accum = max(accum, abs(xi));
    ", "var accum = 0, max = Math.max, abs = Math.abs;
    "],
norm1: ["accum  +=  abs(xi)", "var accum = 0, abs = Math.abs;
    "],
sup: ["accum = max(accum, xi);
    ", "var accum = -Infinity, max = Math.max;
    "],
inf: ["accum = min(accum, xi);
    ", "var accum = Infinity, min = Math.min;
    "]
},
function() {

    var e, t;
    for (e = 0; e < numeric.mathfuns2.length; ++e) t = numeric.mathfuns2[e], numeric.ops2[t] = t;
    for (e in numeric.ops2)
    if (numeric.ops2.hasOwnProperty(e)) {

        t = numeric.ops2[e];
        var n, o, a = "";
        - 1  ! ==   numeric.myIndexOf.call(numeric.mathfuns2, e) ? (a = "var " + t + " = Math." + t + ";
        \n", n = function(e, n, o) {

            return e + " = " + t + "(" + n + ", " + o + ")"
        }, o = function(e, n) {

        return e + " = " + t + "(" + e + ", " + n + ")"
    }) : (n = function(e, n, o) {

    return e + " = " + n + " " + t + " " + o
}, o = numeric.opseq.hasOwnProperty(e + "eq") ? function(e, n) {

return e + " " + t + "= " + n
} : function(e, n) {

return e + " = " + e + " " + t + " " + n
}), numeric[e + "VV"] = numeric.pointwise2(["x[i]", "y[i]"], n("ret[i]", "x[i]", "y[i]"), a), numeric[e + "SV"] = numeric.pointwise2(["x", "y[i]"], n("ret[i]", "x", "y[i]"), a), numeric[e + "VS"] = numeric.pointwise2(["x[i]", "y"], n("ret[i]", "x[i]", "y"), a), numeric[e] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar VV = numeric." + e + "VV, VS = numeric." + e + "VS, SV = numeric." + e + 'SV;
\nvar dim = numeric.dim;
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof x   == =  "object") {
        \n if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(x), 0, VV);
        \n else x = numeric._biforeach2(x, y, dim(x), 0, VS);
        \n
    } else if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(y), 0, SV);
\n else ' + o("x", "y") + "\n
}\nreturn x;
\n"), numeric[t] = numeric[e], numeric[e + "eqV"] = numeric.pointwise2(["ret[i]", "x[i]"], o("ret[i]", "x[i]"), a), numeric[e + "eqS"] = numeric.pointwise2(["ret[i]", "x"], o("ret[i]", "x"), a), numeric[e + "eq"] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar V = numeric." + e + "eqV, S = numeric." + e + 'eqS\nvar s = numeric.dim(x);
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof y   == =  "object") numeric._biforeach(x, y, s, 0, V);
    \n else numeric._biforeach(x, y, s, 0, S);
    \n
}\nreturn x;
\n')
}
for (e = 0; e < numeric.mathfuns2.length; ++e) t = numeric.mathfuns2[e], delete numeric.ops2[t];
for (e = 0; e < numeric.mathfuns.length; ++e) t = numeric.mathfuns[e], numeric.ops1[t] = t;
for (e in numeric.ops1) numeric.ops1.hasOwnProperty(e)  &&  (a = "", t = numeric.ops1[e], -1  ! ==   numeric.myIndexOf.call(numeric.mathfuns, e)  &&  Math.hasOwnProperty(t)  &&  (a = "var " + t + " = Math." + t + ";
\n"), numeric[e + "eqV"] = numeric.pointwise2(["ret[i]"], "ret[i] = " + t + "(ret[i]);
", a), numeric[e + "eq"] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "x\nvar i;
\nvar V = numeric." + e + "eqV;
\nvar s = numeric.dim(x);
\nnumeric._foreach(x, s, 0, V);
\nreturn x;
\n"), numeric[e + "V"] = numeric.pointwise2(["x[i]"], "ret[i] = " + t + "(x[i]);
", a), numeric[e] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "(x)\nvar i;
\nvar V = numeric." + e + "V;
\nvar s = numeric.dim(x);
\nreturn numeric._foreach2(x, s, 0, V);
\n"));
for (e = 0; e < numeric.mathfuns.length; ++e) t = numeric.mathfuns[e], delete numeric.ops1[t];
for (e in numeric.mapreducers) numeric.mapreducers.hasOwnProperty(e)  &&  (t = numeric.mapreducers[e], numeric[e + "V"] = numeric.mapreduce2(t[0], t[1]), numeric[e] = Function("x", "s", "k", t[1] + 'if(typeof x  ! ==   "object") {

    xi = x;
    \n' + t[0] + ';
    \n return accum;
    \n
}if(typeof s   == =  "undefined") s = numeric.dim(x);
\nif(typeof k   == =  "undefined") k = 0;
\nif(k   == =  s.length-1) return numeric.' + e + "V(x);
\nvar xi;
\nvar n = x.length, i;
\nfor(i=n-1;i ! ==  -1;--i) {
    \n xi = arguments.callee(x[i]);
    \n" + t[0] + ";
    \n
}\nreturn accum;
\n"))
}(), numeric.truncVV = numeric.pointwise(["x[i]", "y[i]"], "ret[i] = round(x[i]/y[i])*y[i];
", "var round = Math.round;
"), numeric.truncVS = numeric.pointwise(["x[i]", "y"], "ret[i] = round(x[i]/y)*y;
", "var round = Math.round;
"), numeric.truncSV = numeric.pointwise(["x", "y[i]"], "ret[i] = round(x/y[i])*y[i];
", "var round = Math.round;
"), numeric.trunc = function(e, t) {

    return "object"  ==  typeof e ? "object"  ==  typeof t ? numeric.truncVV(e, t) : numeric.truncVS(e, t) : "object"  ==  typeof t ? numeric.truncSV(e, t) : Math.round(e / t) * t
}, numeric.inv = function(e) {

var t, n, o, a, r, i, s, c = numeric.dim(e),
l = Math.abs,
d = c[0],
g = c[1],
u = numeric.clone(e),
p = numeric.identity(d);
for (i = 0; i < g; ++i) {

    var h = -1,
    f = -1;
    for (r = i; r  ! ==   d; ++r)(s = l(u[r][i])) > f  &&  (h = r, f = s);
    for (n = u[h], u[h] = u[i], u[i] = n, a = p[h], p[h] = p[i], p[i] = a, e = n[i], s = i; s  ! ==   g; ++s) n[s]  /=  e;
    for (s = g - 1; - 1  ! ==   s; --s) a[s]  /=  e;
    for (r = d - 1; - 1  ! ==   r; --r)
    if (r  ! ==   i) {

        for (t = u[r], o = p[r], e = t[i], s = i + 1; s  ! ==   g; ++s) t[s]  -=  n[s] * e;
        for (s = g - 1; s > 0; --s) o[s]  -=  a[s] * e, o[--s]  -=  a[s] * e;
        0   == =  s  &&  (o[0]  -=  a[0] * e)
    }
}
return p
}, numeric.det = function(e) {

var t = numeric.dim(e);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: det() only works on square matrices");
var n, o, a, r, i, s, c, l, d = t[0],
g = 1,
u = numeric.clone(e);
for (o = 0; o < d - 1; o++) {

    for (a = o, n = o + 1; n < d; n++) Math.abs(u[n][o]) > Math.abs(u[a][o])  &&  (a = n);
    for (a  ! ==   o  &&  (c = u[a], u[a] = u[o], u[o] = c, g  *=  -1), r = u[o], n = o + 1; n < d; n++) {

        for (s = (i = u[n])[o] / r[o], a = o + 1; a < d - 1; a  +=  2) l = a + 1, i[a]  -=  r[a] * s, i[l]  -=  r[l] * s;
        a  ! ==   d  &&  (i[a]  -=  r[a] * s)
    }
if (0   == =  r[o]) return 0;
g  *=  r[o]
}
return g * u[o][o]
}, numeric.transpose = function(e) {

var t, n, o, a, r, i = e.length,
s = e[0].length,
c = Array(s);
for (n = 0; n < s; n++) c[n] = Array(i);
for (t = i - 1; t  >=  1; t  -=  2) {

    for (a = e[t], o = e[t - 1], n = s - 1; n  >=  1; --n)(r = c[n])[t] = a[n], r[t - 1] = o[n], (r = c[--n])[t] = a[n], r[t - 1] = o[n];
    0   == =  n  &&  ((r = c[0])[t] = a[0], r[t - 1] = o[0])
}
if (0   == =  t) {

    for (o = e[0], n = s - 1; n  >=  1; --n) c[n][0] = o[n], c[--n][0] = o[n];
    0   == =  n  &&  (c[0][0] = o[0])
}
return c
}, numeric.negtranspose = function(e) {

var t, n, o, a, r, i = e.length,
s = e[0].length,
c = Array(s);
for (n = 0; n < s; n++) c[n] = Array(i);
for (t = i - 1; t  >=  1; t  -=  2) {

    for (a = e[t], o = e[t - 1], n = s - 1; n  >=  1; --n)(r = c[n])[t] = -a[n], r[t - 1] = -o[n], (r = c[--n])[t] = -a[n], r[t - 1] = -o[n];
    0   == =  n  &&  ((r = c[0])[t] = -a[0], r[t - 1] = -o[0])
}
if (0   == =  t) {

    for (o = e[0], n = s - 1; n  >=  1; --n) c[n][0] = -o[n], c[--n][0] = -o[n];
    0   == =  n  &&  (c[0][0] = -o[0])
}
return c
}, numeric._random = function e(t, n) {

var o, a, r = t[n],
i = Array(r);
if (n   == =  t.length - 1) {

    for (a = Math.random, o = r - 1; o  >=  1; o  -=  2) i[o] = a(), i[o - 1] = a();
    return 0   == =  o  &&  (i[0] = a()), i
}
for (o = r - 1; o  >=  0; o--) i[o] = e(t, n + 1);
return i
}, numeric.random = function(e) {

return numeric._random(e, 0)
}, numeric.norm2 = function(e) {

return Math.sqrt(numeric.norm2Squared(e))
}, numeric.linspace = function(e, t, n) {

if (void 0   == =  n  &&  (n = Math.max(Math.round(t - e) + 1, 1)), n < 2) return 1   == =  n ? [e] : [];
var o, a = Array(n);
for (o = --n; o  >=  0; o--) a[o] = (o * t + (n - o) * e) / n;
return a
}, numeric.getBlock = function(e, t, n) {

var o = numeric.dim(e);
return function e(a, r) {

    var i, s = t[r],
    c = n[r] - s,
    l = Array(c);
    if (r   == =  o.length - 1) {

        for (i = c; i  >=  0; i--) l[i] = a[i + s];
        return l
    }
for (i = c; i  >=  0; i--) l[i] = e(a[i + s], r + 1);
return l
}(e, 0)
}, numeric.setBlock = function(e, t, n, o) {

var a = numeric.dim(e);
return function e(o, r, i) {

    var s, c = t[i],
    l = n[i] - c;
    if (i   == =  a.length - 1)
    for (s = l; s  >=  0; s--) o[s + c] = r[s];
    for (s = l; s  >=  0; s--) e(o[s + c], r[s], i + 1)
}(e, o, 0), e
}, numeric.getRange = function(e, t, n) {

var o, a, r, i, s = t.length,
c = n.length,
l = Array(s);
for (o = s - 1; - 1  ! ==   o; --o)
for (l[o] = Array(c), r = l[o], i = e[t[o]], a = c - 1; - 1  ! ==   a; --a) r[a] = i[n[a]];
return l
}, numeric.blockMatrix = function(e) {

var t = numeric.dim(e);
if (t.length < 4) return numeric.blockMatrix([e]);
var n, o, a, r, i, s = t[0],
c = t[1];
for (n = 0, o = 0, a = 0; a < s; ++a) n  +=  e[a][0].length;
for (r = 0; r < c; ++r) o  +=  e[0][r][0].length;
var l = Array(n);
for (a = 0; a < n; ++a) l[a] = Array(o);
var d, g, u, p, h, f = 0;
for (a = 0; a < s; ++a) {

    for (d = o, r = c - 1; - 1  ! ==   r; --r)
    for (d  -=  (i = e[a][r])[0].length, u = i.length - 1; - 1  ! ==   u; --u)
    for (h = i[u], g = l[f + u], p = h.length - 1; - 1  ! ==   p; --p) g[d + p] = h[p];
    f  +=  e[a][0].length
}
return l
}, numeric.tensor = function(e, t) {

if ("number"  ==  typeof e  ||  "number"  ==  typeof t) return numeric.mul(e, t);
var n = numeric.dim(e),
o = numeric.dim(t);
if (1  ! ==   n.length  ||  1  ! ==   o.length) throw new Error("numeric: tensor product is only defined for vectors");
var a, r, i, s, c = n[0],
l = o[0],
d = Array(c);
for (r = c - 1; r  >=  0; r--) {

    for (a = Array(l), s = e[r], i = l - 1;
    i  >=  3;
    --i) a[i] = s * t[i], a[--i] = s * t[i], a[--i] = s * t[i], a[--i] = s * t[i];
    for (; i  >=  0;) a[i] = s * t[i], --i;
    d[r] = a
}
return d
}, numeric.T = function(e, t) {

this.x = e, this.y = t
}, numeric.t = function(e, t) {

return new numeric.T(e, t)
}, numeric.Tbinop = function(e, t, n, o, a) {

var r;
if (numeric.indexOf, "string"  !=  typeof a)
for (r in a = "", numeric) numeric.hasOwnProperty(r)  &&  (e.indexOf(r)  >=  0  ||  t.indexOf(r)  >=  0  ||  n.indexOf(r)  >=  0  ||  o.indexOf(r)  >=  0)  &&  r.length > 1  &&  (a  +=  "var " + r + " = numeric." + r + ";
\n");
return Function(["y"], "var x = this;
\nif(!(y instanceof numeric.T)) {

    y = new numeric.T(y);

}\n" + a + "\nif(x.y) {

if(y.y) {

    return new numeric.T(" + o + ");
    \n
}\n return new numeric.T(" + n + ");
\n
}\nif(y.y) {
\n return new numeric.T(" + t + ");
\n
}\nreturn new numeric.T(" + e + ");
\n")
}, numeric.T.prototype.add = numeric.Tbinop("add(x.x, y.x)", "add(x.x, y.x), y.y", "add(x.x, y.x), x.y", "add(x.x, y.x), add(x.y, y.y)"), numeric.T.prototype.sub = numeric.Tbinop("sub(x.x, y.x)", "sub(x.x, y.x), neg(y.y)", "sub(x.x, y.x), x.y", "sub(x.x, y.x), sub(x.y, y.y)"), numeric.T.prototype.mul = numeric.Tbinop("mul(x.x, y.x)", "mul(x.x, y.x), mul(x.x, y.y)", "mul(x.x, y.x), mul(x.y, y.x)", "sub(mul(x.x, y.x), mul(x.y, y.y)), add(mul(x.x, y.y), mul(x.y, y.x))"), numeric.T.prototype.reciprocal = function() {

var e = numeric.mul,
t = numeric.div;
if (this.y) {

    var n = numeric.add(e(this.x, this.x), e(this.y, this.y));
    return new numeric.T(t(this.x, n), t(numeric.neg(this.y), n))
}
return new T(t(1, this.x))
}, numeric.T.prototype.div = function(e) {

if (e instanceof numeric.T  ||  (e = new numeric.T(e)), e.y) return this.mul(e.reciprocal());
var t = numeric.div;
return this.y ? new numeric.T(t(this.x, e.x), t(this.y, e.x)) : new numeric.T(t(this.x, e.x))
}, numeric.T.prototype.dot = numeric.Tbinop("dot(x.x, y.x)", "dot(x.x, y.x), dot(x.x, y.y)", "dot(x.x, y.x), dot(x.y, y.x)", "sub(dot(x.x, y.x), dot(x.y, y.y)), add(dot(x.x, y.y), dot(x.y, y.x))"), numeric.T.prototype.transpose = function() {

var e = numeric.transpose,
t = this.x,
n = this.y;
return n ? new numeric.T(e(t), e(n)) : new numeric.T(e(t))
}, numeric.T.prototype.transjugate = function() {

var e = numeric.transpose,
t = this.x,
n = this.y;
return n ? new numeric.T(e(t), numeric.negtranspose(n)) : new numeric.T(e(t))
}, numeric.Tunop = function(e, t, n) {

return "string"  !=  typeof n  &&  (n = ""), Function("var x = this;
\n" + n + "\nif(x.y) {

    " + t + ";
    \n
}\n" + e + ";
\n")
}, numeric.T.prototype.exp = numeric.Tunop("return new numeric.T(ex)", "return new numeric.T(mul(cos(x.y), ex), mul(sin(x.y), ex))", "var ex = numeric.exp(x.x), cos = numeric.cos, sin = numeric.sin, mul = numeric.mul;
"), numeric.T.prototype.conj = numeric.Tunop("return new numeric.T(x.x);
", "return new numeric.T(x.x, numeric.neg(x.y));
"), numeric.T.prototype.neg = numeric.Tunop("return new numeric.T(neg(x.x));
", "return new numeric.T(neg(x.x), neg(x.y));
", "var neg = numeric.neg;
"), numeric.T.prototype.sin = numeric.Tunop("return new numeric.T(numeric.sin(x.x))", "return x.exp().sub(x.neg().exp()).div(new numeric.T(0, 2));
"), numeric.T.prototype.cos = numeric.Tunop("return new numeric.T(numeric.cos(x.x))", "return x.exp().add(x.neg().exp()).div(2);
"), numeric.T.prototype.abs = numeric.Tunop("return new numeric.T(numeric.abs(x.x));
", "return new numeric.T(numeric.sqrt(numeric.add(mul(x.x, x.x), mul(x.y, x.y))));
", "var mul = numeric.mul;
"), numeric.T.prototype.log = numeric.Tunop("return new numeric.T(numeric.log(x.x));
", "var theta = new numeric.T(numeric.atan2(x.y, x.x)), r = x.abs();
\nreturn new numeric.T(numeric.log(r.x), theta.x);
"), numeric.T.prototype.norm2 = numeric.Tunop("return numeric.norm2(x.x);
", "var f = numeric.norm2Squared;
\nreturn Math.sqrt(f(x.x)+f(x.y));
"), numeric.T.prototype.inv = function() {

    var e = this;
    if (void 0   == =  e.y) return new numeric.T(numeric.inv(e.x));
    var t, n, o, a, r, i, s, c, l, d, g, u, p, h, f, m, v, E, x = e.x.length,
    y = numeric.identity(x),
    w = numeric.rep([x, x], 0),
    b = numeric.clone(e.x),
    _ = numeric.clone(e.y);
    for (l = 0; l < x; l++) {

        for (u = (h = b[l][l]) * h + (f = _[l][l]) * f, g = l, d = l + 1; d < x; d++)(p = (h = b[d][l]) * h + (f = _[d][l]) * f) > u  &&  (g = d, u = p);
        for (g  ! ==   l  &&  (E = b[l], b[l] = b[g], b[g] = E, E = _[l], _[l] = _[g], _[g] = E, E = y[l], y[l] = y[g], y[g] = E, E = w[l], w[l] = w[g], w[g] = E), t = b[l], n = _[l], r = y[l], i = w[l], h = t[l], f = n[l], d = l + 1; d < x; d++) m = t[d], v = n[d], t[d] = (m * h + v * f) / u, n[d] = (v * h - m * f) / u;
        for (d = 0; d < x; d++) m = r[d], v = i[d], r[d] = (m * h + v * f) / u, i[d] = (v * h - m * f) / u;
        for (d = l + 1; d < x; d++) {

            for (o = b[d], a = _[d], s = y[d], c = w[d], h = o[l], f = a[l], g = l + 1; g < x; g++) m = t[g], v = n[g], o[g]  -=  m * h - v * f, a[g]  -=  v * h + m * f;
            for (g = 0; g < x; g++) m = r[g], v = i[g], s[g]  -=  m * h - v * f, c[g]  -=  v * h + m * f
        }
}
for (l = x - 1; l > 0; l--)
for (r = y[l], i = w[l], d = l - 1; d  >=  0; d--)
for (s = y[d], c = w[d], h = b[d][l], f = _[d][l], g = x - 1; g  >=  0; g--) m = r[g], v = i[g], s[g]  -=  h * m - f * v, c[g]  -=  h * v + f * m;
return new numeric.T(y, w)
}, numeric.T.prototype.get = function(e) {

var t, n = this.x,
o = this.y,
a = 0,
r = e.length;
if (o) {

    for (; a < r;) n = n[t = e[a]], o = o[t], a++;
    return new numeric.T(n, o)
}
for (; a < r;) n = n[t = e[a]], a++;
return new numeric.T(n)
}, numeric.T.prototype.set = function(e, t) {

var n, o = this.x,
a = this.y,
r = 0,
i = e.length,
s = t.x,
c = t.y;
if (0   == =  i) return c ? this.y = c : a  &&  (this.y = void 0), this.x = o, this;
if (c) {

    for (a  ||  (a = numeric.rep(numeric.dim(o), 0), this.y = a); r < i - 1;) o = o[n = e[r]], a = a[n], r++;
    return o[n = e[r]] = s, a[n] = c, this
}
if (a) {

    for (; r < i - 1;) o = o[n = e[r]], a = a[n], r++;
    return o[n = e[r]] = s, a[n] = s instanceof Array ? numeric.rep(numeric.dim(s), 0) : 0, this
}
for (; r < i - 1;) o = o[n = e[r]], r++;
return o[n = e[r]] = s, this
}, numeric.T.prototype.getRows = function(e, t) {

var n, o, a = t - e + 1,
r = Array(a),
i = this.x,
s = this.y;
for (n = e; n  <=  t; n++) r[n - e] = i[n];
if (s) {

    for (o = Array(a), n = e; n  <=  t; n++) o[n - e] = s[n];
    return new numeric.T(r, o)
}
return new numeric.T(r)
}, numeric.T.prototype.setRows = function(e, t, n) {

var o, a = this.x,
r = this.y,
i = n.x,
s = n.y;
for (o = e; o  <=  t; o++) a[o] = i[o - e];
if (s)
for (r  ||  (r = numeric.rep(numeric.dim(a), 0), this.y = r), o = e; o  <=  t; o++) r[o] = s[o - e];
else if (r)
for (o = e; o  <=  t; o++) r[o] = numeric.rep([i[o - e].length], 0);
return this
}, numeric.T.prototype.getRow = function(e) {

var t = this.x,
n = this.y;
return n ? new numeric.T(t[e], n[e]) : new numeric.T(t[e])
}, numeric.T.prototype.setRow = function(e, t) {

var n = this.x,
o = this.y,
a = t.x,
r = t.y;
return n[e] = a, r ? (o  ||  (o = numeric.rep(numeric.dim(n), 0), this.y = o), o[e] = r) : o  &&  (o = numeric.rep([a.length], 0)), this
}, numeric.T.prototype.getBlock = function(e, t) {

var n = this.x,
o = this.y,
a = numeric.getBlock;
return o ? new numeric.T(a(n, e, t), a(o, e, t)) : new numeric.T(a(n, e, t))
}, numeric.T.prototype.setBlock = function(e, t, n) {

n instanceof numeric.T  ||  (n = new numeric.T(n));
var o = this.x,
a = this.y,
r = numeric.setBlock,
i = n.x,
s = n.y;
if (s) return a  ||  (this.y = numeric.rep(numeric.dim(this), 0), a = this.y), r(o, e, t, i), r(a, e, t, s), this;
r(o, e, t, i), a  &&  r(a, e, t, numeric.rep(numeric.dim(i), 0))
}, numeric.T.rep = function(e, t) {

var n = numeric.T;
t instanceof n  ||  (t = new n(t));
var o = t.x,
a = t.y,
r = numeric.rep;
return a ? new n(r(e, o), r(e, a)) : new n(r(e, o))
}, numeric.T.diag = function(e) {

e instanceof numeric.T  ||  (e = new numeric.T(e));
var t = e.x,
n = e.y,
o = numeric.diag;
return n ? new numeric.T(o(t), o(n)) : new numeric.T(o(t))
}, numeric.T.eig = function() {

if (this.y) throw new Error("eig: not implemented for complex matrices.");
return numeric.eig(this.x)
}, numeric.T.identity = function(e) {

return new numeric.T(numeric.identity(e))
}, numeric.T.prototype.getDiag = function() {

var e = numeric,
t = this.x,
n = this.y;
return n ? new e.T(e.getDiag(t), e.getDiag(n)) : new e.T(e.getDiag(t))
}, numeric.house = function(e) {

var t = numeric.clone(e),
n = (e[0]  >=  0 ? 1 : -1) * numeric.norm2(e);
t[0]  +=  n;
var o = numeric.norm2(t);
if (0   == =  o) throw new Error("eig: internal error");
return numeric.div(t, o)
}, numeric.toUpperHessenberg = function(e) {

var t = numeric.dim(e);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: toUpperHessenberg() only works on square matrices");
var n, o, a, r, i, s, c, l, d, g, u = t[0],
p = numeric.clone(e),
h = numeric.identity(u);
for (o = 0; o < u - 2; o++) {

    for (r = Array(u - o - 1), n = o + 1; n < u; n++) r[n - o - 1] = p[n][o];
    if (numeric.norm2(r) > 0) {

        for (i = numeric.house(r), s = numeric.getBlock(p, [o + 1, o], [u - 1, u - 1]), c = numeric.tensor(i, numeric.dot(i, s)), n = o + 1; n < u; n++)
        for (l = p[n], d = c[n - o - 1], a = o; a < u; a++) l[a]  -=  2 * d[a - o];
        for (s = numeric.getBlock(p, [0, o + 1], [u - 1, u - 1]), c = numeric.tensor(numeric.dot(s, i), i), n = 0; n < u; n++)
        for (l = p[n], d = c[n], a = o + 1; a < u; a++) l[a]  -=  2 * d[a - o - 1];
        for (s = Array(u - o - 1), n = o + 1; n < u; n++) s[n - o - 1] = h[n];
        for (c = numeric.tensor(i, numeric.dot(i, s)), n = o + 1; n < u; n++)
        for (g = h[n], d = c[n - o - 1], a = 0; a < u; a++) g[a]  -=  2 * d[a]
    }
}
return {

    H: p,
    Q: h
}
}, numeric.epsilon = 2220446049250313e-31, numeric.QRFrancis = function(e, t) {

void 0   == =  t  &&  (t = 1e4), e = numeric.clone(e), numeric.clone(e);
var n, o, a, r, i, s, c, l, d, g, u, p, h, f, m, v, E, x, y = numeric.dim(e)[0],
w = numeric.identity(y);
if (y < 3) return {

    Q: w,
    B: [
        [0, y - 1]
    ]
};
var b = numeric.epsilon;
for (x = 0; x < t; x++) {

    for (v = 0; v < y - 1; v++)
    if (Math.abs(e[v + 1][v]) < b * (Math.abs(e[v][v]) + Math.abs(e[v + 1][v + 1]))) {

        var _ = numeric.QRFrancis(numeric.getBlock(e, [0, 0], [v, v]), t),
        C = numeric.QRFrancis(numeric.getBlock(e, [v + 1, v + 1], [y - 1, y - 1]), t);
        for (p = Array(v + 1), m = 0; m  <=  v; m++) p[m] = w[m];
        for (h = numeric.dot(_.Q, p), m = 0; m  <=  v; m++) w[m] = h[m];
        for (p = Array(y - v - 1), m = v + 1; m < y; m++) p[m - v - 1] = w[m];
        for (h = numeric.dot(C.Q, p), m = v + 1; m < y; m++) w[m] = h[m - v - 1];
        return {

            Q: w,
            B: _.B.concat(numeric.add(C.B, v + 1))
        }
}
var A, S, P;
for (a = e[y - 2][y - 2], r = e[y - 2][y - 1], i = e[y - 1][y - 2], l = a + (s = e[y - 1][y - 1]), c = a * s - r * i, d = numeric.getBlock(e, [0, 0], [2, 2]), l * l  >=  4 * c ? (A = .5 * (l + Math.sqrt(l * l - 4 * c)), S = .5 * (l - Math.sqrt(l * l - 4 * c)), d = numeric.add(numeric.sub(numeric.dot(d, d), numeric.mul(d, A + S)), numeric.diag(numeric.rep([3], A * S)))) : d = numeric.add(numeric.sub(numeric.dot(d, d), numeric.mul(d, l)), numeric.diag(numeric.rep([3], c))), n = [d[0][0], d[1][0], d[2][0]], o = numeric.house(n), p = [e[0], e[1], e[2]], h = numeric.tensor(o, numeric.dot(o, p)), m = 0; m < 3; m++)
for (u = e[m], f = h[m], E = 0; E < y; E++) u[E]  -=  2 * f[E];
for (p = numeric.getBlock(e, [0, 0], [y - 1, 2]), h = numeric.tensor(numeric.dot(p, o), o), m = 0; m < y; m++)
for (u = e[m], f = h[m], E = 0; E < 3; E++) u[E]  -=  2 * f[E];
for (p = [w[0], w[1], w[2]], h = numeric.tensor(o, numeric.dot(o, p)), m = 0; m < 3; m++)
for (g = w[m], f = h[m], E = 0; E < y; E++) g[E]  -=  2 * f[E];
for (v = 0; v < y - 2; v++) {

    for (E = v; E  <=  v + 1; E++)
    if (Math.abs(e[E + 1][E]) < b * (Math.abs(e[E][E]) + Math.abs(e[E + 1][E + 1]))) {

        for (_ = numeric.QRFrancis(numeric.getBlock(e, [0, 0], [E, E]), t), C = numeric.QRFrancis(numeric.getBlock(e, [E + 1, E + 1], [y - 1, y - 1]), t), p = Array(E + 1), m = 0; m  <=  E; m++) p[m] = w[m];
        for (h = numeric.dot(_.Q, p), m = 0; m  <=  E; m++) w[m] = h[m];
        for (p = Array(y - E - 1), m = E + 1; m < y; m++) p[m - E - 1] = w[m];
        for (h = numeric.dot(C.Q, p), m = E + 1; m < y; m++) w[m] = h[m - E - 1];
        return {

            Q: w,
            B: _.B.concat(numeric.add(C.B, E + 1))
        }
}
for (P = Math.min(y - 1, v + 3), n = Array(P - v), m = v + 1; m  <=  P; m++) n[m - v - 1] = e[m][v];
for (o = numeric.house(n), p = numeric.getBlock(e, [v + 1, v], [P, y - 1]), h = numeric.tensor(o, numeric.dot(o, p)), m = v + 1; m  <=  P; m++)
for (u = e[m], f = h[m - v - 1], E = v; E < y; E++) u[E]  -=  2 * f[E - v];
for (p = numeric.getBlock(e, [0, v + 1], [y - 1, P]), h = numeric.tensor(numeric.dot(p, o), o), m = 0; m < y; m++)
for (u = e[m], f = h[m], E = v + 1; E  <=  P; E++) u[E]  -=  2 * f[E - v - 1];
for (p = Array(P - v), m = v + 1; m  <=  P; m++) p[m - v - 1] = w[m];
for (h = numeric.tensor(o, numeric.dot(o, p)), m = v + 1; m  <=  P; m++)
for (g = w[m], f = h[m - v - 1], E = 0; E < y; E++) g[E]  -=  2 * f[E]
}
}
throw new Error("numeric: eigenvalue iteration does not converge -- increase maxiter?")
}, numeric.eig = function(e, t) {

var n, o, a, r, i, s, c, l, d, g, u, p, h, f, m, v, E = numeric.toUpperHessenberg(e),
x = numeric.QRFrancis(E.H, t),
y = numeric.T,
w = e.length,
b = x.B,
_ = numeric.dot(x.Q, numeric.dot(E.H, numeric.transpose(x.Q))),
C = new y(numeric.dot(x.Q, E.Q)),
A = b.length,
S = Math.sqrt;
for (o = 0; o < A; o++)
if ((n = b[o][0])   == =  b[o][1]);
else {

    if (r = n + 1, i = _[n][n], s = _[n][r], c = _[r][n], l = _[r][r], 0   == =  s  &&  0   == =  c) continue;
    (g = (d = -i - l) * d - 4 * (i * l - s * c))  >=  0 ? ((m = (i - (u = d < 0 ? -.5 * (d - S(g)) : -.5 * (d + S(g)))) * (i - u) + s * s) > (v = c * c + (l - u) * (l - u)) ? (h = (i - u) / (m = S(m)), f = s / m) : (h = c / (v = S(v)), f = (l - u) / v), a = new y([
        [f, -h],
        [h, f]
    ]), C.setRows(n, r, a.dot(C.getRows(n, r)))) : (u = -.5 * d, p = .5 * S(-g), (m = (i - u) * (i - u) + s * s) > (v = c * c + (l - u) * (l - u)) ? (h = (i - u) / (m = S(m + p * p)), f = s / m, u = 0, p  /=  m) : (h = c / (v = S(v + p * p)), f = (l - u) / v, u = p / v, p = 0), a = new y([
    [f, -h],
    [h, f]
], [
[u, p],
[p, -u]
]), C.setRows(n, r, a.dot(C.getRows(n, r))))
}
var P = C.dot(e).dot(C.transjugate()),
I = (w = e.length, numeric.T.identity(w));
for (r = 0; r < w; r++)
if (r > 0)
for (o = r - 1; o  >=  0; o--) {

    var T = P.get([o, o]),
    M = P.get([r, r]);
    numeric.neq(T.x, M.x)  ||  numeric.neq(T.y, M.y) ? (u = P.getRow(o).getBlock([o], [r - 1]), p = I.getRow(r).getBlock([o], [r - 1]), I.set([r, o], P.get([o, r]).neg().sub(u.dot(p)).div(T.sub(M)))) : I.setRow(r, I.getRow(o))
}
for (r = 0; r < w; r++) u = I.getRow(r), I.setRow(r, u.div(u.norm2()));
return I = I.transpose(), I = C.transjugate().dot(I), {

    lambda: P.getDiag(),
    E: I
}
}, numeric.ccsSparse = function(e) {

var t, n, o, a = e.length,
r = [];
for (n = a - 1; - 1  ! ==   n; --n)
for (o in t = e[n]) {

    for (o = parseInt(o); o  >=  r.length;) r[r.length] = 0;
    0  ! ==   t[o]  &&  r[o]++
}
var i = r.length,
s = Array(i + 1);
for (s[0] = 0, n = 0; n < i; ++n) s[n + 1] = s[n] + r[n];
var c = Array(s[i]),
l = Array(s[i]);
for (n = a - 1; - 1  ! ==   n; --n)
for (o in t = e[n]) 0  ! ==   t[o]  &&  (r[o]--, c[s[o] + r[o]] = n, l[s[o] + r[o]] = t[o]);
return [s, c, l]
}, numeric.ccsFull = function(e) {

var t, n, o, a, r = e[0],
i = e[1],
s = e[2],
c = numeric.ccsDim(e),
l = c[0],
d = c[1],
g = numeric.rep([l, d], 0);
for (t = 0; t < d; t++)
for (o = r[t], a = r[t + 1], n = o; n < a; ++n) g[i[n]][t] = s[n];
return g
}, numeric.ccsTSolve = function(e, t, n, o, a) {

var r, i, s, c, l, d, g, u = e[0],
p = e[1],
h = e[2],
f = u.length - 1,
m = Math.max,
v = 0;

function E(e) {

    var t;
    if (0   == =  n[e]) {

        for (n[e] = 1, t = u[e]; t < u[e + 1]; ++t) E(p[t]);
        a[v] = e, ++v
    }
}
for (void 0   == =  o  &&  (n = numeric.rep([f], 0)), void 0   == =  o  &&  (o = numeric.linspace(0, n.length - 1)), void 0   == =  a  &&  (a = []), r = o.length - 1; - 1  ! ==   r; --r) E(o[r]);
for (a.length = v, r = a.length - 1; - 1  ! ==   r; --r) n[a[r]] = 0;
for (r = o.length - 1; - 1  ! ==   r; --r) i = o[r], n[i] = t[i];
for (r = a.length - 1; - 1  ! ==   r; --r) {

    for (i = a[r], s = u[i], c = m(u[i + 1], s), l = s; l  ! ==   c; ++l)
    if (p[l]   == =  i) {

        n[i]  /=  h[l];
        break
    }
for (g = n[i], l = s; l  ! ==   c; ++l)(d = p[l])  ! ==   i  &&  (n[d]  -=  g * h[l])
}
return n
}, numeric.ccsDFS = function(e) {

this.k = Array(e), this.k1 = Array(e), this.j = Array(e)
}, numeric.ccsDFS.prototype.dfs = function(e, t, n, o, a, r) {

var i, s, c, l = 0,
d = a.length,
g = this.k,
u = this.k1,
p = this.j;
if (0   == =  o[e])
for (o[e] = 1, p[0] = e, g[0] = s = t[e], u[0] = c = t[e + 1];;)
if (s  >=  c) {

    if (a[d] = p[l], 0   == =  l) return;
    ++d, s = g[--l], c = u[l]
} else 0   == =  o[i = r[n[s]]] ? (o[i] = 1, g[l] = s, p[++l] = i, s = t[i], u[l] = c = t[i + 1]) : ++s
}, numeric.ccsLPSolve = function(e, t, n, o, a, r, i) {

var s, c, l, d, g, u, p, h, f, m = e[0],
v = e[1],
E = e[2],
x = (m.length, t[0]),
y = t[1],
w = t[2];
for (c = x[a], l = x[a + 1], o.length = 0, s = c; s < l; ++s) i.dfs(r[y[s]], m, v, n, o, r);
for (s = o.length - 1; - 1  ! ==   s; --s) n[o[s]] = 0;
for (s = c; s  ! ==   l; ++s) n[d = r[y[s]]] = w[s];
for (s = o.length - 1; - 1  ! ==   s; --s) {

    for (g = m[d = o[s]], u = m[d + 1], p = g; p < u; ++p)
    if (r[v[p]]   == =  d) {

        n[d]  /=  E[p];
        break
    }
for (f = n[d], p = g; p < u; ++p)(h = r[v[p]])  ! ==   d  &&  (n[h]  -=  f * E[p])
}
return n
}, numeric.ccsLUP1 = function(e, t) {

var n, o, a, r, i, s, c, l = e[0].length - 1,
d = [numeric.rep([l + 1], 0), [],
    []
],
g = [numeric.rep([l + 1], 0), [],
    []
],
u = d[0],
p = d[1],
h = d[2],
f = g[0],
m = g[1],
v = g[2],
E = numeric.rep([l], 0),
x = numeric.rep([l], 0),
y = numeric.ccsLPSolve,
w = (Math.max, Math.abs),
b = numeric.linspace(0, l - 1),
_ = numeric.linspace(0, l - 1),
C = new numeric.ccsDFS(l);
for (void 0   == =  t  &&  (t = 1), n = 0; n < l; ++n) {

    for (y(d, e, E, x, n, _, C), r = -1, i = -1, o = x.length - 1; - 1  ! ==   o; --o)(a = x[o])  <=  n  ||  (s = w(E[a])) > r  &&  (i = a, r = s);
    for (w(E[n]) < t * r  &&  (o = b[n], r = b[i], b[n] = r, _[r] = n, b[i] = o, _[o] = i, r = E[n], E[n] = E[i], E[i] = r), r = u[n], i = f[n], c = E[n], p[r] = b[n], h[r] = 1, ++r, o = x.length - 1; - 1  ! ==   o; --o) s = E[a = x[o]], x[o] = 0, E[a] = 0, a  <=  n ? (m[i] = a, v[i] = s, ++i) : (p[r] = b[a], h[r] = s / c, ++r);
    u[n + 1] = r, f[n + 1] = i
}
for (o = p.length - 1; - 1  ! ==   o; --o) p[o] = _[p[o]];
return {

    L: d,
    U: g,
    P: b,
    Pinv: _
}
}, numeric.ccsDFS0 = function(e) {

this.k = Array(e), this.k1 = Array(e), this.j = Array(e)
}, numeric.ccsDFS0.prototype.dfs = function(e, t, n, o, a, r, i) {

var s, c, l, d = 0,
g = a.length,
u = this.k,
p = this.k1,
h = this.j;
if (0   == =  o[e])
for (o[e] = 1, h[0] = e, u[0] = c = t[r[e]], p[0] = l = t[r[e] + 1];;) {

    if (isNaN(c)) throw new Error("Ow!");
    if (c  >=  l) {

        if (a[g] = r[h[d]], 0   == =  d) return;
        ++g, c = u[--d], l = p[d]
    } else 0   == =  o[s = n[c]] ? (o[s] = 1, u[d] = c, h[++d] = s, c = t[s = r[s]], p[d] = l = t[s + 1]) : ++c
}
}, numeric.ccsLPSolve0 = function(e, t, n, o, a, r, i, s) {

var c, l, d, g, u, p, h, f, m, v = e[0],
E = e[1],
x = e[2],
y = (v.length, t[0]),
w = t[1],
b = t[2];
for (l = y[a], d = y[a + 1], o.length = 0, c = l; c < d; ++c) s.dfs(w[c], v, E, n, o, r, i);
for (c = o.length - 1; - 1  ! ==   c; --c) n[i[g = o[c]]] = 0;
for (c = l; c  ! ==   d; ++c) n[g = w[c]] = b[c];
for (c = o.length - 1; - 1  ! ==   c; --c) {

    for (f = i[g = o[c]], u = v[g], p = v[g + 1], h = u; h < p; ++h)
    if (E[h]   == =  f) {

        n[f]  /=  x[h];
        break
    }
for (m = n[f], h = u; h < p; ++h) n[E[h]]  -=  m * x[h];
n[f] = m
}
}, numeric.ccsLUP0 = function(e, t) {

var n, o, a, r, i, s, c, l = e[0].length - 1,
d = [numeric.rep([l + 1], 0), [],
    []
],
g = [numeric.rep([l + 1], 0), [],
    []
],
u = d[0],
p = d[1],
h = d[2],
f = g[0],
m = g[1],
v = g[2],
E = numeric.rep([l], 0),
x = numeric.rep([l], 0),
y = numeric.ccsLPSolve0,
w = (Math.max, Math.abs),
b = numeric.linspace(0, l - 1),
_ = numeric.linspace(0, l - 1),
C = new numeric.ccsDFS0(l);
for (void 0   == =  t  &&  (t = 1), n = 0; n < l; ++n) {

    for (y(d, e, E, x, n, _, b, C), r = -1, i = -1, o = x.length - 1; - 1  ! ==   o; --o)(a = x[o])  <=  n  ||  (s = w(E[b[a]])) > r  &&  (i = a, r = s);
    for (w(E[b[n]]) < t * r  &&  (o = b[n], r = b[i], b[n] = r, _[r] = n, b[i] = o, _[o] = i), r = u[n], i = f[n], c = E[b[n]], p[r] = b[n], h[r] = 1, ++r, o = x.length - 1; - 1  ! ==   o; --o) s = E[b[a = x[o]]], x[o] = 0, E[b[a]] = 0, a  <=  n ? (m[i] = a, v[i] = s, ++i) : (p[r] = b[a], h[r] = s / c, ++r);
    u[n + 1] = r, f[n + 1] = i
}
for (o = p.length - 1; - 1  ! ==   o; --o) p[o] = _[p[o]];
return {

    L: d,
    U: g,
    P: b,
    Pinv: _
}
}, numeric.ccsLUP = numeric.ccsLUP0, numeric.ccsDim = function(e) {

return [numeric.sup(e[1]) + 1, e[0].length - 1]
}, numeric.ccsGetBlock = function(e, t, n) {

var o = numeric.ccsDim(e),
a = o[0],
r = o[1];
void 0   == =  t ? t = numeric.linspace(0, a - 1) : "number"  ==  typeof t  &&  (t = [t]), void 0   == =  n ? n = numeric.linspace(0, r - 1) : "number"  ==  typeof n  &&  (n = [n]);
var i, s, c, l, d = t.length,
g = n.length,
u = numeric.rep([r], 0),
p = [],
h = [],
f = [u, p, h],
m = e[0],
v = e[1],
E = e[2],
x = numeric.rep([a], 0),
y = 0,
w = numeric.rep([a], 0);
for (s = 0; s < g; ++s) {

    var b = m[l = n[s]],
    _ = m[l + 1];
    for (i = b; i < _; ++i) w[c = v[i]] = 1, x[c] = E[i];
    for (i = 0; i < d; ++i) w[t[i]]  &&  (p[y] = i, h[y] = x[t[i]], ++y);
    for (i = b; i < _; ++i) w[c = v[i]] = 0;
    u[s + 1] = y
}
return f
}, numeric.ccsDot = function(e, t) {

var n, o, a, r, i, s, c, l, d, g, u, p = e[0],
h = e[1],
f = e[2],
m = t[0],
v = t[1],
E = t[2],
x = numeric.ccsDim(e),
y = numeric.ccsDim(t),
w = x[0],
b = (x[1], y[1]),
_ = numeric.rep([w], 0),
C = numeric.rep([w], 0),
A = Array(w),
S = numeric.rep([b], 0),
P = [],
I = [],
T = [S, P, I];
for (a = 0; a  ! ==   b; ++a) {

    for (r = m[a], i = m[a + 1], d = 0, o = r; o < i; ++o)
    for (g = v[o], u = E[o], s = p[g], c = p[g + 1], n = s; n < c; ++n) 0   == =  C[l = h[n]]  &&  (A[d] = l, C[l] = 1, d  +=  1), _[l] = _[l] + f[n] * u;
    for (i = (r = S[a]) + d, S[a + 1] = i, o = d - 1; - 1  ! ==   o; --o) u = r + o, n = A[o], P[u] = n, I[u] = _[n], C[n] = 0, _[n] = 0;
    S[a + 1] = S[a] + d
}
return T
}, numeric.ccsLUPSolve = function(e, t) {

var n = e.L,
o = e.U,
a = (e.P, t[0]),
r = !1;
"object"  !=  typeof a  &&  (a = (t = [
    [0, t.length], numeric.linspace(0, t.length - 1), t
])[0], r = !0);
var i, s, c, l, d, g, u = t[1],
p = t[2],
h = n[0].length - 1,
f = a.length - 1,
m = numeric.rep([h], 0),
v = Array(h),
E = numeric.rep([h], 0),
x = Array(h),
y = numeric.rep([f + 1], 0),
w = [],
b = [],
_ = numeric.ccsTSolve,
C = 0;
for (i = 0; i < f; ++i) {

    for (d = 0, c = a[i], l = a[i + 1], s = c; s < l; ++s) g = e.Pinv[u[s]], x[d] = g, E[g] = p[s], ++d;
    for (x.length = d, _(n, E, m, x, v), s = x.length - 1; - 1  ! ==   s; --s) E[x[s]] = 0;
    if (_(o, m, E, v, x), r) return E;
    for (s = v.length - 1; - 1  ! ==   s; --s) m[v[s]] = 0;
    for (s = x.length - 1; - 1  ! ==   s; --s) g = x[s], w[C] = g, b[C] = E[g], E[g] = 0, ++C;
    y[i + 1] = C
}
return [y, w, b]
}, numeric.ccsbinop = function(e, t) {

return void 0   == =  t  &&  (t = ""), Function("X", "Y", "var Xi = X[0], Xj = X[1], Xv = X[2];
\nvar Yi = Y[0], Yj = Y[1], Yv = Y[2];
\nvar n = Xi.length-1, m = Math.max(numeric.sup(Xj), numeric.sup(Yj))+1;
\nvar Zi = numeric.rep([n+1], 0), Zj = [], Zv = [];
\nvar x = numeric.rep([m], 0), y = numeric.rep([m], 0);
\nvar xk, yk, zk;
\nvar i, j, j0, j1, k, p=0;
\n" + t + "for(i=0;i<n;++i) {
    \n j0 = Xi[i];
    j1 = Xi[i+1];
    \n for(j=j0;j ! ==  j1;++j) {
        \n k = Xj[j];
        \n x[k] = 1;
        \n Zj[p] = k;
        \n ++p;
        \n
    }\n j0 = Yi[i];
j1 = Yi[i+1];
\n for(j=j0;j ! ==  j1;++j) {
    \n k = Yj[j];
    \n y[k] = Yv[j];
    \n if(x[k]   == =  0) {
        \n Zj[p] = k;
        \n ++p;
        \n
    }\n
}\n Zi[i+1] = p;
\n j0 = Xi[i];
j1 = Xi[i+1];
\n for(j=j0;j ! ==  j1;++j) x[Xj[j]] = Xv[j];
\n j0 = Zi[i];
j1 = Zi[i+1];
\n for(j=j0;j ! ==  j1;++j) {
    \n k = Zj[j];
    \n xk = x[k];
    \n yk = y[k];
    \n" + e + "\n Zv[j] = zk;
    \n
}\n j0 = Xi[i];
j1 = Xi[i+1];
\n for(j=j0;j ! ==  j1;++j) x[Xj[j]] = 0;
\n j0 = Yi[i];
j1 = Yi[i+1];
\n for(j=j0;j ! ==  j1;++j) y[Yj[j]] = 0;
\n
}\nreturn [Zi, Zj, Zv];
")
},
function() {

    var k, A, B, C;
    for (k in numeric.ops2) A = isFinite(eval("1" + numeric.ops2[k] + "0")) ? "[Y[0], Y[1], numeric." + k + "(X, Y[2])]" : "NaN", B = isFinite(eval("0" + numeric.ops2[k] + "1")) ? "[X[0], X[1], numeric." + k + "(X[2], Y)]" : "NaN", C = isFinite(eval("1" + numeric.ops2[k] + "0"))  &&  isFinite(eval("0" + numeric.ops2[k] + "1")) ? "numeric.ccs" + k + "MM(X, Y)" : "NaN", numeric["ccs" + k + "MM"] = numeric.ccsbinop("zk = xk " + numeric.ops2[k] + "yk;
    "), numeric["ccs" + k] = Function("X", "Y", 'if(typeof X   == =  "number") return ' + A + ';
    \nif(typeof Y   == =  "number") return ' + B + ";
    \nreturn " + C + ";
    \n")
}(), numeric.ccsScatter = function(e) {

var t, n = e[0],
o = e[1],
a = e[2],
r = numeric.sup(o) + 1,
i = n.length,
s = numeric.rep([r], 0),
c = Array(i),
l = Array(i),
d = numeric.rep([r], 0);
for (t = 0; t < i; ++t) d[o[t]]++;
for (t = 0; t < r; ++t) s[t + 1] = s[t] + d[t];
var g, u, p = s.slice(0);
for (t = 0; t < i; ++t) c[g = p[u = o[t]]] = n[t], l[g] = a[t], p[u] = p[u] + 1;
return [s, c, l]
}, numeric.ccsGather = function(e) {

var t, n, o, a, r, i = e[0],
s = e[1],
c = e[2],
l = i.length - 1,
d = s.length,
g = Array(d),
u = Array(d),
p = Array(d);
for (r = 0, t = 0; t < l; ++t)
for (o = i[t], a = i[t + 1], n = o; n  ! ==   a; ++n) u[r] = t, g[r] = s[n], p[r] = c[n], ++r;
return [g, u, p]
}, numeric.sdim = function e(t, n, o) {

if (void 0   == =  n  &&  (n = []), "object"  !=  typeof t) return n;
var a;
for (a in void 0   == =  o  &&  (o = 0), o in n  ||  (n[o] = 0), t.length > n[o]  &&  (n[o] = t.length), t) t.hasOwnProperty(a)  &&  e(t[a], n, o + 1);
return n
}, numeric.sclone = function e(t, n, o) {

void 0   == =  n  &&  (n = 0), void 0   == =  o  &&  (o = numeric.sdim(t).length);
var a, r = Array(t.length);
if (n   == =  o - 1) {

    for (a in t) t.hasOwnProperty(a)  &&  (r[a] = t[a]);
    return r
}
for (a in t) t.hasOwnProperty(a)  &&  (r[a] = e(t[a], n + 1, o));
return r
}, numeric.sdiag = function(e) {

var t, n, o = e.length,
a = Array(o);
for (t = o - 1; t  >=  1; t  -=  2) n = t - 1, a[t] = [], a[t][t] = e[t], a[n] = [], a[n][n] = e[n];
return 0   == =  t  &&  (a[0] = [], a[0][0] = e[t]), a
}, numeric.sidentity = function(e) {

return numeric.sdiag(numeric.rep([e], 1))
}, numeric.stranspose = function(e) {

var t, n, o, a = [];
for (t in e.length, e)
if (e.hasOwnProperty(t))
for (n in o = e[t]) o.hasOwnProperty(n)  &&  ("object"  !=  typeof a[n]  &&  (a[n] = []), a[n][t] = o[n]);
return a
}, numeric.sLUP = function(e, t) {

throw new Error("The function numeric.sLUP had a bug in it and has been removed. Please use the new numeric.ccsLUP function instead.")
}, numeric.sdotMM = function(e, t) {

var n, o, a, r, i, s, c, l = e.length,
d = (t.length, numeric.stranspose(t)),
g = d.length,
u = Array(l);
for (a = l - 1; a  >=  0; a--) {

    for (c = [], n = e[a], i = g - 1; i  >=  0; i--) {

        for (r in s = 0, o = d[i], n) n.hasOwnProperty(r)  &&  r in o  &&  (s  +=  n[r] * o[r]);
        s  &&  (c[i] = s)
    }
u[a] = c
}
return u
}, numeric.sdotMV = function(e, t) {

var n, o, a, r, i = e.length,
s = Array(i);
for (o = i - 1; o  >=  0; o--) {

    for (a in r = 0, n = e[o]) n.hasOwnProperty(a)  &&  t[a]  &&  (r  +=  n[a] * t[a]);
    r  &&  (s[o] = r)
}
return s
}, numeric.sdotVM = function(e, t) {

var n, o, a, r, i = [];
for (n in e)
if (e.hasOwnProperty(n))
for (o in a = t[n], r = e[n], a) a.hasOwnProperty(o)  &&  (i[o]  ||  (i[o] = 0), i[o]  +=  r * a[o]);
return i
}, numeric.sdotVV = function(e, t) {

var n, o = 0;
for (n in e) e[n]  &&  t[n]  &&  (o  +=  e[n] * t[n]);
return o
}, numeric.sdot = function(e, t) {

var n = numeric.sdim(e).length,
o = numeric.sdim(t).length;
switch (1e3 * n + o) {

    case 0:
    return e * t;
    case 1001:
    return numeric.sdotVV(e, t);
    case 2001:
    return numeric.sdotMV(e, t);
    case 1002:
    return numeric.sdotVM(e, t);
    case 2002:
    return numeric.sdotMM(e, t);
    default:
    throw new Error("numeric.sdot not implemented for tensors of order " + n + " and " + o)
}
}, numeric.sscatter = function(e) {

var t, n, o, a, r = e[0].length,
i = e.length,
s = [];
for (n = r - 1; n  >=  0; --n)
if (e[i - 1][n]) {

    for (a = s, o = 0; o < i - 2; o++) a[t = e[o][n]]  ||  (a[t] = []), a = a[t];
    a[e[o][n]] = e[o + 1][n]
}
return s
}, numeric.sgather = function e(t, n, o) {

var a, r, i;
for (r in void 0   == =  n  &&  (n = []), void 0   == =  o  &&  (o = []), a = o.length, t)
if (t.hasOwnProperty(r))
if (o[a] = parseInt(r), "number"  ==  typeof(i = t[r])) {

    if (i) {

        if (0   == =  n.length)
        for (r = a + 1; r  >=  0; --r) n[r] = [];
        for (r = a; r  >=  0; --r) n[r].push(o[r]);
        n[a + 1].push(i)
    }
} else e(i, n, o);
return o.length > a  &&  o.pop(), n
}, numeric.cLU = function(e) {

var t, n, o, a, r, i, s = e[0],
c = e[1],
l = e[2],
d = s.length,
g = 0;
for (t = 0; t < d; t++) s[t] > g  &&  (g = s[t]);
g++;
var u, p = Array(g),
h = Array(g),
f = numeric.rep([g], 1 / 0),
m = numeric.rep([g], -1 / 0);
for (o = 0; o < d; o++) t = s[o], (n = c[o]) < f[t]  &&  (f[t] = n), n > m[t]  &&  (m[t] = n);
for (t = 0; t < g - 1; t++) m[t] > m[t + 1]  &&  (m[t + 1] = m[t]);
for (t = g - 1; t  >=  1; t--) f[t] < f[t - 1]  &&  (f[t - 1] = f[t]);
for (t = 0; t < g; t++) h[t] = numeric.rep([m[t] - f[t] + 1], 0), p[t] = numeric.rep([t - f[t]], 0), f[t], m[t];
for (o = 0; o < d; o++) h[t = s[o]][c[o] - f[t]] = l[o];
for (t = 0; t < g - 1; t++)
for (a = t - f[t], x = h[t], n = t + 1; f[n]  <=  t  &&  n < g; n++)
if (r = t - f[n], i = m[t] - t, u = (y = h[n])[r] / x[a]) {

    for (o = 1; o  <=  i; o++) y[o + r]  -=  u * x[o + a];
    p[n][t - f[n]] = u
}
var v, E, x = [],
y = [],
w = [],
b = [],
_ = [],
C = [];
for (d = 0, v = 0, t = 0; t < g; t++) {

    for (a = f[t], r = m[t], E = h[t], n = t; n  <=  r; n++) E[n - a]  &&  (x[d] = t, y[d] = n, w[d] = E[n - a], d++);
    for (E = p[t], n = a; n < t; n++) E[n - a]  &&  (b[v] = t, _[v] = n, C[v] = E[n - a], v++);
    b[v] = t, _[v] = t, C[v] = 1, v++
}
return {

    U: [x, y, w],
    L: [b, _, C]
}
}, numeric.cLUsolve = function(e, t) {

var n, o, a = e.L,
r = e.U,
i = numeric.clone(t),
s = a[0],
c = a[1],
l = a[2],
d = r[0],
g = r[1],
u = r[2],
p = d.length,
h = (s.length, i.length);
for (o = 0, n = 0; n < h; n++) {

    for (; c[o] < n;) i[n]  -=  l[o] * i[c[o]], o++;
    o++
}
for (o = p - 1, n = h - 1; n  >=  0; n--) {

    for (; g[o] > n;) i[n]  -=  u[o] * i[g[o]], o--;
    i[n]  /=  u[o], o--
}
return i
}, numeric.cgrid = function(e, t) {

"number"  ==  typeof e  &&  (e = [e, e]);
var n, o, a, r = numeric.rep(e, -1);
if ("function"  !=  typeof t)
if ("L"   == =  t) t = function(t, n) {

    return t  >=  e[0] / 2  ||  n < e[1] / 2
};
else t = function(e, t) {

    return !0
};
for (a = 0, n = 1; n < e[0] - 1; n++)
for (o = 1; o < e[1] - 1; o++) t(n, o)  &&  (r[n][o] = a, a++);
return r
}, numeric.cdelsq = function(e) {

var t, n, o, a, r, i = [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0]
],
s = numeric.dim(e),
c = s[0],
l = s[1],
d = [],
g = [],
u = [];
for (t = 1; t < c - 1; t++)
for (n = 1; n < l - 1; n++)
if (!(e[t][n] < 0)) {

    for (o = 0; o < 4; o++) a = t + i[o][0], r = n + i[o][1], e[a][r] < 0  ||  (d.push(e[t][n]), g.push(e[a][r]), u.push(-1));
    d.push(e[t][n]), g.push(e[t][n]), u.push(4)
}
return [d, g, u]
}, numeric.cdotMV = function(e, t) {

var n, o, a, r = e[0],
i = e[1],
s = e[2],
c = r.length;
for (a = 0, o = 0; o < c; o++) r[o] > a  &&  (a = r[o]);
for (a++, n = numeric.rep([a], 0), o = 0; o < c; o++) n[r[o]]  +=  s[o] * t[i[o]];
return n
}, numeric.Spline = function(e, t, n, o, a) {

this.x = e, this.yl = t, this.yr = n, this.kl = o, this.kr = a
}, numeric.Spline.prototype._at = function(e, t) {

var n, o, a, r = this.x,
i = this.yl,
s = this.yr,
c = this.kl,
l = this.kr,
d = numeric.add,
g = numeric.sub,
u = numeric.mul;
n = g(u(c[t], r[t + 1] - r[t]), g(s[t + 1], i[t])), o = d(u(l[t + 1], r[t] - r[t + 1]), g(s[t + 1], i[t]));
var p = (a = (e - r[t]) / (r[t + 1] - r[t])) * (1 - a);
return d(d(d(u(1 - a, i[t]), u(a, s[t + 1])), u(n, p * (1 - a))), u(o, p * a))
}, numeric.Spline.prototype.at = function(e) {

if ("number"  ==  typeof e) {

    var t, n, o, a = this.x,
    r = a.length,
    i = Math.floor;
    for (t = 0, n = r - 1; n - t > 1;) a[o = i((t + n) / 2)]  <=  e ? t = o : n = o;
    return this._at(e, t)
}
r = e.length;
var s, c = Array(r);
for (s = r - 1; - 1  ! ==   s; --s) c[s] = this.at(e[s]);
return c
}, numeric.Spline.prototype.diff = function() {

var e, t, n, o = this.x,
a = this.yl,
r = this.yr,
i = this.kl,
s = this.kr,
c = a.length,
l = i,
d = s,
g = Array(c),
u = Array(c),
p = numeric.add,
h = numeric.mul,
f = numeric.div,
m = numeric.sub;
for (e = c - 1; - 1  ! ==   e; --e) t = o[e + 1] - o[e], n = m(r[e + 1], a[e]), g[e] = f(p(h(n, 6), h(i[e], -4 * t), h(s[e + 1], -2 * t)), t * t), u[e + 1] = f(p(h(n, -6), h(i[e], 2 * t), h(s[e + 1], 4 * t)), t * t);
return new numeric.Spline(o, l, d, g, u)
}, numeric.Spline.prototype.roots = function() {

function e(e) {

    return e * e
}
var t = [],
n = this.x,
o = this.yl,
a = this.yr,
r = this.kl,
i = this.kr;
"number"  ==  typeof o[0]  &&  (o = [o], a = [a], r = [r], i = [i]);
var s, c, l, d, g, u, p, h, f, m, v, E, x, y, w, b, _, C, A, S, P, I, T, M = o.length,
F = n.length - 1,
k = (t = Array(M), Math.sqrt);
for (s = 0; s  ! ==   M; ++s) {

    for (d = o[s], g = a[s], u = r[s], p = i[s], h = [], c = 0; c  ! ==   F; c++) {

        for (c > 0  &&  g[c] * d[c] < 0  &&  h.push(n[c]), b = n[c + 1] - n[c], n[c], v = d[c], E = g[c + 1], f = u[c] / b, x = (m = p[c + 1] / b) + 3 * v + 2 * f - 3 * E, y = 3 * (m + f + 2 * (v - E)), (w = e(f - m + 3 * (v - E)) + 12 * m * v)  <=  0 ? _ = (C = x / y) > n[c]  &&  C < n[c + 1] ? [n[c], C, n[c + 1]] : [n[c], n[c + 1]] : (C = (x - k(w)) / y, A = (x + k(w)) / y, _ = [n[c]], C > n[c]  &&  C < n[c + 1]  &&  _.push(C), A > n[c]  &&  A < n[c + 1]  &&  _.push(A), _.push(n[c + 1])), P = _[0], C = this._at(P, c), l = 0; l < _.length - 1; l++)
        if (I = _[l + 1], A = this._at(I, c), 0  ! ==   C)
        if (0   == =  A  ||  C * A > 0) P = I, C = A;
        else {

            for (var V = 0; !((T = (C * I - A * P) / (C - A))  <=  P  ||  T  >=  I);)
            if ((S = this._at(T, c)) * A > 0) I = T, A = S, -1   == =  V  &&  (C  *=  .5), V = -1;
            else {

                if (!(S * C > 0)) break;
                P = T, C = S, 1   == =  V  &&  (A  *=  .5), V = 1
            }
        h.push(T), P = _[l + 1], C = this._at(P, c)
    }
else h.push(P), P = I, C = A;
0   == =  A  &&  h.push(I)
}
t[s] = h
}
return "number"  ==  typeof this.yl[0] ? t[0] : t
}, numeric.spline = function(e, t, n, o) {

var a, r = e.length,
i = [],
s = [],
c = [],
l = numeric.sub,
d = numeric.mul,
g = numeric.add;
for (a = r - 2; a  >=  0; a--) s[a] = e[a + 1] - e[a], c[a] = l(t[a + 1], t[a]);
"string"  !=  typeof n  &&  "string"  !=  typeof o  ||  (n = o = "periodic");
var u = [
    [],
    [],
    []
];
switch (typeof n) {

    case "undefined":
    i[0] = d(3 / (s[0] * s[0]), c[0]), u[0].push(0, 0), u[1].push(0, 1), u[2].push(2 / s[0], 1 / s[0]);
    break;
    case "string":
    i[0] = g(d(3 / (s[r - 2] * s[r - 2]), c[r - 2]), d(3 / (s[0] * s[0]), c[0])), u[0].push(0, 0, 0), u[1].push(r - 2, 0, 1), u[2].push(1 / s[r - 2], 2 / s[r - 2] + 2 / s[0], 1 / s[0]);
    break;
    default:
    i[0] = n, u[0].push(0), u[1].push(0), u[2].push(1)
}
for (a = 1; a < r - 1; a++) i[a] = g(d(3 / (s[a - 1] * s[a - 1]), c[a - 1]), d(3 / (s[a] * s[a]), c[a])), u[0].push(a, a, a), u[1].push(a - 1, a, a + 1), u[2].push(1 / s[a - 1], 2 / s[a - 1] + 2 / s[a], 1 / s[a]);
switch (typeof o) {

    case "undefined":
    i[r - 1] = d(3 / (s[r - 2] * s[r - 2]), c[r - 2]), u[0].push(r - 1, r - 1), u[1].push(r - 2, r - 1), u[2].push(1 / s[r - 2], 2 / s[r - 2]);
    break;
    case "string":
    u[1][u[1].length - 1] = 0;
    break;
    default:
    i[r - 1] = o, u[0].push(r - 1), u[1].push(r - 1), u[2].push(1)
}
i = "number"  !=  typeof i[0] ? numeric.transpose(i) : [i];
var p = Array(i.length);
if ("string"  ==  typeof n)
for (a = p.length - 1; - 1  ! ==   a; --a) p[a] = numeric.ccsLUPSolve(numeric.ccsLUP(numeric.ccsScatter(u)), i[a]), p[a][r - 1] = p[a][0];
else
for (a = p.length - 1; - 1  ! ==   a; --a) p[a] = numeric.cLUsolve(numeric.cLU(u), i[a]);
return p = "number"  ==  typeof t[0] ? p[0] : numeric.transpose(p), new numeric.Spline(e, t, t, p, p)
}, numeric.fftpow2 = function e(t, n) {

var o = t.length;
if (1  ! ==   o) {

    var a, r, i = Math.cos,
    s = Math.sin,
    c = Array(o / 2),
    l = Array(o / 2),
    d = Array(o / 2),
    g = Array(o / 2);
    for (r = o / 2, a = o - 1; - 1  ! ==   a; --a) d[--r] = t[a], g[r] = n[a], --a, c[r] = t[a], l[r] = n[a];
    e(c, l), e(d, g), r = o / 2;
    var u, p, h, f = -6.283185307179586 / o;
    for (a = o - 1; - 1  ! ==   a; --a) - 1   == =  --r  &&  (r = o / 2 - 1), p = i(u = f * a), h = s(u), t[a] = c[r] + p * d[r] - h * g[r], n[a] = l[r] + p * g[r] + h * d[r]
}
}, numeric._ifftpow2 = function e(t, n) {

var o = t.length;
if (1  ! ==   o) {

    var a, r, i = Math.cos,
    s = Math.sin,
    c = Array(o / 2),
    l = Array(o / 2),
    d = Array(o / 2),
    g = Array(o / 2);
    for (r = o / 2, a = o - 1; - 1  ! ==   a; --a) d[--r] = t[a], g[r] = n[a], --a, c[r] = t[a], l[r] = n[a];
    e(c, l), e(d, g), r = o / 2;
    var u, p, h, f = 6.283185307179586 / o;
    for (a = o - 1; - 1  ! ==   a; --a) - 1   == =  --r  &&  (r = o / 2 - 1), p = i(u = f * a), h = s(u), t[a] = c[r] + p * d[r] - h * g[r], n[a] = l[r] + p * g[r] + h * d[r]
}
}, numeric.ifftpow2 = function(e, t) {

numeric._ifftpow2(e, t), numeric.diveq(e, e.length), numeric.diveq(t, t.length)
}, numeric.convpow2 = function(e, t, n, o) {

var a, r, i, s, c;
for (numeric.fftpow2(e, t), numeric.fftpow2(n, o), a = e.length - 1; - 1  ! ==   a; --a) r = e[a], s = t[a], i = n[a], c = o[a], e[a] = r * i - s * c, t[a] = r * c + s * i;
numeric.ifftpow2(e, t)
}, numeric.T.prototype.fft = function() {

var e, t, n = this.x,
o = this.y,
a = n.length,
r = Math.log,
i = r(2),
s = Math.ceil(r(2 * a - 1) / i),
c = Math.pow(2, s),
l = numeric.rep([c], 0),
d = numeric.rep([c], 0),
g = Math.cos,
u = Math.sin,
p = -3.141592653589793 / a,
h = numeric.rep([c], 0),
f = numeric.rep([c], 0);
for (Math.floor(a / 2), e = 0; e < a; e++) h[e] = n[e];
if (void 0  ! ==   o)
for (e = 0; e < a; e++) f[e] = o[e];
for (l[0] = 1, e = 1; e  <=  c / 2; e++) t = p * e * e, l[e] = g(t), d[e] = u(t), l[c - e] = g(t), d[c - e] = u(t);
var m = new numeric.T(h, f),
v = new numeric.T(l, d);
return m = m.mul(v), numeric.convpow2(m.x, m.y, numeric.clone(v.x), numeric.neg(v.y)), (m = m.mul(v)).x.length = a, m.y.length = a, m
}, numeric.T.prototype.ifft = function() {

var e, t, n = this.x,
o = this.y,
a = n.length,
r = Math.log,
i = r(2),
s = Math.ceil(r(2 * a - 1) / i),
c = Math.pow(2, s),
l = numeric.rep([c], 0),
d = numeric.rep([c], 0),
g = Math.cos,
u = Math.sin,
p = 3.141592653589793 / a,
h = numeric.rep([c], 0),
f = numeric.rep([c], 0);
for (Math.floor(a / 2), e = 0; e < a; e++) h[e] = n[e];
if (void 0  ! ==   o)
for (e = 0; e < a; e++) f[e] = o[e];
for (l[0] = 1, e = 1; e  <=  c / 2; e++) t = p * e * e, l[e] = g(t), d[e] = u(t), l[c - e] = g(t), d[c - e] = u(t);
var m = new numeric.T(h, f),
v = new numeric.T(l, d);
return m = m.mul(v), numeric.convpow2(m.x, m.y, numeric.clone(v.x), numeric.neg(v.y)), (m = m.mul(v)).x.length = a, m.y.length = a, m.div(a)
}, numeric.gradient = function(e, t) {

var n = t.length,
o = e(t);
if (isNaN(o)) throw new Error("gradient: f(x) is a NaN!");
var a, r, i, s, c, l, d, g, u, p = Math.max,
h = numeric.clone(t),
f = Array(n),
m = (numeric.div, numeric.sub, p = Math.max, .001),
v = Math.abs,
E = Math.min,
x = 0;
for (a = 0; a < n; a++)
for (var y = p(1e-6 * o, 1e-8);;) {

    if (++x > 20) throw new Error("Numerical gradient fails");
    if (h[a] = t[a] + y, r = e(h), h[a] = t[a] - y, i = e(h), h[a] = t[a], isNaN(r)  ||  isNaN(i)) y  /=  16;
    else {

        if (f[a] = (r - i) / (2 * y), s = t[a] - y, c = t[a], l = t[a] + y, d = (r - o) / y, g = (o - i) / y, u = p(v(f[a]), v(o), v(r), v(i), v(s), v(c), v(l), 1e-8), !(E(p(v(d - f[a]), v(g - f[a]), v(d - g)) / u, y / u) > m)) break;
        y  /=  16
    }
}
return f
}, numeric.uncmin = function(e, t, n, o, a, r, i) {

var s = numeric.gradient;
void 0   == =  i  &&  (i = {
}), void 0   == =  n  &&  (n = 1e-8), void 0   == =  o  &&  (o = function(t) {

return s(e, t)
}), void 0   == =  a  &&  (a = 1e3);
var c, l, d = (t = numeric.clone(t)).length,
g = e(t);
if (isNaN(g)) throw new Error("uncmin: f(x0) is a NaN!");
var u = Math.max,
p = numeric.norm2;
n = u(n, numeric.epsilon);
var h, f, m, v, E, x, y, w, b, _, C = i.Hinv  ||  numeric.identity(d),
A = numeric.dot,
S = (numeric.inv, numeric.sub),
P = numeric.add,
I = numeric.tensor,
T = numeric.div,
M = numeric.mul,
F = numeric.all,
k = numeric.isFinite,
V = numeric.neg,
N = 0,
D = "";
for (f = o(t); N < a;) {

    if ("function"  ==  typeof r  &&  r(N, t, g, f, C)) {

        D = "Callback returned true";
        break
    }
if (!F(k(f))) {

    D = "Gradient has Infinity or NaN";
    break
}
if (!F(k(h = V(A(C, f))))) {

    D = "Search direction has Infinity or NaN";
    break
}
if ((_ = p(h)) < n) {

    D = "Newton step smaller than tol";
    break
}
for (b = 1, l = A(f, h), E = t; N < a  &&  !(b * _ < n)  &&  (E = P(t, v = M(h, b)), (c = e(E)) - g  >=  .1 * b * l  ||  isNaN(c));) b  *=  .5, ++N;
if (b * _ < n) {

    D = "Line search step size smaller than tol";
    break
}
if (N   == =  a) {

    D = "maxit reached during line search";
    break
}
w = A(x = S(m = o(E), f), v), y = A(C, x), C = S(P(C, M((w + A(x, y)) / (w * w), I(v, v))), T(P(I(y, v), I(v, y)), w)), t = E, g = c, f = m, ++N
}
return {

    solution: t,
    f: g,
    gradient: f,
    invHessian: C,
    iterations: N,
    message: D
}
}, numeric.Dopri = function(e, t, n, o, a, r, i) {

this.x = e, this.y = t, this.f = n, this.ymid = o, this.iterations = a, this.events = i, this.message = r
}, numeric.Dopri.prototype._at = function(e, t) {

function n(e) {

    return e * e
}
var o, a, r, i, s, c, l, d, g, u = this,
p = u.x,
h = u.y,
f = u.f,
m = u.ymid,
v = (p.length, Math.floor, .5),
E = numeric.add,
x = numeric.mul,
y = numeric.sub;
return o = p[t], a = p[t + 1], i = h[t], s = h[t + 1], r = o + v * (a - o), c = m[t], l = y(f[t], x(i, 1 / (o - r) + 2 / (o - a))), d = y(f[t + 1], x(s, 1 / (a - r) + 2 / (a - o))), E(E(E(E(x(i, (g = [n(e - a) * (e - r) / n(o - a) / (o - r), n(e - o) * n(e - a) / n(o - r) / n(a - r), n(e - o) * (e - r) / n(a - o) / (a - r), (e - o) * n(e - a) * (e - r) / n(o - a) / (o - r), (e - a) * n(e - o) * (e - r) / n(o - a) / (a - r)])[0]), x(c, g[1])), x(s, g[2])), x(l, g[3])), x(d, g[4]))
}, numeric.Dopri.prototype.at = function(e) {

var t, n, o, a = Math.floor;
if ("number"  !=  typeof e) {

    var r = e.length,
    i = Array(r);
    for (t = r - 1; - 1  ! ==   t; --t) i[t] = this.at(e[t]);
    return i
}
var s = this.x;
for (t = 0, n = s.length - 1; n - t > 1;) s[o = a(.5 * (t + n))]  <=  e ? t = o : n = o;
return this._at(e, t)
}, numeric.dopri = function(e, t, n, o, a, r, i) {

void 0   == =  a  &&  (a = 1e-6), void 0   == =  r  &&  (r = 1e3);
var s, c, l, d, g, u, p, h, f, m, v, E, x, y = [e],
w = [n],
b = [o(e, n)],
_ = [],
C = [3 / 40, 9 / 40],
A = [44 / 45, -56 / 15, 32 / 9],
S = [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
P = [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656],
I = [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84],
T = [.10013431883002395, 0, .3918321794184259, -.02982460176594817, .05893268337240795, -.04497888809104361, 5618549.5 / 235043384],
M = [.2, .3, .8, 8 / 9, 1, 1],
F = [-71 / 57600, 0, 71 / 16695, -71 / 1920, 17253 / 339200, -22 / 525, 1 / 40],
k = 0,
V = (t - e) / 10,
N = 0,
D = numeric.add,
B = numeric.mul,
R = (Math.max, Math.min),
L = Math.abs,
U = numeric.norminf,
O = Math.pow,
z = numeric.any,
W = numeric.lt,
j = numeric.and,
Q = (numeric.sub, new numeric.Dopri(y, w, b, _, -1, ""));
for ("function"  ==  typeof i  &&  (v = i(e, n)); e < t  &&  N < r;)
if (++N, e + V > t  &&  (V = t - e), s = o(e + M[0] * V, D(n, B(.2 * V, b[k]))), c = o(e + M[1] * V, D(D(n, B(C[0] * V, b[k])), B(C[1] * V, s))), l = o(e + M[2] * V, D(D(D(n, B(A[0] * V, b[k])), B(A[1] * V, s)), B(A[2] * V, c))), d = o(e + M[3] * V, D(D(D(D(n, B(S[0] * V, b[k])), B(S[1] * V, s)), B(S[2] * V, c)), B(S[3] * V, l))), g = o(e + M[4] * V, D(D(D(D(D(n, B(P[0] * V, b[k])), B(P[1] * V, s)), B(P[2] * V, c)), B(P[3] * V, l)), B(P[4] * V, d))), u = o(e + V, f = D(D(D(D(D(n, B(b[k], V * I[0])), B(c, V * I[2])), B(l, V * I[3])), B(d, V * I[4])), B(g, V * I[5]))), (m = "number"  ==  typeof(p = D(D(D(D(D(B(b[k], V * F[0]), B(c, V * F[2])), B(l, V * F[3])), B(d, V * F[4])), B(g, V * F[5])), B(u, V * F[6]))) ? L(p) : U(p)) > a) {

    if (e + (V = .2 * V * O(a / m, .25))   == =  e) {

        Q.msg = "Step size became too small";
        break
    }
} else {

if (_[k] = D(D(D(D(D(D(n, B(b[k], V * T[0])), B(c, V * T[2])), B(l, V * T[3])), B(d, V * T[4])), B(g, V * T[5])), B(u, V * T[6])), y[++k] = e + V, w[k] = f, b[k] = u, "function"  ==  typeof i) {

    var H, K, G = e,
    q = e + .5 * V;
    if (E = i(q, _[k - 1]), z(x = j(W(v, 0), W(0, E)))  ||  (G = q, v = E, E = i(q = e + V, f), x = j(W(v, 0), W(0, E))), z(x)) {

        for (var Y, X, J = 0, Z = 1, $ = 1;;) {

            if ("number"  ==  typeof v) K = ($ * E * G - Z * v * q) / ($ * E - Z * v);
            else
            for (K = q, h = v.length - 1; - 1  ! ==   h; --h) v[h] < 0  &&  E[h] > 0  &&  (K = R(K, ($ * E[h] * G - Z * v[h] * q) / ($ * E[h] - Z * v[h])));
            if (K  <=  G  ||  K  >=  q) break;
            X = i(K, H = Q._at(K, k - 1)), z(Y = j(W(v, 0), W(0, X))) ? (q = K, E = X, x = Y, $ = 1, -1   == =  J ? Z  *=  .5 : Z = 1, J = -1) : (G = K, v = X, Z = 1, 1   == =  J ? $  *=  .5 : $ = 1, J = 1)
        }
    return f = Q._at(.5 * (e + K), k - 1), Q.f[k] = o(K, H), Q.x[k] = K, Q.y[k] = H, Q.ymid[k - 1] = f, Q.events = x, Q.iterations = N, Q
}
}
e  +=  V, n = f, v = E, V = R(.8 * V * O(a / m, .25), 4 * V)
}
return Q.iterations = N, Q
}, numeric.LU = function(e, t) {

t = t  ||  !1;
var n, o, a, r, i, s, c, l, d, g = Math.abs,
u = e.length,
p = u - 1,
h = new Array(u);
for (t  ||  (e = numeric.clone(e)), a = 0; a < u; ++a) {

    for (c = a, d = g((s = e[a])[a]), o = a + 1; o < u; ++o) d < (r = g(e[o][a]))  &&  (d = r, c = o);
    for (h[a] = c, c  !=  a  &&  (e[a] = e[c], e[c] = s, s = e[a]), i = s[a], n = a + 1; n < u; ++n) e[n][a]  /=  i;
    for (n = a + 1; n < u; ++n) {

        for (l = e[n], o = a + 1; o < p; ++o) l[o]  -=  l[a] * s[o], l[++o]  -=  l[a] * s[o];
        o   == =  p  &&  (l[o]  -=  l[a] * s[o])
    }
}
return {

    LU: e,
    P: h
}
}, numeric.LUsolve = function(e, t) {

var n, o, a, r, i, s = e.LU,
c = s.length,
l = numeric.clone(t),
d = e.P;
for (n = c - 1; - 1  ! ==   n; --n) l[n] = t[n];
for (n = 0; n < c; ++n)
for (a = d[n], d[n]  ! ==   n  &&  (i = l[n], l[n] = l[a], l[a] = i), r = s[n], o = 0; o < n; ++o) l[n]  -=  l[o] * r[o];
for (n = c - 1; n  >=  0; --n) {

    for (r = s[n], o = n + 1; o < c; ++o) l[n]  -=  l[o] * r[o];
    l[n]  /=  r[n]
}
return l
}, numeric.solve = function(e, t, n) {

return numeric.LUsolve(numeric.LU(e, n), t)
}, numeric.echelonize = function(e) {

var t, n, o, a, r, i, s, c, l = numeric.dim(e),
d = l[0],
g = l[1],
u = numeric.identity(d),
p = Array(d),
h = Math.abs,
f = numeric.diveq;
for (e = numeric.clone(e), t = 0; t < d; ++t) {

    for (o = 0, r = e[t], i = u[t], n = 1; n < g; ++n) h(r[o]) < h(r[n])  &&  (o = n);
    for (p[t] = o, f(i, r[o]), f(r, r[o]), n = 0; n < d; ++n)
    if (n  ! ==   t) {

        for (c = (s = e[n])[o], a = g - 1; - 1  ! ==   a; --a) s[a]  -=  r[a] * c;
        for (s = u[n], a = d - 1; - 1  ! ==   a; --a) s[a]  -=  i[a] * c
    }
}
return {

    I: u,
    A: e,
    P: p
}
}, numeric.__solveLP = function(e, t, n, o, a, r, i) {

var s, c, l, d, g = numeric.sum,
u = (numeric.log, numeric.mul),
p = numeric.sub,
h = numeric.dot,
f = numeric.div,
m = numeric.add,
v = e.length,
E = n.length,
x = !1,
y = 1,
w = (numeric.transpose(t), numeric.svd, numeric.transpose),
b = (numeric.leq, Math.sqrt),
_ = Math.abs,
C = (numeric.muleq, numeric.norminf, numeric.any, Math.min),
A = numeric.all,
S = numeric.gt,
P = Array(v),
I = Array(E),
T = (numeric.rep([E], 1), numeric.solve),
M = p(n, h(t, r)),
F = h(e, e);
for (l = 0; l < a; ++l) {

    var k, V;
    for (k = E - 1; - 1  ! ==   k; --k) I[k] = f(t[k], M[k]);
    var N = w(I);
    for (k = v - 1; - 1  ! ==   k; --k) P[k] = g(N[k]);
    y = .25 * _(F / h(e, P));
    var D = 100 * b(F / h(P, P));
    for ((!isFinite(y)  ||  y > D)  &&  (y = D), d = m(e, u(y, P)), c = h(N, I), k = v - 1; - 1  ! ==   k; --k) c[k][k]  +=  1;
    V = T(c, f(d, y), !0);
    var B = f(M, h(t, V)),
    R = 1;
    for (k = E - 1; - 1  ! ==   k; --k) B[k] < 0  &&  (R = C(R, -.999 * B[k]));
    if (s = p(r, u(V, R)), !A(S(M = p(n, h(t, s)), 0))) return {

        solution: r,
        message: "",
        iterations: l
    };
if (r = s, y < o) return {

    solution: s,
    message: "",
    iterations: l
};
if (i) {

    var L = h(e, d),
    U = h(t, d);
    for (x = !0, k = E - 1; - 1  ! ==   k; --k)
    if (L * U[k] < 0) {

        x = !1;
        break
    }
} else x = !(r[v - 1]  >=  0);
if (x) return {

    solution: s,
    message: "Unbounded",
    iterations: l
}
}
return {

    solution: r,
    message: "maximum iteration count exceeded",
    iterations: l
}
}, numeric._solveLP = function(e, t, n, o, a) {

var r = e.length,
i = n.length,
s = (numeric.sum, numeric.log, numeric.mul, numeric.sub),
c = numeric.dot,
l = (numeric.div, numeric.add, numeric.rep([r], 0).concat([1])),
d = numeric.rep([i, 1], -1),
g = numeric.blockMatrix([
    [t, d]
]),
u = n,
p = numeric.rep([r], 0).concat(Math.max(0, numeric.sup(numeric.neg(n))) + 1),
h = numeric.__solveLP(l, g, u, o, a, p, !1),
f = numeric.clone(h.solution);
if (f.length = r, numeric.inf(s(n, c(t, f))) < 0) return {

    solution: NaN,
    message: "Infeasible",
    iterations: h.iterations
};
var m = numeric.__solveLP(e, t, n, o, a - h.iterations, f, !0);
return m.iterations  +=  h.iterations, m
}, numeric.solveLP = function(e, t, n, o, a, r, i) {

if (void 0   == =  i  &&  (i = 1e3), void 0   == =  r  &&  (r = numeric.epsilon), void 0   == =  o) return numeric._solveLP(e, t, n, r, i);
var s, c = o.length,
l = o[0].length,
d = t.length,
g = numeric.echelonize(o),
u = numeric.rep([l], 0),
p = g.P,
h = [];
for (s = p.length - 1; - 1  ! ==   s; --s) u[p[s]] = 1;
for (s = l - 1; - 1  ! ==   s; --s) 0   == =  u[s]  &&  h.push(s);
var f = numeric.getRange,
m = numeric.linspace(0, c - 1),
v = numeric.linspace(0, d - 1),
E = f(o, m, h),
x = f(t, v, p),
y = f(t, v, h),
w = numeric.dot,
b = numeric.sub,
_ = w(x, g.I),
C = b(y, w(_, E)),
A = b(n, w(_, a)),
S = Array(p.length),
P = Array(h.length);
for (s = p.length - 1; - 1  ! ==   s; --s) S[s] = e[p[s]];
for (s = h.length - 1; - 1  ! ==   s; --s) P[s] = e[h[s]];
var I = b(P, w(S, w(g.I, E))),
T = numeric._solveLP(I, C, A, r, i),
M = T.solution;
if (M  !=  M) return T;
var F = w(g.I, b(a, w(E, M))),
k = Array(e.length);
for (s = p.length - 1; - 1  ! ==   s; --s) k[p[s]] = F[s];
for (s = h.length - 1; - 1  ! ==   s; --s) k[h[s]] = M[s];
return {

    solution: k,
    message: T.message,
    iterations: T.iterations
}
}, numeric.MPStoLP = function(e) {

e instanceof String  &&  e.split("\n");
var t, n, o, a, r = 0,
i = ["Initial state", "NAME", "ROWS", "COLUMNS", "RHS", "BOUNDS", "ENDATA"],
s = e.length,
c = 0,
l = {
},
d = [],
g = 0,
u = {
},
p = 0,
h = [],
f = [],
m = [];

function v(n) {

    throw new Error("MPStoLP: " + n + "\nLine " + t + ": " + e[t] + "\nCurrent state: " + i[r] + "\n")
}
for (t = 0; t < s; ++t) {

    var E = (o = e[t]).match(/\S*/g),
    x = [];
    for (n = 0; n < E.length; ++n) ""  ! ==   E[n]  &&  x.push(E[n]);
    if (0  ! ==   x.length) {

        for (n = 0; n < i.length  &&  o.substr(0, i[n].length)  ! ==   i[n]; ++n);
        if (n < i.length) {

            if (r = n, 1   == =  n  &&  (a = x[1]), 6   == =  n) return {

                name: a,
                c: h,
                A: numeric.transpose(f),
                b: m,
                rows: l,
                vars: u
            }
    } else switch (r) {

    case 0:
    case 1:
    v("Unexpected line");
    case 2:
    switch (x[0]) {

        case "N":
        0   == =  c ? c = x[1] : v("Two or more N rows");
        break;
        case "L":
        l[x[1]] = g, d[g] = 1, m[g] = 0, ++g;
        break;
        case "G":
        l[x[1]] = g, d[g] = -1, m[g] = 0, ++g;
        break;
        case "E":
        l[x[1]] = g, d[g] = 0, m[g] = 0, ++g;
        break;
        default:
        v("Parse error " + numeric.prettyPrint(x))
    }
break;
case 3:
u.hasOwnProperty(x[0])  ||  (u[x[0]] = p, h[p] = 0, f[p] = numeric.rep([g], 0), ++p);
var y = u[x[0]];
for (n = 1; n < x.length; n  +=  2)
if (x[n]  ! ==   c) {

    var w = l[x[n]];
    f[y][w] = (d[w] < 0 ? -1 : 1) * parseFloat(x[n + 1])
} else h[y] = parseFloat(x[n + 1]);
break;
case 4:
for (n = 1; n < x.length; n  +=  2) m[l[x[n]]] = (d[l[x[n]]] < 0 ? -1 : 1) * parseFloat(x[n + 1]);
break;
case 5:
break;
case 6:
v("Internal error")
}
}
}
v("Reached end of file without ENDATA")
}, numeric.seedrandom = {

pow: Math.pow,
random: Math.random
},
function(e, t, n, o, a, r, i) {

    function s(e) {

        var t, o, a = this,
        r = e.length,
        i = 0,
        s = a.i = a.j = a.m = 0;
        for (a.S = [], a.c = [], r  ||  (e = [r++]); i < n;) a.S[i] = i++;
        for (i = 0; i < n; i++) s = d(s + (t = a.S[i]) + e[i % r]), o = a.S[s], a.S[i] = o, a.S[s] = t;
        a.g = function(e) {

            var t = a.S,
            o = d(a.i + 1),
            r = t[o],
            i = d(a.j + r),
            s = t[i];
            t[o] = s, t[i] = r;
            for (var c = t[d(r + s)]; --e;) o = d(o + 1), s = t[i = d(i + (r = t[o]))], t[o] = s, t[i] = r, c = c * n + t[d(r + s)];
            return a.i = o, a.j = i, c
        }, a.g(n)
}

function c(e, t, n, o, a) {

    if (n = [], a = typeof e, t  &&  "object"  ==  a)
    for (o in e)
    if (o.indexOf("S") < 5) try {

        n.push(c(e[o], t - 1))
    } catch (e) {
}
return n.length ? n : e + ("string"  !=  a ? "\0" : "")
}

function l(e, t, n, o) {

    for (e  +=  "", n = 0, o = 0; o < e.length; o++) t[d(o)] = d((n ^= 19 * t[d(o)]) + e.charCodeAt(o));
    for (o in e = "", t) e  +=  String.fromCharCode(t[o]);
    return e
}

function d(e) {

    return e & n - 1
}
t.seedrandom = function(o, d) {

    var g, u = [];
    return o = l(c(d ? [o, e] : arguments.length ? o : [(new Date).getTime(), e, window], 3), u), l((g = new s(u)).S, e), t.random = function() {

        for (var e = g.g(6), t = i, o = 0; e < a;) e = (e + o) * n, t  *=  n, o = g.g(1);
        for (; e  >=  r;) e  /=  2, t  /=  2, o >> >=  1;
        return (e + o) / t
    }, o
}, i = t.pow(n, 6), a = t.pow(2, a), r = 2 * a, l(t.random(), e)
}([], numeric.seedrandom, 256, 0, 52),
function(e) {

    function t(e) {

        if ("object"  !=  typeof e) return e;
        var n, o = [],
        a = e.length;
        for (n = 0; n < a; n++) o[n + 1] = t(e[n]);
        return o
    }

function n(e) {

    if ("object"  !=  typeof e) return e;
    var t, o = [],
    a = e.length;
    for (t = 1; t < a; t++) o[t - 1] = n(e[t]);
    return o
}

function o(e, t, n, o, a, r, i, s, c, l, d, g, u, p, h, f) {

    var m, v, E, x, y, w, b, _, C, A, S, P, I, T, M, F, k, V, N, D, B, R, L, U, O, z, W;
    I = Math.min(o, l), E = 2 * o + I * (I + 5) / 2 + 2 * l + 1, U = 1e-60;
    do {

        O = 1 + .1 * (U  +=  U), z = 1 + .2 * U
    } while (O  <=  1  ||  z  <=  1);
for (m = 1; m  <=  o; m  +=  1) h[m] = t[m];
for (m = o + 1; m  <=  E; m  +=  1) h[m] = 0;
for (m = 1; m  <=  l; m  +=  1) g[m] = 0;
if (y = [], 0   == =  f[1]) {

    if (function(e, t, n, o) {

        var a, r, i, s, c, l;
        for (r = 1; r  <=  n; r  +=  1) {

            if (o[1] = r, l = 0, (i = r - 1) < 1) {

                if ((l = e[r][r] - l)  <=  0) break;
                e[r][r] = Math.sqrt(l)
            } else {

            for (s = 1; s  <=  i; s  +=  1) {

                for (c = e[s][r], a = 1; a < s; a  +=  1) c  -=  e[a][r] * e[a][s];
                c  /=  e[s][s], e[s][r] = c, l  +=  c * c
            }
        if ((l = e[r][r] - l)  <=  0) break;
        e[r][r] = Math.sqrt(l)
    }
o[1] = 0
}
}(e, 0, o, y), 0  ! ==   y[1]) return void(f[1] = 2);
(function(e, t, n, o) {

    var a, r, i, s;
    for (r = 1; r  <=  n; r  +=  1) {

        for (s = 0, a = 1; a < r; a  +=  1) s  +=  e[a][r] * o[a];
        o[r] = (o[r] - s) / e[r][r]
    }
for (i = 1; i  <=  n; i  +=  1)
for (o[r = n + 1 - i] = o[r] / e[r][r], s = -o[r], a = 1; a < r; a  +=  1) o[a] = o[a] + s * e[a][r]
})(e, 0, o, t),
function(e, t, n) {

    var o, a, r, i, s;
    for (r = 1; r  <=  n; r  +=  1) {

        for (e[r][r] = 1 / e[r][r], s = -e[r][r], o = 1; o < r; o  +=  1) e[o][r] = s * e[o][r];
        if (n < (i = r + 1)) break;
        for (a = i; a  <=  n; a  +=  1)
        for (s = e[r][a], e[r][a] = 0, o = 1; o  <=  r; o  +=  1) e[o][a] = e[o][a] + s * e[o][r]
    }
}(e, 0, o)
} else {

for (v = 1; v  <=  o; v  +=  1)
for (a[v] = 0, m = 1; m  <=  v; m  +=  1) a[v] = a[v] + e[m][v] * t[m];
for (v = 1; v  <=  o; v  +=  1)
for (t[v] = 0, m = v; m  <=  o; m  +=  1) t[v] = t[v] + e[v][m] * a[m]
}
for (r[1] = 0, v = 1; v  <=  o; v  +=  1)
for (a[v] = t[v], r[1] = r[1] + h[v] * a[v], h[v] = 0, m = v + 1; m  <=  o; m  +=  1) e[m][v] = 0;
for (r[1] = -r[1] / 2, f[1] = 0, T = (A = (C = (S = (_ = (b = o) + o) + I) + I + 1) + I * (I + 1) / 2) + l, m = 1; m  <=  l; m  +=  1) {

    for (F = 0, v = 1; v  <=  o; v  +=  1) F  +=  i[v][m] * i[v][m];
    h[T + m] = Math.sqrt(F)
}

function j() {

    for (p[1] = p[1] + 1, E = A, m = 1; m  <=  l; m  +=  1) {

        for (E  +=  1, F = -s[m], v = 1; v  <=  o; v  +=  1) F  +=  i[v][m] * a[v];
        if (Math.abs(F) < U  &&  (F = 0), m > d) h[E] = F;
        else if (h[E] = -Math.abs(F), F > 0) {

            for (v = 1; v  <=  o; v  +=  1) i[v][m] = -i[v][m];
            s[m] = -s[m]
        }
}
for (m = 1; m  <=  u; m  +=  1) h[A + g[m]] = 0;
for (P = 0, M = 0, m = 1; m  <=  l; m  +=  1) h[A + m] < M * h[T + m]  &&  (P = m, M = h[A + m] / h[T + m]);
return 0   == =  P ? 999 : 0
}

function Q() {

    for (m = 1; m  <=  o; m  +=  1) {

        for (F = 0, v = 1; v  <=  o; v  +=  1) F  +=  e[v][m] * i[v][P];
        h[m] = F
    }
for (x = b, m = 1; m  <=  o; m  +=  1) h[x + m] = 0;
for (v = u + 1; v  <=  o; v  +=  1)
for (m = 1; m  <=  o; m  +=  1) h[x + m] = h[x + m] + e[m][v] * h[v];
for (R = !0, m = u; m  >=  1; m  -=  1) {

    for (F = h[m], x = (E = C + m * (m + 3) / 2) - m, v = m + 1; v  <=  u; v  +=  1) F  -=  h[E] * h[_ + v], E  +=  v;
    if (F  /=  h[x], h[_ + m] = F, g[m] < d) break;
    if (F < 0) break;
    R = !1, w = m
}
if (!R)
for (k = h[S + w] / h[_ + w], m = 1; m  <=  u  &&  !(g[m] < d)  &&  !(h[_ + m] < 0); m  +=  1)(M = h[S + m] / h[_ + m]) < k  &&  (k = M, w = m);
for (F = 0, m = b + 1; m  <=  b + o; m  +=  1) F  +=  h[m] * h[m];
if (Math.abs(F)  <=  U) {

    if (R) return f[1] = 1, 999;
    for (m = 1; m  <=  u; m  +=  1) h[S + m] = h[S + m] - k * h[_ + m];
    return h[S + u + 1] = h[S + u + 1] + k, 700
}
for (F = 0, m = 1; m  <=  o; m  +=  1) F  +=  h[b + m] * i[m][P];
for (V = -h[A + P] / F, L = !0, R  ||  k < V  &&  (V = k, L = !1), m = 1; m  <=  o; m  +=  1) a[m] = a[m] + V * h[b + m], Math.abs(a[m]) < U  &&  (a[m] = 0);
for (r[1] = r[1] + V * F * (V / 2 + h[S + u + 1]), m = 1; m  <=  u; m  +=  1) h[S + m] = h[S + m] - V * h[_ + m];
if (h[S + u + 1] = h[S + u + 1] + V, !L) {

    for (F = -s[P], v = 1; v  <=  o; v  +=  1) F  +=  a[v] * i[v][P];
    if (P > d) h[A + P] = F;
    else if (h[A + P] = -Math.abs(F), F > 0) {

        for (v = 1; v  <=  o; v  +=  1) i[v][P] = -i[v][P];
        s[P] = -s[P]
    }
return 700
}
for (g[u  +=  1] = P, E = C + (u - 1) * u / 2 + 1, m = 1; m  <=  u - 1; m  +=  1) h[E] = h[m], E  +=  1;
if (u   == =  o) h[E] = h[o];
else {

    for (m = o; m  >=  u + 1  &&  0  ! ==   h[m]  &&  (N = Math.max(Math.abs(h[m - 1]), Math.abs(h[m])), D = Math.min(Math.abs(h[m - 1]), Math.abs(h[m])), M = h[m - 1]  >=  0 ? Math.abs(N * Math.sqrt(1 + D * D / (N * N))) : -Math.abs(N * Math.sqrt(1 + D * D / (N * N))), N = h[m - 1] / M, D = h[m] / M, 1  ! ==   N); m  -=  1)
    if (0   == =  N)
    for (h[m - 1] = D * M, v = 1; v  <=  o; v  +=  1) M = e[v][m - 1], e[v][m - 1] = e[v][m], e[v][m] = M;
    else
    for (h[m - 1] = M, B = D / (1 + N), v = 1; v  <=  o; v  +=  1) M = N * e[v][m - 1] + D * e[v][m], e[v][m] = B * (e[v][m - 1] + M) - e[v][m], e[v][m - 1] = M;
    h[E] = h[u]
}
return 0
}

function H() {

    if (0   == =  h[x = (E = C + w * (w + 1) / 2 + 1) + w]) return 798;
    if (N = Math.max(Math.abs(h[x - 1]), Math.abs(h[x])), D = Math.min(Math.abs(h[x - 1]), Math.abs(h[x])), M = h[x - 1]  >=  0 ? Math.abs(N * Math.sqrt(1 + D * D / (N * N))) : -Math.abs(N * Math.sqrt(1 + D * D / (N * N))), N = h[x - 1] / M, D = h[x] / M, 1   == =  N) return 798;
    if (0   == =  N) {

        for (m = w + 1; m  <=  u; m  +=  1) M = h[x - 1], h[x - 1] = h[x], h[x] = M, x  +=  m;
        for (m = 1; m  <=  o; m  +=  1) M = e[m][w], e[m][w] = e[m][w + 1], e[m][w + 1] = M
    } else {

    for (B = D / (1 + N), m = w + 1; m  <=  u; m  +=  1) M = N * h[x - 1] + D * h[x], h[x] = B * (h[x - 1] + M) - h[x], h[x - 1] = M, x  +=  m;
    for (m = 1; m  <=  o; m  +=  1) M = N * e[m][w] + D * e[m][w + 1], e[m][w + 1] = B * (e[m][w] + M) - e[m][w + 1], e[m][w] = M
}
return 0
}

function K() {

    for (x = E - w, m = 1; m  <=  w; m  +=  1) h[x] = h[E], E  +=  1, x  +=  1;
    return h[S + w] = h[S + w + 1], g[w] = g[w + 1], (w  +=  1) < u ? 797 : 0
}

function G() {

    return h[S + u] = h[S + u + 1], h[S + u + 1] = 0, g[u] = 0, u  -=  1, p[2] = p[2] + 1, 0
}
for (u = 0, p[1] = 0, p[2] = 0, W = 0;;) {

    if (999   == =  (W = j())) return;
    for (; 0  ! ==   (W = Q());) {

        if (999   == =  W) return;
        if (700   == =  W)
        if (w   == =  u) G();
        else {

            for (; H(), 797   == =  (W = K()););
            G()
        }
}
}
}
e.solveQP = function(e, a, r, i, s, c) {

    e = t(e), a = t(a), r = t(r);
    var l, d, g, u, p, h = [],
    f = [],
    m = [],
    v = [],
    E = [];
    if (s = s  ||  0, c = c ? t(c) : [void 0, 0], i = i ? t(i) : [], d = e.length - 1, g = r[1].length - 1, !i)
    for (l = 1; l  <=  g; l  +=  1) i[l] = 0;
    for (l = 1; l  <=  g; l  +=  1) f[l] = 0;
    for (0, u = Math.min(d, g), l = 1; l  <=  d; l  +=  1) m[l] = 0;
    for (h[1] = 0, l = 1; l  <=  2 * d + u * (u + 5) / 2 + 2 * g + 1; l  +=  1) v[l] = 0;
    for (l = 1; l  <=  2; l  +=  1) E[l] = 0;
    return o(e, a, 0, d, m, h, r, i, 0, g, s, f, 0, E, v, c), p = "", 1   == =  c[1]  &&  (p = "constraints are inconsistent, no solution!"), 2   == =  c[1]  &&  (p = "matrix D in quadratic function is not positive definite!"), {

        solution: n(m),
        value: n(h),
        unconstrained_solution: n(a),
        iterations: n(E),
        iact: n(f),
        message: p
    }
}
}(numeric), numeric.svd = function(e) {

var t, n = numeric.epsilon,
o = 1e-64 / n,
a = 0,
r = 0,
i = 0,
s = 0,
c = 0,
l = numeric.clone(e),
d = l.length,
g = l[0].length;
if (d < g) throw "Need more rows than columns";
var u = new Array(g),
p = new Array(g);
for (r = 0; r < g; r++) u[r] = p[r] = 0;
var h = numeric.rep([g, g], 0);

function f(e, t) {

    return (e = Math.abs(e)) > (t = Math.abs(t)) ? e * Math.sqrt(1 + t * t / e / e) : 0  ==  t ? e : t * Math.sqrt(1 + e * e / t / t)
}
var m = 0,
v = 0,
E = 0,
x = 0,
y = 0,
w = 0,
b = 0;
for (r = 0; r < g; r++) {

    for (u[r] = v, b = 0, c = r + 1, i = r; i < d; i++) b  +=  l[i][r] * l[i][r];
    if (b  <=  o) v = 0;
    else
    for (m = l[r][r], v = Math.sqrt(b), m  >=  0  &&  (v = -v), E = m * v - b, l[r][r] = m - v, i = c; i < g; i++) {

        for (b = 0, s = r; s < d; s++) b  +=  l[s][r] * l[s][i];
        for (m = b / E, s = r; s < d; s++) l[s][i]  +=  m * l[s][r]
    }
for (p[r] = v, b = 0, i = c; i < g; i++) b  +=  l[r][i] * l[r][i];
if (b  <=  o) v = 0;
else {

    for (m = l[r][r + 1], v = Math.sqrt(b), m  >=  0  &&  (v = -v), E = m * v - b, l[r][r + 1] = m - v, i = c; i < g; i++) u[i] = l[r][i] / E;
    for (i = c; i < d; i++) {

        for (b = 0, s = c; s < g; s++) b  +=  l[i][s] * l[r][s];
        for (s = c; s < g; s++) l[i][s]  +=  b * u[s]
    }
}(y = Math.abs(p[r]) + Math.abs(u[r])) > x  &&  (x = y)
}
for (r = g - 1; - 1  !=  r; r  +=  -1) {

    if (0  !=  v) {

        for (E = v * l[r][r + 1], i = c; i < g; i++) h[i][r] = l[r][i] / E;
        for (i = c; i < g; i++) {

            for (b = 0, s = c; s < g; s++) b  +=  l[r][s] * h[s][i];
            for (s = c; s < g; s++) h[s][i]  +=  b * h[s][r]
        }
}
for (i = c; i < g; i++) h[r][i] = 0, h[i][r] = 0;
h[r][r] = 1, v = u[r], c = r
}
for (r = g - 1; - 1  !=  r; r  +=  -1) {

    for (c = r + 1, v = p[r], i = c; i < g; i++) l[r][i] = 0;
    if (0  !=  v) {

        for (E = l[r][r] * v, i = c; i < g; i++) {

            for (b = 0, s = c; s < d; s++) b  +=  l[s][r] * l[s][i];
            for (m = b / E, s = r; s < d; s++) l[s][i]  +=  m * l[s][r]
        }
    for (i = r; i < d; i++) l[i][r] = l[i][r] / v
} else
for (i = r; i < d; i++) l[i][r] = 0;
l[r][r]  +=  1
}
for (n  *=  x, s = g - 1; - 1  !=  s; s  +=  -1)
for (var _ = 0; _ < 50; _++) {

    var C = !1;
    for (c = s; - 1  !=  c; c  +=  -1) {

        if (Math.abs(u[c])  <=  n) {

            C = !0;
            break
        }
    if (Math.abs(p[c - 1])  <=  n) break
}
if (!C) {

    a = 0, b = 1;
    var A = c - 1;
    for (r = c; r < s + 1  &&  (m = b * u[r], u[r] = a * u[r], !(Math.abs(m)  <=  n)); r++)
    for (E = f(m, v = p[r]), p[r] = E, a = v / E, b = -m / E, i = 0; i < d; i++) y = l[i][A], w = l[i][r], l[i][A] = y * a + w * b, l[i][r] = -y * b + w * a
}
if (w = p[s], c  ==  s) {

    if (w < 0)
    for (p[s] = -w, i = 0; i < g; i++) h[i][s] = -h[i][s];
    break
}
if (_  >=  49) throw "Error: no convergence.";
for (x = p[c], v = f(m = (((y = p[s - 1]) - w) * (y + w) + ((v = u[s - 1]) - (E = u[s])) * (v + E)) / (2 * E * y), 1), m = m < 0 ? ((x - w) * (x + w) + E * (y / (m - v) - E)) / x : ((x - w) * (x + w) + E * (y / (m + v) - E)) / x, a = 1, b = 1, r = c + 1; r < s + 1; r++) {

    for (v = u[r], y = p[r], E = b * v, v  *=  a, w = f(m, E), u[r - 1] = w, m = x * (a = m / w) + v * (b = E / w), v = -x * b + v * a, E = y * b, y  *=  a, i = 0; i < g; i++) x = h[i][r - 1], w = h[i][r], h[i][r - 1] = x * a + w * b, h[i][r] = -x * b + w * a;
    for (w = f(m, E), p[r - 1] = w, m = (a = m / w) * v + (b = E / w) * y, x = -b * v + a * y, i = 0; i < d; i++) y = l[i][r - 1], w = l[i][r], l[i][r - 1] = y * a + w * b, l[i][r] = -y * b + w * a
}
u[c] = 0, u[s] = m, p[s] = x
}
for (r = 0; r < p.length; r++) p[r] < n  &&  (p[r] = 0);
for (r = 0; r < g; r++)
for (i = r - 1; i  >=  0; i--)
if (p[i] < p[r]) {

    for (a = p[i], p[i] = p[r], p[r] = a, s = 0; s < l.length; s++) t = l[s][r], l[s][r] = l[s][i], l[s][i] = t;
    for (s = 0; s < h.length; s++) t = h[s][r], h[s][r] = h[s][i], h[s][i] = t;
    r = i
}
return {

    U: l,
    S: p,
    V: h
}
}
}).call(this, __nested_webpack_require_508380__("fRV1"))
}
