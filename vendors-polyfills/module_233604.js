/**
 * Module: module_233604
 * Original ID: 233604
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = (0, c.useForm)(),
    t = (0, i.default)(n, 1)[0],
    r = l.useRef({
    }),
a = l.useMemo((function() {

    return e  ||  (0, o.default)((0, o.default)({
    }, t), {

    __INTERNAL__: {

        itemRef: function(e) {

            return function(n) {

                var t = d(e);
                n ? r.current[t] = n : delete r.current[t]
            }
    }
},
scrollToField: function(e) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
t = (0, u.toArray)(e),
r = (0, u.getFieldId)(t, a.__INTERNAL__.name),
i = r ? document.getElementById(r) : null;
i  &&  (0, s.default)(i, (0, o.default)({

    scrollMode: "if-needed",
    block: "nearest"
}, n))
},
getFieldInstance: function(e) {

    var n = d(e);
    return r.current[n]
}
})
}), [e, t]);
return [a]
};
var o = r(t(564919)),
i = r(t(33557)),
l = function(e, n) {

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
c = t(426206),
s = r(t(158594)),
u = t(278104);

function d(e) {

    return (0, u.toArray)(e).join("_")
}
}
