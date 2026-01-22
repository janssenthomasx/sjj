/**
 * Module: module_911026
 * Original ID: 911026
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeParameticStairMaterialAdapter = void 0;
var a = n(635589),
r = n(731930);
t.changeParameticStairMaterialAdapter = function(e) {

    var t = Array.isArray(e[0]) ? e[0] : [e[0]],
    n = {

        notFilter: !0,
        customerCategories: [HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).PanelId.UploadModel],
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
};
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var o = [{

            categoryType: a.HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
o[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE,
n.optionFilters = o
}
var i = t[0].parameters;
if (i) {

    var s = i.materialData;
    if (s) {

        n.query = {

            categoryId: "07acf354-2510-4b4a-a584-3b6b6bd6d72e",
            seekId: s.seekId
        }
}
}
return [n,
    {

        productSelectedHandler: function(t, n) {

            if (t) {

                if (e[1].part) {

                    var a = e[0].getFaceIdsByPartType(e[1].part);
                    (0, r.replaceMaterial)(e[0], a, t)
                }
            n.app.signalPropertyBarRefresh.dispatch()
        }
}
},
"20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"]
}
}
