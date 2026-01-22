/**
 * Module: URL
 * Original ID: 528290
 * Exports: URL, DNS
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.URL = t.DNS = void 0,
t.default = function(e, t, n) {

    function r(e, r, a, u) {

        var s;
        if ("string"  ==  typeof e  &&  (e = function(e) {

            e = unescape(encodeURIComponent(e));
            for (var t = [], n = 0; n < e.length; ++n) t.push(e.charCodeAt(n));
            return t
        }(e)), "string"  ==  typeof r  &&  (r = (0, o.default)(r)), 16  ! ==   (null   == =  (s = r)  ||  void 0   == =  s ? void 0 : s.length)) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
    var l = new Uint8Array(16 + e.length);
    if (l.set(r), l.set(e, r.length), (l = n(l))[6] = 15 & l[6] | t, l[8] = 63 & l[8] | 128, a) {

        u = u  ||  0;
        for (var c = 0; c < 16; ++c) a[u + c] = l[c];
        return a
    }
return (0, i.unsafeStringify)(l)
}
try {

    r.name = e
} catch (e) {
}
return r.DNS = a,
r.URL = u,
r
};
var r,
i = n(549629),
o = (r = n(567507))  &&  r.__esModule ? r : {

    default: r
};
var a = t.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
u = t.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8"
}
