/**
 * Module: DECADE_COL_COUNT
 * Original ID: 34651
 * Exports: DECADE_COL_COUNT
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.DECADE_COL_COUNT = void 0;
var o = r(n(564919)),
i = r(n(446170)),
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
u = n(538243),
c = r(n(895652));
var s = t.DECADE_COL_COUNT = 3;
t.default = function(e) {

    var t = u.DECADE_UNIT_DIFF - 1,
    n = e.prefixCls,
    r = e.viewDate,
    a = e.generateConfig,
    f = "".concat(n, "-cell"),
    d = a.getYear(r),
    p = Math.floor(d / u.DECADE_UNIT_DIFF) * u.DECADE_UNIT_DIFF,
    v = Math.floor(d / u.DECADE_DISTANCE_COUNT) * u.DECADE_DISTANCE_COUNT,
    h = v + u.DECADE_DISTANCE_COUNT - 1,
    y = a.setYear(r, v - Math.ceil((4 * s * u.DECADE_UNIT_DIFF - u.DECADE_DISTANCE_COUNT) / 2));
    return l.createElement(c.default, (0, o.default)({
    }, e, {

    rowNum: 4,
    colNum: s,
    baseDate: y,
    getCellText: function(e) {

        var n = a.getYear(e);
        return "".concat(n, "-").concat(n + t)
    },
getCellClassName: function(e) {

    var n, r = a.getYear(e),
    o = r + t;
    return n = {
    }, (0, i.default)(n, "".concat(f, "-in-view"), v  <=  r  &&  o  <=  h), (0, i.default)(n, "".concat(f, "-selected"), r   == =  p), n
},
getCellDate: function(e, t) {

    return a.addYear(e, t * u.DECADE_UNIT_DIFF)
}
}))
}
}
