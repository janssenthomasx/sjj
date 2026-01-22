/**
 * Module: YEAR_COL_COUNT
 * Original ID: 862335
 * Exports: YEAR_COL_COUNT
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.YEAR_COL_COUNT = void 0;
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
l = n(263696),
u = r(n(531585)),
c = n(458880),
s = r(n(338278)),
f = r(n(895652));
var d = t.YEAR_COL_COUNT = 3;
t.default = function(e) {

    var t = e.prefixCls,
    n = e.value,
    r = e.viewDate,
    a = e.locale,
    p = e.generateConfig,
    v = i.useContext(s.default),
    h = v.rangedValue,
    y = v.hoverRangedValue,
    m = "".concat(t, "-cell"),
    g = p.getYear(r),
    b = Math.floor(g / l.YEAR_DECADE_COUNT) * l.YEAR_DECADE_COUNT,
    w = b + l.YEAR_DECADE_COUNT - 1,
    k = p.setYear(r, b - Math.ceil((4 * d - l.YEAR_DECADE_COUNT) / 2)),
    C = (0, u.default)({

        cellPrefixCls: m,
        value: n,
        generateConfig: p,
        rangedValue: h,
        hoverRangedValue: y,
        isSameCell: function(e, t) {

            return (0, c.isSameYear)(p, e, t)
        },
    isInView: function(e) {

        var t = p.getYear(e);
        return b  <=  t  &&  t  <=  w
    },
offsetCell: function(e, t) {

    return p.addYear(e, t)
}
});
return i.createElement(f.default, (0, o.default)({
}, e, {

rowNum: 4,
colNum: d,
baseDate: k,
getCellText: p.getYear,
getCellClassName: C,
getCellDate: p.addYear,
titleCell: function(e) {

    return (0, c.formatValue)(e, {

        locale: a,
        format: "YYYY",
        generateConfig: p
    })
}
}))
}
}
