/**
 * Module: module_67153
 * Original ID: 67153
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(336441)),
l = r(t(33557)),
c = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
s = r(t(502504)),
u = r(t(166861)),
d = r(t(606595)),
f = r(t(308684)),
p = t(367524),
m = r(t(420020)),
h = t(608650);
var b = f.default.Option;

function g(e) {

    return e  &&  e.type  &&  (e.type.isSelectOption  ||  e.type.isSelectOptGroup)
}
var v = function(e, n) {

    var t,
    r = e.prefixCls,
    a = e.className,
    v = e.children,
    y = e.dataSource,
    w = (0, s.default)(v);
    if (1   == =  w.length  &&  (0, h.isValidElement)(w[0])  &&  !g(w[0])) {

        var x = (0, l.default)(w, 1);
        t = x[0]
    }
var k,
O = t ? function() {

    return t
} : void 0;
return k = w.length  &&  g(w[0]) ? v : y ? y.map((function(e) {

    if ((0, h.isValidElement)(e)) return e;
    switch ((0, i.default)(e)) {

        case "string":
        return c.createElement(b, {

            key: e,
            value: e
        }, e);
    case "object":
    var n = e.value;
    return c.createElement(b, {

        key: n,
        value: n
    }, e.text);
default:
throw new Error("AutoComplete[dataSource] only supports type `string[] | Object[]`.")
}
})) : [],
c.useEffect((function() {

    (0, m.default)(!("dataSource" in e), "AutoComplete", "`dataSource` is deprecated, please use `options` instead."), (0, m.default)(!t  ||  !("size" in e), "AutoComplete", "You need to control style self instead of setting `size` when using customize input.")
}), []),
c.createElement(p.ConfigConsumer, null, (function(t) {

    var i = (0, t.getPrefixCls)("select", r);
    return c.createElement(f.default, (0, o.default)({

        ref: n
    }, (0, d.default)(e, ["dataSource"]), {

    prefixCls: i,
    className: (0, u.default)("".concat(i, "-auto-complete"), a),
    mode: f.default.SECRET_COMBOBOX_MODE_DO_NOT_USE
}, {

getInputElement: O
}), k)
}))
},
y = c.forwardRef(v);
y.Option = b;
n.default = y
}
