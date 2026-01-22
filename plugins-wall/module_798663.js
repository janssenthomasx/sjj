/**
 * Module: module_798663
 * Original ID: 798663
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeMoldingTextureAdapter = void 0;
var n = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
i = {
};
i[HSCore.Model.MoldingTypeEnum.Baseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard_material,
i[HSCore.Model.MoldingTypeEnum.WallBoardBaseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard_material,
i[HSCore.Model.MoldingTypeEnum.WallBoardWaistLine] = HSCatalog.CategoryTypeEnum.ext_baseboard_material;
var a = t.changeMoldingTextureAdapter = function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    n = e[0],
    a = e[1]  ||  HSCore.Model.MoldingTypeEnum.Baseboard,
    o = {

        types: i[a],
        customerCategories: [t.PanelId.UploadModel],
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    };
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var r = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
r[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE,
o.optionFilters = r
}
var l = {

    productSelectedHandler: function(e, t) {

        var i = [];
        Array.isArray(n) ? i = n : i.push(n);
        for (var o = 0; o < i.length; o++) {

            var r = i[o],
            l = t.transManager.createRequest(HSFPConstants.RequestType.ChangeMoldingTexture, [e, r, a]);
            t.transManager.commit(l, o > 0)
        }
    var s = HSApp.App.getApp(),
    c = s  &&  s.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
    c  &&  c.refresh(void 0, {

        refreshStatusBar: !1
    });
var u = s.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
u  &&  u.update()
}
};
return (Array.isArray(n) ? n : [n]).some((function(e) {

    if (!e) return !1;
    var t = e.getMolding(a);
    if (t  &&  t.length > 0) {

        var n = t[0].material;
        return o.seekId = n.seekId, !0
    }
return !1
})),
[o,
    l]
};
n.changeMoldingTextureAdapter = a
}
