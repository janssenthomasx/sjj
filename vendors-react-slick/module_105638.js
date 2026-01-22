/**
 * Module: module_105638
 * Original ID: 105638
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = a(r(592136)),
o = a(r(254694)),
u = r(444642),
i = ["icon",
    "className",
    "onClick",
    "style",
    "primaryColor",
    "secondaryColor"],
l = {

    primaryColor: "#333",
    secondaryColor: "#E6E6E6",
    calculated: !1
};
var c = function(e) {

    var t = e.icon,
    r = e.className,
    a = e.onClick,
    c = e.style,
    f = e.primaryColor,
    d = e.secondaryColor,
    s = (0, n.default)(e, i),
    p = l;
    if (f  &&  (p = {

        primaryColor: f,
        secondaryColor: d  ||  (0, u.getSecondaryColor)(f)
    }), (0, u.useInsertStyles)(), (0, u.warning)((0, u.isIconDefinition)(t), "icon should be icon definiton, but got ".concat(t)), !(0, u.isIconDefinition)(t)) return null;
var v = t;
return v  &&  "function"  ==  typeof v.icon  &&  (v = (0, o.default)((0, o.default)({
}, v), {
}, {

icon: v.icon(p.primaryColor, p.secondaryColor)
})),
(0, u.generate)(v.icon, "svg-".concat(v.name), (0, o.default)({

    className: r,
    onClick: a,
    style: c,
    "data-icon": v.name,
    width: "1em",
    height: "1em",
    fill: "currentColor",
    "aria-hidden": "true"
}, s))
};
c.displayName = "IconReact",
c.getTwoToneColors = function() {

    return (0, o.default)({
    }, l)
},
c.setTwoToneColors = function(e) {

    var t = e.primaryColor,
    r = e.secondaryColor;
    l.primaryColor = t,
    l.secondaryColor = r  ||  (0, u.getSecondaryColor)(t),
    l.calculated = !!r
};
t.default = c
}
