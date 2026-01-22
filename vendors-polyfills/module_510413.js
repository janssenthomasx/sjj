/**
 * Module: module_510413
 * Original ID: 510413
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.sortGradient = n.handleGradient = n.default = void 0;
var o = r(t(564919)),
i = function(e, n) {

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
l = t(795835),
c = t(210566);
var s = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
u = n.sortGradient = function(e) {

    var n = [];
    return Object.keys(e).forEach((function(t) {

        var r = parseFloat(t.replace(/%/g, ""));
        isNaN(r)  ||  n.push({

            key: r,
            value: e[t]
        })
})),
(n = n.sort((function(e, n) {

    return e.key - n.key
}))).map((function(e) {

var n = e.key,
t = e.value;
return "".concat(t, " ").concat(n, "%")
})).join(", ")
},
d = n.handleGradient = function(e, n) {

    var t = e.from,
    r = void 0   == =  t ? l.presetPrimaryColors.blue : t,
    a = e.to,
    o = void 0   == =  a ? l.presetPrimaryColors.blue : a,
    i = e.direction,
    c = void 0   == =  i ? "rtl"   == =  n ? "to left" : "to right" : i,
    d = s(e, ["from", "to", "direction"]);
    if (0  ! ==   Object.keys(d).length) {

        var f = u(d);
        return {

            backgroundImage: "linear-gradient(".concat(c, ", ").concat(f, ")")
        }
}
return {

    backgroundImage: "linear-gradient(".concat(c, ", ").concat(r, ", ").concat(o, ")")
}
};
n.default = function(e) {

    var n = e.prefixCls,
    t = e.direction,
    r = e.percent,
    a = e.strokeWidth,
    l = e.size,
    s = e.strokeColor,
    u = e.strokeLinecap,
    f = e.children,
    p = e.trailColor,
    m = e.success,
    h = s  &&  "string"  !=  typeof s ? d(s, t) : {

        background: s
    },
b = p ? {

    backgroundColor: p
} : void 0,
g = (0, o.default)({

    width: "".concat((0, c.validProgress)(r), "%"),
    height: a  ||  ("small"   == =  l ? 6 : 8),
    borderRadius: "square"   == =  u ? 0 : ""
}, h),
v = (0, c.getSuccessPercent)(e),
y = {

    width: "".concat((0, c.validProgress)(v), "%"),
    height: a  ||  ("small"   == =  l ? 6 : 8),
    borderRadius: "square"   == =  u ? 0 : "",
    backgroundColor: null  ==  m ? void 0 : m.strokeColor
},
w = void 0  ! ==   v ? i.createElement("div", {

    className: "".concat(n, "-success-bg"),
    style: y
}) : null;
return i.createElement(i.Fragment, null, i.createElement("div", {

    className: "".concat(n, "-outer")
}, i.createElement("div", {

className: "".concat(n, "-inner"),
style: b
}, i.createElement("div", {

className: "".concat(n, "-bg"),
style: g
}), w)), f)
}
}
