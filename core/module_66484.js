/**
 * Module: module_66484
 * Original ID: 66484
 */

(e, t, o) => {

    var i = o(63855),
    n = o(73016),
    r = o(23053),
    a = o(77064),
    s = o(83246),
    l = TypeError,
    c = Object.defineProperty,
    d = Object.getOwnPropertyDescriptor,
    h = "enumerable",
    u = "configurable",
    g = "writable";
    t.f = i ? r ? function (e, t, o) {

        if (a(e), t = s(t), a(o), "function"  ==  typeof e  &&  "prototype"   == =  t  &&  "value" in o  &&  g in o  &&  !o[g]) {

            var i = d(e, t);
            i  &&  i[g]  &&  (e[t] = o.value, o = {

                configurable: u in o ? o[u] : i[u],
                enumerable: h in o ? o[h] : i[h],
                writable: !1
            })
    }
return c(e, t, o)
} : c : function (e, t, o) {

if (a(e), t = s(t), a(o), n) try {

    return c(e, t, o)
} catch (e) {

}
if ("get" in o  ||  "set" in o) throw l("Accessors not supported");
return "value" in o  &&  (e[t] = o.value),
e
}
}
