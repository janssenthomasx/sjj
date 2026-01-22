/**
 * Module: ChangeNCPBackgroundWallBaseAdapter
 * Original ID: 697917
 * Exports: ChangeNCPBackgroundWallBaseAdapter
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeNCPBackgroundWallBaseAdapter = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = n(635589),
l = n(518193),
s = n(160760);
t.ChangeNCPBackgroundWallBaseAdapter = function(e) {

    var t,
    n,
    a = e[0],
    c = e[1],
    u = e[2],
    p = l.HSApp.App.getApp(),
    d = p.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    switch (c.type) {

        case "PROFILE":
        t = {

            types: [r.HSCatalog.CategoryTypeEnum.SC_Cornice,
                r.HSCatalog.CategoryTypeEnum.SC_Baseboard,
                r.HSCatalog.CategoryTypeEnum.SC_Top_Rail],
            sceneType: l.HSApp.Catalog.DataConfig.SceneType.Cornice,
            mydata: {

                modelSearchFilter: {

                    sceneType: l.HSApp.Catalog.DataConfig.SceneType.Cornice
                }
        },
    customerCategories: []
};
var g = l.HSApp.App.getApp().catalogManager.getProductBySeekIdSync(c.value, void 0);
n = "hardcover_params_backdrop_profile"   == =  u.sceneType  &&  g ? g.categories[0] : "e8892a3a-a2d6-3b2e-a6ea-f5bece99a74e",
t.query = {

    categoryId: n,
    seekId: c.value
},
t.sceneType = u.sceneType,
t.customizedTabs = s.MenuBuilder.getInstance().getEnterpriseTabData(a);
break;
case "MATERIIAL":
n = "07acf354-2510-4b4a-a584-3b6b6bd6d72e",
(t = {

    notFilter: !0,
    customerCategories: [d.PanelId.UploadModel],
    sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material,
    customizedTabs: s.MenuBuilder.getInstance().getEnterpriseTabData(a),
    mydata: {

        types: [r.HSCatalog.CategoryTypeEnum.SC_Cornice, r.HSCatalog.CategoryTypeEnum.SC_Baseboard, r.HSCatalog.CategoryTypeEnum.SC_Top_Rail, r.HSCatalog.CategoryTypeEnum.SC_Cornice_Material],
        modelSearchFilter: {

            sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material
        }
}
}).query = {

categoryId: n,
seekId: c.value
},
t.sceneType = u.sceneType,
t.parentModelId = u.parentModelId,
t.eId = u.eId,
t.customizedTabs = s.MenuBuilder.getInstance().getEnterpriseTabData(a)
}
var f,
m = {

    productSelectedHandler: (f = (0, i.default)(o.default.mark((function e(t, n) {

        var i, r, l, s, u;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                i = n.transManager, r = {

                    node: c,
                    newValue: t.seekId
                }, (l = i.createRequest(HSFPConstants.RequestType.EditNCPBackgroundWallBase, [a, "onValueChange", r])).receive("onValueChange", r), i.commit(l), (s = p.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools))  &&  s.refresh(void 0, {

                refreshStatusBar: !1
            }), (u = p.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar))  &&  u.update();
        case 1:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e, t) {

return f.apply(this, arguments)
})
};
return "MATERIIAL"   == =  c.type ? [t,
    m,
    "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"] : [t,
    m]
}
}
