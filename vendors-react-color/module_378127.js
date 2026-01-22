/**
 * Module: module_378127
 * Original ID: 378127
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = s(n(304883)),
l = r(n(112104)),
u = s(n(978289)),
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
t.default = function(e) {

    var t = e.prefixCls,
    n = e.operationRef,
    r = e.onViewDateChange,
    a = e.generateConfig,
    s = e.value,
    f = e.viewDate,
    d = e.onPanelChange,
    p = e.onSelect,
    v = "".concat(t, "-month-panel");
    n.current = {

        onKeyDown: function(e) {

            return (0, c.createKeyDownHandler)(e, {

                onLeftRight: function(e) {

                    p(a.addMonth(s  ||  f, e), "key")
                },
            onCtrlLeftRight: function(e) {

                p(a.addYear(s  ||  f, e), "key")
            },
        onUpDown: function(e) {

            p(a.addMonth(s  ||  f, e * u.MONTH_COL_COUNT), "key")
        },
    onEnter: function() {

        d("date", s  ||  f)
    }
})
}
};
var h = function(e) {

    var t = a.addYear(f, e);
    r(t),
    d(null, t)
};
return i.createElement("div", {

    className: v
}, i.createElement(l.default, (0, o.default)({
}, e, {

prefixCls: t,
onPrevYear: function() {

    h(-1)
},
onNextYear: function() {

    h(1)
},
onYearClick: function() {

    d("year", f)
}
})), i.createElement(u.default, (0, o.default)({
}, e, {

prefixCls: t,
onSelect: function(e) {

    p(e, "mouse"), d("date", e)
}
})))
}
}
