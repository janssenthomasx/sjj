/**
 * Module: module_536890
 * Original ID: 536890
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.GroupContext = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = r(t(34197)),
c = r(t(33557)),
s = function(e, n) {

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
u = r(t(166861)),
d = r(t(606595)),
f = r(t(538240)),
p = t(367524);
var m = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
h = n.GroupContext = s.createContext(null),
b = function(e) {

    var n = e.defaultValue,
    t = e.children,
    r = e.options,
    a = void 0   == =  r ? [] : r,
    b = e.prefixCls,
    g = e.className,
    v = e.style,
    y = e.onChange,
    w = m(e, ["defaultValue", "children", "options", "prefixCls", "className", "style", "onChange"]),
    x = s.useContext(p.ConfigContext),
    k = x.getPrefixCls,
    O = x.direction,
    E = s.useState(w.value  ||  n  ||  []),
    C = (0, c.default)(E, 2),
    P = C[0],
    _ = C[1],
    M = s.useState([]),
    j = (0, c.default)(M, 2),
    S = j[0],
    N = j[1];
    s.useEffect((function() {

        "value" in w  &&  _(w.value  ||  [])
    }), [w.value]);
var I = function() {

    return a.map((function(e) {

        return "string"  ==  typeof e ? {

            label: e,
            value: e
        } : e
}))
},
T = k("checkbox", b),
D = "".concat(T, "-group"),
R = (0, d.default)(w, ["value", "disabled"]);
a  &&  a.length > 0  &&  (t = I().map((function(e) {

    return s.createElement(f.default, {

        prefixCls: T,
        key: e.value.toString(),
        disabled: "disabled" in e ? e.disabled : w.disabled,
        value: e.value,
        checked: -1  ! ==   P.indexOf(e.value),
        onChange: e.onChange,
        className: "".concat(D, "-item"),
        style: e.style
    }, e.label)
})));
var z = {

    toggleOption: function(e) {

        var n = P.indexOf(e.value),
        t = (0, l.default)(P);
        if (-1   == =  n ? t.push(e.value) : t.splice(n, 1), "value" in w  ||  _(t), y) {

            var r = I();
            y(t.filter((function(e) {

                return -1  ! ==   S.indexOf(e)
            })).sort((function(e, n) {

            return r.findIndex((function(n) {

                return n.value   == =  e
            })) - r.findIndex((function(e) {

            return e.value   == =  n
        }))
})))
}
},
value: P,
disabled: w.disabled,
name: w.name,
registerValue: function(e) {

    N((function(n) {

        return [].concat((0, l.default)(n), [e])
    }))
},
cancelValue: function(e) {

    N((function(n) {

        return n.filter((function(n) {

            return n  ! ==   e
        }))
}))
}
},
A = (0, u.default)(D, (0, i.default)({
}, "".concat(D, "-rtl"), "rtl"   == =  O), g);
return s.createElement("div", (0, o.default)({

    className: A,
    style: v
}, R), s.createElement(h.Provider, {

value: z
}, t))
};
n.default = s.memo(b)
}
