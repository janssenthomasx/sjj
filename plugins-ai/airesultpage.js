/**
 * Module: AIResultPage
 * Original ID: 323348
 * Exports: AIResultPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AIResultPage = void 0;
var o = a(n(797560)),
i = a(n(416996)),
r = n(304883),
l = n(518193),
s = a(n(189947)),
c = n(644971),
u = n(122546),
p = n(545010);
n(781770);
t.AIResultPage = function(e) {

    var t,
    n = e.entryText,
    a = e.title,
    d = e.catalogData,
    g = e.subPageId,
    f = e.refreshNum,
    m = (0, r.useState)("mainPage"),
    h = (0, i.default)(m, 2),
    y = h[0],
    v = h[1],
    C = (0, r.useState)(!1),
    _ = (0, i.default)(C, 2),
    S = _[0],
    b = _[1],
    M = l.HSApp.Catalog.DataConfig.CustomAttributeIdEnum,
    P = M.aiModeler,
    x = M.aiMoodboard,
    w = M.aiMaterial,
    T = function() {

        v("mainPage")
    };
(0, r.useEffect)((function() {

    g  &&  (v(g), b(!0))
}), [f]);
var H = function() {

    var e = l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    t = (0, o.default)((0, o.default)((0, o.default)({
    }, P, c.AIPagePanelId.AiModeler), x, c.AIPagePanelId.AiMoodboard), w, c.AIPagePanelId.AiMaterial);
e  &&  e.openPagePanel(t[y])
};
return React.createElement(React.Fragment, null, "mainPage"   == =  y  &&  React.createElement("div", {

    className: "ai-result-page"
}, React.createElement(s.default.PageTitle, {

mainTitle: n,
secondTitle: a
}), React.createElement("div", {

className: "category-items"
}, null  ==  d  ||  null   == =  (t = d.categories)  ||  void 0   == =  t ? void 0 : t.map((function(e) {

return React.createElement("div", {

    className: "category-item",
    onClick: function() {

        return function(e) {

            var t = l.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SparkPicImage);
            e.categoryTypes.includes(P) ? v(P) : e.categoryTypes.includes(x) ? v(x) : e.categoryTypes.includes("aistyler") ? t.openImageList() : e.categoryTypes.includes(w)  &&  v(w), l.HSApp.Util.EventTrack.instance().track(l.HSApp.Util.EventGroupEnum.Catalog, "ai_result_event", {

                category: e.name
            })
    }(e)
}
}, React.createElement("img", {

className: "category-image",
src: e.thumbnail
}), React.createElement("label", {

className: "text"
}, e.name))
})))), y   == =  P  &&  React.createElement(u.MyAiModelerPage, {

isRefreshModeler: S,
setRefreshModeler: b,
showBack: !0,
backClick: T,
noResultHint: ResourceManager.getString("ai_modeler_empty_result").replace("{
    ai
}", "AI Modeler"),
noResultHintAction: H,
categoryId: "4f0facde-9e79-4df4-9c0c-e337de5bd69f"
}), y   == =  x  &&  React.createElement(p.MyAiMoodboardPage, {

isRefreshModeler: S,
setRefreshModeler: b,
showBack: !0,
backClick: T
}), y   == =  w  &&  React.createElement(u.MyAiModelerPage, {

isRefreshModeler: S,
setRefreshModeler: b,
showBack: !0,
backClick: T,
noResultHint: ResourceManager.getString("ai_modeler_empty_result").replace("{
    ai
}", "AI Texturer"),
noResultHintAction: H,
categoryId: "1ce13832-a2b0-4461-a88e-7c740753cd23"
}))
}
}
