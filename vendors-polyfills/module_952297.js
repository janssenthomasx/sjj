/**
 * Module: module_952297
 * Original ID: 952297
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
l = r(t(472675)),
c = t(367524),
s = t(631851);
var u = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
d = i.forwardRef((function(e, n) {

    var t = e.prefixCls,
    r = e.title,
    a = e.content,
    d = u(e, ["prefixCls", "title", "content"]),
    f = (0, i.useContext(c.ConfigContext).getPrefixCls)("popover", t);
    return i.createElement(l.default, (0, o.default)({
    }, d, {

    prefixCls: f,
    ref: n,
    overlay: function(e) {

        return i.createElement(i.Fragment, null, r  &&  i.createElement("div", {

            className: "".concat(e, "-title")
        }, (0, s.getRenderPropValue)(r)), i.createElement("div", {

        className: "".concat(e, "-inner-content")
    }, (0, s.getRenderPropValue)(a)))
}(f)
}))
}));
d.displayName = "Popover",
d.defaultProps = {

    placement: "top",
    transitionName: "zoom-big",
    trigger: "hover",
    mouseEnterDelay: .1,
    mouseLeaveDelay: .1,
    overlayStyle: {
    }
};
n.default = d
}
