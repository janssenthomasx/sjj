/**
 * Module: DECADE_DISTANCE_COUNT
 * Original ID: 538243
 * Exports: DECADE_UNIT_DIFF, DECADE_DISTANCE_COUNT
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.DECADE_UNIT_DIFF = t.DECADE_DISTANCE_COUNT = void 0;
var o = r(n(564919)),
i = s(n(304883)),
l = r(n(668390)),
u = s(n(34651)),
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
var f = t.DECADE_UNIT_DIFF = 10,
d = t.DECADE_DISTANCE_COUNT = 10 * f;
t.default = function(e) {

    var t = e.prefixCls,
    n = e.onViewDateChange,
    r = e.generateConfig,
    a = e.viewDate,
    s = e.operationRef,
    p = e.onSelect,
    v = e.onPanelChange,
    h = "".concat(t, "-decade-panel");
    s.current = {

        onKeyDown: function(e) {

            return (0, c.createKeyDownHandler)(e, {

                onLeftRight: function(e) {

                    p(r.addYear(a, e * f), "key")
                },
            onCtrlLeftRight: function(e) {

                p(r.addYear(a, e * d), "key")
            },
        onUpDown: function(e) {

            p(r.addYear(a, e * f * u.DECADE_COL_COUNT), "key")
        },
    onEnter: function() {

        v("year", a)
    }
})
}
};
var y = function(e) {

    var t = r.addYear(a, e * d);
    n(t),
    v(null, t)
};
return i.createElement("div", {

    className: h
}, i.createElement(l.default, (0, o.default)({
}, e, {

prefixCls: t,
onPrevDecades: function() {

    y(-1)
},
onNextDecades: function() {

    y(1)
}
})), i.createElement(u.default, (0, o.default)({
}, e, {

prefixCls: t,
onSelect: function(e) {

    p(e, "mouse"), v("year", e)
}
})))
}
}
