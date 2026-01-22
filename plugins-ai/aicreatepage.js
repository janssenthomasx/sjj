/**
 * Module: AICreatePage
 * Original ID: 379575
 * Exports: AICreatePage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AICreatePage = void 0;
var o = a(n(416996)),
i = n(304883),
r = n(518193),
l = a(n(189947)),
s = n(500992),
c = n(307525);
n(475251);
t.AICreatePage = function(e) {

    var t,
    n = e.closePanel,
    a = e.config,
    u = (0, i.useState)(!1),
    p = (0, o.default)(u, 2),
    d = p[0],
    g = p[1],
    f = (0, i.useState)(!1),
    m = (0, o.default)(f, 2),
    h = m[0],
    y = m[1],
    v = (0, i.useState)(!1),
    C = (0, o.default)(v, 2),
    _ = C[0],
    S = C[1],
    b = function() {

        var e;
        null   == =  (e = w.current)  ||  void 0   == =  e  ||  null   == =  (e = e.contentWindow)  ||  void 0   == =  e  ||  e.postMessage({

            eType: "stopPolling"
        }, "*")
},
M = function() {

    R.current = setTimeout((function() {

        y(!0), S(!1), b()
    }), 5e3)
},
P = function(e) {

    S(!0),
    g(!0);
    var t = new r.HSApp.Util.Storage(HSFPConstants.PluginType.Catalog);
    if (!0  ! ==   t.get("create_ai_modeler_tip")) {

        var n = ResourceManager.getString("close_ai_page_tips").replace("{
            page
        }", e);
    LiveHint.show("".concat(n, " <span class='action'>").concat(ResourceManager.getString("update_design_not_remind"), "</span>"), 3e3, (function() {

        t.set("create_ai_modeler_tip", "true")
    }), {

    canclose: !0
})
}
},
x = function(e) {

    if (e.data) {

        var t = e.data,
        n = t.eType,
        a = t.eData;
        switch (n) {

            case "showAIMarket":
            ! function(e) {

                var t = r.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
                t  &&  t.showMarketModal(e.marketType, e.sceneType  ||  "ai_modeler", {

                    onClose: function() {

                        var e;
                        null   == =  (e = w.current)  ||  void 0   == =  e  ||  null   == =  (e = e.contentWindow)  ||  void 0   == =  e  ||  e.postMessage({

                            eType: "closeMarket"
                        }, "*")
                }
        })
}(a);
break;
case "openAIAlbum":
M();
break;
case "aigcIdentifyFail":
S(!1);
break;
case "generateAI":
P("ai_moodboard"   == =  a.sceneType ? "AI Moodboard" : "AI Modeler")
}
}
},
w = (0, i.useRef)(null),
T = (0, i.useState)(!0),
H = (0, o.default)(T, 2),
k = H[0],
E = H[1];
(0, i.useEffect)((function() {

    return window.addEventListener("message", x, !1),
    function() {

        window.removeEventListener("message", x, !1)
    }
}), [d]);
var R = (0, i.useRef)(null);
(0, i.useEffect)((function() {

    return w.current  &&  (w.current.onload = function() {

        E(!1)
    }),
function() {

    R.current  &&  clearTimeout(R.current)
}
}), []);
var A = r.HSApp.Catalog.BaseApiManager.getInstance(),
I = (0, i.useRef)(null),
z = null   == =  (t = adskUser.checkBenefit("whiteLabel", "hideNewTutorial"))  ||  void 0   == =  t ? void 0 : t.useful,
O = a.contentComponent;
return React.createElement(React.Fragment, null, React.createElement("div", {

    className: "ai-create-page",
    ref: I
}, React.createElement("div", {

className: "ai-create-page-header"
}, React.createElement("div", {

className: "ai-top"
}, React.createElement("div", {

className: "ai-logo"
}, React.createElement(s.IconfontView, {

showType: a.logoIcon,
customStyle: {

    fontSize: "120px"
}
})), React.createElement("div", {

className: "ai-icons"
}, React.createElement("div", {

className: "ai-icon",
onClick: function() {

    g(!0), r.HSApp.Util.EventTrack.instance().track(r.HSApp.Util.EventGroupEnum.Catalog, a.listEvent)
}
}, React.createElement(s.Tooltip, {

title: ResourceManager.getString(a.listTitle),
placement: "top",
color: "dark"
}, React.createElement("div", null, React.createElement(l.default.IconfontRadiusView, {

showType: "hs_xian_liebiao",
customStyle: {

    fontSize: "20px",
    color: "white"
},
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "rgba(0, 0, 0, 0.2)"
}
})))), React.createElement("div", {

className: "ai-icon",
onClick: n
}, React.createElement(l.default.IconfontRadiusView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px",
    color: "white"
},
background: {

    width: "30px",
    height: "30px",
    borderRadius: "30px",
    background: "rgba(0, 0, 0, 0.2)"
}
})))), !z  &&  React.createElement("div", {

className: "ai-tutorial",
onClick: function() {

    window.open(a.tutorialUrl, "_blank"), r.HSApp.Util.EventTrack.instance().track(r.HSApp.Util.EventGroupEnum.Catalog, a.tutorialEvent)
}
}, ResourceManager.getString("page_header_3D_video_course_tip"))), O ? React.createElement(O, {

handleOpenAIAlbum: M,
startGenerateCallback: function() {

    return P("AI Texturer")
}
}) : React.createElement(React.Fragment, null, k  &&  React.createElement(l.default.Loading, null), React.createElement("iframe", {

ref: w,
style: {

    width: "100%",
    height: "calc(100% - 80px)",
    marginTop: "-15px"
},
src: "https://".concat(r.HSApp.Config.EZHOME_HOST).concat(a.iframeUrl)
}))), React.createElement("div", {

style: {

    display: d ? "block" : "none"
}
}, React.createElement(c.MyAiPageDraggable, {

pageId: a.pageId,
pageRef: I,
isGenerating: _,
setIsGenerating: S,
closePanel: function() {

    return g(!1)
},
isRefreshModeler: h,
setRefreshModeler: y,
searchModel: adskUser.enterpriseId ? function(e) {

    return A.dataManager.enterpriseProductsSearch(e)
} : void 0,
stopPolling: b,
noResultHint: ResourceManager.getString("inspiration_image_search_no_result")
})))
}
}
