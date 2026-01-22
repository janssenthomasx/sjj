/**
 * Module: FailedCard
 * Original ID: 818711
 * Exports: FailedCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FailedCard = void 0;
var a = o(n(304883)),
i = n(500992);
n(974970),
n(415929);
var r = n(30397);
t.FailedCard = function(e) {

    var t = e.item,
    n = e.src;
    return a.default.createElement("div", {

        className: "grid-viewer-card failed-card"
    }, a.default.createElement("div", {

    className: "card-wrapper"
}, a.default.createElement("div", {

className: "card-img",
style: {

    backgroundImage: "url(".concat(n, ")")
}
}, a.default.createElement("div", {

className: "card-corner-sign"
}, ResourceManager.getString(t.resolutionRatio))), a.default.createElement("p", {

className: "card-label"
}, a.default.createElement(i.IconfontView, {

showType: "hs_mian_liebiaoxiangqing",
customStyle: {

    fontSize: "14px"
}
}), ResourceManager.getString("project_render_failed")), a.default.createElement("div", {

className: "hover-mask"
})), a.default.createElement(r.CardTooltip, {

tooltipItems: e.tooltipItems
}))
}
}
