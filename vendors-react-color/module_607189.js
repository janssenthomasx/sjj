/**
 * Module: module_607189
 * Original ID: 607189
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883));

function o(e, t) {

    var n = e.prefixCls,
    r = e.editable,
    o = e.locale,
    i = e.style;
    return r  &&  !1  ! ==   r.showAdd ? a.createElement("button", {

        ref: t,
        type: "button",
        className: "".concat(n, "-nav-add"),
        style: i,
        "aria-label": (null  ==  o ? void 0 : o.addAriaLabel)  ||  "Add tab",
        onClick: function(e) {

            r.onEdit("add", {

                event: e
            })
    }
}, r.addIcon  ||  "+") : null
}
t.default = a.forwardRef(o)
}
