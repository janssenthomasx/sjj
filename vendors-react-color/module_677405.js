/**
 * Module: module_677405
 * Original ID: 677405
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getMotion = function(e, t, n) {

    var r = e.prefixCls,
    i = e.motion,
    l = e.defaultMotions,
    u = void 0   == =  l ? {
    } : l,
c = e.openAnimation,
s = e.openTransitionName,
f = t.switchingModeFromInline;
if (i) return i;
if ("object"   == =  (0, a.default)(c)  &&  c)(0, o.default)(!1, "Object type of `openAnimation` is removed. Please use `motion` instead.");
else if ("string"  ==  typeof c) return {

    motionName: "".concat(r, "-open-").concat(c)
};
if (s) return {

    motionName: s
};
var d = u[n];
if (d) return d;
return f ? null : u.other
};
var a = r(n(336441)),
o = r(n(948284))
}
