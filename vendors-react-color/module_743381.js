/**
 * Module: module_743381
 * Original ID: 743381
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.prefixCls,
    n = e.visible,
    r = e.zIndex,
    a = e.mask,
    f = e.maskMotion,
    d = e.maskAnimation,
    p = e.maskTransitionName;
    if (!a) return null;
    var v = {
    };
(f  ||  p  ||  d)  &&  (v = (0, i.default)({

    motionAppear: !0
}, (0, s.getMotion)({

motion: f,
prefixCls: t,
transitionName: p,
animation: d
})));
return l.createElement(c.default, (0, o.default)({
}, v, {

visible: n,
removeOnLeave: !0
}), (function(e) {

var n = e.className;
return l.createElement("div", {

    style: {

        zIndex: r
    },
className: (0, u.default)("".concat(t, "-mask"), n)
})
}))
};
var o = a(n(332541)),
i = a(n(254694)),
l = r(n(304883)),
u = a(n(166861)),
c = a(n(652917)),
s = n(663707)
}
