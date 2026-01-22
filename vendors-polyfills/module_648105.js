/**
 * Module: module_648105
 * Original ID: 648105
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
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
c = r(t(308684)),
s = t(167227);
var u = 10,
d = 20;

function f(e) {

    var n = e.fullscreen,
    t = e.validRange,
    r = e.generateConfig,
    a = e.locale,
    o = e.prefixCls,
    s = e.value,
    f = e.onChange,
    p = e.divRef,
    m = r.getYear(s),
    h = m - u,
    b = h + d;
    t  &&  (h = r.getYear(t[0]), b = r.getYear(t[1]) + 1);
    for (var g = a  &&  "年"   == =  a.year ? "年" : "", v = [], y = h; y < b; y++) v.push({

        label: "".concat(y).concat(g),
        value: y
    });
return l.createElement(c.default, {

    size: n ? void 0 : "small",
    options: v,
    value: m,
    className: "".concat(o, "-year-select"),
    onChange: function(e) {

        var n = r.setYear(s, e);
        if (t) {

            var a = (0, i.default)(t, 2),
            o = a[0],
            l = a[1],
            c = r.getYear(n),
            u = r.getMonth(n);
            c   == =  r.getYear(l)  &&  u > r.getMonth(l)  &&  (n = r.setMonth(n, r.getMonth(l))), c   == =  r.getYear(o)  &&  u < r.getMonth(o)  &&  (n = r.setMonth(n, r.getMonth(o)))
        }
    f(n)
},
getPopupContainer: function() {

    return p.current
}
})
}

function p(e) {

    var n = e.prefixCls,
    t = e.fullscreen,
    r = e.validRange,
    a = e.value,
    o = e.generateConfig,
    s = e.locale,
    u = e.onChange,
    d = e.divRef,
    f = o.getMonth(a),
    p = 0,
    m = 11;
    if (r) {

        var h = (0, i.default)(r, 2),
        b = h[0],
        g = h[1],
        v = o.getYear(a);
        o.getYear(g)   == =  v  &&  (m = o.getMonth(g)),
        o.getYear(b)   == =  v  &&  (p = o.getMonth(b))
    }
for (var y = s.shortMonths  ||  o.locale.getShortMonths(s.locale), w = [], x = p; x  <=  m; x  +=  1) w.push({

    label: y[x],
    value: x
});
return l.createElement(c.default, {

    size: t ? void 0 : "small",
    className: "".concat(n, "-month-select"),
    value: f,
    options: w,
    onChange: function(e) {

        u(o.setMonth(a, e))
    },
getPopupContainer: function() {

    return d.current
}
})
}

function m(e) {

    var n = e.prefixCls,
    t = e.locale,
    r = e.mode,
    a = e.fullscreen,
    o = e.onModeChange;
    return l.createElement(s.Group, {

        onChange: function(e) {

            var n = e.target.value;
            o(n)
        },
    value: r,
    size: a ? void 0 : "small",
    className: "".concat(n, "-mode-switch")
}, l.createElement(s.Button, {

value: "month"
}, t.month), l.createElement(s.Button, {

value: "year"
}, t.year))
}
n.default = function(e) {

    var n = e.prefixCls,
    t = e.fullscreen,
    r = e.mode,
    a = e.onChange,
    i = e.onModeChange,
    c = l.useRef(null),
    s = (0, o.default)((0, o.default)({
    }, e), {

    onChange: a,
    fullscreen: t,
    divRef: c
});
return l.createElement("div", {

    className: "".concat(n, "-header"),
    ref: c
}, l.createElement(f, s), "month"   == =  r  &&  l.createElement(p, s), l.createElement(m, (0, o.default)({
}, s, {

onModeChange: i
})))
}
}
