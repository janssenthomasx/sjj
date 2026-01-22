/**
 * Module: module_877698
 * Original ID: 877698
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeMoldingTypeAdapter = void 0;
var i = n(635589),
a = {
};
a[i.HSCore.Model.MoldingTypeEnum.Baseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard,
a[i.HSCore.Model.MoldingTypeEnum.Cornice] = HSCatalog.CategoryTypeEnum.ext_cornice,
a[i.HSCore.Model.MoldingTypeEnum.Mitre] = ["sc_mitre"],
a[i.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard,
a[i.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine] = HSCatalog.CategoryTypeEnum.SC_Top_Rail;
t.changeMoldingTypeAdapter = function(e) {

    var t = e[0],
    n = e[2]  ||  i.HSCore.Model.MoldingTypeEnum.Baseboard,
    o = t instanceof i.HSCore.Model.Face ? t.getMolding(n) : e[3],
    r = {

        types: a[n],
        customerCategories: [],
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Cornice
            }
    }
};
if (o) {

    var l = o.metadata ? o.metadata.categories[0] : "";
    r.query = {

        categoryId: l,
        seekId: o.seekId
    }
}
var s = {

    productSelectedHandler: function(e, a) {

        var r,
        l = "",
        s = HSApp.App.getApp(),
        c = a.transManager,
        u = s.pluginManager.getPlugin(HSFPConstants.PluginType.WallMolding);
        (null  ! ==   (r = e.userFreeData)  &&  void 0  ! ==   r  &&  r.materialMeta ? HSApp.App.getApp().catalogManager.getProductBySeekId(e.userFreeData.materialMeta.seekId) : u.getDefaultMitreMaterial()).then((function(a) {

            var r = {

                profile: e,
                material: a
            };
        if (n   == =  i.HSCore.Model.MoldingTypeEnum.Mitre) l = c.createRequest(HSFPConstants.RequestType.AddMiterMolding, [r, o.relatedFaceIds]), c.commit(l);
        else {

            var u = s.selectionManager.selected(),
            d = t.getMolding(n);
            (null  ==  u ? void 0 : u[0]) instanceof i.HSCore.Model.Molding  &&  (d = [u[0]]);
            var p = c.startSession();
            d.forEach((function(e) {

                l = c.createRequest(HSFPConstants.RequestType.ChangeWallMoldingType, [r, t, e, n]);
                var a = c.commit(l);
                n   == =  i.HSCore.Model.MoldingTypeEnum.Baseboard  &&  (c.createRequest(HSFPConstants.RequestType.ChangeMoldingOffset, [a]).receive("changeOffset", e.offset), c.commit(l))
            })), p.commit()
    }
return !0
})).then((function() {

var e = null  ==  s ? void 0 : s.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
null  ==  e  ||  e.refresh(void 0, {

    refreshStatusBar: !1
});
var t = null  ==  s ? void 0 : s.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
null  ==  t  ||  t.update()
}))
}
};
return [r,
    s]
}
}
