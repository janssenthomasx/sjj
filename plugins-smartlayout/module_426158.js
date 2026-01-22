/**
 * Module: module_426158
 * Original ID: 426158
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.icon,
    n = e.style,
    o = (0, r.default)(e, d),
    p = o;
    p.style = o.selectStyle;
    var g = (0, s.useContext)(c.ThemeContext),
    m = (0, s.useState)(!1),
    h = (0, i.default)(m, 2),
    f = h[0],
    v = h[1];
    (0, s.useEffect)((function() {

        v(!0)
    }), []);
var y = (0, s.useState)(!1),
b = (0, i.default)(y, 2),
_ = b[0],
S = b[1],
w = (0, s.useMemo)((function() {

    var e = _ ? "hs_xiao_danjiantou_shang" : "hs_xiao_danjiantou_xia";
    return React.createElement(u.Icons, {

        onClick: function() {

            S(!_)
        },
    className: "suffix-icon",
    type: e
})
}), [_]);
return React.createElement("div", {

    id: "round-select-wrapper",
    style: n,
    className: "round-select-wrapper ".concat(g, " ").concat(f ? "" : "round-select-wrapper-unmounted")
}, t  &&  React.createElement("span", {

className: "icon"
}, t), React.createElement(l.Select, (0, a.default)({

className: "round-select",
dropdownClassName: "teaching-select-dropdown ".concat(g)
}, p, {

width: 154,
suffixIcon: w,
open: _,
onDropdownVisibleChange: function(e) {

    S(e)
}
})))
};
var a = o(n(332541)),
i = o(n(416996)),
r = o(n(592136)),
l = n(538639),
s = n(304883),
c = n(806794),
u = n(500992);
n(696940),
n(503387);
var d = ["icon",
    "style"]
}
