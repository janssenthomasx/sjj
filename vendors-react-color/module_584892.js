/**
 * Module: module_584892
 * Original ID: 584892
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
l = r(n(33557)),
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
s = r(n(769302)),
f = r(n(861963)),
d = n(438214);
t.default = function(e) {

    var t = e.generateConfig,
    n = e.format,
    r = void 0   == =  n ? "HH:mm:ss" : n,
    a = e.prefixCls,
    p = e.active,
    v = e.operationRef,
    h = e.showHour,
    y = e.showMinute,
    m = e.showSecond,
    g = e.use12Hours,
    b = void 0  ! ==   g  &&  g,
    w = e.onSelect,
    k = e.value,
    C = "".concat(a, "-time-panel"),
    E = u.useRef(),
    x = u.useState(-1),
    _ = (0, l.default)(x, 2),
    O = _[0],
    P = _[1],
    M = [h,
        y,
        m,
        b].filter((function(e) {

        return !1  ! ==   e
    })).length;
return v.current = {

    onKeyDown: function(e) {

        return (0, d.createKeyDownHandler)(e, {

            onLeftRight: function(e) {

                P((O + e + M) % M)
            },
        onUpDown: function(e) {

            -1   == =  O ? P(0) : E.current  &&  E.current.onUpDown(e)
        },
    onEnter: function() {

        w(k  ||  t.getNow(), "key"), P(-1)
    }
})
},
onBlur: function() {

    P(-1)
}
},
u.createElement("div", {

    className: (0, c.default)(C, (0, i.default)({
    }, "".concat(C, "-active"), p))
}, u.createElement(s.default, (0, o.default)({
}, e, {

format: r,
prefixCls: a
})), u.createElement(f.default, (0, o.default)({
}, e, {

prefixCls: a,
activeColumnIndex: O,
operationRef: E
})))
}
}
