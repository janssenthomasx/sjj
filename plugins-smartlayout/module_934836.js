/**
 * Module: module_934836
 * Original ID: 934836
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.from,
    n = e.className,
    o = void 0   == =  n ? "" : n,
    u = e.style,
    d = e.period,
    p = e.articles,
    g = e.isNew,
    m = e.showMore,
    h = e.onMoreClick,
    f = ResourceManager.getString("plugin_teaching_ability_more"),
    v = (0, l.useContext)(s.ThemeContext);
    return React.createElement("div", {

        className: "period-item-wrapper ".concat(o, " ").concat(v),
        style: u
    }, React.createElement("div", {

    className: "period-name"
}, React.createElement("span", {

className: "title"
}, d), g  &&  React.createElement(c, null), m  &&  React.createElement("span", {

className: "period-more",
onClick: h
}, React.createElement("span", {

className: "period-more-text"
}, f), React.createElement(r.Icons, {

type: "hs_xiao_danjiantou_you",
className: "period-more_you"
}))), p.map((function(e) {

return React.createElement(i.default, (0, a.default)({
}, e, {

from: t
}))
})))
};
var a = o(n(332541)),
i = o(n(673813));
n(865418);
var r = n(500992),
l = n(304883),
s = n(806794);

function c() {

    return React.createElement("span", {

        className: "new-span"
    }, "NEW")
}
}
