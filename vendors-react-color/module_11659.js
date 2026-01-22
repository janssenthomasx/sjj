/**
 * Module: module_11659
 * Original ID: 11659
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = t.initMapStateToProps,
    r = t.initMapDispatchToProps,
    u = t.initMergeProps,
    c = (0, a.default)(t, o),
    s = n(e, c),
    f = r(e, c),
    d = u(e, c);
    0;
    return (c.pure ? l : i)(s, f, d, e, c)
},
t.impureFinalPropsSelectorFactory = i,
t.pureFinalPropsSelectorFactory = l;
var a = r(n(762254)),
o = (r(n(523961)), ["initMapStateToProps", "initMapDispatchToProps", "initMergeProps"]);

function i(e, t, n, r) {

    return function(a, o) {

        return n(e(a, o), t(r, o), o)
    }
}

function l(e, t, n, r, a) {

    var o,
    i,
    l,
    u,
    c,
    s = a.areStatesEqual,
    f = a.areOwnPropsEqual,
    d = a.areStatePropsEqual,
    p = !1;

    function v(a, p) {

        var v,
        h,
        y = !f(p, i),
        m = !s(a, o, p, i);
        return o = a,
        i = p,
        y  &&  m ? (l = e(o, i), t.dependsOnOwnProps  &&  (u = t(r, i)), c = n(l, u, i)) : y ? (e.dependsOnOwnProps  &&  (l = e(o, i)), t.dependsOnOwnProps  &&  (u = t(r, i)), c = n(l, u, i)) : m ? (v = e(o, i), h = !d(v, l), l = v, h  &&  (c = n(l, u, i)), c) : c
    }
return function(a, s) {

    return p ? v(a, s) : (l = e(o = a, i = s), u = t(r, i), c = n(l, u, i), p = !0, c)
}
}
}
