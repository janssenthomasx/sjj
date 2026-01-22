/**
 * Module: module_842804
 * Original ID: 842804
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(836596);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.suffixIcon,
    t = e.clearIcon,
    r = e.menuItemSelectedIcon,
    a = e.removeIcon,
    f = e.loading,
    p = e.multiple,
    m = e.prefixCls,
    h = t;
    t  ||  (h = o.createElement(u.default, null));
    var b = null;
    if (void 0  ! ==   n) b = n;
    else if (f) b = o.createElement(l.default, {

        spin: !0
    });
else {

    var g = "".concat(m, "-suffix");
    b = function(e) {

        var n = e.open,
        t = e.showSearch;
        return n  &&  t ? o.createElement(d.default, {

            className: g
        }) : o.createElement(i.default, {

        className: g
    })
}
}
var v = null;
v = void 0  ! ==   r ? r : p ? o.createElement(c.default, null) : null;
var y = null;
y = void 0  ! ==   a ? a : o.createElement(s.default, null);
return {

    clearIcon: h,
    suffixIcon: b,
    itemIcon: v,
    removeIcon: y
}
};
var o = a(t(304883)),
i = r(t(843633)),
l = r(t(960561)),
c = r(t(497357)),
s = r(t(52025)),
u = r(t(423699)),
d = r(t(980081))
}
