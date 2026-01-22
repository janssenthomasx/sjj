/**
 * Module: module_735068
 * Original ID: 735068
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createConnect = y,
t.default = void 0;
var a = r(n(194243)),
o = r(n(564919)),
i = r(n(762254)),
l = r(n(636496)),
u = r(n(19529)),
c = r(n(15377)),
s = r(n(338394)),
f = r(n(364510)),
d = r(n(11659)),
p = ["pure",
    "areStatesEqual",
    "areOwnPropsEqual",
    "areStatePropsEqual",
    "areMergedPropsEqual"];

function v(e, t, n) {

    for (var r = t.length - 1; r  >=  0; r--) {

        var o = t[r](e);
        if (o) return o
    }
return function(t, r) {

    throw new Error("Invalid value of type " + (0, a.default)(e) + " for " + n + " argument when connecting component " + r.wrappedComponentName + ".")
}
}

function h(e, t) {

    return e   == =  t
}

function y(e) {

    var t = void 0   == =  e ? {
    } : e,
n = t.connectHOC,
r = void 0   == =  n ? l.default : n,
a = t.mapStateToPropsFactories,
y = void 0   == =  a ? s.default : a,
m = t.mapDispatchToPropsFactories,
g = void 0   == =  m ? c.default : m,
b = t.mergePropsFactories,
w = void 0   == =  b ? f.default : b,
k = t.selectorFactory,
C = void 0   == =  k ? d.default : k;
return function(e, t, n, a) {

    void 0   == =  a  &&  (a = {
    });
var l = a,
c = l.pure,
s = void 0   == =  c  ||  c,
f = l.areStatesEqual,
d = void 0   == =  f ? h : f,
m = l.areOwnPropsEqual,
b = void 0   == =  m ? u.default : m,
k = l.areStatePropsEqual,
E = void 0   == =  k ? u.default : k,
x = l.areMergedPropsEqual,
_ = void 0   == =  x ? u.default : x,
O = (0, i.default)(l, p),
P = v(e, y, "mapStateToProps"),
M = v(t, g, "mapDispatchToProps"),
S = v(n, w, "mergeProps");
return r(C, (0, o.default)({

    methodName: "connect",
    getDisplayName: function(e) {

        return "Connect(" + e + ")"
    },
shouldHandleStateChanges: Boolean(e),
initMapStateToProps: P,
initMapDispatchToProps: M,
initMergeProps: S,
pure: s,
areStatesEqual: d,
areOwnPropsEqual: b,
areStatePropsEqual: E,
areMergedPropsEqual: _
}, O))
}
}
t.default = y()
}
