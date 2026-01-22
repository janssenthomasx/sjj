/**
 * Module: module_489367
 * Original ID: 489367
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n) {

    return function() {

        var t,
        r = null,
        a = {

            add: function(e, n) {

                null  ==  r  ||  r.component.add(e, n)
            }
    },
u = (0, c.default)(a),
d = (0, i.default)(u, 2),
f = d[0],
p = d[1];
var m = l.useRef({
});
return m.current.open = function(a) {

    var i = a.prefixCls,
    l = t("notification", i);
    e((0, o.default)((0, o.default)({
    }, a), {

    prefixCls: l
}), (function(e) {

var t = e.prefixCls,
o = e.instance;
r = o, f(n(a, t))
}))
},
["success",
    "info",
    "warning",
    "error"].forEach((function(e) {

    m.current[e] = function(n) {

        return m.current.open((0, o.default)((0, o.default)({
        }, n), {

        type: e
    }))
}
})),
[m.current,
    l.createElement(s.ConfigConsumer, {

        key: "holder"
    }, (function(e) {

    return t = e.getPrefixCls, p
}))]
}
};
var o = a(t(332541)),
i = a(t(416996)),
l = r(t(304883)),
c = a(t(334236)),
s = t(131685)
}
