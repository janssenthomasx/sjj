/**
 * Module: ApplyNCustomizedModelMoldingMaterialAdapter
 * Original ID: 565549
 * Exports: ApplyNCustomizedModelMoldingMaterialAdapter
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyNCustomizedModelMoldingMaterialAdapter = void 0;
var i = n(635589);
t.ApplyNCustomizedModelMoldingMaterialAdapter = function(e) {

    var t = Array.isArray(e[0]) ? e[0] : [e[0]],
    n = {

        notFilter: !0,
        customerCategories: [HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).PanelId.UploadModel],
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            types: [i.HSCatalog.CategoryTypeEnum.SC_Cornice,
                i.HSCatalog.CategoryTypeEnum.SC_Baseboard,
                i.HSCatalog.CategoryTypeEnum.SC_Top_Rail,
                i.HSCatalog.CategoryTypeEnum.SC_Cornice_Material],
            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
};
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var a = [{

            categoryType: i.HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
a[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE,
n.optionFilters = a
}
var o = t[0].parameters;
if (o) {

    var r = o.materialData;
    if (r) {

        n.query = {

            categoryId: "07acf354-2510-4b4a-a584-3b6b6bd6d72e",
            seekId: r.seekId
        }
}
}
return [n,
    {

        productSelectedHandler: function(e, n) {

            if (e) {

                var i = n.transManager,
                a = i.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, [t, e]);
                i.commit(a),
                n.app.signalPropertyBarRefresh.dispatch()
            }
    }
},
"20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"]
}
}
