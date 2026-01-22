/**
 * Module: module_875997
 * Original ID: 875997
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(420799)),
a = i(n(304883));
n(867634);
t.default = function(e) {

    var t = e.stepNum,
    n = e.stepCount,
    i = e.stepsTitle,
    r = e.exitGuide,
    s = e.isFinalStep,
    l = (0, o.default)(i),
    c = HSApp.Util.Url.getQueryStrings();
    return "fp"   == =  HSApp.Config.TENANT  &&  "true"   == =  c.hasAssetId  &&  (l.shift(), n = l.length),
    a.default.createElement("div", {

        className: "guide-header-container"
    }, a.default.createElement("div", {

    className: "guide-header-wrapper"
}, a.default.createElement("span", {

className: "guide-header"
}, ResourceManager.getString("plugin_guide_header_title")), l.map((function(e, i) {

return a.default.createElement("div", {

    className: "guide-header-steps"
}, a.default.createElement("div", {

className: "guide-header-steps-number ".concat(t   == =  e.key ? "guide-header-steps-number-selected" : "")
}, i + 1), t   == =  e.key  &&  a.default.createElement("p", {

className: "guide-header-steps-desc"
}, "".concat(ResourceManager.getString("plugin_guide_header_step_the")).concat(i + 1, "/").concat(n, " ").concat(e.title)), n - 1  ! ==   i  &&  a.default.createElement("p", {

className: "guide-header-steps-dot"
}, "-----"))
})), !s  &&  a.default.createElement("span", {

className: "exit-all",
onClick: function() {

    return r("skip")
}
}, ResourceManager.getString("plugin_guide_header_btn_skip_all")), s  &&  a.default.createElement("span", {

className: "exit-all finished",
onClick: function() {

    return r("finish")
}
}, ResourceManager.getString("plugin_guide_header_btn_finish"))))
}
}
