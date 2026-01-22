/**
 * Module: module_926598
 * Original ID: 926598
 */

(e, t, n) => {

    "use strict";
    var r = n(194243),
    a = n(42692),
    i = n(363354),
    s = n(954779),
    o = Object.prototype.hasOwnProperty,
    d = {

        brackets: function(e) {

            return e + "[]"
        },
    comma: "comma",
    indices: function(e, t) {

        return e + "[" + t + "]"
    },
repeat: function(e) {

    return e
}
},
l = Array.isArray,
u = Array.prototype.push,
_ = function(e, t) {

    u.apply(e, l(t) ? t : [t])
},
c = Date.prototype.toISOString,
m = s.default,
h = {

    addQueryPrefix: !1,
    allowDots: !1,
    allowEmptyArrays: !1,
    arrayFormat: "indices",
    charset: "utf-8",
    charsetSentinel: !1,
    commaRoundTrip: !1,
    delimiter: "&",
    encode: !0,
    encodeDotInKeys: !1,
    encoder: i.encode,
    encodeValuesOnly: !1,
    filter: void 0,
    format: m,
    formatter: s.formatters[m],
    indices: !1,
    serializeDate: function(e) {

        return c.call(e)
    },
skipNulls: !1,
strictNullHandling: !1
},
f = {
},
p = function e(t, n, s, o, d, u, c, m, p, y, M, L, g, Y, v, b, w, k) {

    for (var D, T = t, S = k, x = 0, H = !1; void 0  ! ==   (S = S.get(f))  &&  !H;) {

        var j = S.get(t);
        if (x  +=  1, void 0  ! ==   j) {

            if (j   == =  x) throw new RangeError("Cyclic object value");
            H = !0
        }
    void 0   == =  S.get(f)  &&  (x = 0)
}
if ("function"  ==  typeof y ? T = y(n, T) : T instanceof Date ? T = g(T) : "comma"   == =  s  &&  l(T)  &&  (T = i.maybeMap(T, (function(e) {

    return e instanceof Date ? g(e) : e
}))), null   == =  T) {

if (u) return p  &&  !b ? p(n, h.encoder, w, "key", Y) : n;
T = ""
}
if ("string"  ==  typeof(D = T)  ||  "number"  ==  typeof D  ||  "boolean"  ==  typeof D  ||  "symbol"   == =  r(D)  ||  "bigint"  ==  typeof D  ||  i.isBuffer(T)) return p ? [v(b ? n : p(n, h.encoder, w, "key", Y)) + "=" + v(p(T, h.encoder, w, "value", Y))] : [v(n) + "=" + v(String(T))];
var E,
O = [];
if (void 0   == =  T) return O;
if ("comma"   == =  s  &&  l(T)) b  &&  p  &&  (T = i.maybeMap(T, p)),
E = [{

        value: T.length > 0 ? T.join(", ")  ||  null : void 0
    }];
else if (l(y)) E = y;
else {

    var A = Object.keys(T);
    E = M ? A.sort(M) : A
}
var P = m ? String(n).replace(/\./g, "%2E") : String(n),
W = o  &&  l(T)  &&  1   == =  T.length ? P + "[]" : P;
if (d  &&  l(T)  &&  0   == =  T.length) return W + "[]";
for (var R = 0; R < E.length; ++R) {

    var z = E[R],
    N = "object"   == =  r(z)  &&  z  &&  void 0  ! ==   z.value ? z.value : T[z];
    if (!c  ||  null  ! ==   N) {

        var F = L  &&  m ? String(z).replace(/\./g, "%2E") : String(z),
        I = l(T) ? "function"  ==  typeof s ? s(W, F) : W : W + (L ? "." + F : "[" + F + "]");
        k.set(t, x);
        var C = a();
        C.set(f, k),
        _(O, e(N, I, s, o, d, u, c, m, "comma"   == =  s  &&  b  &&  l(T) ? null : p, y, M, L, g, Y, v, b, w, C))
    }
}
return O
};
e.exports = function(e, t) {

    var n,
    i = e,
    u = function(e) {

        if (!e) return h;
        if (void 0  ! ==   e.allowEmptyArrays  &&  "boolean"  !=  typeof e.allowEmptyArrays) throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
        if (void 0  ! ==   e.encodeDotInKeys  &&  "boolean"  !=  typeof e.encodeDotInKeys) throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
        if (null  ! ==   e.encoder  &&  void 0  ! ==   e.encoder  &&  "function"  !=  typeof e.encoder) throw new TypeError("Encoder has to be a function.");
        var t = e.charset  ||  h.charset;
        if (void 0  ! ==   e.charset  &&  "utf-8"  ! ==   e.charset  &&  "iso-8859-1"  ! ==   e.charset) throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        var n = s.default;
        if (void 0  ! ==   e.format) {

            if (!o.call(s.formatters, e.format)) throw new TypeError("Unknown format option provided.");
            n = e.format
        }
    var r,
    a = s.formatters[n],
    i = h.filter;
    if (("function"  ==  typeof e.filter  ||  l(e.filter))  &&  (i = e.filter), r = e.arrayFormat in d ? e.arrayFormat : "indices" in e ? e.indices ? "indices" : "repeat" : h.arrayFormat, "commaRoundTrip" in e  &&  "boolean"  !=  typeof e.commaRoundTrip) throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
    var u = void 0   == =  e.allowDots ? !0   == =  e.encodeDotInKeys  ||  h.allowDots : !!e.allowDots;
    return {

        addQueryPrefix: "boolean"  ==  typeof e.addQueryPrefix ? e.addQueryPrefix : h.addQueryPrefix,
        allowDots: u,
        allowEmptyArrays: "boolean"  ==  typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : h.allowEmptyArrays,
        arrayFormat: r,
        charset: t,
        charsetSentinel: "boolean"  ==  typeof e.charsetSentinel ? e.charsetSentinel : h.charsetSentinel,
        commaRoundTrip: !!e.commaRoundTrip,
        delimiter: void 0   == =  e.delimiter ? h.delimiter : e.delimiter,
        encode: "boolean"  ==  typeof e.encode ? e.encode : h.encode,
        encodeDotInKeys: "boolean"  ==  typeof e.encodeDotInKeys ? e.encodeDotInKeys : h.encodeDotInKeys,
        encoder: "function"  ==  typeof e.encoder ? e.encoder : h.encoder,
        encodeValuesOnly: "boolean"  ==  typeof e.encodeValuesOnly ? e.encodeValuesOnly : h.encodeValuesOnly,
        filter: i,
        format: n,
        formatter: a,
        serializeDate: "function"  ==  typeof e.serializeDate ? e.serializeDate : h.serializeDate,
        skipNulls: "boolean"  ==  typeof e.skipNulls ? e.skipNulls : h.skipNulls,
        sort: "function"  ==  typeof e.sort ? e.sort : null,
        strictNullHandling: "boolean"  ==  typeof e.strictNullHandling ? e.strictNullHandling : h.strictNullHandling
    }
}(t);
"function"  ==  typeof u.filter ? i = (0, u.filter)("", i) : l(u.filter)  &&  (n = u.filter);
var c = [];
if ("object"  ! ==   r(i)  ||  null   == =  i) return "";
var m = d[u.arrayFormat],
f = "comma"   == =  m  &&  u.commaRoundTrip;
n  ||  (n = Object.keys(i)),
u.sort  &&  n.sort(u.sort);
for (var y = a(), M = 0; M < n.length; ++M) {

    var L = n[M],
    g = i[L];
    u.skipNulls  &&  null   == =  g  ||  _(c, p(g, L, m, f, u.allowEmptyArrays, u.strictNullHandling, u.skipNulls, u.encodeDotInKeys, u.encode ? u.encoder : null, u.filter, u.sort, u.allowDots, u.serializeDate, u.format, u.formatter, u.encodeValuesOnly, u.charset, y))
}
var Y = c.join(u.delimiter),
v = !0   == =  u.addQueryPrefix ? "?" : "";
return u.charsetSentinel  &&  ("iso-8859-1"   == =  u.charset ? v  +=  "utf8=%26%2310003%3B&" : v  +=  "utf8=%E2%9C%93&"),
Y.length > 0 ? v + Y : ""
}
}
