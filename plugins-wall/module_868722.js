/**
 * Module: module_868722
 * Original ID: 868722
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.changeMoldingTypeAdapter = void 0;
var n = HSApp.Util.Core.define("hsw.plugin.walldecoration.cmd"),
i = {
};
i[HSCore.Model.MoldingTypeEnum.Baseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard,
i[HSCore.Model.MoldingTypeEnum.Cornice] = HSCatalog.CategoryTypeEnum.ext_cornice,
i[HSCore.Model.MoldingTypeEnum.WallBoardBaseboard] = HSCatalog.CategoryTypeEnum.ext_baseboard,
i[HSCore.Model.MoldingTypeEnum.WallBoardWaistLine] = HSCatalog.CategoryTypeEnum.SC_Top_Rail;
var a = t.changeMoldingTypeAdapter = function(e) {

    var t = e[0],
    n = e[1]  ||  HSCore.Model.MoldingTypeEnum.Baseboard,
    a = {

        types: i[n],
        customerCategories: []
    },
o = {

    productSelectedHandler: function(e, i) {

        var a = [];
        Array.isArray(t) ? a = t : a.push(t);
        for (var o = 0; o < a.length; o++) {

            var r = a[o],
            l = i.transManager.createRequest(HSFPConstants.RequestType.ChangeMoldingType, [e, r, n]);
            i.transManager.commit(l, o > 0)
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
return (Array.isArray(t) ? t : [t]).some((function(e) {

    if (!e) return !1;
    var t = e.getMolding(n);
    return !!t  &&  (a.seekId = t.seekId, !0)
})),
[a,
    o]
};
n.changeMoldingTypeAdapter = a
}
