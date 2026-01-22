/**
 * Module: module_145510
 * Original ID: 145510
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
l = r(t(984749)),
c = r(t(420020));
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
u = l.default.TimePicker,
d = l.default.RangePicker,
f = i.forwardRef((function(e, n) {

    return i.createElement(d, (0, o.default)({
    }, e, {

    picker: "time",
    mode: void 0,
    ref: n
}))
})),
p = i.forwardRef((function(e, n) {

    var t = e.addon,
    r = e.renderExtraFooter,
    a = e.popupClassName,
    l = s(e, ["addon", "renderExtraFooter", "popupClassName"]),
    d = i.useMemo((function() {

        return r  ||  (t ? ((0, c.default)(!1, "TimePicker", "`addon` is deprecated. Please use `renderExtraFooter` instead."), t) : void 0)
    }), [t, r]);
return i.createElement(u, (0, o.default)({
}, l, {

dropdownClassName: a,
mode: void 0,
ref: n,
renderExtraFooter: d
}))
}));
p.displayName = "TimePicker",
p.RangePicker = f;
n.default = p
}
