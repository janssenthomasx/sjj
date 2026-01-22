/**
 * Module: RenderingCard
 * Original ID: 20072
 * Exports: RenderingCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RenderingCard = void 0;
var a = o(n(304883)),
i = n(538639);
n(168879),
n(415929);
var r = n(30397);
t.RenderingCard = function(e) {

    var t = e.item,
    n = e.src,
    o = e.processSchedule,
    l = e.processRemainingDuration,
    s = "";
    return s = l < 60 ? ResourceManager.getString("plugin_render_waiting_seconds").replace("#SECOND#", Math.floor(l)) : ResourceManager.getString("plugin_render_waiting_minutes").replace("#MINUTE#", Math.floor(l / 60)),
    a.default.createElement("div", {

        className: "grid-viewer-card album-rendering-card"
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
}, ResourceManager.getString("plugin_spark_pic_generating"), "..."), a.default.createElement("div", {

className: "process-info"
}, a.default.createElement("div", {

className: "process-label"
}, a.default.createElement("div", {

className: "process-percent"
}, o, "%"), a.default.createElement("div", {

className: "preocess-remain-duration"
}, null  !=  s ? s : ResourceManager.getString("plugin_render_waiting_times_calculate"))), a.default.createElement(i.Progress, {

percent: o,
showInfo: !1,
width: 120,
strokeWidth: 5
})), a.default.createElement("div", {

className: "card-bottom"
}, a.default.createElement("div", {

className: "card-name"
}, t.imageName)), a.default.createElement("div", {

className: "hover-mask"
})), a.default.createElement(r.CardTooltip, {

tooltipItems: e.tooltipItems
}))
}
}
