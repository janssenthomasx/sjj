/**
 * Module: ShopRank
 * Original ID: 843276
 * Exports: ShopRank
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShopRank = void 0;
var o = a(n(304883));
n(250299);
t.ShopRank = function(e) {

    var t = e.data,
    n = e.index,
    a = e.onClick;
    return o.default.createElement("div", {

        className: "hsc-shop-rank"
    }, o.default.createElement("div", {

    className: "merchant",
    onClick: function() {

        a()
    }
}, o.default.createElement("div", {

className: "left"
}, o.default.createElement("img", {

className: "logo",
src: t.logo
}), o.default.createElement("span", {

className: "name"
}, t.shopName)), o.default.createElement("div", {

className: "right"
}, o.default.createElement("span", {

className: "number"
}, o.default.createElement("span", {

className: "number-pre"
}, "TOP/"), o.default.createElement("span", {

className: "number-value"
}, n  >=  9 ? n : "0".concat(n + 1))))))
}
}
