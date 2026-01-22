/**
 * Module: module_663707
 * Original ID: 663707
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getMotion = function(e) {

    var t = e.prefixCls,
    n = e.motion,
    r = e.animation,
    a = e.transitionName;
    if (n) return n;
    if (r) return {

        motionName: "".concat(t, "-").concat(r)
    };
if (a) return {

    motionName: a
};
return null
}
}
