/**
 * Module: module_613331
 * Original ID: 613331
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeMoldingTextureAdapter = void 0;
var i = n(635589),
a = {
};
a[i.HSCore.Model.MoldingTypeEnum.Baseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard_material,
a[i.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard_material,
a[i.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine] = HSCatalog.CategoryTypeEnum.ext_baseboard_material;
t.changeMoldingTextureAdapter = function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    n = e[0],
    a = e[1],
    o = e[2]  ||  i.HSCore.Model.MoldingTypeEnum.Baseboard,
    r = {

        notFilter: !0,
        customerCategories: [t.PanelId.UploadModel],
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    };
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var l = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
l[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE,
r.optionFilters = l
}
var s = e[3] ? [e[3]] : n instanceof i.HSCore.Model.Face ? n.getMolding(o) : [],
c = s[0];
if (null  !=  c  &&  c.material) {

    var u,
    d = (null   == =  (u = c.material.metadata)  ||  void 0   == =  u  ||  null   == =  (u = u.categories)  ||  void 0   == =  u ? void 0 : u[0])  ||  "";
    r.query = {

        categoryId: d,
        seekId: c.material.seekId
    }
}
var p = {

    productSelectedHandler: function(e, t) {

        var i = t.transManager.startSession();
        s.forEach((function(i) {

            var r = t.transManager.createRequest(HSFPConstants.RequestType.ChangeFaceMoldingTexture, [e, n, a, o, i]);
            t.transManager.commit(r)
        })),
    i.commit();
    var r = HSApp.App.getApp(),
    l = null  ==  r ? void 0 : r.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
    null  ==  l  ||  l.refresh(void 0, {

        refreshStatusBar: !1
    });
var c = null  ==  r ? void 0 : r.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
null  ==  c  ||  c.update()
}
};
return [r,
    p,
    "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"]
}
}
