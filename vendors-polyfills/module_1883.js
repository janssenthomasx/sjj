/**
 * Module: module_1883
 * Original ID: 1883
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
l = r(t(730722));
var c = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
s = {

    border: 0,
    background: "transparent",
    padding: 0,
    lineHeight: "inherit",
    display: "inline-block"
},
u = i.forwardRef((function(e, n) {

    var t = e.style,
    r = e.noStyle,
    a = e.disabled,
    u = c(e, ["style", "noStyle", "disabled"]),
    d = {
    };
return r  ||  (d = (0, o.default)({
}, s)), a  &&  (d.pointerEvents = "none"), d = (0, o.default)((0, o.default)({
}, d), t), i.createElement("div", (0, o.default)({

role: "button",
tabIndex: 0,
ref: n
}, u, {

onKeyDown: function(e) {

    e.keyCode   == =  l.default.ENTER  &&  e.preventDefault()
},
onKeyUp: function(n) {

    var t = n.keyCode,
    r = e.onClick;
    t   == =  l.default.ENTER  &&  r  &&  r()
},
style: d
}))
}));
n.default = u
}
