/**
 * Module: module_n_Jb
 * Original ID: n+Jb
 */

function(module, exports, __nested_webpack_require_892259__) {

    "use strict";
    (function(global) {

        var numeric = exports;
        void 0  ! ==   global  &&  (global.numeric = numeric), numeric.version = "1.2.6", numeric.bench = function(A, t) {

            var e, g, I;
            for (void 0   == =  t  &&  (t = 15), g = .5, e = new Date;;) {

                for (I = g  *=  2; I > 3; I  -=  4) A(), A(), A(), A();
                for (; I > 0;) A(), I--;
                if (new Date - e > t) break
            }
        for (I = g; I > 3; I  -=  4) A(), A(), A(), A();
        for (; I > 0;) A(), I--;
        return 1e3 * (3 * g - 1) / (new Date - e)
    }, numeric._myIndexOf = function(A) {

    var t, e = this.length;
    for (t = 0; t < e; ++t)
    if (this[t]   == =  A) return t;
    return -1
}, numeric.myIndexOf = Array.prototype.indexOf ? Array.prototype.indexOf : numeric._myIndexOf, numeric.Function = Function, numeric.precision = 4, numeric.largeArray = 50, numeric.prettyPrint = function(A) {

function t(A) {

    if (0   == =  A) return "0";
    if (isNaN(A)) return "NaN";
    if (A < 0) return "-" + t(-A);
    if (isFinite(A)) {

        var e = Math.floor(Math.log(A) / Math.log(10)),
        g = A / Math.pow(10, e),
        I = g.toPrecision(numeric.precision);
        return 10   == =  parseFloat(I)  &&  (e++, I = (g = 1).toPrecision(numeric.precision)), parseFloat(I).toString() + "e" + e.toString()
    }
return "Infinity"
}
var e = [];
return function A(g) {

    var I;
    if (void 0   == =  g) return e.push(Array(numeric.precision + 8).join(" ")), !1;
    if ("string"  ==  typeof g) return e.push('"' + g + '"'), !1;
    if ("boolean"  ==  typeof g) return e.push(g.toString()), !1;
    if ("number"  ==  typeof g) {

        var i = t(g),
        o = g.toPrecision(numeric.precision),
        r = parseFloat(g.toString()).toString(),
        C = [i, o, r, parseFloat(o).toString(), parseFloat(r).toString()];
        for (I = 1; I < C.length; I++) C[I].length < i.length  &&  (i = C[I]);
        return e.push(Array(numeric.precision + 8 - i.length).join(" ") + i), !1
    }
if (null   == =  g) return e.push("null"), !1;
if ("function"  ==  typeof g) {

    e.push(g.toString());
    var n = !1;
    for (I in g) g.hasOwnProperty(I)  &&  (n ? e.push(", \n") : e.push("\n{
        "), n = !0, e.push(I), e.push(": \n"), A(g[I]));
        return n  &&  e.push("
    }\n"), !0
}
if (g instanceof Array) {

    if (g.length > numeric.largeArray) return e.push("...Large Array..."), !0;
    for (n = !1, e.push("["), I = 0; I < g.length; I++) I > 0  &&  (e.push(", "), n  &&  e.push("\n ")), n = A(g[I]);
        return e.push("]"), !0
}
for (I in e.push("{
    "), n = !1, g) g.hasOwnProperty(I)  &&  (n  &&  e.push(", \n"), n = !0, e.push(I), e.push(": \n"), A(g[I]));
    return e.push("
}"), !0
}(A), e.join("")
}, numeric.parseDate = function(A) {

return function A(t) {

    if ("string"  ==  typeof t) return Date.parse(t.replace(/-/g, "/"));
    if (!(t instanceof Array)) throw new Error("parseDate: parameter must be arrays of strings");
    var e, g = [];
    for (e = 0; e < t.length; e++) g[e] = A(t[e]);
    return g
}(A)
}, numeric.parseFloat = function(A) {

return function A(t) {

    if ("string"  ==  typeof t) return parseFloat(t);
    if (!(t instanceof Array)) throw new Error("parseFloat: parameter must be arrays of strings");
    var e, g = [];
    for (e = 0; e < t.length; e++) g[e] = A(t[e]);
    return g
}(A)
}, numeric.parseCSV = function(A) {

var t, e, g = A.split("\n"),
I = [],
i = /(([^'", ]*)|('[^']*')|("[^"]*")), /g,
o = /^\s*(([+-]?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)|([+-]?[0-9]*(\.[0-9]+)?(e[+-]?[0-9]+)?))\s*$/,
r = function(A) {

    return A.substr(0, A.length - 1)
},
C = 0;
for (e = 0; e < g.length; e++) {

    var n, s = (g[e] + ", ").match(i);
    if (s.length > 0) {

        for (I[C] = [], t = 0; t < s.length; t++) n = r(s[t]), o.test(n) ? I[C][t] = parseFloat(n) : I[C][t] = n;
        C++
    }
}
return I
}, numeric.toCSV = function(A) {

var t, e, g, I, i, o = numeric.dim(A);
for (g = o[0], o[1], i = [], t = 0; t < g; t++) {

    for (I = [], e = 0; e < g; e++) I[e] = A[t][e].toString();
    i[t] = I.join(", ")
}
return i.join("\n") + "\n"
}, numeric.getURL = function(A) {

var t = new XMLHttpRequest;
return t.open("GET", A, !1), t.send(), t
}, numeric.imageURL = function(A) {

function t(A, t, e) {

    void 0   == =  t  &&  (t = 0), void 0   == =  e  &&  (e = A.length);
    var g, I = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117],
    i = -1;
    for (A.length, g = t; g < e; g++) i = i >>> 8 ^ I[255 & (i ^ A[g])];
    return -1 ^ i
}
var e, g, I, i, o, r, C, n, s, a, B = A[0].length,
E = A[0][0].length,
Q = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, E >> 24 & 255, E >> 16 & 255, E >> 8 & 255, 255 & E, B >> 24 & 255, B >> 16 & 255, B >> 8 & 255, 255 & B, 8, 2, 0, 0, 0, -1, -2, -3, -4, -5, -6, -7, -8, 73, 68, 65, 84, 8, 29];
for (a = t(Q, 12, 29), Q[29] = a >> 24 & 255, Q[30] = a >> 16 & 255, Q[31] = a >> 8 & 255, Q[32] = 255 & a, e = 1, g = 0, C = 0; C < B; C++) {

    for (C < B - 1 ? Q.push(0) : Q.push(1), o = 3 * E + 1 + (0   == =  C) & 255, r = 3 * E + 1 + (0   == =  C) >> 8 & 255, Q.push(o), Q.push(r), Q.push(255 & ~o), Q.push(255 & ~r), 0   == =  C  &&  Q.push(0), n = 0; n < E; n++)
    for (I = 0; I < 3; I++) g = (g + (e = (e + (o = (o = A[I][C][n]) > 255 ? 255 : o < 0 ? 0 : Math.round(o))) % 65521)) % 65521, Q.push(o);
    Q.push(0)
}
return s = (g << 16) + e, Q.push(s >> 24 & 255), Q.push(s >> 16 & 255), Q.push(s >> 8 & 255), Q.push(255 & s), i = Q.length - 41, Q[33] = i >> 24 & 255, Q[34] = i >> 16 & 255, Q[35] = i >> 8 & 255, Q[36] = 255 & i, a = t(Q, 37), Q.push(a >> 24 & 255), Q.push(a >> 16 & 255), Q.push(a >> 8 & 255), Q.push(255 & a), Q.push(0), Q.push(0), Q.push(0), Q.push(0), Q.push(73), Q.push(69), Q.push(78), Q.push(68), Q.push(174), Q.push(66), Q.push(96), Q.push(130), "data:image/png;
base64, " + function(A) {

    var t, e, g, I, i, o, r, C = A.length,
    n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
    s = "";
    for (t = 0; t < C; t  +=  3) i = ((3 & (e = A[t])) << 4) + ((g = A[t + 1]) >> 4), o = ((15 & g) << 2) + ((I = A[t + 2]) >> 6), r = 63 & I, t + 1  >=  C ? o = r = 64 : t + 2  >=  C  &&  (r = 64), s  +=  n.charAt(e >> 2) + n.charAt(i) + n.charAt(o) + n.charAt(r);
    return s
}(Q)
}, numeric._dim = function(A) {

for (var t = [];
"object"  ==  typeof A;) t.push(A.length), A = A[0];
return t
}, numeric.dim = function(A) {

var t;
return "object"  ==  typeof A ? "object"  ==  typeof(t = A[0]) ? "object"  ==  typeof t[0] ? numeric._dim(A) : [A.length, t.length] : [A.length] : []
}, numeric.mapreduce = function(A, t) {

return Function("x", "accum", "_s", "_k", 'if(typeof accum   == =  "undefined") accum = ' + t + ';
\nif(typeof x   == =  "number") {

    var xi = x;
    ' + A + ';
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
\n ' + A + ";
\n xi = x[i-1];
\n " + A + ";
\n
}\nif(i   == =  0) {
\n xi = x[i];
\n " + A + "\n
}\nreturn accum;
")
}, numeric.mapreduce2 = function(A, t) {

return Function("x", "var n = x.length;
\nvar i, xi;
\n" + t + ";
\nfor(i=n-1;i ! ==  -1;--i) {

    \n xi = x[i];
    \n " + A + ";
    \n
}\nreturn accum;
")
}, numeric.same = function A(t, e) {

var g, I;
if (!(t instanceof Array  &&  e instanceof Array)) return !1;
if ((I = t.length)  ! ==   e.length) return !1;
for (g = 0; g < I; g++)
if (t[g]  ! ==   e[g]) {

    if ("object"  !=  typeof t[g]) return !1;
    if (!A(t[g], e[g])) return !1
}
return !0
}, numeric.rep = function(A, t, e) {

void 0   == =  e  &&  (e = 0);
var g, I = A[e],
i = Array(I);
if (e   == =  A.length - 1) {

    for (g = I - 2; g  >=  0; g  -=  2) i[g + 1] = t, i[g] = t;
    return -1   == =  g  &&  (i[0] = t), i
}
for (g = I - 1; g  >=  0; g--) i[g] = numeric.rep(A, t, e + 1);
return i
}, numeric.dotMMsmall = function(A, t) {

var e, g, I, i, o, r, C, n, s, a, B;
for (i = A.length, o = t.length, r = t[0].length, C = Array(i), e = i - 1; e  >=  0; e--) {

    for (n = Array(r), s = A[e], I = r - 1; I  >=  0; I--) {

        for (a = s[o - 1] * t[o - 1][I], g = o - 2; g  >=  1; g  -=  2) B = g - 1, a  +=  s[g] * t[g][I] + s[B] * t[B][I];
        0   == =  g  &&  (a  +=  s[0] * t[0][I]), n[I] = a
    }
C[e] = n
}
return C
}, numeric._getCol = function(A, t, e) {

var g;
for (g = A.length - 1; g > 0; --g) e[g] = A[g][t], e[--g] = A[g][t];
0   == =  g  &&  (e[0] = A[0][t])
}, numeric.dotMMbig = function(A, t) {

var e, g, I, i = numeric._getCol,
o = t.length,
r = Array(o),
C = A.length,
n = t[0].length,
s = new Array(C),
a = numeric.dotVV;
for (--o, g = --C; - 1  ! ==   g; --g) s[g] = Array(n);
for (g = --n; - 1  ! ==   g; --g)
for (i(t, g, r), I = C; - 1  ! ==   I; --I) e = A[I], s[I][g] = a(e, r);
return s
}, numeric.dotMV = function(A, t) {

var e, g = A.length,
I = (t.length, Array(g)),
i = numeric.dotVV;
for (e = g - 1; e  >=  0; e--) I[e] = i(A[e], t);
return I
}, numeric.dotVM = function(A, t) {

var e, g, I, i, o, r, C;
for (I = A.length, i = t[0].length, o = Array(i), g = i - 1; g  >=  0; g--) {

    for (r = A[I - 1] * t[I - 1][g], e = I - 2; e  >=  1; e  -=  2) C = e - 1, r  +=  A[e] * t[e][g] + A[C] * t[C][g];
    0   == =  e  &&  (r  +=  A[0] * t[0][g]), o[g] = r
}
return o
}, numeric.dotVV = function(A, t) {

var e, g, I = A.length,
i = A[I - 1] * t[I - 1];
for (e = I - 2; e  >=  1; e  -=  2) g = e - 1, i  +=  A[e] * t[e] + A[g] * t[g];
return 0   == =  e  &&  (i  +=  A[0] * t[0]), i
}, numeric.dot = function(A, t) {

var e = numeric.dim;
switch (1e3 * e(A).length + e(t).length) {

    case 2002:
    return t.length < 10 ? numeric.dotMMsmall(A, t) : numeric.dotMMbig(A, t);
    case 2001:
    return numeric.dotMV(A, t);
    case 1002:
    return numeric.dotVM(A, t);
    case 1001:
    return numeric.dotVV(A, t);
    case 1e3:
    return numeric.mulVS(A, t);
    case 1:
    return numeric.mulSV(A, t);
    case 0:
    return A * t;
    default:
    throw new Error("numeric.dot only works on vectors and matrices")
}
}, numeric.diag = function(A) {

var t, e, g, I, i = A.length,
o = Array(i);
for (t = i - 1; t  >=  0; t--) {

    for (I = Array(i), e = t + 2, g = i - 1; g  >=  e; g  -=  2) I[g] = 0, I[g - 1] = 0;
    for (g > t  &&  (I[g] = 0), I[t] = A[t], g = t - 1; g  >=  1; g  -=  2) I[g] = 0, I[g - 1] = 0;
    0   == =  g  &&  (I[0] = 0), o[t] = I
}
return o
}, numeric.getDiag = function(A) {

var t, e = Math.min(A.length, A[0].length),
g = Array(e);
for (t = e - 1; t  >=  1; --t) g[t] = A[t][t], g[--t] = A[t][t];
return 0   == =  t  &&  (g[0] = A[0][0]), g
}, numeric.identity = function(A) {

return numeric.diag(numeric.rep([A], 1))
}, numeric.pointwise = function(A, t, e) {

void 0   == =  e  &&  (e = "");
var g, I, i = [],
o = /\[i\]$/,
r = "",
C = !1;
for (g = 0; g < A.length; g++) o.test(A[g]) ? r = I = A[g].substring(0, A[g].length - 3) : I = A[g], "ret"   == =  I  &&  (C = !0), i.push(I);
return i[A.length] = "_s", i[A.length + 1] = "_k", i[A.length + 2] = 'if(typeof _s   == =  "undefined") _s = numeric.dim(' + r + ');
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar i' + (C ? "" : ", ret = Array(_n)") + ";
\nif(_k < _s.length-1) {
    \n for(i=_n-1;i >= 0;i--) ret[i] = arguments.callee(" + A.join(", ") + ", _s, _k+1);
    \n return ret;
    \n
}\n" + e + "\nfor(i=_n-1;i ! ==  -1;--i) {
\n " + t + "\n
}\nreturn ret;
", Function.apply(null, i)
}, numeric.pointwise2 = function(A, t, e) {

void 0   == =  e  &&  (e = "");
var g, I, i = [],
o = /\[i\]$/,
r = "",
C = !1;
for (g = 0; g < A.length; g++) o.test(A[g]) ? r = I = A[g].substring(0, A[g].length - 3) : I = A[g], "ret"   == =  I  &&  (C = !0), i.push(I);
return i[A.length] = "var _n = " + r + ".length;
\nvar i" + (C ? "" : ", ret = Array(_n)") + ";
\n" + e + "\nfor(i=_n-1;i ! ==  -1;--i) {
    \n" + t + "\n
}\nreturn ret;
", Function.apply(null, i)
}, numeric._biforeach = function A(t, e, g, I, i) {

var o;
if (I  ! ==   g.length - 1)
for (o = g[I] - 1; o  >=  0; o--) A("object"  ==  typeof t ? t[o] : t, "object"  ==  typeof e ? e[o] : e, g, I + 1, i);
else i(t, e)
}, numeric._biforeach2 = function A(t, e, g, I, i) {

if (I   == =  g.length - 1) return i(t, e);
var o, r = g[I],
C = Array(r);
for (o = r - 1; o  >=  0; --o) C[o] = A("object"  ==  typeof t ? t[o] : t, "object"  ==  typeof e ? e[o] : e, g, I + 1, i);
return C
}, numeric._foreach = function A(t, e, g, I) {

var i;
if (g  ! ==   e.length - 1)
for (i = e[g] - 1; i  >=  0; i--) A(t[i], e, g + 1, I);
else I(t)
}, numeric._foreach2 = function A(t, e, g, I) {

if (g   == =  e.length - 1) return I(t);
var i, o = e[g],
r = Array(o);
for (i = o - 1; i  >=  0; i--) r[i] = A(t[i], e, g + 1, I);
return r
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

    var A, t;
    for (A = 0; A < numeric.mathfuns2.length; ++A) t = numeric.mathfuns2[A], numeric.ops2[t] = t;
    for (A in numeric.ops2)
    if (numeric.ops2.hasOwnProperty(A)) {

        t = numeric.ops2[A];
        var e, g, I = "";
        - 1  ! ==   numeric.myIndexOf.call(numeric.mathfuns2, A) ? (I = "var " + t + " = Math." + t + ";
        \n", e = function(A, e, g) {

            return A + " = " + t + "(" + e + ", " + g + ")"
        }, g = function(A, e) {

        return A + " = " + t + "(" + A + ", " + e + ")"
    }) : (e = function(A, e, g) {

    return A + " = " + e + " " + t + " " + g
}, g = numeric.opseq.hasOwnProperty(A + "eq") ? function(A, e) {

return A + " " + t + "= " + e
} : function(A, e) {

return A + " = " + A + " " + t + " " + e
}), numeric[A + "VV"] = numeric.pointwise2(["x[i]", "y[i]"], e("ret[i]", "x[i]", "y[i]"), I), numeric[A + "SV"] = numeric.pointwise2(["x", "y[i]"], e("ret[i]", "x", "y[i]"), I), numeric[A + "VS"] = numeric.pointwise2(["x[i]", "y"], e("ret[i]", "x[i]", "y"), I), numeric[A] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar VV = numeric." + A + "VV, VS = numeric." + A + "VS, SV = numeric." + A + 'SV;
\nvar dim = numeric.dim;
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof x   == =  "object") {
        \n if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(x), 0, VV);
        \n else x = numeric._biforeach2(x, y, dim(x), 0, VS);
        \n
    } else if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(y), 0, SV);
\n else ' + g("x", "y") + "\n
}\nreturn x;
\n"), numeric[t] = numeric[A], numeric[A + "eqV"] = numeric.pointwise2(["ret[i]", "x[i]"], g("ret[i]", "x[i]"), I), numeric[A + "eqS"] = numeric.pointwise2(["ret[i]", "x"], g("ret[i]", "x"), I), numeric[A + "eq"] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar V = numeric." + A + "eqV, S = numeric." + A + 'eqS\nvar s = numeric.dim(x);
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof y   == =  "object") numeric._biforeach(x, y, s, 0, V);
    \n else numeric._biforeach(x, y, s, 0, S);
    \n
}\nreturn x;
\n')
}
for (A = 0; A < numeric.mathfuns2.length; ++A) t = numeric.mathfuns2[A], delete numeric.ops2[t];
for (A = 0; A < numeric.mathfuns.length; ++A) t = numeric.mathfuns[A], numeric.ops1[t] = t;
for (A in numeric.ops1) numeric.ops1.hasOwnProperty(A)  &&  (I = "", t = numeric.ops1[A], -1  ! ==   numeric.myIndexOf.call(numeric.mathfuns, A)  &&  Math.hasOwnProperty(t)  &&  (I = "var " + t + " = Math." + t + ";
\n"), numeric[A + "eqV"] = numeric.pointwise2(["ret[i]"], "ret[i] = " + t + "(ret[i]);
", I), numeric[A + "eq"] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "x\nvar i;
\nvar V = numeric." + A + "eqV;
\nvar s = numeric.dim(x);
\nnumeric._foreach(x, s, 0, V);
\nreturn x;
\n"), numeric[A + "V"] = numeric.pointwise2(["x[i]"], "ret[i] = " + t + "(x[i]);
", I), numeric[A] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "(x)\nvar i;
\nvar V = numeric." + A + "V;
\nvar s = numeric.dim(x);
\nreturn numeric._foreach2(x, s, 0, V);
\n"));
for (A = 0; A < numeric.mathfuns.length; ++A) t = numeric.mathfuns[A], delete numeric.ops1[t];
for (A in numeric.mapreducers) numeric.mapreducers.hasOwnProperty(A)  &&  (t = numeric.mapreducers[A], numeric[A + "V"] = numeric.mapreduce2(t[0], t[1]), numeric[A] = Function("x", "s", "k", t[1] + 'if(typeof x  ! ==   "object") {

    xi = x;
    \n' + t[0] + ';
    \n return accum;
    \n
}if(typeof s   == =  "undefined") s = numeric.dim(x);
\nif(typeof k   == =  "undefined") k = 0;
\nif(k   == =  s.length-1) return numeric.' + A + "V(x);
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
"), numeric.trunc = function(A, t) {

    return "object"  ==  typeof A ? "object"  ==  typeof t ? numeric.truncVV(A, t) : numeric.truncVS(A, t) : "object"  ==  typeof t ? numeric.truncSV(A, t) : Math.round(A / t) * t
}, numeric.inv = function(A) {

var t, e, g, I, i, o, r, C = numeric.dim(A),
n = Math.abs,
s = C[0],
a = C[1],
B = numeric.clone(A),
E = numeric.identity(s);
for (o = 0; o < a; ++o) {

    var Q = -1,
    c = -1;
    for (i = o; i  ! ==   s; ++i)(r = n(B[i][o])) > c  &&  (Q = i, c = r);
    for (e = B[Q], B[Q] = B[o], B[o] = e, I = E[Q], E[Q] = E[o], E[o] = I, A = e[o], r = o; r  ! ==   a; ++r) e[r]  /=  A;
    for (r = a - 1; - 1  ! ==   r; --r) I[r]  /=  A;
    for (i = s - 1; - 1  ! ==   i; --i)
    if (i  ! ==   o) {

        for (t = B[i], g = E[i], A = t[o], r = o + 1; r  ! ==   a; ++r) t[r]  -=  e[r] * A;
        for (r = a - 1; r > 0; --r) g[r]  -=  I[r] * A, g[--r]  -=  I[r] * A;
        0   == =  r  &&  (g[0]  -=  I[0] * A)
    }
}
return E
}, numeric.det = function(A) {

var t = numeric.dim(A);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: det() only works on square matrices");
var e, g, I, i, o, r, C, n, s = t[0],
a = 1,
B = numeric.clone(A);
for (g = 0; g < s - 1; g++) {

    for (I = g, e = g + 1; e < s; e++) Math.abs(B[e][g]) > Math.abs(B[I][g])  &&  (I = e);
    for (I  ! ==   g  &&  (C = B[I], B[I] = B[g], B[g] = C, a  *=  -1), i = B[g], e = g + 1; e < s; e++) {

        for (r = (o = B[e])[g] / i[g], I = g + 1; I < s - 1; I  +=  2) n = I + 1, o[I]  -=  i[I] * r, o[n]  -=  i[n] * r;
        I  ! ==   s  &&  (o[I]  -=  i[I] * r)
    }
if (0   == =  i[g]) return 0;
a  *=  i[g]
}
return a * B[g][g]
}, numeric.transpose = function(A) {

var t, e, g, I, i, o = A.length,
r = A[0].length,
C = Array(r);
for (e = 0; e < r; e++) C[e] = Array(o);
for (t = o - 1; t  >=  1; t  -=  2) {

    for (I = A[t], g = A[t - 1], e = r - 1; e  >=  1; --e)(i = C[e])[t] = I[e], i[t - 1] = g[e], (i = C[--e])[t] = I[e], i[t - 1] = g[e];
    0   == =  e  &&  ((i = C[0])[t] = I[0], i[t - 1] = g[0])
}
if (0   == =  t) {

    for (g = A[0], e = r - 1; e  >=  1; --e) C[e][0] = g[e], C[--e][0] = g[e];
    0   == =  e  &&  (C[0][0] = g[0])
}
return C
}, numeric.negtranspose = function(A) {

var t, e, g, I, i, o = A.length,
r = A[0].length,
C = Array(r);
for (e = 0; e < r; e++) C[e] = Array(o);
for (t = o - 1; t  >=  1; t  -=  2) {

    for (I = A[t], g = A[t - 1], e = r - 1; e  >=  1; --e)(i = C[e])[t] = -I[e], i[t - 1] = -g[e], (i = C[--e])[t] = -I[e], i[t - 1] = -g[e];
    0   == =  e  &&  ((i = C[0])[t] = -I[0], i[t - 1] = -g[0])
}
if (0   == =  t) {

    for (g = A[0], e = r - 1; e  >=  1; --e) C[e][0] = -g[e], C[--e][0] = -g[e];
    0   == =  e  &&  (C[0][0] = -g[0])
}
return C
}, numeric._random = function A(t, e) {

var g, I, i = t[e],
o = Array(i);
if (e   == =  t.length - 1) {

    for (I = Math.random, g = i - 1; g  >=  1; g  -=  2) o[g] = I(), o[g - 1] = I();
    return 0   == =  g  &&  (o[0] = I()), o
}
for (g = i - 1; g  >=  0; g--) o[g] = A(t, e + 1);
return o
}, numeric.random = function(A) {

return numeric._random(A, 0)
}, numeric.norm2 = function(A) {

return Math.sqrt(numeric.norm2Squared(A))
}, numeric.linspace = function(A, t, e) {

if (void 0   == =  e  &&  (e = Math.max(Math.round(t - A) + 1, 1)), e < 2) return 1   == =  e ? [A] : [];
var g, I = Array(e);
for (g = --e; g  >=  0; g--) I[g] = (g * t + (e - g) * A) / e;
return I
}, numeric.getBlock = function(A, t, e) {

var g = numeric.dim(A);
return function A(I, i) {

    var o, r = t[i],
    C = e[i] - r,
    n = Array(C);
    if (i   == =  g.length - 1) {

        for (o = C; o  >=  0; o--) n[o] = I[o + r];
        return n
    }
for (o = C; o  >=  0; o--) n[o] = A(I[o + r], i + 1);
return n
}(A, 0)
}, numeric.setBlock = function(A, t, e, g) {

var I = numeric.dim(A);
return function A(g, i, o) {

    var r, C = t[o],
    n = e[o] - C;
    if (o   == =  I.length - 1)
    for (r = n; r  >=  0; r--) g[r + C] = i[r];
    for (r = n; r  >=  0; r--) A(g[r + C], i[r], o + 1)
}(A, g, 0), A
}, numeric.getRange = function(A, t, e) {

var g, I, i, o, r = t.length,
C = e.length,
n = Array(r);
for (g = r - 1; - 1  ! ==   g; --g)
for (n[g] = Array(C), i = n[g], o = A[t[g]], I = C - 1; - 1  ! ==   I; --I) i[I] = o[e[I]];
return n
}, numeric.blockMatrix = function(A) {

var t = numeric.dim(A);
if (t.length < 4) return numeric.blockMatrix([A]);
var e, g, I, i, o, r = t[0],
C = t[1];
for (e = 0, g = 0, I = 0; I < r; ++I) e  +=  A[I][0].length;
for (i = 0; i < C; ++i) g  +=  A[0][i][0].length;
var n = Array(e);
for (I = 0; I < e; ++I) n[I] = Array(g);
var s, a, B, E, Q, c = 0;
for (I = 0; I < r; ++I) {

    for (s = g, i = C - 1; - 1  ! ==   i; --i)
    for (s  -=  (o = A[I][i])[0].length, B = o.length - 1; - 1  ! ==   B; --B)
    for (Q = o[B], a = n[c + B], E = Q.length - 1; - 1  ! ==   E; --E) a[s + E] = Q[E];
    c  +=  A[I][0].length
}
return n
}, numeric.tensor = function(A, t) {

if ("number"  ==  typeof A  ||  "number"  ==  typeof t) return numeric.mul(A, t);
var e = numeric.dim(A),
g = numeric.dim(t);
if (1  ! ==   e.length  ||  1  ! ==   g.length) throw new Error("numeric: tensor product is only defined for vectors");
var I, i, o, r, C = e[0],
n = g[0],
s = Array(C);
for (i = C - 1; i  >=  0; i--) {

    for (I = Array(n), r = A[i], o = n - 1;
    o  >=  3;
    --o) I[o] = r * t[o], I[--o] = r * t[o], I[--o] = r * t[o], I[--o] = r * t[o];
    for (; o  >=  0;) I[o] = r * t[o], --o;
    s[i] = I
}
return s
}, numeric.T = function(A, t) {

this.x = A, this.y = t
}, numeric.t = function(A, t) {

return new numeric.T(A, t)
}, numeric.Tbinop = function(A, t, e, g, I) {

var i;
if (numeric.indexOf, "string"  !=  typeof I)
for (i in I = "", numeric) numeric.hasOwnProperty(i)  &&  (A.indexOf(i)  >=  0  ||  t.indexOf(i)  >=  0  ||  e.indexOf(i)  >=  0  ||  g.indexOf(i)  >=  0)  &&  i.length > 1  &&  (I  +=  "var " + i + " = numeric." + i + ";
\n");
return Function(["y"], "var x = this;
\nif(!(y instanceof numeric.T)) {

    y = new numeric.T(y);

}\n" + I + "\nif(x.y) {

if(y.y) {

    return new numeric.T(" + g + ");
    \n
}\n return new numeric.T(" + e + ");
\n
}\nif(y.y) {
\n return new numeric.T(" + t + ");
\n
}\nreturn new numeric.T(" + A + ");
\n")
}, numeric.T.prototype.add = numeric.Tbinop("add(x.x, y.x)", "add(x.x, y.x), y.y", "add(x.x, y.x), x.y", "add(x.x, y.x), add(x.y, y.y)"), numeric.T.prototype.sub = numeric.Tbinop("sub(x.x, y.x)", "sub(x.x, y.x), neg(y.y)", "sub(x.x, y.x), x.y", "sub(x.x, y.x), sub(x.y, y.y)"), numeric.T.prototype.mul = numeric.Tbinop("mul(x.x, y.x)", "mul(x.x, y.x), mul(x.x, y.y)", "mul(x.x, y.x), mul(x.y, y.x)", "sub(mul(x.x, y.x), mul(x.y, y.y)), add(mul(x.x, y.y), mul(x.y, y.x))"), numeric.T.prototype.reciprocal = function() {

var A = numeric.mul,
t = numeric.div;
if (this.y) {

    var e = numeric.add(A(this.x, this.x), A(this.y, this.y));
    return new numeric.T(t(this.x, e), t(numeric.neg(this.y), e))
}
return new T(t(1, this.x))
}, numeric.T.prototype.div = function(A) {

if (A instanceof numeric.T  ||  (A = new numeric.T(A)), A.y) return this.mul(A.reciprocal());
var t = numeric.div;
return this.y ? new numeric.T(t(this.x, A.x), t(this.y, A.x)) : new numeric.T(t(this.x, A.x))
}, numeric.T.prototype.dot = numeric.Tbinop("dot(x.x, y.x)", "dot(x.x, y.x), dot(x.x, y.y)", "dot(x.x, y.x), dot(x.y, y.x)", "sub(dot(x.x, y.x), dot(x.y, y.y)), add(dot(x.x, y.y), dot(x.y, y.x))"), numeric.T.prototype.transpose = function() {

var A = numeric.transpose,
t = this.x,
e = this.y;
return e ? new numeric.T(A(t), A(e)) : new numeric.T(A(t))
}, numeric.T.prototype.transjugate = function() {

var A = numeric.transpose,
t = this.x,
e = this.y;
return e ? new numeric.T(A(t), numeric.negtranspose(e)) : new numeric.T(A(t))
}, numeric.Tunop = function(A, t, e) {

return "string"  !=  typeof e  &&  (e = ""), Function("var x = this;
\n" + e + "\nif(x.y) {

    " + t + ";
    \n
}\n" + A + ";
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

    var A = this;
    if (void 0   == =  A.y) return new numeric.T(numeric.inv(A.x));
    var t, e, g, I, i, o, r, C, n, s, a, B, E, Q, c, h, l, u, D = A.x.length,
    d = numeric.identity(D),
    f = numeric.rep([D, D], 0),
    p = numeric.clone(A.x),
    w = numeric.clone(A.y);
    for (n = 0; n < D; n++) {

        for (B = (Q = p[n][n]) * Q + (c = w[n][n]) * c, a = n, s = n + 1; s < D; s++)(E = (Q = p[s][n]) * Q + (c = w[s][n]) * c) > B  &&  (a = s, B = E);
        for (a  ! ==   n  &&  (u = p[n], p[n] = p[a], p[a] = u, u = w[n], w[n] = w[a], w[a] = u, u = d[n], d[n] = d[a], d[a] = u, u = f[n], f[n] = f[a], f[a] = u), t = p[n], e = w[n], i = d[n], o = f[n], Q = t[n], c = e[n], s = n + 1; s < D; s++) h = t[s], l = e[s], t[s] = (h * Q + l * c) / B, e[s] = (l * Q - h * c) / B;
        for (s = 0; s < D; s++) h = i[s], l = o[s], i[s] = (h * Q + l * c) / B, o[s] = (l * Q - h * c) / B;
        for (s = n + 1; s < D; s++) {

            for (g = p[s], I = w[s], r = d[s], C = f[s], Q = g[n], c = I[n], a = n + 1; a < D; a++) h = t[a], l = e[a], g[a]  -=  h * Q - l * c, I[a]  -=  l * Q + h * c;
            for (a = 0; a < D; a++) h = i[a], l = o[a], r[a]  -=  h * Q - l * c, C[a]  -=  l * Q + h * c
        }
}
for (n = D - 1; n > 0; n--)
for (i = d[n], o = f[n], s = n - 1; s  >=  0; s--)
for (r = d[s], C = f[s], Q = p[s][n], c = w[s][n], a = D - 1; a  >=  0; a--) h = i[a], l = o[a], r[a]  -=  Q * h - c * l, C[a]  -=  Q * l + c * h;
return new numeric.T(d, f)
}, numeric.T.prototype.get = function(A) {

var t, e = this.x,
g = this.y,
I = 0,
i = A.length;
if (g) {

    for (; I < i;) e = e[t = A[I]], g = g[t], I++;
    return new numeric.T(e, g)
}
for (; I < i;) e = e[t = A[I]], I++;
return new numeric.T(e)
}, numeric.T.prototype.set = function(A, t) {

var e, g = this.x,
I = this.y,
i = 0,
o = A.length,
r = t.x,
C = t.y;
if (0   == =  o) return C ? this.y = C : I  &&  (this.y = void 0), this.x = g, this;
if (C) {

    for (I  ||  (I = numeric.rep(numeric.dim(g), 0), this.y = I); i < o - 1;) g = g[e = A[i]], I = I[e], i++;
    return g[e = A[i]] = r, I[e] = C, this
}
if (I) {

    for (; i < o - 1;) g = g[e = A[i]], I = I[e], i++;
    return g[e = A[i]] = r, I[e] = r instanceof Array ? numeric.rep(numeric.dim(r), 0) : 0, this
}
for (; i < o - 1;) g = g[e = A[i]], i++;
return g[e = A[i]] = r, this
}, numeric.T.prototype.getRows = function(A, t) {

var e, g, I = t - A + 1,
i = Array(I),
o = this.x,
r = this.y;
for (e = A; e  <=  t; e++) i[e - A] = o[e];
if (r) {

    for (g = Array(I), e = A; e  <=  t; e++) g[e - A] = r[e];
    return new numeric.T(i, g)
}
return new numeric.T(i)
}, numeric.T.prototype.setRows = function(A, t, e) {

var g, I = this.x,
i = this.y,
o = e.x,
r = e.y;
for (g = A; g  <=  t; g++) I[g] = o[g - A];
if (r)
for (i  ||  (i = numeric.rep(numeric.dim(I), 0), this.y = i), g = A; g  <=  t; g++) i[g] = r[g - A];
else if (i)
for (g = A; g  <=  t; g++) i[g] = numeric.rep([o[g - A].length], 0);
return this
}, numeric.T.prototype.getRow = function(A) {

var t = this.x,
e = this.y;
return e ? new numeric.T(t[A], e[A]) : new numeric.T(t[A])
}, numeric.T.prototype.setRow = function(A, t) {

var e = this.x,
g = this.y,
I = t.x,
i = t.y;
return e[A] = I, i ? (g  ||  (g = numeric.rep(numeric.dim(e), 0), this.y = g), g[A] = i) : g  &&  (g = numeric.rep([I.length], 0)), this
}, numeric.T.prototype.getBlock = function(A, t) {

var e = this.x,
g = this.y,
I = numeric.getBlock;
return g ? new numeric.T(I(e, A, t), I(g, A, t)) : new numeric.T(I(e, A, t))
}, numeric.T.prototype.setBlock = function(A, t, e) {

e instanceof numeric.T  ||  (e = new numeric.T(e));
var g = this.x,
I = this.y,
i = numeric.setBlock,
o = e.x,
r = e.y;
if (r) return I  ||  (this.y = numeric.rep(numeric.dim(this), 0), I = this.y), i(g, A, t, o), i(I, A, t, r), this;
i(g, A, t, o), I  &&  i(I, A, t, numeric.rep(numeric.dim(o), 0))
}, numeric.T.rep = function(A, t) {

var e = numeric.T;
t instanceof e  ||  (t = new e(t));
var g = t.x,
I = t.y,
i = numeric.rep;
return I ? new e(i(A, g), i(A, I)) : new e(i(A, g))
}, numeric.T.diag = function(A) {

A instanceof numeric.T  ||  (A = new numeric.T(A));
var t = A.x,
e = A.y,
g = numeric.diag;
return e ? new numeric.T(g(t), g(e)) : new numeric.T(g(t))
}, numeric.T.eig = function() {

if (this.y) throw new Error("eig: not implemented for complex matrices.");
return numeric.eig(this.x)
}, numeric.T.identity = function(A) {

return new numeric.T(numeric.identity(A))
}, numeric.T.prototype.getDiag = function() {

var A = numeric,
t = this.x,
e = this.y;
return e ? new A.T(A.getDiag(t), A.getDiag(e)) : new A.T(A.getDiag(t))
}, numeric.house = function(A) {

var t = numeric.clone(A),
e = (A[0]  >=  0 ? 1 : -1) * numeric.norm2(A);
t[0]  +=  e;
var g = numeric.norm2(t);
if (0   == =  g) throw new Error("eig: internal error");
return numeric.div(t, g)
}, numeric.toUpperHessenberg = function(A) {

var t = numeric.dim(A);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: toUpperHessenberg() only works on square matrices");
var e, g, I, i, o, r, C, n, s, a, B = t[0],
E = numeric.clone(A),
Q = numeric.identity(B);
for (g = 0; g < B - 2; g++) {

    for (i = Array(B - g - 1), e = g + 1; e < B; e++) i[e - g - 1] = E[e][g];
    if (numeric.norm2(i) > 0) {

        for (o = numeric.house(i), r = numeric.getBlock(E, [g + 1, g], [B - 1, B - 1]), C = numeric.tensor(o, numeric.dot(o, r)), e = g + 1; e < B; e++)
        for (n = E[e], s = C[e - g - 1], I = g; I < B; I++) n[I]  -=  2 * s[I - g];
        for (r = numeric.getBlock(E, [0, g + 1], [B - 1, B - 1]), C = numeric.tensor(numeric.dot(r, o), o), e = 0; e < B; e++)
        for (n = E[e], s = C[e], I = g + 1; I < B; I++) n[I]  -=  2 * s[I - g - 1];
        for (r = Array(B - g - 1), e = g + 1; e < B; e++) r[e - g - 1] = Q[e];
        for (C = numeric.tensor(o, numeric.dot(o, r)), e = g + 1; e < B; e++)
        for (a = Q[e], s = C[e - g - 1], I = 0; I < B; I++) a[I]  -=  2 * s[I]
    }
}
return {

    H: E,
    Q
}
}, numeric.epsilon = 2220446049250313e-31, numeric.QRFrancis = function(A, t) {

void 0   == =  t  &&  (t = 1e4), A = numeric.clone(A), numeric.clone(A);
var e, g, I, i, o, r, C, n, s, a, B, E, Q, c, h, l, u, D, d = numeric.dim(A)[0],
f = numeric.identity(d);
if (d < 3) return {

    Q: f,
    B: [
        [0, d - 1]
    ]
};
var p = numeric.epsilon;
for (D = 0; D < t; D++) {

    for (l = 0; l < d - 1; l++)
    if (Math.abs(A[l + 1][l]) < p * (Math.abs(A[l][l]) + Math.abs(A[l + 1][l + 1]))) {

        var w = numeric.QRFrancis(numeric.getBlock(A, [0, 0], [l, l]), t),
        M = numeric.QRFrancis(numeric.getBlock(A, [l + 1, l + 1], [d - 1, d - 1]), t);
        for (E = Array(l + 1), h = 0; h  <=  l; h++) E[h] = f[h];
        for (Q = numeric.dot(w.Q, E), h = 0; h  <=  l; h++) f[h] = Q[h];
        for (E = Array(d - l - 1), h = l + 1; h < d; h++) E[h - l - 1] = f[h];
        for (Q = numeric.dot(M.Q, E), h = l + 1; h < d; h++) f[h] = Q[h - l - 1];
        return {

            Q: f,
            B: w.B.concat(numeric.add(M.B, l + 1))
        }
}
var y, m, N;
for (I = A[d - 2][d - 2], i = A[d - 2][d - 1], o = A[d - 1][d - 2], n = I + (r = A[d - 1][d - 1]), C = I * r - i * o, s = numeric.getBlock(A, [0, 0], [2, 2]), n * n  >=  4 * C ? (y = .5 * (n + Math.sqrt(n * n - 4 * C)), m = .5 * (n - Math.sqrt(n * n - 4 * C)), s = numeric.add(numeric.sub(numeric.dot(s, s), numeric.mul(s, y + m)), numeric.diag(numeric.rep([3], y * m)))) : s = numeric.add(numeric.sub(numeric.dot(s, s), numeric.mul(s, n)), numeric.diag(numeric.rep([3], C))), e = [s[0][0], s[1][0], s[2][0]], g = numeric.house(e), E = [A[0], A[1], A[2]], Q = numeric.tensor(g, numeric.dot(g, E)), h = 0; h < 3; h++)
for (B = A[h], c = Q[h], u = 0; u < d; u++) B[u]  -=  2 * c[u];
for (E = numeric.getBlock(A, [0, 0], [d - 1, 2]), Q = numeric.tensor(numeric.dot(E, g), g), h = 0; h < d; h++)
for (B = A[h], c = Q[h], u = 0; u < 3; u++) B[u]  -=  2 * c[u];
for (E = [f[0], f[1], f[2]], Q = numeric.tensor(g, numeric.dot(g, E)), h = 0; h < 3; h++)
for (a = f[h], c = Q[h], u = 0; u < d; u++) a[u]  -=  2 * c[u];
for (l = 0; l < d - 2; l++) {

    for (u = l; u  <=  l + 1; u++)
    if (Math.abs(A[u + 1][u]) < p * (Math.abs(A[u][u]) + Math.abs(A[u + 1][u + 1]))) {

        for (w = numeric.QRFrancis(numeric.getBlock(A, [0, 0], [u, u]), t), M = numeric.QRFrancis(numeric.getBlock(A, [u + 1, u + 1], [d - 1, d - 1]), t), E = Array(u + 1), h = 0; h  <=  u; h++) E[h] = f[h];
        for (Q = numeric.dot(w.Q, E), h = 0; h  <=  u; h++) f[h] = Q[h];
        for (E = Array(d - u - 1), h = u + 1; h < d; h++) E[h - u - 1] = f[h];
        for (Q = numeric.dot(M.Q, E), h = u + 1; h < d; h++) f[h] = Q[h - u - 1];
        return {

            Q: f,
            B: w.B.concat(numeric.add(M.B, u + 1))
        }
}
for (N = Math.min(d - 1, l + 3), e = Array(N - l), h = l + 1; h  <=  N; h++) e[h - l - 1] = A[h][l];
for (g = numeric.house(e), E = numeric.getBlock(A, [l + 1, l], [N, d - 1]), Q = numeric.tensor(g, numeric.dot(g, E)), h = l + 1; h  <=  N; h++)
for (B = A[h], c = Q[h - l - 1], u = l; u < d; u++) B[u]  -=  2 * c[u - l];
for (E = numeric.getBlock(A, [0, l + 1], [d - 1, N]), Q = numeric.tensor(numeric.dot(E, g), g), h = 0; h < d; h++)
for (B = A[h], c = Q[h], u = l + 1; u  <=  N; u++) B[u]  -=  2 * c[u - l - 1];
for (E = Array(N - l), h = l + 1; h  <=  N; h++) E[h - l - 1] = f[h];
for (Q = numeric.tensor(g, numeric.dot(g, E)), h = l + 1; h  <=  N; h++)
for (a = f[h], c = Q[h - l - 1], u = 0; u < d; u++) a[u]  -=  2 * c[u]
}
}
throw new Error("numeric: eigenvalue iteration does not converge -- increase maxiter?")
}, numeric.eig = function(A, t) {

var e, g, I, i, o, r, C, n, s, a, B, E, Q, c, h, l, u = numeric.toUpperHessenberg(A),
D = numeric.QRFrancis(u.H, t),
d = numeric.T,
f = A.length,
p = D.B,
w = numeric.dot(D.Q, numeric.dot(u.H, numeric.transpose(D.Q))),
M = new d(numeric.dot(D.Q, u.Q)),
y = p.length,
m = Math.sqrt;
for (g = 0; g < y; g++)
if ((e = p[g][0])   == =  p[g][1]);
else {

    if (i = e + 1, o = w[e][e], r = w[e][i], C = w[i][e], n = w[i][i], 0   == =  r  &&  0   == =  C) continue;
    (a = (s = -o - n) * s - 4 * (o * n - r * C))  >=  0 ? ((h = (o - (B = s < 0 ? -.5 * (s - m(a)) : -.5 * (s + m(a)))) * (o - B) + r * r) > (l = C * C + (n - B) * (n - B)) ? (Q = (o - B) / (h = m(h)), c = r / h) : (Q = C / (l = m(l)), c = (n - B) / l), I = new d([
        [c, -Q],
        [Q, c]
    ]), M.setRows(e, i, I.dot(M.getRows(e, i)))) : (B = -.5 * s, E = .5 * m(-a), (h = (o - B) * (o - B) + r * r) > (l = C * C + (n - B) * (n - B)) ? (Q = (o - B) / (h = m(h + E * E)), c = r / h, B = 0, E  /=  h) : (Q = C / (l = m(l + E * E)), c = (n - B) / l, B = E / l, E = 0), I = new d([
    [c, -Q],
    [Q, c]
], [
[B, E],
[E, -B]
]), M.setRows(e, i, I.dot(M.getRows(e, i))))
}
var N = M.dot(A).dot(M.transjugate()),
S = (f = A.length, numeric.T.identity(f));
for (i = 0; i < f; i++)
if (i > 0)
for (g = i - 1; g  >=  0; g--) {

    var R = N.get([g, g]),
    G = N.get([i, i]);
    numeric.neq(R.x, G.x)  ||  numeric.neq(R.y, G.y) ? (B = N.getRow(g).getBlock([g], [i - 1]), E = S.getRow(i).getBlock([g], [i - 1]), S.set([i, g], N.get([g, i]).neg().sub(B.dot(E)).div(R.sub(G)))) : S.setRow(i, S.getRow(g))
}
for (i = 0; i < f; i++) B = S.getRow(i), S.setRow(i, B.div(B.norm2()));
return S = S.transpose(), S = M.transjugate().dot(S), {

    lambda: N.getDiag(),
    E: S
}
}, numeric.ccsSparse = function(A) {

var t, e, g, I = A.length,
i = [];
for (e = I - 1; - 1  ! ==   e; --e)
for (g in t = A[e]) {

    for (g = parseInt(g); g  >=  i.length;) i[i.length] = 0;
    0  ! ==   t[g]  &&  i[g]++
}
var o = i.length,
r = Array(o + 1);
for (r[0] = 0, e = 0; e < o; ++e) r[e + 1] = r[e] + i[e];
var C = Array(r[o]),
n = Array(r[o]);
for (e = I - 1; - 1  ! ==   e; --e)
for (g in t = A[e]) 0  ! ==   t[g]  &&  (i[g]--, C[r[g] + i[g]] = e, n[r[g] + i[g]] = t[g]);
return [r, C, n]
}, numeric.ccsFull = function(A) {

var t, e, g, I, i = A[0],
o = A[1],
r = A[2],
C = numeric.ccsDim(A),
n = C[0],
s = C[1],
a = numeric.rep([n, s], 0);
for (t = 0; t < s; t++)
for (g = i[t], I = i[t + 1], e = g; e < I; ++e) a[o[e]][t] = r[e];
return a
}, numeric.ccsTSolve = function(A, t, e, g, I) {

var i, o, r, C, n, s, a, B = A[0],
E = A[1],
Q = A[2],
c = B.length - 1,
h = Math.max,
l = 0;

function u(A) {

    var t;
    if (0   == =  e[A]) {

        for (e[A] = 1, t = B[A]; t < B[A + 1]; ++t) u(E[t]);
        I[l] = A, ++l
    }
}
for (void 0   == =  g  &&  (e = numeric.rep([c], 0)), void 0   == =  g  &&  (g = numeric.linspace(0, e.length - 1)), void 0   == =  I  &&  (I = []), i = g.length - 1; - 1  ! ==   i; --i) u(g[i]);
for (I.length = l, i = I.length - 1; - 1  ! ==   i; --i) e[I[i]] = 0;
for (i = g.length - 1; - 1  ! ==   i; --i) o = g[i], e[o] = t[o];
for (i = I.length - 1; - 1  ! ==   i; --i) {

    for (o = I[i], r = B[o], C = h(B[o + 1], r), n = r; n  ! ==   C; ++n)
    if (E[n]   == =  o) {

        e[o]  /=  Q[n];
        break
    }
for (a = e[o], n = r; n  ! ==   C; ++n)(s = E[n])  ! ==   o  &&  (e[s]  -=  a * Q[n])
}
return e
}, numeric.ccsDFS = function(A) {

this.k = Array(A), this.k1 = Array(A), this.j = Array(A)
}, numeric.ccsDFS.prototype.dfs = function(A, t, e, g, I, i) {

var o, r, C, n = 0,
s = I.length,
a = this.k,
B = this.k1,
E = this.j;
if (0   == =  g[A])
for (g[A] = 1, E[0] = A, a[0] = r = t[A], B[0] = C = t[A + 1];;)
if (r  >=  C) {

    if (I[s] = E[n], 0   == =  n) return;
    ++s, r = a[--n], C = B[n]
} else 0   == =  g[o = i[e[r]]] ? (g[o] = 1, a[n] = r, E[++n] = o, r = t[o], B[n] = C = t[o + 1]) : ++r
}, numeric.ccsLPSolve = function(A, t, e, g, I, i, o) {

var r, C, n, s, a, B, E, Q, c, h = A[0],
l = A[1],
u = A[2],
D = (h.length, t[0]),
d = t[1],
f = t[2];
for (C = D[I], n = D[I + 1], g.length = 0, r = C; r < n; ++r) o.dfs(i[d[r]], h, l, e, g, i);
for (r = g.length - 1; - 1  ! ==   r; --r) e[g[r]] = 0;
for (r = C; r  ! ==   n; ++r) e[s = i[d[r]]] = f[r];
for (r = g.length - 1; - 1  ! ==   r; --r) {

    for (a = h[s = g[r]], B = h[s + 1], E = a; E < B; ++E)
    if (i[l[E]]   == =  s) {

        e[s]  /=  u[E];
        break
    }
for (c = e[s], E = a; E < B; ++E)(Q = i[l[E]])  ! ==   s  &&  (e[Q]  -=  c * u[E])
}
return e
}, numeric.ccsLUP1 = function(A, t) {

var e, g, I, i, o, r, C, n = A[0].length - 1,
s = [numeric.rep([n + 1], 0), [],
    []
],
a = [numeric.rep([n + 1], 0), [],
    []
],
B = s[0],
E = s[1],
Q = s[2],
c = a[0],
h = a[1],
l = a[2],
u = numeric.rep([n], 0),
D = numeric.rep([n], 0),
d = numeric.ccsLPSolve,
f = (Math.max, Math.abs),
p = numeric.linspace(0, n - 1),
w = numeric.linspace(0, n - 1),
M = new numeric.ccsDFS(n);
for (void 0   == =  t  &&  (t = 1), e = 0; e < n; ++e) {

    for (d(s, A, u, D, e, w, M), i = -1, o = -1, g = D.length - 1; - 1  ! ==   g; --g)(I = D[g])  <=  e  ||  (r = f(u[I])) > i  &&  (o = I, i = r);
    for (f(u[e]) < t * i  &&  (g = p[e], i = p[o], p[e] = i, w[i] = e, p[o] = g, w[g] = o, i = u[e], u[e] = u[o], u[o] = i), i = B[e], o = c[e], C = u[e], E[i] = p[e], Q[i] = 1, ++i, g = D.length - 1; - 1  ! ==   g; --g) r = u[I = D[g]], D[g] = 0, u[I] = 0, I  <=  e ? (h[o] = I, l[o] = r, ++o) : (E[i] = p[I], Q[i] = r / C, ++i);
    B[e + 1] = i, c[e + 1] = o
}
for (g = E.length - 1; - 1  ! ==   g; --g) E[g] = w[E[g]];
return {

    L: s,
    U: a,
    P: p,
    Pinv: w
}
}, numeric.ccsDFS0 = function(A) {

this.k = Array(A), this.k1 = Array(A), this.j = Array(A)
}, numeric.ccsDFS0.prototype.dfs = function(A, t, e, g, I, i, o) {

var r, C, n, s = 0,
a = I.length,
B = this.k,
E = this.k1,
Q = this.j;
if (0   == =  g[A])
for (g[A] = 1, Q[0] = A, B[0] = C = t[i[A]], E[0] = n = t[i[A] + 1];;) {

    if (isNaN(C)) throw new Error("Ow!");
    if (C  >=  n) {

        if (I[a] = i[Q[s]], 0   == =  s) return;
        ++a, C = B[--s], n = E[s]
    } else 0   == =  g[r = e[C]] ? (g[r] = 1, B[s] = C, Q[++s] = r, C = t[r = i[r]], E[s] = n = t[r + 1]) : ++C
}
}, numeric.ccsLPSolve0 = function(A, t, e, g, I, i, o, r) {

var C, n, s, a, B, E, Q, c, h, l = A[0],
u = A[1],
D = A[2],
d = (l.length, t[0]),
f = t[1],
p = t[2];
for (n = d[I], s = d[I + 1], g.length = 0, C = n; C < s; ++C) r.dfs(f[C], l, u, e, g, i, o);
for (C = g.length - 1; - 1  ! ==   C; --C) e[o[a = g[C]]] = 0;
for (C = n; C  ! ==   s; ++C) e[a = f[C]] = p[C];
for (C = g.length - 1; - 1  ! ==   C; --C) {

    for (c = o[a = g[C]], B = l[a], E = l[a + 1], Q = B; Q < E; ++Q)
    if (u[Q]   == =  c) {

        e[c]  /=  D[Q];
        break
    }
for (h = e[c], Q = B; Q < E; ++Q) e[u[Q]]  -=  h * D[Q];
e[c] = h
}
}, numeric.ccsLUP0 = function(A, t) {

var e, g, I, i, o, r, C, n = A[0].length - 1,
s = [numeric.rep([n + 1], 0), [],
    []
],
a = [numeric.rep([n + 1], 0), [],
    []
],
B = s[0],
E = s[1],
Q = s[2],
c = a[0],
h = a[1],
l = a[2],
u = numeric.rep([n], 0),
D = numeric.rep([n], 0),
d = numeric.ccsLPSolve0,
f = (Math.max, Math.abs),
p = numeric.linspace(0, n - 1),
w = numeric.linspace(0, n - 1),
M = new numeric.ccsDFS0(n);
for (void 0   == =  t  &&  (t = 1), e = 0; e < n; ++e) {

    for (d(s, A, u, D, e, w, p, M), i = -1, o = -1, g = D.length - 1; - 1  ! ==   g; --g)(I = D[g])  <=  e  ||  (r = f(u[p[I]])) > i  &&  (o = I, i = r);
    for (f(u[p[e]]) < t * i  &&  (g = p[e], i = p[o], p[e] = i, w[i] = e, p[o] = g, w[g] = o), i = B[e], o = c[e], C = u[p[e]], E[i] = p[e], Q[i] = 1, ++i, g = D.length - 1; - 1  ! ==   g; --g) r = u[p[I = D[g]]], D[g] = 0, u[p[I]] = 0, I  <=  e ? (h[o] = I, l[o] = r, ++o) : (E[i] = p[I], Q[i] = r / C, ++i);
    B[e + 1] = i, c[e + 1] = o
}
for (g = E.length - 1; - 1  ! ==   g; --g) E[g] = w[E[g]];
return {

    L: s,
    U: a,
    P: p,
    Pinv: w
}
}, numeric.ccsLUP = numeric.ccsLUP0, numeric.ccsDim = function(A) {

return [numeric.sup(A[1]) + 1, A[0].length - 1]
}, numeric.ccsGetBlock = function(A, t, e) {

var g = numeric.ccsDim(A),
I = g[0],
i = g[1];
void 0   == =  t ? t = numeric.linspace(0, I - 1) : "number"  ==  typeof t  &&  (t = [t]), void 0   == =  e ? e = numeric.linspace(0, i - 1) : "number"  ==  typeof e  &&  (e = [e]);
var o, r, C, n, s = t.length,
a = e.length,
B = numeric.rep([i], 0),
E = [],
Q = [],
c = [B, E, Q],
h = A[0],
l = A[1],
u = A[2],
D = numeric.rep([I], 0),
d = 0,
f = numeric.rep([I], 0);
for (r = 0; r < a; ++r) {

    var p = h[n = e[r]],
    w = h[n + 1];
    for (o = p; o < w; ++o) f[C = l[o]] = 1, D[C] = u[o];
    for (o = 0; o < s; ++o) f[t[o]]  &&  (E[d] = o, Q[d] = D[t[o]], ++d);
    for (o = p; o < w; ++o) f[C = l[o]] = 0;
    B[r + 1] = d
}
return c
}, numeric.ccsDot = function(A, t) {

var e, g, I, i, o, r, C, n, s, a, B, E = A[0],
Q = A[1],
c = A[2],
h = t[0],
l = t[1],
u = t[2],
D = numeric.ccsDim(A),
d = numeric.ccsDim(t),
f = D[0],
p = (D[1], d[1]),
w = numeric.rep([f], 0),
M = numeric.rep([f], 0),
y = Array(f),
m = numeric.rep([p], 0),
N = [],
S = [],
R = [m, N, S];
for (I = 0; I  ! ==   p; ++I) {

    for (i = h[I], o = h[I + 1], s = 0, g = i; g < o; ++g)
    for (a = l[g], B = u[g], r = E[a], C = E[a + 1], e = r; e < C; ++e) 0   == =  M[n = Q[e]]  &&  (y[s] = n, M[n] = 1, s  +=  1), w[n] = w[n] + c[e] * B;
    for (o = (i = m[I]) + s, m[I + 1] = o, g = s - 1; - 1  ! ==   g; --g) B = i + g, e = y[g], N[B] = e, S[B] = w[e], M[e] = 0, w[e] = 0;
    m[I + 1] = m[I] + s
}
return R
}, numeric.ccsLUPSolve = function(A, t) {

var e = A.L,
g = A.U,
I = (A.P, t[0]),
i = !1;
"object"  !=  typeof I  &&  (I = (t = [
    [0, t.length], numeric.linspace(0, t.length - 1), t
])[0], i = !0);
var o, r, C, n, s, a, B = t[1],
E = t[2],
Q = e[0].length - 1,
c = I.length - 1,
h = numeric.rep([Q], 0),
l = Array(Q),
u = numeric.rep([Q], 0),
D = Array(Q),
d = numeric.rep([c + 1], 0),
f = [],
p = [],
w = numeric.ccsTSolve,
M = 0;
for (o = 0; o < c; ++o) {

    for (s = 0, C = I[o], n = I[o + 1], r = C; r < n; ++r) a = A.Pinv[B[r]], D[s] = a, u[a] = E[r], ++s;
    for (D.length = s, w(e, u, h, D, l), r = D.length - 1; - 1  ! ==   r; --r) u[D[r]] = 0;
    if (w(g, h, u, l, D), i) return u;
    for (r = l.length - 1; - 1  ! ==   r; --r) h[l[r]] = 0;
    for (r = D.length - 1; - 1  ! ==   r; --r) a = D[r], f[M] = a, p[M] = u[a], u[a] = 0, ++M;
    d[o + 1] = M
}
return [d, f, p]
}, numeric.ccsbinop = function(A, t) {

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
    \n" + A + "\n Zv[j] = zk;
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
}(), numeric.ccsScatter = function(A) {

var t, e = A[0],
g = A[1],
I = A[2],
i = numeric.sup(g) + 1,
o = e.length,
r = numeric.rep([i], 0),
C = Array(o),
n = Array(o),
s = numeric.rep([i], 0);
for (t = 0; t < o; ++t) s[g[t]]++;
for (t = 0; t < i; ++t) r[t + 1] = r[t] + s[t];
var a, B, E = r.slice(0);
for (t = 0; t < o; ++t) C[a = E[B = g[t]]] = e[t], n[a] = I[t], E[B] = E[B] + 1;
return [r, C, n]
}, numeric.ccsGather = function(A) {

var t, e, g, I, i, o = A[0],
r = A[1],
C = A[2],
n = o.length - 1,
s = r.length,
a = Array(s),
B = Array(s),
E = Array(s);
for (i = 0, t = 0; t < n; ++t)
for (g = o[t], I = o[t + 1], e = g; e  ! ==   I; ++e) B[i] = t, a[i] = r[e], E[i] = C[e], ++i;
return [a, B, E]
}, numeric.sdim = function A(t, e, g) {

if (void 0   == =  e  &&  (e = []), "object"  !=  typeof t) return e;
var I;
for (I in void 0   == =  g  &&  (g = 0), g in e  ||  (e[g] = 0), t.length > e[g]  &&  (e[g] = t.length), t) t.hasOwnProperty(I)  &&  A(t[I], e, g + 1);
return e
}, numeric.sclone = function A(t, e, g) {

void 0   == =  e  &&  (e = 0), void 0   == =  g  &&  (g = numeric.sdim(t).length);
var I, i = Array(t.length);
if (e   == =  g - 1) {

    for (I in t) t.hasOwnProperty(I)  &&  (i[I] = t[I]);
    return i
}
for (I in t) t.hasOwnProperty(I)  &&  (i[I] = A(t[I], e + 1, g));
return i
}, numeric.sdiag = function(A) {

var t, e, g = A.length,
I = Array(g);
for (t = g - 1; t  >=  1; t  -=  2) e = t - 1, I[t] = [], I[t][t] = A[t], I[e] = [], I[e][e] = A[e];
return 0   == =  t  &&  (I[0] = [], I[0][0] = A[t]), I
}, numeric.sidentity = function(A) {

return numeric.sdiag(numeric.rep([A], 1))
}, numeric.stranspose = function(A) {

var t, e, g, I = [];
for (t in A.length, A)
if (A.hasOwnProperty(t))
for (e in g = A[t]) g.hasOwnProperty(e)  &&  ("object"  !=  typeof I[e]  &&  (I[e] = []), I[e][t] = g[e]);
return I
}, numeric.sLUP = function(A, t) {

throw new Error("The function numeric.sLUP had a bug in it and has been removed. Please use the new numeric.ccsLUP function instead.")
}, numeric.sdotMM = function(A, t) {

var e, g, I, i, o, r, C, n = A.length,
s = (t.length, numeric.stranspose(t)),
a = s.length,
B = Array(n);
for (I = n - 1; I  >=  0; I--) {

    for (C = [], e = A[I], o = a - 1; o  >=  0; o--) {

        for (i in r = 0, g = s[o], e) e.hasOwnProperty(i)  &&  i in g  &&  (r  +=  e[i] * g[i]);
        r  &&  (C[o] = r)
    }
B[I] = C
}
return B
}, numeric.sdotMV = function(A, t) {

var e, g, I, i, o = A.length,
r = Array(o);
for (g = o - 1; g  >=  0; g--) {

    for (I in i = 0, e = A[g]) e.hasOwnProperty(I)  &&  t[I]  &&  (i  +=  e[I] * t[I]);
    i  &&  (r[g] = i)
}
return r
}, numeric.sdotVM = function(A, t) {

var e, g, I, i, o = [];
for (e in A)
if (A.hasOwnProperty(e))
for (g in I = t[e], i = A[e], I) I.hasOwnProperty(g)  &&  (o[g]  ||  (o[g] = 0), o[g]  +=  i * I[g]);
return o
}, numeric.sdotVV = function(A, t) {

var e, g = 0;
for (e in A) A[e]  &&  t[e]  &&  (g  +=  A[e] * t[e]);
return g
}, numeric.sdot = function(A, t) {

var e = numeric.sdim(A).length,
g = numeric.sdim(t).length;
switch (1e3 * e + g) {

    case 0:
    return A * t;
    case 1001:
    return numeric.sdotVV(A, t);
    case 2001:
    return numeric.sdotMV(A, t);
    case 1002:
    return numeric.sdotVM(A, t);
    case 2002:
    return numeric.sdotMM(A, t);
    default:
    throw new Error("numeric.sdot not implemented for tensors of order " + e + " and " + g)
}
}, numeric.sscatter = function(A) {

var t, e, g, I, i = A[0].length,
o = A.length,
r = [];
for (e = i - 1; e  >=  0; --e)
if (A[o - 1][e]) {

    for (I = r, g = 0; g < o - 2; g++) I[t = A[g][e]]  ||  (I[t] = []), I = I[t];
    I[A[g][e]] = A[g + 1][e]
}
return r
}, numeric.sgather = function A(t, e, g) {

var I, i, o;
for (i in void 0   == =  e  &&  (e = []), void 0   == =  g  &&  (g = []), I = g.length, t)
if (t.hasOwnProperty(i))
if (g[I] = parseInt(i), "number"  ==  typeof(o = t[i])) {

    if (o) {

        if (0   == =  e.length)
        for (i = I + 1; i  >=  0; --i) e[i] = [];
        for (i = I; i  >=  0; --i) e[i].push(g[i]);
        e[I + 1].push(o)
    }
} else A(o, e, g);
return g.length > I  &&  g.pop(), e
}, numeric.cLU = function(A) {

var t, e, g, I, i, o, r = A[0],
C = A[1],
n = A[2],
s = r.length,
a = 0;
for (t = 0; t < s; t++) r[t] > a  &&  (a = r[t]);
a++;
var B, E = Array(a),
Q = Array(a),
c = numeric.rep([a], 1 / 0),
h = numeric.rep([a], -1 / 0);
for (g = 0; g < s; g++) t = r[g], (e = C[g]) < c[t]  &&  (c[t] = e), e > h[t]  &&  (h[t] = e);
for (t = 0; t < a - 1; t++) h[t] > h[t + 1]  &&  (h[t + 1] = h[t]);
for (t = a - 1; t  >=  1; t--) c[t] < c[t - 1]  &&  (c[t - 1] = c[t]);
for (t = 0; t < a; t++) Q[t] = numeric.rep([h[t] - c[t] + 1], 0), E[t] = numeric.rep([t - c[t]], 0), c[t], h[t];
for (g = 0; g < s; g++) Q[t = r[g]][C[g] - c[t]] = n[g];
for (t = 0; t < a - 1; t++)
for (I = t - c[t], D = Q[t], e = t + 1; c[e]  <=  t  &&  e < a; e++)
if (i = t - c[e], o = h[t] - t, B = (d = Q[e])[i] / D[I]) {

    for (g = 1; g  <=  o; g++) d[g + i]  -=  B * D[g + I];
    E[e][t - c[e]] = B
}
var l, u, D = [],
d = [],
f = [],
p = [],
w = [],
M = [];
for (s = 0, l = 0, t = 0; t < a; t++) {

    for (I = c[t], i = h[t], u = Q[t], e = t; e  <=  i; e++) u[e - I]  &&  (D[s] = t, d[s] = e, f[s] = u[e - I], s++);
    for (u = E[t], e = I; e < t; e++) u[e - I]  &&  (p[l] = t, w[l] = e, M[l] = u[e - I], l++);
    p[l] = t, w[l] = t, M[l] = 1, l++
}
return {

    U: [D, d, f],
    L: [p, w, M]
}
}, numeric.cLUsolve = function(A, t) {

var e, g, I = A.L,
i = A.U,
o = numeric.clone(t),
r = I[0],
C = I[1],
n = I[2],
s = i[0],
a = i[1],
B = i[2],
E = s.length,
Q = (r.length, o.length);
for (g = 0, e = 0; e < Q; e++) {

    for (; C[g] < e;) o[e]  -=  n[g] * o[C[g]], g++;
    g++
}
for (g = E - 1, e = Q - 1; e  >=  0; e--) {

    for (; a[g] > e;) o[e]  -=  B[g] * o[a[g]], g--;
    o[e]  /=  B[g], g--
}
return o
}, numeric.cgrid = function(A, t) {

"number"  ==  typeof A  &&  (A = [A, A]);
var e, g, I, i = numeric.rep(A, -1);
if ("function"  !=  typeof t)
if ("L"   == =  t) t = function(t, e) {

    return t  >=  A[0] / 2  ||  e < A[1] / 2
};
else t = function(A, t) {

    return !0
};
for (I = 0, e = 1; e < A[0] - 1; e++)
for (g = 1; g < A[1] - 1; g++) t(e, g)  &&  (i[e][g] = I, I++);
return i
}, numeric.cdelsq = function(A) {

var t, e, g, I, i, o = [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0]
],
r = numeric.dim(A),
C = r[0],
n = r[1],
s = [],
a = [],
B = [];
for (t = 1; t < C - 1; t++)
for (e = 1; e < n - 1; e++)
if (!(A[t][e] < 0)) {

    for (g = 0; g < 4; g++) I = t + o[g][0], i = e + o[g][1], A[I][i] < 0  ||  (s.push(A[t][e]), a.push(A[I][i]), B.push(-1));
    s.push(A[t][e]), a.push(A[t][e]), B.push(4)
}
return [s, a, B]
}, numeric.cdotMV = function(A, t) {

var e, g, I, i = A[0],
o = A[1],
r = A[2],
C = i.length;
for (I = 0, g = 0; g < C; g++) i[g] > I  &&  (I = i[g]);
for (I++, e = numeric.rep([I], 0), g = 0; g < C; g++) e[i[g]]  +=  r[g] * t[o[g]];
return e
}, numeric.Spline = function(A, t, e, g, I) {

this.x = A, this.yl = t, this.yr = e, this.kl = g, this.kr = I
}, numeric.Spline.prototype._at = function(A, t) {

var e, g, I, i = this.x,
o = this.yl,
r = this.yr,
C = this.kl,
n = this.kr,
s = numeric.add,
a = numeric.sub,
B = numeric.mul;
e = a(B(C[t], i[t + 1] - i[t]), a(r[t + 1], o[t])), g = s(B(n[t + 1], i[t] - i[t + 1]), a(r[t + 1], o[t]));
var E = (I = (A - i[t]) / (i[t + 1] - i[t])) * (1 - I);
return s(s(s(B(1 - I, o[t]), B(I, r[t + 1])), B(e, E * (1 - I))), B(g, E * I))
}, numeric.Spline.prototype.at = function(A) {

if ("number"  ==  typeof A) {

    var t, e, g, I = this.x,
    i = I.length,
    o = Math.floor;
    for (t = 0, e = i - 1; e - t > 1;) I[g = o((t + e) / 2)]  <=  A ? t = g : e = g;
    return this._at(A, t)
}
i = A.length;
var r, C = Array(i);
for (r = i - 1; - 1  ! ==   r; --r) C[r] = this.at(A[r]);
return C
}, numeric.Spline.prototype.diff = function() {

var A, t, e, g = this.x,
I = this.yl,
i = this.yr,
o = this.kl,
r = this.kr,
C = I.length,
n = o,
s = r,
a = Array(C),
B = Array(C),
E = numeric.add,
Q = numeric.mul,
c = numeric.div,
h = numeric.sub;
for (A = C - 1; - 1  ! ==   A; --A) t = g[A + 1] - g[A], e = h(i[A + 1], I[A]), a[A] = c(E(Q(e, 6), Q(o[A], -4 * t), Q(r[A + 1], -2 * t)), t * t), B[A + 1] = c(E(Q(e, -6), Q(o[A], 2 * t), Q(r[A + 1], 4 * t)), t * t);
return new numeric.Spline(g, n, s, a, B)
}, numeric.Spline.prototype.roots = function() {

function A(A) {

    return A * A
}
var t = [],
e = this.x,
g = this.yl,
I = this.yr,
i = this.kl,
o = this.kr;
"number"  ==  typeof g[0]  &&  (g = [g], I = [I], i = [i], o = [o]);
var r, C, n, s, a, B, E, Q, c, h, l, u, D, d, f, p, w, M, y, m, N, S, R, G = g.length,
_ = e.length - 1,
Y = (t = Array(G), Math.sqrt);
for (r = 0; r  ! ==   G; ++r) {

    for (s = g[r], a = I[r], B = i[r], E = o[r], Q = [], C = 0; C  ! ==   _; C++) {

        for (C > 0  &&  a[C] * s[C] < 0  &&  Q.push(e[C]), p = e[C + 1] - e[C], e[C], l = s[C], u = a[C + 1], c = B[C] / p, D = (h = E[C + 1] / p) + 3 * l + 2 * c - 3 * u, d = 3 * (h + c + 2 * (l - u)), (f = A(c - h + 3 * (l - u)) + 12 * h * l)  <=  0 ? w = (M = D / d) > e[C]  &&  M < e[C + 1] ? [e[C], M, e[C + 1]] : [e[C], e[C + 1]] : (M = (D - Y(f)) / d, y = (D + Y(f)) / d, w = [e[C]], M > e[C]  &&  M < e[C + 1]  &&  w.push(M), y > e[C]  &&  y < e[C + 1]  &&  w.push(y), w.push(e[C + 1])), N = w[0], M = this._at(N, C), n = 0; n < w.length - 1; n++)
        if (S = w[n + 1], y = this._at(S, C), 0  ! ==   M)
        if (0   == =  y  ||  M * y > 0) N = S, M = y;
        else {

            for (var K = 0; !((R = (M * S - y * N) / (M - y))  <=  N  ||  R  >=  S);)
            if ((m = this._at(R, C)) * y > 0) S = R, y = m, -1   == =  K  &&  (M  *=  .5), K = -1;
            else {

                if (!(m * M > 0)) break;
                N = R, M = m, 1   == =  K  &&  (y  *=  .5), K = 1
            }
        Q.push(R), N = w[n + 1], M = this._at(N, C)
    }
else Q.push(N), N = S, M = y;
0   == =  y  &&  Q.push(S)
}
t[r] = Q
}
return "number"  ==  typeof this.yl[0] ? t[0] : t
}, numeric.spline = function(A, t, e, g) {

var I, i = A.length,
o = [],
r = [],
C = [],
n = numeric.sub,
s = numeric.mul,
a = numeric.add;
for (I = i - 2; I  >=  0; I--) r[I] = A[I + 1] - A[I], C[I] = n(t[I + 1], t[I]);
"string"  !=  typeof e  &&  "string"  !=  typeof g  ||  (e = g = "periodic");
var B = [
    [],
    [],
    []
];
switch (typeof e) {

    case "undefined":
    o[0] = s(3 / (r[0] * r[0]), C[0]), B[0].push(0, 0), B[1].push(0, 1), B[2].push(2 / r[0], 1 / r[0]);
    break;
    case "string":
    o[0] = a(s(3 / (r[i - 2] * r[i - 2]), C[i - 2]), s(3 / (r[0] * r[0]), C[0])), B[0].push(0, 0, 0), B[1].push(i - 2, 0, 1), B[2].push(1 / r[i - 2], 2 / r[i - 2] + 2 / r[0], 1 / r[0]);
    break;
    default:
    o[0] = e, B[0].push(0), B[1].push(0), B[2].push(1)
}
for (I = 1; I < i - 1; I++) o[I] = a(s(3 / (r[I - 1] * r[I - 1]), C[I - 1]), s(3 / (r[I] * r[I]), C[I])), B[0].push(I, I, I), B[1].push(I - 1, I, I + 1), B[2].push(1 / r[I - 1], 2 / r[I - 1] + 2 / r[I], 1 / r[I]);
switch (typeof g) {

    case "undefined":
    o[i - 1] = s(3 / (r[i - 2] * r[i - 2]), C[i - 2]), B[0].push(i - 1, i - 1), B[1].push(i - 2, i - 1), B[2].push(1 / r[i - 2], 2 / r[i - 2]);
    break;
    case "string":
    B[1][B[1].length - 1] = 0;
    break;
    default:
    o[i - 1] = g, B[0].push(i - 1), B[1].push(i - 1), B[2].push(1)
}
o = "number"  !=  typeof o[0] ? numeric.transpose(o) : [o];
var E = Array(o.length);
if ("string"  ==  typeof e)
for (I = E.length - 1; - 1  ! ==   I; --I) E[I] = numeric.ccsLUPSolve(numeric.ccsLUP(numeric.ccsScatter(B)), o[I]), E[I][i - 1] = E[I][0];
else
for (I = E.length - 1; - 1  ! ==   I; --I) E[I] = numeric.cLUsolve(numeric.cLU(B), o[I]);
return E = "number"  ==  typeof t[0] ? E[0] : numeric.transpose(E), new numeric.Spline(A, t, t, E, E)
}, numeric.fftpow2 = function A(t, e) {

var g = t.length;
if (1  ! ==   g) {

    var I, i, o = Math.cos,
    r = Math.sin,
    C = Array(g / 2),
    n = Array(g / 2),
    s = Array(g / 2),
    a = Array(g / 2);
    for (i = g / 2, I = g - 1; - 1  ! ==   I; --I) s[--i] = t[I], a[i] = e[I], --I, C[i] = t[I], n[i] = e[I];
    A(C, n), A(s, a), i = g / 2;
    var B, E, Q, c = -6.283185307179586 / g;
    for (I = g - 1; - 1  ! ==   I; --I) - 1   == =  --i  &&  (i = g / 2 - 1), E = o(B = c * I), Q = r(B), t[I] = C[i] + E * s[i] - Q * a[i], e[I] = n[i] + E * a[i] + Q * s[i]
}
}, numeric._ifftpow2 = function A(t, e) {

var g = t.length;
if (1  ! ==   g) {

    var I, i, o = Math.cos,
    r = Math.sin,
    C = Array(g / 2),
    n = Array(g / 2),
    s = Array(g / 2),
    a = Array(g / 2);
    for (i = g / 2, I = g - 1; - 1  ! ==   I; --I) s[--i] = t[I], a[i] = e[I], --I, C[i] = t[I], n[i] = e[I];
    A(C, n), A(s, a), i = g / 2;
    var B, E, Q, c = 6.283185307179586 / g;
    for (I = g - 1; - 1  ! ==   I; --I) - 1   == =  --i  &&  (i = g / 2 - 1), E = o(B = c * I), Q = r(B), t[I] = C[i] + E * s[i] - Q * a[i], e[I] = n[i] + E * a[i] + Q * s[i]
}
}, numeric.ifftpow2 = function(A, t) {

numeric._ifftpow2(A, t), numeric.diveq(A, A.length), numeric.diveq(t, t.length)
}, numeric.convpow2 = function(A, t, e, g) {

var I, i, o, r, C;
for (numeric.fftpow2(A, t), numeric.fftpow2(e, g), I = A.length - 1; - 1  ! ==   I; --I) i = A[I], r = t[I], o = e[I], C = g[I], A[I] = i * o - r * C, t[I] = i * C + r * o;
numeric.ifftpow2(A, t)
}, numeric.T.prototype.fft = function() {

var A, t, e = this.x,
g = this.y,
I = e.length,
i = Math.log,
o = i(2),
r = Math.ceil(i(2 * I - 1) / o),
C = Math.pow(2, r),
n = numeric.rep([C], 0),
s = numeric.rep([C], 0),
a = Math.cos,
B = Math.sin,
E = -3.141592653589793 / I,
Q = numeric.rep([C], 0),
c = numeric.rep([C], 0);
for (Math.floor(I / 2), A = 0; A < I; A++) Q[A] = e[A];
if (void 0  ! ==   g)
for (A = 0; A < I; A++) c[A] = g[A];
for (n[0] = 1, A = 1; A  <=  C / 2; A++) t = E * A * A, n[A] = a(t), s[A] = B(t), n[C - A] = a(t), s[C - A] = B(t);
var h = new numeric.T(Q, c),
l = new numeric.T(n, s);
return h = h.mul(l), numeric.convpow2(h.x, h.y, numeric.clone(l.x), numeric.neg(l.y)), (h = h.mul(l)).x.length = I, h.y.length = I, h
}, numeric.T.prototype.ifft = function() {

var A, t, e = this.x,
g = this.y,
I = e.length,
i = Math.log,
o = i(2),
r = Math.ceil(i(2 * I - 1) / o),
C = Math.pow(2, r),
n = numeric.rep([C], 0),
s = numeric.rep([C], 0),
a = Math.cos,
B = Math.sin,
E = 3.141592653589793 / I,
Q = numeric.rep([C], 0),
c = numeric.rep([C], 0);
for (Math.floor(I / 2), A = 0; A < I; A++) Q[A] = e[A];
if (void 0  ! ==   g)
for (A = 0; A < I; A++) c[A] = g[A];
for (n[0] = 1, A = 1; A  <=  C / 2; A++) t = E * A * A, n[A] = a(t), s[A] = B(t), n[C - A] = a(t), s[C - A] = B(t);
var h = new numeric.T(Q, c),
l = new numeric.T(n, s);
return h = h.mul(l), numeric.convpow2(h.x, h.y, numeric.clone(l.x), numeric.neg(l.y)), (h = h.mul(l)).x.length = I, h.y.length = I, h.div(I)
}, numeric.gradient = function(A, t) {

var e = t.length,
g = A(t);
if (isNaN(g)) throw new Error("gradient: f(x) is a NaN!");
var I, i, o, r, C, n, s, a, B, E = Math.max,
Q = numeric.clone(t),
c = Array(e),
h = (numeric.div, numeric.sub, E = Math.max, .001),
l = Math.abs,
u = Math.min,
D = 0;
for (I = 0; I < e; I++)
for (var d = E(1e-6 * g, 1e-8);;) {

    if (++D > 20) throw new Error("Numerical gradient fails");
    if (Q[I] = t[I] + d, i = A(Q), Q[I] = t[I] - d, o = A(Q), Q[I] = t[I], isNaN(i)  ||  isNaN(o)) d  /=  16;
    else {

        if (c[I] = (i - o) / (2 * d), r = t[I] - d, C = t[I], n = t[I] + d, s = (i - g) / d, a = (g - o) / d, B = E(l(c[I]), l(g), l(i), l(o), l(r), l(C), l(n), 1e-8), !(u(E(l(s - c[I]), l(a - c[I]), l(s - a)) / B, d / B) > h)) break;
        d  /=  16
    }
}
return c
}, numeric.uncmin = function(A, t, e, g, I, i, o) {

var r = numeric.gradient;
void 0   == =  o  &&  (o = {
}), void 0   == =  e  &&  (e = 1e-8), void 0   == =  g  &&  (g = function(t) {

return r(A, t)
}), void 0   == =  I  &&  (I = 1e3);
var C, n, s = (t = numeric.clone(t)).length,
a = A(t);
if (isNaN(a)) throw new Error("uncmin: f(x0) is a NaN!");
var B = Math.max,
E = numeric.norm2;
e = B(e, numeric.epsilon);
var Q, c, h, l, u, D, d, f, p, w, M = o.Hinv  ||  numeric.identity(s),
y = numeric.dot,
m = (numeric.inv, numeric.sub),
N = numeric.add,
S = numeric.tensor,
R = numeric.div,
G = numeric.mul,
_ = numeric.all,
Y = numeric.isFinite,
K = numeric.neg,
F = 0,
k = "";
for (c = g(t); F < I;) {

    if ("function"  ==  typeof i  &&  i(F, t, a, c, M)) {

        k = "Callback returned true";
        break
    }
if (!_(Y(c))) {

    k = "Gradient has Infinity or NaN";
    break
}
if (!_(Y(Q = K(y(M, c))))) {

    k = "Search direction has Infinity or NaN";
    break
}
if ((w = E(Q)) < e) {

    k = "Newton step smaller than tol";
    break
}
for (p = 1, n = y(c, Q), u = t; F < I  &&  !(p * w < e)  &&  (u = N(t, l = G(Q, p)), (C = A(u)) - a  >=  .1 * p * n  ||  isNaN(C));) p  *=  .5, ++F;
if (p * w < e) {

    k = "Line search step size smaller than tol";
    break
}
if (F   == =  I) {

    k = "maxit reached during line search";
    break
}
f = y(D = m(h = g(u), c), l), d = y(M, D), M = m(N(M, G((f + y(D, d)) / (f * f), S(l, l))), R(N(S(d, l), S(l, d)), f)), t = u, a = C, c = h, ++F
}
return {

    solution: t,
    f: a,
    gradient: c,
    invHessian: M,
    iterations: F,
    message: k
}
}, numeric.Dopri = function(A, t, e, g, I, i, o) {

this.x = A, this.y = t, this.f = e, this.ymid = g, this.iterations = I, this.events = o, this.message = i
}, numeric.Dopri.prototype._at = function(A, t) {

function e(A) {

    return A * A
}
var g, I, i, o, r, C, n, s, a, B = this,
E = B.x,
Q = B.y,
c = B.f,
h = B.ymid,
l = (E.length, Math.floor, .5),
u = numeric.add,
D = numeric.mul,
d = numeric.sub;
return g = E[t], I = E[t + 1], o = Q[t], r = Q[t + 1], i = g + l * (I - g), C = h[t], n = d(c[t], D(o, 1 / (g - i) + 2 / (g - I))), s = d(c[t + 1], D(r, 1 / (I - i) + 2 / (I - g))), u(u(u(u(D(o, (a = [e(A - I) * (A - i) / e(g - I) / (g - i), e(A - g) * e(A - I) / e(g - i) / e(I - i), e(A - g) * (A - i) / e(I - g) / (I - i), (A - g) * e(A - I) * (A - i) / e(g - I) / (g - i), (A - I) * e(A - g) * (A - i) / e(g - I) / (I - i)])[0]), D(C, a[1])), D(r, a[2])), D(n, a[3])), D(s, a[4]))
}, numeric.Dopri.prototype.at = function(A) {

var t, e, g, I = Math.floor;
if ("number"  !=  typeof A) {

    var i = A.length,
    o = Array(i);
    for (t = i - 1; - 1  ! ==   t; --t) o[t] = this.at(A[t]);
    return o
}
var r = this.x;
for (t = 0, e = r.length - 1; e - t > 1;) r[g = I(.5 * (t + e))]  <=  A ? t = g : e = g;
return this._at(A, t)
}, numeric.dopri = function(A, t, e, g, I, i, o) {

void 0   == =  I  &&  (I = 1e-6), void 0   == =  i  &&  (i = 1e3);
var r, C, n, s, a, B, E, Q, c, h, l, u, D, d = [A],
f = [e],
p = [g(A, e)],
w = [],
M = [3 / 40, 9 / 40],
y = [44 / 45, -56 / 15, 32 / 9],
m = [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
N = [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656],
S = [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84],
R = [.10013431883002395, 0, .3918321794184259, -.02982460176594817, .05893268337240795, -.04497888809104361, 5618549.5 / 235043384],
G = [.2, .3, .8, 8 / 9, 1, 1],
_ = [-71 / 57600, 0, 71 / 16695, -71 / 1920, 17253 / 339200, -22 / 525, 1 / 40],
Y = 0,
K = (t - A) / 10,
F = 0,
k = numeric.add,
v = numeric.mul,
x = (Math.max, Math.min),
P = Math.abs,
L = numeric.norminf,
U = Math.pow,
b = numeric.any,
J = numeric.lt,
T = numeric.and,
j = (numeric.sub, new numeric.Dopri(d, f, p, w, -1, ""));
for ("function"  ==  typeof o  &&  (l = o(A, e)); A < t  &&  F < i;)
if (++F, A + K > t  &&  (K = t - A), r = g(A + G[0] * K, k(e, v(.2 * K, p[Y]))), C = g(A + G[1] * K, k(k(e, v(M[0] * K, p[Y])), v(M[1] * K, r))), n = g(A + G[2] * K, k(k(k(e, v(y[0] * K, p[Y])), v(y[1] * K, r)), v(y[2] * K, C))), s = g(A + G[3] * K, k(k(k(k(e, v(m[0] * K, p[Y])), v(m[1] * K, r)), v(m[2] * K, C)), v(m[3] * K, n))), a = g(A + G[4] * K, k(k(k(k(k(e, v(N[0] * K, p[Y])), v(N[1] * K, r)), v(N[2] * K, C)), v(N[3] * K, n)), v(N[4] * K, s))), B = g(A + K, c = k(k(k(k(k(e, v(p[Y], K * S[0])), v(C, K * S[2])), v(n, K * S[3])), v(s, K * S[4])), v(a, K * S[5]))), (h = "number"  ==  typeof(E = k(k(k(k(k(v(p[Y], K * _[0]), v(C, K * _[2])), v(n, K * _[3])), v(s, K * _[4])), v(a, K * _[5])), v(B, K * _[6]))) ? P(E) : L(E)) > I) {

    if (A + (K = .2 * K * U(I / h, .25))   == =  A) {

        j.msg = "Step size became too small";
        break
    }
} else {

if (w[Y] = k(k(k(k(k(k(e, v(p[Y], K * R[0])), v(C, K * R[2])), v(n, K * R[3])), v(s, K * R[4])), v(a, K * R[5])), v(B, K * R[6])), d[++Y] = A + K, f[Y] = c, p[Y] = B, "function"  ==  typeof o) {

    var q, H, O = A,
    V = A + .5 * K;
    if (u = o(V, w[Y - 1]), b(D = T(J(l, 0), J(0, u)))  ||  (O = V, l = u, u = o(V = A + K, c), D = T(J(l, 0), J(0, u))), b(D)) {

        for (var z, X, W = 0, Z = 1, $ = 1;;) {

            if ("number"  ==  typeof l) H = ($ * u * O - Z * l * V) / ($ * u - Z * l);
            else
            for (H = V, Q = l.length - 1; - 1  ! ==   Q; --Q) l[Q] < 0  &&  u[Q] > 0  &&  (H = x(H, ($ * u[Q] * O - Z * l[Q] * V) / ($ * u[Q] - Z * l[Q])));
            if (H  <=  O  ||  H  >=  V) break;
            X = o(H, q = j._at(H, Y - 1)), b(z = T(J(l, 0), J(0, X))) ? (V = H, u = X, D = z, $ = 1, -1   == =  W ? Z  *=  .5 : Z = 1, W = -1) : (O = H, l = X, Z = 1, 1   == =  W ? $  *=  .5 : $ = 1, W = 1)
        }
    return c = j._at(.5 * (A + H), Y - 1), j.f[Y] = g(H, q), j.x[Y] = H, j.y[Y] = q, j.ymid[Y - 1] = c, j.events = D, j.iterations = F, j
}
}
A  +=  K, e = c, l = u, K = x(.8 * K * U(I / h, .25), 4 * K)
}
return j.iterations = F, j
}, numeric.LU = function(A, t) {

t = t  ||  !1;
var e, g, I, i, o, r, C, n, s, a = Math.abs,
B = A.length,
E = B - 1,
Q = new Array(B);
for (t  ||  (A = numeric.clone(A)), I = 0; I < B; ++I) {

    for (C = I, s = a((r = A[I])[I]), g = I + 1; g < B; ++g) s < (i = a(A[g][I]))  &&  (s = i, C = g);
    for (Q[I] = C, C  !=  I  &&  (A[I] = A[C], A[C] = r, r = A[I]), o = r[I], e = I + 1; e < B; ++e) A[e][I]  /=  o;
    for (e = I + 1; e < B; ++e) {

        for (n = A[e], g = I + 1; g < E; ++g) n[g]  -=  n[I] * r[g], n[++g]  -=  n[I] * r[g];
        g   == =  E  &&  (n[g]  -=  n[I] * r[g])
    }
}
return {

    LU: A,
    P: Q
}
}, numeric.LUsolve = function(A, t) {

var e, g, I, i, o, r = A.LU,
C = r.length,
n = numeric.clone(t),
s = A.P;
for (e = C - 1; - 1  ! ==   e; --e) n[e] = t[e];
for (e = 0; e < C; ++e)
for (I = s[e], s[e]  ! ==   e  &&  (o = n[e], n[e] = n[I], n[I] = o), i = r[e], g = 0; g < e; ++g) n[e]  -=  n[g] * i[g];
for (e = C - 1; e  >=  0; --e) {

    for (i = r[e], g = e + 1; g < C; ++g) n[e]  -=  n[g] * i[g];
    n[e]  /=  i[e]
}
return n
}, numeric.solve = function(A, t, e) {

return numeric.LUsolve(numeric.LU(A, e), t)
}, numeric.echelonize = function(A) {

var t, e, g, I, i, o, r, C, n = numeric.dim(A),
s = n[0],
a = n[1],
B = numeric.identity(s),
E = Array(s),
Q = Math.abs,
c = numeric.diveq;
for (A = numeric.clone(A), t = 0; t < s; ++t) {

    for (g = 0, i = A[t], o = B[t], e = 1; e < a; ++e) Q(i[g]) < Q(i[e])  &&  (g = e);
    for (E[t] = g, c(o, i[g]), c(i, i[g]), e = 0; e < s; ++e)
    if (e  ! ==   t) {

        for (C = (r = A[e])[g], I = a - 1; - 1  ! ==   I; --I) r[I]  -=  i[I] * C;
        for (r = B[e], I = s - 1; - 1  ! ==   I; --I) r[I]  -=  o[I] * C
    }
}
return {

    I: B,
    A,
    P: E
}
}, numeric.__solveLP = function(A, t, e, g, I, i, o) {

var r, C, n, s, a = numeric.sum,
B = (numeric.log, numeric.mul),
E = numeric.sub,
Q = numeric.dot,
c = numeric.div,
h = numeric.add,
l = A.length,
u = e.length,
D = !1,
d = 1,
f = (numeric.transpose(t), numeric.svd, numeric.transpose),
p = (numeric.leq, Math.sqrt),
w = Math.abs,
M = (numeric.muleq, numeric.norminf, numeric.any, Math.min),
y = numeric.all,
m = numeric.gt,
N = Array(l),
S = Array(u),
R = (numeric.rep([u], 1), numeric.solve),
G = E(e, Q(t, i)),
_ = Q(A, A);
for (n = 0; n < I; ++n) {

    var Y, K;
    for (Y = u - 1; - 1  ! ==   Y; --Y) S[Y] = c(t[Y], G[Y]);
    var F = f(S);
    for (Y = l - 1; - 1  ! ==   Y; --Y) N[Y] = a(F[Y]);
    d = .25 * w(_ / Q(A, N));
    var k = 100 * p(_ / Q(N, N));
    for ((!isFinite(d)  ||  d > k)  &&  (d = k), s = h(A, B(d, N)), C = Q(F, S), Y = l - 1; - 1  ! ==   Y; --Y) C[Y][Y]  +=  1;
    K = R(C, c(s, d), !0);
    var v = c(G, Q(t, K)),
    x = 1;
    for (Y = u - 1; - 1  ! ==   Y; --Y) v[Y] < 0  &&  (x = M(x, -.999 * v[Y]));
    if (r = E(i, B(K, x)), !y(m(G = E(e, Q(t, r)), 0))) return {

        solution: i,
        message: "",
        iterations: n
    };
if (i = r, d < g) return {

    solution: r,
    message: "",
    iterations: n
};
if (o) {

    var P = Q(A, s),
    L = Q(t, s);
    for (D = !0, Y = u - 1; - 1  ! ==   Y; --Y)
    if (P * L[Y] < 0) {

        D = !1;
        break
    }
} else D = !(i[l - 1]  >=  0);
if (D) return {

    solution: r,
    message: "Unbounded",
    iterations: n
}
}
return {

    solution: i,
    message: "maximum iteration count exceeded",
    iterations: n
}
}, numeric._solveLP = function(A, t, e, g, I) {

var i = A.length,
o = e.length,
r = (numeric.sum, numeric.log, numeric.mul, numeric.sub),
C = numeric.dot,
n = (numeric.div, numeric.add, numeric.rep([i], 0).concat([1])),
s = numeric.rep([o, 1], -1),
a = numeric.blockMatrix([
    [t, s]
]),
B = e,
E = numeric.rep([i], 0).concat(Math.max(0, numeric.sup(numeric.neg(e))) + 1),
Q = numeric.__solveLP(n, a, B, g, I, E, !1),
c = numeric.clone(Q.solution);
if (c.length = i, numeric.inf(r(e, C(t, c))) < 0) return {

    solution: NaN,
    message: "Infeasible",
    iterations: Q.iterations
};
var h = numeric.__solveLP(A, t, e, g, I - Q.iterations, c, !0);
return h.iterations  +=  Q.iterations, h
}, numeric.solveLP = function(A, t, e, g, I, i, o) {

if (void 0   == =  o  &&  (o = 1e3), void 0   == =  i  &&  (i = numeric.epsilon), void 0   == =  g) return numeric._solveLP(A, t, e, i, o);
var r, C = g.length,
n = g[0].length,
s = t.length,
a = numeric.echelonize(g),
B = numeric.rep([n], 0),
E = a.P,
Q = [];
for (r = E.length - 1; - 1  ! ==   r; --r) B[E[r]] = 1;
for (r = n - 1; - 1  ! ==   r; --r) 0   == =  B[r]  &&  Q.push(r);
var c = numeric.getRange,
h = numeric.linspace(0, C - 1),
l = numeric.linspace(0, s - 1),
u = c(g, h, Q),
D = c(t, l, E),
d = c(t, l, Q),
f = numeric.dot,
p = numeric.sub,
w = f(D, a.I),
M = p(d, f(w, u)),
y = p(e, f(w, I)),
m = Array(E.length),
N = Array(Q.length);
for (r = E.length - 1; - 1  ! ==   r; --r) m[r] = A[E[r]];
for (r = Q.length - 1; - 1  ! ==   r; --r) N[r] = A[Q[r]];
var S = p(N, f(m, f(a.I, u))),
R = numeric._solveLP(S, M, y, i, o),
G = R.solution;
if (G  !=  G) return R;
var _ = f(a.I, p(I, f(u, G))),
Y = Array(A.length);
for (r = E.length - 1; - 1  ! ==   r; --r) Y[E[r]] = _[r];
for (r = Q.length - 1; - 1  ! ==   r; --r) Y[Q[r]] = G[r];
return {

    solution: Y,
    message: R.message,
    iterations: R.iterations
}
}, numeric.MPStoLP = function(A) {

A instanceof String  &&  A.split("\n");
var t, e, g, I, i = 0,
o = ["Initial state", "NAME", "ROWS", "COLUMNS", "RHS", "BOUNDS", "ENDATA"],
r = A.length,
C = 0,
n = {
},
s = [],
a = 0,
B = {
},
E = 0,
Q = [],
c = [],
h = [];

function l(e) {

    throw new Error("MPStoLP: " + e + "\nLine " + t + ": " + A[t] + "\nCurrent state: " + o[i] + "\n")
}
for (t = 0; t < r; ++t) {

    var u = (g = A[t]).match(/\S*/g),
    D = [];
    for (e = 0; e < u.length; ++e) ""  ! ==   u[e]  &&  D.push(u[e]);
    if (0  ! ==   D.length) {

        for (e = 0; e < o.length  &&  g.substr(0, o[e].length)  ! ==   o[e]; ++e);
        if (e < o.length) {

            if (i = e, 1   == =  e  &&  (I = D[1]), 6   == =  e) return {

                name: I,
                c: Q,
                A: numeric.transpose(c),
                b: h,
                rows: n,
                vars: B
            }
    } else switch (i) {

    case 0:
    case 1:
    l("Unexpected line");
    case 2:
    switch (D[0]) {

        case "N":
        0   == =  C ? C = D[1] : l("Two or more N rows");
        break;
        case "L":
        n[D[1]] = a, s[a] = 1, h[a] = 0, ++a;
        break;
        case "G":
        n[D[1]] = a, s[a] = -1, h[a] = 0, ++a;
        break;
        case "E":
        n[D[1]] = a, s[a] = 0, h[a] = 0, ++a;
        break;
        default:
        l("Parse error " + numeric.prettyPrint(D))
    }
break;
case 3:
B.hasOwnProperty(D[0])  ||  (B[D[0]] = E, Q[E] = 0, c[E] = numeric.rep([a], 0), ++E);
var d = B[D[0]];
for (e = 1; e < D.length; e  +=  2)
if (D[e]  ! ==   C) {

    var f = n[D[e]];
    c[d][f] = (s[f] < 0 ? -1 : 1) * parseFloat(D[e + 1])
} else Q[d] = parseFloat(D[e + 1]);
break;
case 4:
for (e = 1; e < D.length; e  +=  2) h[n[D[e]]] = (s[n[D[e]]] < 0 ? -1 : 1) * parseFloat(D[e + 1]);
break;
case 5:
break;
case 6:
l("Internal error")
}
}
}
l("Reached end of file without ENDATA")
}, numeric.seedrandom = {

pow: Math.pow,
random: Math.random
},
function(A, t, e, g, I, i, o) {

    function r(A) {

        var t, g, I = this,
        i = A.length,
        o = 0,
        r = I.i = I.j = I.m = 0;
        for (I.S = [], I.c = [], i  ||  (A = [i++]); o < e;) I.S[o] = o++;
        for (o = 0; o < e; o++) r = s(r + (t = I.S[o]) + A[o % i]), g = I.S[r], I.S[o] = g, I.S[r] = t;
        I.g = function(A) {

            var t = I.S,
            g = s(I.i + 1),
            i = t[g],
            o = s(I.j + i),
            r = t[o];
            t[g] = r, t[o] = i;
            for (var C = t[s(i + r)]; --A;) g = s(g + 1), r = t[o = s(o + (i = t[g]))], t[g] = r, t[o] = i, C = C * e + t[s(i + r)];
            return I.i = g, I.j = o, C
        }, I.g(e)
}

function C(A, t, e, g, I) {

    if (e = [], I = typeof A, t  &&  "object"  ==  I)
    for (g in A)
    if (g.indexOf("S") < 5) try {

        e.push(C(A[g], t - 1))
    } catch (A) {
}
return e.length ? e : A + ("string"  !=  I ? "\0" : "")
}

function n(A, t, e, g) {

    for (A  +=  "", e = 0, g = 0; g < A.length; g++) t[s(g)] = s((e ^= 19 * t[s(g)]) + A.charCodeAt(g));
    for (g in A = "", t) A  +=  String.fromCharCode(t[g]);
    return A
}

function s(A) {

    return A & e - 1
}
t.seedrandom = function(g, s) {

    var a, B = [];
    return g = n(C(s ? [g, A] : arguments.length ? g : [(new Date).getTime(), A, window], 3), B), n((a = new r(B)).S, A), t.random = function() {

        for (var A = a.g(6), t = o, g = 0; A < I;) A = (A + g) * e, t  *=  e, g = a.g(1);
        for (; A  >=  i;) A  /=  2, t  /=  2, g >> >=  1;
        return (A + g) / t
    }, g
}, o = t.pow(e, 6), I = t.pow(2, I), i = 2 * I, n(t.random(), A)
}([], numeric.seedrandom, 256, 0, 52),
function(A) {

    function t(A) {

        if ("object"  !=  typeof A) return A;
        var e, g = [],
        I = A.length;
        for (e = 0; e < I; e++) g[e + 1] = t(A[e]);
        return g
    }

function e(A) {

    if ("object"  !=  typeof A) return A;
    var t, g = [],
    I = A.length;
    for (t = 1; t < I; t++) g[t - 1] = e(A[t]);
    return g
}

function g(A, t, e, g, I, i, o, r, C, n, s, a, B, E, Q, c) {

    var h, l, u, D, d, f, p, w, M, y, m, N, S, R, G, _, Y, K, F, k, v, x, P, L, U, b, J;
    S = Math.min(g, n), u = 2 * g + S * (S + 5) / 2 + 2 * n + 1, L = 1e-60;
    do {

        U = 1 + .1 * (L  +=  L), b = 1 + .2 * L
    } while (U  <=  1  ||  b  <=  1);
for (h = 1; h  <=  g; h  +=  1) Q[h] = t[h];
for (h = g + 1; h  <=  u; h  +=  1) Q[h] = 0;
for (h = 1; h  <=  n; h  +=  1) a[h] = 0;
if (d = [], 0   == =  c[1]) {

    if (function(A, t, e, g) {

        var I, i, o, r, C, n;
        for (i = 1; i  <=  e; i  +=  1) {

            if (g[1] = i, n = 0, (o = i - 1) < 1) {

                if ((n = A[i][i] - n)  <=  0) break;
                A[i][i] = Math.sqrt(n)
            } else {

            for (r = 1; r  <=  o; r  +=  1) {

                for (C = A[r][i], I = 1; I < r; I  +=  1) C  -=  A[I][i] * A[I][r];
                C  /=  A[r][r], A[r][i] = C, n  +=  C * C
            }
        if ((n = A[i][i] - n)  <=  0) break;
        A[i][i] = Math.sqrt(n)
    }
g[1] = 0
}
}(A, 0, g, d), 0  ! ==   d[1]) return void(c[1] = 2);
(function(A, t, e, g) {

    var I, i, o, r;
    for (i = 1; i  <=  e; i  +=  1) {

        for (r = 0, I = 1; I < i; I  +=  1) r  +=  A[I][i] * g[I];
        g[i] = (g[i] - r) / A[i][i]
    }
for (o = 1; o  <=  e; o  +=  1)
for (g[i = e + 1 - o] = g[i] / A[i][i], r = -g[i], I = 1; I < i; I  +=  1) g[I] = g[I] + r * A[I][i]
})(A, 0, g, t),
function(A, t, e) {

    var g, I, i, o, r;
    for (i = 1; i  <=  e; i  +=  1) {

        for (A[i][i] = 1 / A[i][i], r = -A[i][i], g = 1; g < i; g  +=  1) A[g][i] = r * A[g][i];
        if (e < (o = i + 1)) break;
        for (I = o; I  <=  e; I  +=  1)
        for (r = A[i][I], A[i][I] = 0, g = 1; g  <=  i; g  +=  1) A[g][I] = A[g][I] + r * A[g][i]
    }
}(A, 0, g)
} else {

for (l = 1; l  <=  g; l  +=  1)
for (I[l] = 0, h = 1; h  <=  l; h  +=  1) I[l] = I[l] + A[h][l] * t[h];
for (l = 1; l  <=  g; l  +=  1)
for (t[l] = 0, h = l; h  <=  g; h  +=  1) t[l] = t[l] + A[l][h] * I[h]
}
for (i[1] = 0, l = 1; l  <=  g; l  +=  1)
for (I[l] = t[l], i[1] = i[1] + Q[l] * I[l], Q[l] = 0, h = l + 1; h  <=  g; h  +=  1) A[h][l] = 0;
for (i[1] = -i[1] / 2, c[1] = 0, R = (y = (M = (m = (w = (p = g) + g) + S) + S + 1) + S * (S + 1) / 2) + n, h = 1; h  <=  n; h  +=  1) {

    for (_ = 0, l = 1; l  <=  g; l  +=  1) _  +=  o[l][h] * o[l][h];
    Q[R + h] = Math.sqrt(_)
}

function T() {

    for (E[1] = E[1] + 1, u = y, h = 1; h  <=  n; h  +=  1) {

        for (u  +=  1, _ = -r[h], l = 1; l  <=  g; l  +=  1) _  +=  o[l][h] * I[l];
        if (Math.abs(_) < L  &&  (_ = 0), h > s) Q[u] = _;
        else if (Q[u] = -Math.abs(_), _ > 0) {

            for (l = 1; l  <=  g; l  +=  1) o[l][h] = -o[l][h];
            r[h] = -r[h]
        }
}
for (h = 1; h  <=  B; h  +=  1) Q[y + a[h]] = 0;
for (N = 0, G = 0, h = 1; h  <=  n; h  +=  1) Q[y + h] < G * Q[R + h]  &&  (N = h, G = Q[y + h] / Q[R + h]);
return 0   == =  N ? 999 : 0
}

function j() {

    for (h = 1; h  <=  g; h  +=  1) {

        for (_ = 0, l = 1; l  <=  g; l  +=  1) _  +=  A[l][h] * o[l][N];
        Q[h] = _
    }
for (D = p, h = 1; h  <=  g; h  +=  1) Q[D + h] = 0;
for (l = B + 1; l  <=  g; l  +=  1)
for (h = 1; h  <=  g; h  +=  1) Q[D + h] = Q[D + h] + A[h][l] * Q[l];
for (x = !0, h = B; h  >=  1; h  -=  1) {

    for (_ = Q[h], D = (u = M + h * (h + 3) / 2) - h, l = h + 1; l  <=  B; l  +=  1) _  -=  Q[u] * Q[w + l], u  +=  l;
    if (_  /=  Q[D], Q[w + h] = _, a[h] < s) break;
    if (_ < 0) break;
    x = !1, f = h
}
if (!x)
for (Y = Q[m + f] / Q[w + f], h = 1; h  <=  B  &&  !(a[h] < s)  &&  !(Q[w + h] < 0); h  +=  1)(G = Q[m + h] / Q[w + h]) < Y  &&  (Y = G, f = h);
for (_ = 0, h = p + 1; h  <=  p + g; h  +=  1) _  +=  Q[h] * Q[h];
if (Math.abs(_)  <=  L) {

    if (x) return c[1] = 1, 999;
    for (h = 1; h  <=  B; h  +=  1) Q[m + h] = Q[m + h] - Y * Q[w + h];
    return Q[m + B + 1] = Q[m + B + 1] + Y, 700
}
for (_ = 0, h = 1; h  <=  g; h  +=  1) _  +=  Q[p + h] * o[h][N];
for (K = -Q[y + N] / _, P = !0, x  ||  Y < K  &&  (K = Y, P = !1), h = 1; h  <=  g; h  +=  1) I[h] = I[h] + K * Q[p + h], Math.abs(I[h]) < L  &&  (I[h] = 0);
for (i[1] = i[1] + K * _ * (K / 2 + Q[m + B + 1]), h = 1; h  <=  B; h  +=  1) Q[m + h] = Q[m + h] - K * Q[w + h];
if (Q[m + B + 1] = Q[m + B + 1] + K, !P) {

    for (_ = -r[N], l = 1; l  <=  g; l  +=  1) _  +=  I[l] * o[l][N];
    if (N > s) Q[y + N] = _;
    else if (Q[y + N] = -Math.abs(_), _ > 0) {

        for (l = 1; l  <=  g; l  +=  1) o[l][N] = -o[l][N];
        r[N] = -r[N]
    }
return 700
}
for (a[B  +=  1] = N, u = M + (B - 1) * B / 2 + 1, h = 1; h  <=  B - 1; h  +=  1) Q[u] = Q[h], u  +=  1;
if (B   == =  g) Q[u] = Q[g];
else {

    for (h = g; h  >=  B + 1  &&  0  ! ==   Q[h]  &&  (F = Math.max(Math.abs(Q[h - 1]), Math.abs(Q[h])), k = Math.min(Math.abs(Q[h - 1]), Math.abs(Q[h])), G = Q[h - 1]  >=  0 ? Math.abs(F * Math.sqrt(1 + k * k / (F * F))) : -Math.abs(F * Math.sqrt(1 + k * k / (F * F))), F = Q[h - 1] / G, k = Q[h] / G, 1  ! ==   F); h  -=  1)
    if (0   == =  F)
    for (Q[h - 1] = k * G, l = 1; l  <=  g; l  +=  1) G = A[l][h - 1], A[l][h - 1] = A[l][h], A[l][h] = G;
    else
    for (Q[h - 1] = G, v = k / (1 + F), l = 1; l  <=  g; l  +=  1) G = F * A[l][h - 1] + k * A[l][h], A[l][h] = v * (A[l][h - 1] + G) - A[l][h], A[l][h - 1] = G;
    Q[u] = Q[B]
}
return 0
}

function q() {

    if (0   == =  Q[D = (u = M + f * (f + 1) / 2 + 1) + f]) return 798;
    if (F = Math.max(Math.abs(Q[D - 1]), Math.abs(Q[D])), k = Math.min(Math.abs(Q[D - 1]), Math.abs(Q[D])), G = Q[D - 1]  >=  0 ? Math.abs(F * Math.sqrt(1 + k * k / (F * F))) : -Math.abs(F * Math.sqrt(1 + k * k / (F * F))), F = Q[D - 1] / G, k = Q[D] / G, 1   == =  F) return 798;
    if (0   == =  F) {

        for (h = f + 1; h  <=  B; h  +=  1) G = Q[D - 1], Q[D - 1] = Q[D], Q[D] = G, D  +=  h;
        for (h = 1; h  <=  g; h  +=  1) G = A[h][f], A[h][f] = A[h][f + 1], A[h][f + 1] = G
    } else {

    for (v = k / (1 + F), h = f + 1; h  <=  B; h  +=  1) G = F * Q[D - 1] + k * Q[D], Q[D] = v * (Q[D - 1] + G) - Q[D], Q[D - 1] = G, D  +=  h;
    for (h = 1; h  <=  g; h  +=  1) G = F * A[h][f] + k * A[h][f + 1], A[h][f + 1] = v * (A[h][f] + G) - A[h][f + 1], A[h][f] = G
}
return 0
}

function H() {

    for (D = u - f, h = 1; h  <=  f; h  +=  1) Q[D] = Q[u], u  +=  1, D  +=  1;
    return Q[m + f] = Q[m + f + 1], a[f] = a[f + 1], (f  +=  1) < B ? 797 : 0
}

function O() {

    return Q[m + B] = Q[m + B + 1], Q[m + B + 1] = 0, a[B] = 0, B  -=  1, E[2] = E[2] + 1, 0
}
for (B = 0, E[1] = 0, E[2] = 0, J = 0;;) {

    if (999   == =  (J = T())) return;
    for (; 0  ! ==   (J = j());) {

        if (999   == =  J) return;
        if (700   == =  J)
        if (f   == =  B) O();
        else {

            for (; q(), 797   == =  (J = H()););
            O()
        }
}
}
}
A.solveQP = function(A, I, i, o, r, C) {

    A = t(A), I = t(I), i = t(i);
    var n, s, a, B, E, Q = [],
    c = [],
    h = [],
    l = [],
    u = [];
    if (r = r  ||  0, C = C ? t(C) : [void 0, 0], o = o ? t(o) : [], s = A.length - 1, a = i[1].length - 1, !o)
    for (n = 1; n  <=  a; n  +=  1) o[n] = 0;
    for (n = 1; n  <=  a; n  +=  1) c[n] = 0;
    for (0, B = Math.min(s, a), n = 1; n  <=  s; n  +=  1) h[n] = 0;
    for (Q[1] = 0, n = 1; n  <=  2 * s + B * (B + 5) / 2 + 2 * a + 1; n  +=  1) l[n] = 0;
    for (n = 1; n  <=  2; n  +=  1) u[n] = 0;
    return g(A, I, 0, s, h, Q, i, o, 0, a, r, c, 0, u, l, C), E = "", 1   == =  C[1]  &&  (E = "constraints are inconsistent, no solution!"), 2   == =  C[1]  &&  (E = "matrix D in quadratic function is not positive definite!"), {

        solution: e(h),
        value: e(Q),
        unconstrained_solution: e(I),
        iterations: e(u),
        iact: e(c),
        message: E
    }
}
}(numeric), numeric.svd = function(A) {

var t, e = numeric.epsilon,
g = 1e-64 / e,
I = 0,
i = 0,
o = 0,
r = 0,
C = 0,
n = numeric.clone(A),
s = n.length,
a = n[0].length;
if (s < a) throw "Need more rows than columns";
var B = new Array(a),
E = new Array(a);
for (i = 0; i < a; i++) B[i] = E[i] = 0;
var Q = numeric.rep([a, a], 0);

function c(A, t) {

    return (A = Math.abs(A)) > (t = Math.abs(t)) ? A * Math.sqrt(1 + t * t / A / A) : 0  ==  t ? A : t * Math.sqrt(1 + A * A / t / t)
}
var h = 0,
l = 0,
u = 0,
D = 0,
d = 0,
f = 0,
p = 0;
for (i = 0; i < a; i++) {

    for (B[i] = l, p = 0, C = i + 1, o = i; o < s; o++) p  +=  n[o][i] * n[o][i];
    if (p  <=  g) l = 0;
    else
    for (h = n[i][i], l = Math.sqrt(p), h  >=  0  &&  (l = -l), u = h * l - p, n[i][i] = h - l, o = C; o < a; o++) {

        for (p = 0, r = i; r < s; r++) p  +=  n[r][i] * n[r][o];
        for (h = p / u, r = i; r < s; r++) n[r][o]  +=  h * n[r][i]
    }
for (E[i] = l, p = 0, o = C; o < a; o++) p  +=  n[i][o] * n[i][o];
if (p  <=  g) l = 0;
else {

    for (h = n[i][i + 1], l = Math.sqrt(p), h  >=  0  &&  (l = -l), u = h * l - p, n[i][i + 1] = h - l, o = C; o < a; o++) B[o] = n[i][o] / u;
    for (o = C; o < s; o++) {

        for (p = 0, r = C; r < a; r++) p  +=  n[o][r] * n[i][r];
        for (r = C; r < a; r++) n[o][r]  +=  p * B[r]
    }
}(d = Math.abs(E[i]) + Math.abs(B[i])) > D  &&  (D = d)
}
for (i = a - 1; - 1  !=  i; i  +=  -1) {

    if (0  !=  l) {

        for (u = l * n[i][i + 1], o = C; o < a; o++) Q[o][i] = n[i][o] / u;
        for (o = C; o < a; o++) {

            for (p = 0, r = C; r < a; r++) p  +=  n[i][r] * Q[r][o];
            for (r = C; r < a; r++) Q[r][o]  +=  p * Q[r][i]
        }
}
for (o = C; o < a; o++) Q[i][o] = 0, Q[o][i] = 0;
Q[i][i] = 1, l = B[i], C = i
}
for (i = a - 1; - 1  !=  i; i  +=  -1) {

    for (C = i + 1, l = E[i], o = C; o < a; o++) n[i][o] = 0;
    if (0  !=  l) {

        for (u = n[i][i] * l, o = C; o < a; o++) {

            for (p = 0, r = C; r < s; r++) p  +=  n[r][i] * n[r][o];
            for (h = p / u, r = i; r < s; r++) n[r][o]  +=  h * n[r][i]
        }
    for (o = i; o < s; o++) n[o][i] = n[o][i] / l
} else
for (o = i; o < s; o++) n[o][i] = 0;
n[i][i]  +=  1
}
for (e  *=  D, r = a - 1; - 1  !=  r; r  +=  -1)
for (var w = 0; w < 50; w++) {

    var M = !1;
    for (C = r; - 1  !=  C; C  +=  -1) {

        if (Math.abs(B[C])  <=  e) {

            M = !0;
            break
        }
    if (Math.abs(E[C - 1])  <=  e) break
}
if (!M) {

    I = 0, p = 1;
    var y = C - 1;
    for (i = C; i < r + 1  &&  (h = p * B[i], B[i] = I * B[i], !(Math.abs(h)  <=  e)); i++)
    for (u = c(h, l = E[i]), E[i] = u, I = l / u, p = -h / u, o = 0; o < s; o++) d = n[o][y], f = n[o][i], n[o][y] = d * I + f * p, n[o][i] = -d * p + f * I
}
if (f = E[r], C  ==  r) {

    if (f < 0)
    for (E[r] = -f, o = 0; o < a; o++) Q[o][r] = -Q[o][r];
    break
}
if (w  >=  49) throw "Error: no convergence.";
for (D = E[C], l = c(h = (((d = E[r - 1]) - f) * (d + f) + ((l = B[r - 1]) - (u = B[r])) * (l + u)) / (2 * u * d), 1), h = h < 0 ? ((D - f) * (D + f) + u * (d / (h - l) - u)) / D : ((D - f) * (D + f) + u * (d / (h + l) - u)) / D, I = 1, p = 1, i = C + 1; i < r + 1; i++) {

    for (l = B[i], d = E[i], u = p * l, l  *=  I, f = c(h, u), B[i - 1] = f, h = D * (I = h / f) + l * (p = u / f), l = -D * p + l * I, u = d * p, d  *=  I, o = 0; o < a; o++) D = Q[o][i - 1], f = Q[o][i], Q[o][i - 1] = D * I + f * p, Q[o][i] = -D * p + f * I;
    for (f = c(h, u), E[i - 1] = f, h = (I = h / f) * l + (p = u / f) * d, D = -p * l + I * d, o = 0; o < s; o++) d = n[o][i - 1], f = n[o][i], n[o][i - 1] = d * I + f * p, n[o][i] = -d * p + f * I
}
B[C] = 0, B[r] = h, E[r] = D
}
for (i = 0; i < E.length; i++) E[i] < e  &&  (E[i] = 0);
for (i = 0; i < a; i++)
for (o = i - 1; o  >=  0; o--)
if (E[o] < E[i]) {

    for (I = E[o], E[o] = E[i], E[i] = I, r = 0; r < n.length; r++) t = n[r][i], n[r][i] = n[r][o], n[r][o] = t;
    for (r = 0; r < Q.length; r++) t = Q[r][i], Q[r][i] = Q[r][o], Q[r][o] = t;
    i = o
}
return {

    U: n,
    S: E,
    V: Q
}
}
}).call(this, __nested_webpack_require_892259__("fRV1"))
}
