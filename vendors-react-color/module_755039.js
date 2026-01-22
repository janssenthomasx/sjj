/**
 * Module: module_755039
 * Original ID: 755039
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
u = function(e, t) {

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
c = r(n(166861)),
s = r(n(615675)),
f = r(n(778502)),
d = n(458880),
p = n(438214);
t.default = function(e) {

    var t = e.prefixCls,
    n = e.panelName,
    r = void 0   == =  n ? "date" : n,
    a = e.keyboardConfig,
    v = e.active,
    h = e.operationRef,
    y = e.generateConfig,
    m = e.value,
    g = e.viewDate,
    b = e.onViewDateChange,
    w = e.onPanelChange,
    k = e.onSelect,
    C = "".concat(t, "-").concat(r, "-panel");
    h.current = {

        onKeyDown: function(e) {

            return (0, p.createKeyDownHandler)(e, (0, l.default)({

                onLeftRight: function(e) {

                    k(y.addDate(m  ||  g, e), "key")
                },
            onCtrlLeftRight: function(e) {

                k(y.addYear(m  ||  g, e), "key")
            },
        onUpDown: function(e) {

            k(y.addDate(m  ||  g, e * d.WEEK_DAY_COUNT), "key")
        },
    onPageUpDown: function(e) {

        k(y.addMonth(m  ||  g, e), "key")
    }
}, a))
}
};
var E = function(e) {

    var t = y.addYear(g, e);
    b(t),
    w(null, t)
},
x = function(e) {

    var t = y.addMonth(g, e);
    b(t),
    w(null, t)
};
return u.createElement("div", {

    className: (0, c.default)(C, (0, i.default)({
    }, "".concat(C, "-active"), v))
}, u.createElement(f.default, (0, o.default)({
}, e, {

prefixCls: t,
value: m,
viewDate: g,
onPrevYear: function() {

    E(-1)
},
onNextYear: function() {

    E(1)
},
onPrevMonth: function() {

    x(-1)
},
onNextMonth: function() {

    x(1)
},
onMonthClick: function() {

    w("month", g)
},
onYearClick: function() {

    w("year", g)
}
})), u.createElement(s.default, (0, o.default)({
}, e, {

onSelect: function(e) {

    return k(e, "mouse")
},
prefixCls: t,
value: m,
viewDate: g,
rowCount: 6
})))
}
}
