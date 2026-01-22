/**
 * Module: module_76666
 * Original ID: 76666
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(929216)),
i = r(t(447006)),
l = r(t(556071)),
c = r(t(664245)),
s = function(e, n) {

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
u = r(t(381886));
n.default = function(e) {

    (0, l.default)(t, e);
    var n = (0, c.default)(t);

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = n.apply(this, arguments)).state = {

            error: void 0,
            info: {

                componentStack: ""
            }
    },
e
}
return (0, i.default)(t, [{

        key: "componentDidCatch",
        value: function(e, n) {

            this.setState({

                error: e,
                info: n
            })
    }
}, {

key: "render",
value: function() {

    var e = this.props,
    n = e.message,
    t = e.description,
    r = e.children,
    a = this.state,
    o = a.error,
    i = a.info,
    l = i  &&  i.componentStack ? i.componentStack : null,
    c = void 0   == =  n ? (o  ||  "").toString() : n,
    d = void 0   == =  t ? l : t;
    return o ? s.createElement(u.default, {

        type: "error",
        message: c,
        description: s.createElement("pre", null, d)
    }) : r
}
}]),
t
}(s.Component)
}
