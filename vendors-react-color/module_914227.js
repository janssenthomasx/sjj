/**
 * Module: module_914227
 * Original ID: 914227
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(967297)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883));
t.default = function() {

    var e = i.useRef(null);

    function t() {

        o.default.cancel(e.current)
    }
return i.useEffect((function() {

    return function() {

        t()
    }
}), []),
[function n(r) {

        var a = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 2;
        t();
        var i = (0, o.default)((function() {

            a  <=  1 ? r({

                isCanceled: function() {

                    return i  ! ==   e.current
                }
        }) : n(r, a - 1)
}));
e.current = i
},
t]
}
}
