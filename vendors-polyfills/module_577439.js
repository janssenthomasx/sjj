/**
 * Module: module_577439
 * Original ID: 577439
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
d = (0, c.default)(a),
f = (0, i.default)(d, 2),
p = f[0],
m = f[1];
var h = l.useRef({
});
return h.current.open = function(a) {

    var i = a.prefixCls,
    l = t("message", i),
    c = a.key  ||  (0, u.getKeyThenIncreaseKey)(),
    s = new Promise((function(t) {

        var i = function() {

            return "function"  ==  typeof a.onClose  &&  a.onClose(), t(!0)
        };
    e((0, o.default)((0, o.default)({
    }, a), {

    prefixCls: l
}), (function(e) {

var t = e.prefixCls,
l = e.instance;
r = l, p(n((0, o.default)((0, o.default)({
}, a), {

key: c,
onClose: i
}), t))
}))
})),
d = function() {

    r  &&  r.removeNotice(c)
};
return d.then = function(e, n) {

    return s.then(e, n)
},
d.promise = s,
d
},
["success",
    "info",
    "warning",
    "error",
    "loading"].forEach((function(e) {

    return (0, u.attachTypeApi)(h.current, e)
})),
[h.current,
    l.createElement(s.ConfigConsumer, {

        key: "holder"
    }, (function(e) {

    return t = e.getPrefixCls, m
}))]
}
};
var o = a(t(332541)),
i = a(t(416996)),
l = r(t(304883)),
c = a(t(334236)),
s = t(131685),
u = t(107730)
}
