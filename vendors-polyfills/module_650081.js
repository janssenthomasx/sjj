/**
 * Module: module_650081
 * Original ID: 650081
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.FormProvider = n.FormItemPrefixContext = n.FormItemContext = n.FormContext = void 0;
var o = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
i = r(t(606595)),
l = t(426206);
n.FormContext = o.createContext({

    labelAlign: "right",
    vertical: !1,
    itemRef: function() {
    }
}),
n.FormItemContext = o.createContext({

    updateItemErrors: function() {
    }
}),
n.FormProvider = function(e) {

    var n = (0, i.default)(e, ["prefixCls"]);
    return o.createElement(l.FormProvider, n)
},
n.FormItemPrefixContext = o.createContext({

    prefixCls: ""
})
}
