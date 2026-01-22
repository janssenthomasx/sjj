/**
 * Module: module_749943
 * Original ID: 749943
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(929216)),
i = r(n(447006)),
l = r(n(556071)),
u = r(n(664245)),
c = function(e, t) {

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
t.default = function(e) {

    (0, l.default)(n, e);
    var t = (0, u.default)(n);

    function n() {

        return (0, o.default)(this, n),
        t.apply(this, arguments)
    }
return (0, i.default)(n, [{

        key: "render",
        value: function() {

            return this.props.children
        }
}]),
n
}(c.Component)
}
