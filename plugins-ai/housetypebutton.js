/**
 * Module: HouseTypeButton
 * Original ID: 952401
 * Exports: HouseTypeButton
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HouseTypeButton = void 0;
var o = a(n(304883));
n(161023);
var i = a(n(189947)),
r = n(500992);
t.HouseTypeButton = function(e) {

    var t = e.iconfontType,
    n = e.text,
    a = e.btnClick,
    l = e.houseTypeTip,
    s = e.showNew,
    c = void 0  ! ==   s  &&  s,
    u = e.className,
    p = void 0   == =  u ? "" : u,
    d = e.showDot,
    g = void 0  ! ==   d  &&  d;
    return o.default.createElement("div", {

        id: e.id,
        className: p ? "house-type-button " + p : "house-type-button",
        onClick: a
    }, o.default.createElement("div", {

    className: "content"
}, o.default.createElement("div", {

className: "content-text"
}, o.default.createElement(r.SmartText, {

className: "content-text-smart"
}, n), " "), o.default.createElement(i.default.IconfontView, {

customClass: "more-arrow",
showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "14px"
}
})), o.default.createElement("div", {

className: "house-type-tip"
}, l), c  &&  o.default.createElement("span", {

className: "house-type-new"
}, ResourceManager.getString("catalog_recommend_new")), g  &&  o.default.createElement("span", {

className: "house-type-dot"
}), o.default.createElement("img", {

src: t,
className: "house-type-img"
}))
}
}
