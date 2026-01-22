/**
 * Module: module_11048
 * Original ID: 11048
 */

(e, t, n) => {

    "use strict";
    var r = n(363354),
    a = Object.prototype.hasOwnProperty,
    i = Array.isArray,
    s = {

        allowDots: !1,
        allowEmptyArrays: !1,
        allowPrototypes: !1,
        allowSparse: !1,
        arrayLimit: 20,
        charset: "utf-8",
        charsetSentinel: !1,
        comma: !1,
        decodeDotInKeys: !1,
        decoder: r.decode,
        delimiter: "&",
        depth: 5,
        duplicates: "combine",
        ignoreQueryPrefix: !1,
        interpretNumericEntities: !1,
        parameterLimit: 1e3,
        parseArrays: !0,
        plainObjects: !1,
        strictDepth: !1,
        strictNullHandling: !1,
        throwOnLimitExceeded: !1
    },
o = function(e) {

    return e.replace(/&#(\d+);
    /g, (function(e, t) {

        return String.fromCharCode(parseInt(t, 10))
    }))
},
d = function(e, t, n) {

    if (e  &&  "string"  ==  typeof e  &&  t.comma  &&  e.indexOf(", ") > -1) return e.split(", ");
    if (t.throwOnLimitExceeded  &&  n  >=  t.arrayLimit) throw new RangeError("Array limit exceeded. Only " + t.arrayLimit + " element" + (1   == =  t.arrayLimit ? "" : "s") + " allowed in an array.");
    return e
},
l = function(e, t, n, i) {

    if (e) {

        var s = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e,
            o = /(\[[^[\]]*])/g,
            l = n.depth > 0  &&  /(\[[^[\]]*])/.exec(s),
            u = l ? s.slice(0, l.index) : s,
            _ = [];
            if (u) {

                if (!n.plainObjects  &&  a.call(Object.prototype, u)  &&  !n.allowPrototypes) return;
                _.push(u)
            }
        for (var c = 0; n.depth > 0  &&  null  ! ==   (l = o.exec(s))  &&  c < n.depth;) {

            if (c  +=  1, !n.plainObjects  &&  a.call(Object.prototype, l[1].slice(1, -1))  &&  !n.allowPrototypes) return;
            _.push(l[1])
        }
    if (l) {

        if (!0   == =  n.strictDepth) throw new RangeError("Input depth exceeded depth option of " + n.depth + " and strictDepth is true");
        _.push("[" + s.slice(l.index) + "]")
    }
return function(e, t, n, a) {

    var i = 0;
    if (e.length > 0  &&  "[]"   == =  e[e.length - 1]) {

        var s = e.slice(0, -1).join("");
        i = Array.isArray(t)  &&  t[s] ? t[s].length : 0
    }
for (var o = a ? t : d(t, n, i), l = e.length - 1; l  >=  0; --l) {

    var u,
    _ = e[l];
    if ("[]"   == =  _  &&  n.parseArrays) u = n.allowEmptyArrays  &&  (""   == =  o  ||  n.strictNullHandling  &&  null   == =  o) ? [] : r.combine([], o);
    else {

        u = n.plainObjects ? {

            __proto__: null
        } : {
    };
var c = "["   == =  _.charAt(0)  &&  "]"   == =  _.charAt(_.length - 1) ? _.slice(1, -1) : _,
m = n.decodeDotInKeys ? c.replace(/%2E/g, ".") : c,
h = parseInt(m, 10);
n.parseArrays  ||  ""  ! ==   m ? !isNaN(h)  &&  _  ! ==   m  &&  String(h)   == =  m  &&  h  >=  0  &&  n.parseArrays  &&  h  <=  n.arrayLimit ? (u = [])[h] = o : "__proto__"  ! ==   m  &&  (u[m] = o) : u = {

    0: o
}
}
o = u
}
return o
}(_, t, n, i)
}
};
e.exports = function(e, t) {

    var n = function(e) {

        if (!e) return s;
        if (void 0  ! ==   e.allowEmptyArrays  &&  "boolean"  !=  typeof e.allowEmptyArrays) throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
        if (void 0  ! ==   e.decodeDotInKeys  &&  "boolean"  !=  typeof e.decodeDotInKeys) throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
        if (null  ! ==   e.decoder  &&  void 0  ! ==   e.decoder  &&  "function"  !=  typeof e.decoder) throw new TypeError("Decoder has to be a function.");
        if (void 0  ! ==   e.charset  &&  "utf-8"  ! ==   e.charset  &&  "iso-8859-1"  ! ==   e.charset) throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        if (void 0  ! ==   e.throwOnLimitExceeded  &&  "boolean"  !=  typeof e.throwOnLimitExceeded) throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
        var t = void 0   == =  e.charset ? s.charset : e.charset,
        n = void 0   == =  e.duplicates ? s.duplicates : e.duplicates;
        if ("combine"  ! ==   n  &&  "first"  ! ==   n  &&  "last"  ! ==   n) throw new TypeError("The duplicates option must be either combine, first, or last");
        return {

            allowDots: void 0   == =  e.allowDots ? !0   == =  e.decodeDotInKeys  ||  s.allowDots : !!e.allowDots,
            allowEmptyArrays: "boolean"  ==  typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : s.allowEmptyArrays,
            allowPrototypes: "boolean"  ==  typeof e.allowPrototypes ? e.allowPrototypes : s.allowPrototypes,
            allowSparse: "boolean"  ==  typeof e.allowSparse ? e.allowSparse : s.allowSparse,
            arrayLimit: "number"  ==  typeof e.arrayLimit ? e.arrayLimit : s.arrayLimit,
            charset: t,
            charsetSentinel: "boolean"  ==  typeof e.charsetSentinel ? e.charsetSentinel : s.charsetSentinel,
            comma: "boolean"  ==  typeof e.comma ? e.comma : s.comma,
            decodeDotInKeys: "boolean"  ==  typeof e.decodeDotInKeys ? e.decodeDotInKeys : s.decodeDotInKeys,
            decoder: "function"  ==  typeof e.decoder ? e.decoder : s.decoder,
            delimiter: "string"  ==  typeof e.delimiter  ||  r.isRegExp(e.delimiter) ? e.delimiter : s.delimiter,
            depth: "number"  ==  typeof e.depth  ||  !1   == =  e.depth ? +e.depth : s.depth,
            duplicates: n,
            ignoreQueryPrefix: !0   == =  e.ignoreQueryPrefix,
            interpretNumericEntities: "boolean"  ==  typeof e.interpretNumericEntities ? e.interpretNumericEntities : s.interpretNumericEntities,
            parameterLimit: "number"  ==  typeof e.parameterLimit ? e.parameterLimit : s.parameterLimit,
            parseArrays: !1  ! ==   e.parseArrays,
            plainObjects: "boolean"  ==  typeof e.plainObjects ? e.plainObjects : s.plainObjects,
            strictDepth: "boolean"  ==  typeof e.strictDepth ? !!e.strictDepth : s.strictDepth,
            strictNullHandling: "boolean"  ==  typeof e.strictNullHandling ? e.strictNullHandling : s.strictNullHandling,
            throwOnLimitExceeded: "boolean"  ==  typeof e.throwOnLimitExceeded  &&  e.throwOnLimitExceeded
        }
}(t);
if (""   == =  e  ||  null  ==  e) return n.plainObjects ? {

    __proto__: null
} : {
};
for (var u = "string"  ==  typeof e ? function(e, t) {

    var n = {

        __proto__: null
    },
l = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e;
l = l.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
var u = t.parameterLimit   == =  1 / 0 ? void 0 : t.parameterLimit,
_ = l.split(t.delimiter, t.throwOnLimitExceeded ? u + 1 : u);
if (t.throwOnLimitExceeded  &&  _.length > u) throw new RangeError("Parameter limit exceeded. Only " + u + " parameter" + (1   == =  u ? "" : "s") + " allowed.");
var c, m = -1,
h = t.charset;
if (t.charsetSentinel)
for (c = 0; c < _.length; ++c) 0   == =  _[c].indexOf("utf8=")  &&  ("utf8=%E2%9C%93"   == =  _[c] ? h = "utf-8" : "utf8=%26%2310003%3B"   == =  _[c]  &&  (h = "iso-8859-1"), m = c, c = _.length);
for (c = 0; c < _.length; ++c)
if (c  ! ==   m) {

    var f, p, y = _[c],
    M = y.indexOf("]="),
L = -1   == =  M ? y.indexOf("=") : M + 1; - 1   == =  L ? (f = t.decoder(y, s.decoder, h, "key"), p = t.strictNullHandling ? null : "") : (f = t.decoder(y.slice(0, L), s.decoder, h, "key"), p = r.maybeMap(d(y.slice(L + 1), t, i(n[f]) ? n[f].length : 0), (function(e) {

    return t.decoder(e, s.decoder, h, "value")
}))), p  &&  t.interpretNumericEntities  &&  "iso-8859-1"   == =  h  &&  (p = o(String(p))), y.indexOf("[]=") > -1  &&  (p = i(p) ? [p] : p);
var g = a.call(n, f);
g  &&  "combine"   == =  t.duplicates ? n[f] = r.combine(n[f], p) : g  &&  "last"  ! ==   t.duplicates  ||  (n[f] = p)
}
return n
}(e, n) : e, _ = n.plainObjects ? {

__proto__: null
} : {
}, c = Object.keys(u), m = 0; m < c.length; ++m) {

var h = c[m],
f = l(h, u[h], n, "string"  ==  typeof e);
_ = r.merge(_, f, n)
}
return !0   == =  n.allowSparse ? _ : r.compact(_)
}
}
