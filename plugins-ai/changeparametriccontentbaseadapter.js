/**
 * Module: ChangeParametricContentBaseAdapter
 * Original ID: 560175
 * Exports: ChangeParametricContentBaseAdapter
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeParametricContentBaseAdapter = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = n(635589),
l = n(518193),
s = n(969029);
t.ChangeParametricContentBaseAdapter = function(e) {

    var t,
    n,
    a = e[0],
    c = e[1],
    u = e[2],
    p = l.HSApp.App.getApp();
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
var d = l.HSApp.App.getApp().catalogManager.getProductBySeekIdSync(c.value, void 0);
n = "hardcover_params_backdrop_profile"   == =  u.sceneType  &&  d ? d.categories[0] : "e8892a3a-a2d6-3b2e-a6ea-f5bece99a74e",
t.query = {

    categoryId: n,
    seekId: c.value
},
t.sceneType = u.sceneType,
t.customizedTabs = u.customizedTabs;
break;
case "MATERIIAL":
n = "07acf354-2510-4b4a-a584-3b6b6bd6d72e",
(t = {

    notFilter: !0,
    sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material,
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
t.customizedTabs = u.customizedTabs;
break;
case s.EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE:
case s.EN_PROPERTY_PANEL_CONTENT_TYPE:
t = {

    notFilter: !0,
    sceneType: u.sceneType,
    parentModelId: u.parentModelId,
    eId: u.eId,
    getFrontCategoryId: u.getFrontCategoryId,
    query: {

        seekId: c.value
    },
customizedTabs: u.customizedTabs
},
u.categoryId  &&  (t.query.categoryId = u.categoryId)
}
var g,
f = {

    productSelectedHandler: (g = (0, i.default)(o.default.mark((function e(t, n) {

        var i, r;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                i = n.transManager, r = {

                    node: c,
                    newValue: t.seekId
                }, l.HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(t.seekId).then((function(e) {

                var t = i.createRequest(HSFPConstants.RequestType.EditParametricContentBase, [a, "onValueChange", r]);
                t.receive("onValueChange", r), i.commit(t);
                var n = p.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
                n  &&  n.refresh(void 0, {

                    refreshStatusBar: !1
                });
            var o = p.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
            o  &&  o.update()
        }));
    case 1:
    case "end":
    return e.stop()
}
}), e)
}))), function(e, t) {

return g.apply(this, arguments)
})
};
return "MATERIIAL"   == =  c.type ? [t,
    f,
    "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"] : [t,
    f]
}
}
