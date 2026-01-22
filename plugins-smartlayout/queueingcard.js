/**
 * Module: QueueingCard
 * Original ID: 341931
 * Exports: QueueingCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.QueueingCard = void 0;
var a = o(n(304883));
n(829986),
n(415929);
var i = n(30397);
t.QueueingCard = function(e) {

    var t = e.item,
    n = e.src;
    return a.default.createElement("div", {

        className: "grid-viewer-card queueing-card"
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
}, ResourceManager.getString("project_render_pendding"), "..."), a.default.createElement("div", {

className: "card-bottom"
}, a.default.createElement("div", {

className: "card-name"
}, t.imageName)), a.default.createElement("div", {

className: "hover-mask"
})), a.default.createElement(i.CardTooltip, {

tooltipItems: e.tooltipItems
}))
}
}
