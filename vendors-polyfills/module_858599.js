/**
 * Module: module_858599
 * Original ID: 858599
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(194243)),
i = function(e, n) {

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
}(t(685383)),
l = t(221838);
(0, i.enableES5)();
n.default = function(e) {

    return void 0   == =  e  &&  (e = {
    }),
{

    config: {

        redux: {

            combineReducers: (n = e.blacklist, void 0   == =  n  &&  (n = []), function(e) {

                var t = {
                };
            return Object.keys(e).forEach((function(r) {

                var a = e[r];
                t[r] = function(e, t) {

                    return "object"  ! ==   (0, o.default)(e)  ||  n.includes(r) ? a(e, t) : (0, i.default)(e, (function(e) {

                        var n = a(e, t);
                        if ("object"   == =  (0, o.default)(n)) return n
                    }))
            }
    })), (0, l.combineReducers)(t)
})
}
}
};
var n
}
}
