/**
 * Module: module_81182
 * Original ID: 81182
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeNCustomizedMoldingTypeAdapter = void 0;
var i = n(635589),
a = n(223720);
t.changeNCustomizedMoldingTypeAdapter = function(e) {

    var t = Array.isArray(e[0]) ? e[0] : [e[0]],
    n = t[0].parameters,
    o = {

        types: t[0].contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.Mitre) ? ["sc_mitre"] : [i.HSCatalog.CategoryTypeEnum.SC_Cornice,
            i.HSCatalog.CategoryTypeEnum.SC_Baseboard,
            i.HSCatalog.CategoryTypeEnum.SC_Top_Rail],
        sceneType: HSApp.Catalog.DataConfig.SceneType.Cornice,
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Cornice
            }
    },
customerCategories: []
};
o.query = {

    categoryId: "e8892a3a-a2d6-3b2e-a6ea-f5bece99a74e",
    seekId: null  ==  n ? void 0 : n.seekId
};
var r = {

    productSelectedHandler: function(e, n) {

        if (e  &&  e.profile) {

            var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallMolding);
            (e.userFreeData  &&  e.userFreeData.materialMeta ? HSApp.App.getApp().catalogManager.getProductBySeekId(e.userFreeData.materialMeta.seekId) : o.getDefaultCorniceMaterial()).then((function(o) {

                var r = i.HSCore.Material.MaterialData.create(o),
                l = n.transManager,
                s = t[0].path,
                c = t[0].getUniqueParent(),
                u = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(s, c),
                d = t[0].parameters,
                p = new a.ContentType(d.contentType).isTypeOf(i.HSCatalog.ContentTypeEnum.Cornice),
                g = e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.Cornice),
                h = 2   == =  u ? (p ? ((null  ==  d ? void 0 : d.offsetX)  ||  0) - ((null  ==  d ? void 0 : d.profileHeight)  ||  0) : (null  ==  d ? void 0 : d.offsetX)  ||  0) + (g ? e.profileSizeY : 0) : null  ==  d ? void 0 : d.offsetX,
                f = {

                    seekId: e.seekId,
                    profile: e.profileHigh  ||  e.profile,
                    profileHeight: e.profileSizeY,
                    profileWidth: e.profileSizeX,
                    materialData: r,
                    texture: "",
                    normalTexture: e.normalTexture,
                    normalTextureHigh: e.normalTextureHigh,
                    iconSmall: e.iconSmallURI,
                    contentType: e.contentType.getTypeString(),
                    offsetX: h
                },
            m = l.createRequest(HSFPConstants.RequestType.ChangeNCustomizedMoldingType, [t, f]);
            l.commit(m), n.app.signalPropertyBarRefresh.dispatch()
        }))
}
}
};
return [o,
    r]
}
}
