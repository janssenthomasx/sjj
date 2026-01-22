/**
 * Module: module_194525
 * Original ID: 194525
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
l = r(n(757292)),
u = r(n(864973)),
c = n(438214);
t.default = function(e) {

    var t = e.prefixCls,
    n = e.operationRef,
    r = e.onViewDateChange,
    a = e.generateConfig,
    s = e.value,
    f = e.viewDate,
    d = e.onPanelChange,
    p = e.onSelect,
    v = "".concat(t, "-quarter-panel");
    n.current = {

        onKeyDown: function(e) {

            return (0, c.createKeyDownHandler)(e, {

                onLeftRight: function(e) {

                    p(a.addMonth(s  ||  f, 3 * e), "key")
                },
            onCtrlLeftRight: function(e) {

                p(a.addYear(s  ||  f, e), "key")
            },
        onUpDown: function(e) {

            p(a.addYear(s  ||  f, e), "key")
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

    p(e, "mouse")
}
})))
}
}
