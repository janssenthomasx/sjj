/**
 * Module: QUARTER_COL_COUNT
 * Original ID: 864973
 * Exports: QUARTER_COL_COUNT
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.QUARTER_COL_COUNT = void 0;
var o = r(n(564919)),
i = function(e, t) {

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
l = n(458880),
u = r(n(338278)),
c = r(n(531585)),
s = r(n(895652));
var f = t.QUARTER_COL_COUNT = 4;
t.default = function(e) {

    var t = e.prefixCls,
    n = e.locale,
    r = e.value,
    a = e.viewDate,
    d = e.generateConfig,
    p = i.useContext(u.default),
    v = p.rangedValue,
    h = p.hoverRangedValue,
    y = "".concat(t, "-cell"),
    m = (0, c.default)({

        cellPrefixCls: y,
        value: r,
        generateConfig: d,
        rangedValue: v,
        hoverRangedValue: h,
        isSameCell: function(e, t) {

            return (0, l.isSameQuarter)(d, e, t)
        },
    isInView: function() {

        return !0
    },
offsetCell: function(e, t) {

    return d.addMonth(e, 3 * t)
}
}),
g = d.setDate(d.setMonth(a, 0), 1);
return i.createElement(s.default, (0, o.default)({
}, e, {

rowNum: 1,
colNum: f,
baseDate: g,
getCellText: function(e) {

    return (0, l.formatValue)(e, {

        locale: n,
        format: n.quarterFormat  ||  "[Q]Q",
        generateConfig: d
    })
},
getCellClassName: m,
getCellDate: function(e, t) {

    return d.addMonth(e, 3 * t)
},
titleCell: function(e) {

    return (0, l.formatValue)(e, {

        locale: n,
        format: "YYYY-[Q]Q",
        generateConfig: d
    })
}
}))
}
}
