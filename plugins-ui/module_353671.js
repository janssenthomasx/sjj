/**
 * Module: module_353671
 * Original ID: 353671
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? o : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
a = n(538639);
n(560738);
var r = n(59063);
t.default = function(e) {

    var t = e.data,
    n = (0, o.useContext)(r.ThemeContext),
    i = (0, o.useMemo)((function() {

        var e = t.length;
        return t.map((function(t, n) {

            return o.default.createElement("div", {

                key: n,
                className: "feedback-statistics"
            }, o.default.createElement("div", {

            className: "feedback-statistic"
        }, o.default.createElement("div", {

        className: "feedback-statistic-title"
    }, t.name), o.default.createElement("div", {

    className: "feedback-statistic-count"
}, t.count)), n  ! ==   e - 1 ? o.default.createElement(a.Divider, {

type: "vertical",
style: {

    height: "21px",
    margin: "unset"
}
}) : "")
}))
}), [t]);
return o.default.createElement("div", {

    className: "feedback-statistics-wrapper ".concat(n)
}, i)
}
}
