/**
 * Module: module_141285
 * Original ID: 141285
 */

(e, t, r) => {

    "use strict";
    var n = r(283673),
    i = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(r(440521)),
a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        a,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? n : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((a = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (a.get  ||  a.set) ? o(s, u, a) : s[u] = e[u]);
return s
}(e, t)
}(r(410275));
var s = a.useHomestylerTop ? o.default.TOP_CONFIG : o.default.MTOP_CONFIG,
u = {

    prefix: s.prefix,
    subDomain: s.subDomain,
    mainDomain: s.mainDomain,
    pageDomain: s.pageDomain,
    secure: !0,
    sameSite: "None",
    syncCookieMode: !0
},
c = new a.default({

    config: u
});
t.default = c
}
