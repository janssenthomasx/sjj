/**
 * Module: module_677837
 * Original ID: 677837
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(8912)),
    u = a(n(681905)),
    p = a(n(353419)),
    d = a(n(969531));

    function g(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = ["report-2d-reason-texture-not-seamless",
    "report-2d-reason-texture-repeat",
    "report-2d-reason-texture-distort",
    "report-2d-reason-texture-blur",
    "report-2d-reason-material-render-bad",
    "report-2d-reason-others"],
h = ["report-3d-reason-face-break",
    "report-3d-reason-face-black",
    "report-3d-reason-direction-issue",
    "report-3d-reason-dimension-issue",
    "report-3d-reason-stick-issue",
    "report-3d-reason-default-height-issue",
    "report-3d-reason-render-displace",
    "report-3d-reason-render-material-bad",
    "report-3d-reason-others"],
y = function(e) {

    function t() {

        return (0, o.default)(this, t),
        g(this, t, [{

                name: "catalog popup plugin",
                description: "popup for catalog",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            $("#plugin-container").append('<div id="catalog_popup_panel_collection"></div>'), $("#catalog_popup_panel_collection").addClass("hide")
        }
}, {

key: "showReportPanel",
value: function(e, t, n, a) {

    var o = HSApp.App.getApp();
    if ("fp"   == =  HSApp.Config.TENANT) {

        $("#catalog_popup_panel_collection").removeClass("hide");
        var i = document.querySelector("#catalog_popup_panel_collection");
        ReactDOM.render(React.createElement(c.default, {

            problemList: t   == =  HSCatalog.ProductTypeEnum.Material ? m : h,
            feedbackObject: t   == =  HSCatalog.ProductTypeEnum.Material ? 30 : 40,
            seekId: e
        }), i)
} else {

o.pluginManager.getPlugin(HSFPConstants.PluginType.Feedback).showFeedbackEntry({

    module: t   == =  HSCatalog.ProductTypeEnum.Material ? "model.2d" : "model.3d",
    model: {

        id: e,
        type: t,
        name: n
    },
style: {

    type: "small"
},
productType: t,
tpzzModelNeedUpdate: a
})
}
}
}, {

key: "showModelApplyPanel",
value: function() {

    $("#catalog_popup_panel_collection").removeClass("hide");
    var e = document.querySelector("#catalog_popup_panel_collection");
    ReactDOM.render(React.createElement(u.default, null), e)
}
}, {

key: "showUploadPinhuaPopup",
value: function() {

    var e = document.querySelector(".popupcontainer");
    ReactDOM.render(React.createElement(p.default, null), e)
}
}, {

key: "showProductThumbnail",
value: function(e) {

    var t = document.querySelector(".popupcontainer"),
    n = React.createElement(d.default, {

        imgSrc: e.legendImg,
        onClose: function() {

            return ReactDOM.unmountComponentAtNode(t)
        }
});
ReactDOM.render(n, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.catalogpopup.Plugin", y)
}
