/**
 * Module: module_277872
 * Original ID: 277872
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(332541)),
o = a(n(592136)),
i = a(n(304883)),
s = n(500992);
n(633527);
var l = ["onChange",
    "className",
    "defaultValue",
    "defaultIndex",
    "disabled",
    "tabs"];
t.default = function(e) {

    var t = e.data,
    n = e.id,
    a = t.onChange,
    u = t.className,
    c = t.defaultValue,
    d = t.defaultIndex,
    p = t.disabled,
    f = void 0  ! ==   p  &&  p,
    g = t.tabs,
    h = (0, o.default)(t, l),
    v = d;
    if (c) {

        var m = null  ==  g ? void 0 : g.findIndex((function(e) {

            return e.value   == =  c
        }));
    - 1  ! ==   m  &&  (v = m)
}
return i.default.createElement("div", {

    id: n,
    className: "property-bar-tabs-select ".concat(u)
}, f  &&  i.default.createElement("div", {

className: "property-bar-tabs-select-disabled"
}), i.default.createElement(s.TabsSelect, (0, r.default)({

defaultIndex: v,
onChange: function(e, t) {

    var n;
    if (!f) {

        var r = null  ==  g  ||  null   == =  (n = g[e])  ||  void 0   == =  n ? void 0 : n.value;
        a  &&  a(e, t, r)
    }
},
tabs: g ? g.map((function(e) {

    var t = e.label,
    n = e.tooltip,
    a = e.imgUrl,
    r = e.className;
    return n ? i.default.createElement(s.Tooltip, {

        placement: "top",
        color: "dark",
        title: i.default.createElement(i.default.Fragment, null, i.default.createElement("img", {

            src: a
        }), i.default.createElement("span", null, n)),
    overlayClassName: r
}, i.default.createElement(s.SmartText, null, t)) : i.default.createElement(s.SmartText, null, t)
})) : []
}, h)))
}
}
