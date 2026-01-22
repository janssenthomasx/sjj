/**
 * Module: module_723292
 * Original ID: 723292
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.errors,
    t = void 0   == =  n ? m : n,
    r = e.help,
    a = e.onDomErrorVisibleChange,
    h = (0, f.default)(),
    b = l.useContext(p.FormItemPrefixContext),
    g = b.prefixCls,
    v = b.status,
    y = (0, d.default)(t, (function(e) {

        e  &&  Promise.resolve().then((function() {

            null  ==  a  ||  a(!0)
        })), h()
}), !!r),
w = (0, i.default)(y, 2),
x = w[0],
k = w[1],
O = (0, u.default)((function() {

    return k
}), x, (function(e, n) {

return n
})),
E = l.useState(v),
C = (0, i.default)(E, 2),
P = C[0],
_ = C[1];
l.useEffect((function() {

    x  &&  v  &&  _(v)
}), [x, v]);
var M = "".concat(g, "-item-explain");
return l.createElement(s.default, {

    motionDeadline: 500,
    visible: x,
    motionName: "show-help",
    onLeaveEnd: function() {

        null  ==  a  ||  a(!1)
    },
motionAppear: !0,
removeOnLeave: !0
}, (function(e) {

var n = e.className;
return l.createElement("div", {

    className: (0, c.default)(M, (0, o.default)({
    }, "".concat(M, "-").concat(P), P), n),
key: "help"
}, O.map((function(e, n) {

return l.createElement("div", {

    key: n,
    role: "alert"
}, e)
})))
}))
};
var o = r(t(446170)),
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
c = r(t(166861)),
s = r(t(652917)),
u = r(t(645954)),
d = r(t(565065)),
f = r(t(952791)),
p = t(650081);
var m = []
}
