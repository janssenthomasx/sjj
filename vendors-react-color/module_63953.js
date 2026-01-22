/**
 * Module: module_63953
 * Original ID: 63953
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(332541)),
i = a(n(254694)),
l = r(n(304883)),
u = a(n(652917)),
c = a(n(166861)),
s = l.forwardRef((function(e, t) {

    var n = e.prefixCls,
    r = e.visible,
    a = e.zIndex,
    s = e.children,
    f = e.mobile,
    d = (f = void 0   == =  f ? {
    } : f).popupClassName,
p = f.popupStyle,
v = f.popupMotion,
h = void 0   == =  v ? {
} : v,
y = f.popupRender,
m = l.useRef();
l.useImperativeHandle(t, (function() {

    return {

        forceAlign: function() {
        },
    getElement: function() {

        return m.current
    }
}
}));
var g = (0, i.default)({

    zIndex: a
}, p),
b = s;
return l.Children.count(s) > 1  &&  (b = l.createElement("div", {

    className: "".concat(n, "-content")
}, s)), y  &&  (b = y(b)), l.createElement(u.default, (0, o.default)({

visible: r,
ref: m,
removeOnLeave: !0
}, h), (function(e, t) {

var r = e.className,
a = e.style,
o = (0, c.default)(n, d, r);
return l.createElement("div", {

    ref: t,
    className: o,
    style: (0, i.default)((0, i.default)({
    }, a), g)
}, b)
}))
}));
s.displayName = "MobilePopupInner";
var f = s;
t.default = f
}
