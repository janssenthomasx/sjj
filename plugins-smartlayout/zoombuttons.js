/**
 * Module: ZoomButtons
 * Original ID: 278064
 * Exports: ZoomButtons
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ZoomButtons = void 0;
var a = o(n(304883)),
i = o(n(526209)),
r = n(538639),
l = n(500992);
n(200787),
(t.ZoomButtons = function(e) {

    var t = e.currentScale,
    n = e.onZoomInClick,
    o = e.onZoomOutClick,
    i = e.minScale,
    s = e.maxScale,
    c = e.onRestoreClick,
    u = e.scaleRadio,
    d = parseInt("".concat(100 * t)),
    p = d  <=  parseInt("".concat(100 * i)),
    g = d  >=  parseInt("".concat(100 * s));
    return a.default.createElement("div", {

        className: "enlarge"
    }, a.default.createElement("div", {

    className: "enlarge-control"
}, a.default.createElement(r.Tooltip, {

placement: "bottom",
title: ResourceManager.getString("plugin_render_zoomOut")
}, a.default.createElement("div", {

className: "enlarge-jian ".concat(p ? "enlarge-jian-disable" : ""),
onClick: o
}, a.default.createElement(l.IconfontView, {

showType: "hs_mian_suoxiao",
customStyle: {

    fontSize: "16px"
}
}))), a.default.createElement("span", {

className: "enlarge-text"
}, "".concat(parseInt("".concat(100 * t * u)), "%")), a.default.createElement(r.Tooltip, {

placement: "bottom",
title: ResourceManager.getString("plugin_render_zoomIn")
}, a.default.createElement("div", {

className: "enlarge-jia ".concat(g ? "enlarge-jia-disable" : ""),
onClick: n
}, a.default.createElement(l.IconfontView, {

showType: "hs_mian_fangda",
customStyle: {

    fontSize: "16px"
}
})))), a.default.createElement("div", {

className: "enlarge-origin",
onClick: c
}, a.default.createElement(l.IconfontView, {

showType: "hs_toolbar_huanyuanmoxing"
}), ResourceManager.getString("plugin_render_restore_default_size")))
}).propTypes = {

currentScale: i.default.number.isRequired,
minScale: i.default.number.isRequired,
maxScale: i.default.number.isRequired,
onZoomInClick: i.default.func.isRequired,
onZoomOutClick: i.default.func.isRequired,
onScaleTo: i.default.func.isRequired,
onRestoreClick: i.default.func.isRequired,
scaleRadio: i.default.number.isRequired
}
}
