/**
 * Module: HeaderItem
 * Original ID: 22563
 * Exports: HeaderItem
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HeaderItem = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(586960);
t.HeaderItem = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        n = d(this, t, [e]),
        e.signalChanged  &&  e.signalChanged.listen((function(e) {

            n.setState(e.data)
        })),
    n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props.dataModel,
            t = "";
            return e.disabled  &&  (t  +=  " pageheader-item-disabled"), c.default.createElement("li", {

                className: t
            }, " ", e.getRenderItem(), " ")
    }
}])
}(c.Component)
}
