/**
 * Module: module_861963
 * Original ID: 861963
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(33557)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
u = r(n(645954)),
c = r(n(535235)),
s = n(465792),
f = n(38561);

function d(e, t) {

    if (e.length  ! ==   t.length) return !0;
    for (var n = 0; n < e.length; n  +=  1)
    if (e[n].disabled  ! ==   t[n].disabled) return !0;
    return !1
}

function p(e, t, n, r) {

    for (var a = [], o = e; o  <=  t; o  +=  n) a.push({

        label: (0, s.leftPad)(o, 2),
        value: o,
        disabled: (r  ||  []).includes(o)
    });
return a
}
t.default = function(e) {

    var t,
    n = e.generateConfig,
    r = e.prefixCls,
    a = e.operationRef,
    v = e.activeColumnIndex,
    h = e.value,
    y = e.showHour,
    m = e.showMinute,
    g = e.showSecond,
    b = e.use12Hours,
    w = e.hourStep,
    k = void 0   == =  w ? 1 : w,
    C = e.minuteStep,
    E = void 0   == =  C ? 1 : C,
    x = e.secondStep,
    _ = void 0   == =  x ? 1 : x,
    O = e.disabledHours,
    P = e.disabledMinutes,
    M = e.disabledSeconds,
    S = e.hideDisabledOptions,
    N = e.onSelect,
    D = [],
    j = "".concat(r, "-content"),
    T = "".concat(r, "-time-panel"),
    R = h ? n.getHour(h) : -1,
    A = R,
    I = h ? n.getMinute(h) : -1,
    W = h ? n.getSecond(h) : -1,
    K = function(e, t, r, a) {

        var o = h  ||  n.getNow(),
        i = Math.max(0, t),
        l = Math.max(0, r),
        u = Math.max(0, a);
        return o = (0, f.setTime)(n, o, b  &&  e ? i + 12 : i, l, u)
    },
L = p(0, 23, k, O  &&  O()),
F = (0, u.default)((function() {

    return L
}), L, d);
b  &&  (t = A  >=  12, A %= 12);
var V = l.useMemo((function() {

    if (!b) return [!1, !1];
    var e = [!0, !0];
    return F.forEach((function(t) {

        var n = t.disabled,
        r = t.value;
        n  ||  (r  >=  12 ? e[1] = !1 : e[0] = !1)
    })), e
}), [b, F]),
H = (0, i.default)(V, 2),
B = H[0],
U = H[1],
z = l.useMemo((function() {

    return b ? F.filter(t ? function(e) {

        return e.value  >=  12
    } : function(e) {

    return e.value < 12
}).map((function(e) {

var t = e.value % 12,
n = 0   == =  t ? "12" : (0, s.leftPad)(t, 2);
return (0, o.default)((0, o.default)({
}, e), {
}, {

label: n,
value: t
})
})) : F
}), [b, t, F]),
Y = p(0, 59, E, P  &&  P(R)),
G = p(0, 59, _, M  &&  M(R, I));

function X(e, t, n, r, a) {

    !1  ! ==   e  &&  D.push({

        node: l.cloneElement(t, {

            prefixCls: T,
            value: n,
            active: v   == =  D.length,
            onSelect: a,
            units: r,
            hideDisabledOptions: S
        }),
    onSelect: a,
    value: n,
    units: r
})
}
a.current = {

    onUpDown: function(e) {

        var t = D[v];
        if (t)
        for (var n = t.units.findIndex((function(e) {

            return e.value   == =  t.value
        })), r = t.units.length, a = 1; a < r; a  +=  1) {

        var o = t.units[(n + e * a + r) % r];
        if (!0  ! ==   o.disabled) {

            t.onSelect(o.value);
            break
        }
}
}
},
X(y, l.createElement(c.default, {

    key: "hour"
}), A, z, (function(e) {

N(K(t, e, I, W), "mouse")
})),
X(m, l.createElement(c.default, {

    key: "minute"
}), I, Y, (function(e) {

N(K(t, A, e, W), "mouse")
})),
X(g, l.createElement(c.default, {

    key: "second"
}), W, G, (function(e) {

N(K(t, A, I, e), "mouse")
}));
var $ = -1;
return "boolean"  ==  typeof t  &&  ($ = t ? 1 : 0),
X(!0   == =  b, l.createElement(c.default, {

    key: "12hours"
}), $, [{

    label: "AM",
    value: 0,
    disabled: B
}, {

label: "PM",
value: 1,
disabled: U
}], (function(e) {

N(K(!!e, A, I, W), "mouse")
})),
l.createElement("div", {

    className: j
}, D.map((function(e) {

return e.node
})))
}
}
