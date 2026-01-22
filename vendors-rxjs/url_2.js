/**
 * Module: URL
 * Original ID: 863825
 * Exports: URL, DNS
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.URL = t.DNS = void 0,
t.default = function(e, t, n) {

    function r(e, r, a, u) {

        if ("string"  ==  typeof e  &&  (e = function(e) {

            e = unescape(encodeURIComponent(e));
            for (var t = [], n = 0; n < e.length; ++n) t.push(e.charCodeAt(n));
            return t
        }(e)), "string"  ==  typeof r  &&  (r = (0, o.default)(r)), 16  ! ==   r.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
    var s = new Uint8Array(16 + e.length);
    if (s.set(r), s.set(e, r.length), (s = n(s))[6] = 15 & s[6] | t, s[8] = 63 & s[8] | 128, a) {

        u = u  ||  0;
        for (var l = 0; l < 16; ++l) a[u + l] = s[l];
        return a
    }
return (0, i.default)(s)
}
try {

    r.name = e
} catch (e) {
}
return r.DNS = a,
r.URL = u,
r
};
var i = r(n(88246)),
o = r(n(749304));
var a = t.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
u = t.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8"
}
