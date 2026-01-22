/**
 * Module: module_656378
 * Original ID: 656378
 */

(e, n, t) => {

    var r = t(907253),
    a = t(643630),
    o = t(679675),
    i = t(742706),
    l = t(316080),
    c = TypeError,
    s = Object.defineProperty,
    u = Object.getOwnPropertyDescriptor,
    d = "enumerable",
    f = "configurable",
    p = "writable";
    n.f = r ? o ? function(e, n, t) {

        if (i(e), n = l(n), i(t), "function"  ==  typeof e  &&  "prototype"   == =  n  &&  "value" in t  &&  p in t  &&  !t[p]) {

            var r = u(e, n);
            r  &&  r[p]  &&  (e[n] = t.value, t = {

                configurable: f in t ? t[f] : r[f],
                enumerable: d in t ? t[d] : r[d],
                writable: !1
            })
    }
return s(e, n, t)
} : s : function(e, n, t) {

if (i(e), n = l(n), i(t), a) try {

    return s(e, n, t)
} catch (e) {
}
if ("get" in t  ||  "set" in t) throw c("Accessors not supported");
return "value" in t  &&  (e[n] = t.value),
e
}
}
