/**
 * Module: YEAR_DECADE_COUNT
 * Original ID: 263696
 * Exports: YEAR_DECADE_COUNT
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.YEAR_DECADE_COUNT = void 0;
var o = r(n(564919)),
i = s(n(304883)),
l = r(n(71554)),
u = s(n(862335)),
c = n(438214);

function s(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (s = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}
var f = t.YEAR_DECADE_COUNT = 10;
t.default = function(e) {

    var t = e.prefixCls,
    n = e.operationRef,
    r = e.onViewDateChange,
    a = e.generateConfig,
    s = e.value,
    d = e.viewDate,
    p = e.sourceMode,
    v = e.onSelect,
    h = e.onPanelChange,
    y = "".concat(t, "-year-panel");
    n.current = {

        onKeyDown: function(e) {

            return (0, c.createKeyDownHandler)(e, {

                onLeftRight: function(e) {

                    v(a.addYear(s  ||  d, e), "key")
                },
            onCtrlLeftRight: function(e) {

                v(a.addYear(s  ||  d, e * f), "key")
            },
        onUpDown: function(e) {

            v(a.addYear(s  ||  d, e * u.YEAR_COL_COUNT), "key")
        },
    onEnter: function() {

        h("date"   == =  p ? "date" : "month", s  ||  d)
    }
})
}
};
var m = function(e) {

    var t = a.addYear(d, 10 * e);
    r(t),
    h(null, t)
};
return i.createElement("div", {

    className: y
}, i.createElement(l.default, (0, o.default)({
}, e, {

prefixCls: t,
onPrevDecade: function() {

    m(-1)
},
onNextDecade: function() {

    m(1)
},
onDecadeClick: function() {

    h("decade", d)
}
})), i.createElement(u.default, (0, o.default)({
}, e, {

prefixCls: t,
onSelect: function(e) {

    h("date"   == =  p ? "date" : "month", e), v(e, "mouse")
}
})))
}
}
