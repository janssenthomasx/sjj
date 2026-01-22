/**
 * Module: module_667407
 * Original ID: 667407
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = a.useCallback((function(t) {

        var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "select",
        r = arguments.length > 2 ? arguments[2] : void 0,
        a = e.get(t);
        return !r  &&  o(a, n) ? null : a
    }), [e]),
r = a.useCallback((function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "select",
    r = arguments.length > 2 ? arguments[2] : void 0,
    a = t.get(e);
    return !r  &&  o(a, n) ? null : a
}), [t]);
return [n,
    r]
},
t.isDisabled = o;
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883));

function o(e, t) {

    if (!e) return !0;
    var n = e.data,
    r = n.disabled,
    a = n.disableCheckbox;
    switch (t) {

        case "select":
        return r;
        case "checkbox":
        return r  ||  a
    }
return !1
}
}
