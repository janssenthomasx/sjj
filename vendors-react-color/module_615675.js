/**
 * Module: module_615675
 * Original ID: 615675
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
t.default = function(e) {

    var t = e.prefixCls,
    n = e.generateConfig,
    r = e.prefixColumn,
    a = e.locale,
    f = e.rowCount,
    d = e.viewDate,
    p = e.value,
    v = e.dateRender,
    h = i.useContext(u.default),
    y = h.rangedValue,
    m = h.hoverRangedValue,
    g = (0, l.getWeekStartDate)(a.locale, n, d),
    b = "".concat(t, "-cell"),
    w = n.locale.getWeekFirstDay(a.locale),
    k = n.getNow(),
    C = [],
    E = a.shortWeekDays  ||  (n.locale.getShortWeekDays ? n.locale.getShortWeekDays(a.locale) : []);
    r  &&  C.push(i.createElement("th", {

        key: "empty",
        "aria-label": "empty cell"
    }));
for (var x = 0; x < l.WEEK_DAY_COUNT; x  +=  1) C.push(i.createElement("th", {

    key: x
}, E[(x + w) % l.WEEK_DAY_COUNT]));
var _ = (0, c.default)({

    cellPrefixCls: b,
    today: k,
    value: p,
    generateConfig: n,
    rangedValue: r ? null : y,
    hoverRangedValue: r ? null : m,
    isSameCell: function(e, t) {

        return (0, l.isSameDate)(n, e, t)
    },
isInView: function(e) {

    return (0, l.isSameMonth)(n, e, d)
},
offsetCell: function(e, t) {

    return n.addDate(e, t)
}
}),
O = v ? function(e) {

    return v(e, k)
} : void 0;
return i.createElement(s.default, (0, o.default)({
}, e, {

rowNum: f,
colNum: l.WEEK_DAY_COUNT,
baseDate: g,
getCellNode: O,
getCellText: n.getDate,
getCellClassName: _,
getCellDate: n.addDate,
titleCell: function(e) {

    return (0, l.formatValue)(e, {

        locale: a,
        format: "YYYY-MM-DD",
        generateConfig: n
    })
},
headerCells: C
}))
}
}
