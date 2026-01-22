/**
 * Module: ReplaceNCPBackgroundWallUnitSelfMoldingAdapter
 * Original ID: 805360
 * Exports: ReplaceNCPBackgroundWallUnitSelfMoldingAdapter
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReplaceNCPBackgroundWallUnitSelfMoldingAdapter = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = n(635589),
l = n(518193),
s = n(815362),
c = n(160760);
t.ReplaceNCPBackgroundWallUnitSelfMoldingAdapter = function(e) {

    var t,
    n,
    a = e[0],
    d = e[1],
    u = e[2],
    p = u.metadata.seekId,
    g = u.moldingId.split("-")[1],
    f = l.HSApp.App.getApp(),
    h = f.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    switch (d) {

        case "profile":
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
},
n = u.metadata.categories[0],
t.query = {

    categoryId: n,
    seekId: p
},
t.sceneType = "hardcover_params_backdrop_profile",
t.customizedTabs = c.MenuBuilder.getInstance().getEnterpriseTabData(a);
break;
case "material":
n = "07acf354-2510-4b4a-a584-3b6b6bd6d72e",
(t = {

    notFilter: !0,
    customerCategories: [h.PanelId.UploadModel],
    sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material,
    mydata: {

        types: [r.HSCatalog.CategoryTypeEnum.SC_Cornice, r.HSCatalog.CategoryTypeEnum.SC_Baseboard, r.HSCatalog.CategoryTypeEnum.SC_Top_Rail, r.HSCatalog.CategoryTypeEnum.SC_Cornice_Material],
        modelSearchFilter: {

            sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material
        }
}
}).query = {

categoryId: n,
seekId: p
},
t.sceneType = "material",
t.customizedTabs = c.MenuBuilder.getInstance().getEnterpriseTabData(a)
}
var m,
y = {

    productSelectedHandler: (m = (0, i.default)(o.default.mark((function e(t, n) {

        var i, r, l, c, p, h, m, y, _, v, C, b, S, w, I, M;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = n.transManager, "profile"   == =  d ? (r = "onSelfMoldingReplaceProfile", l = u.parameters.materialData, c = t) : "material"   == =  d  &&  (r = "onSelfMoldingReplaceMaterial", l = HSCore.Material.Util.getMaterialData(t), c = u.metadata), r  &&  l  &&  c) {

                    e.next = 1;
                    break
                }
            return e.abrupt("return");
            case 1:
            if (p = c.attributes.find((function(e) {

                return "attr-attr-Offset"   == =  e.id
            })), h = p ? Number(p.free[0]) : 0, m = a.XSize, y = a.YSize, _ = a.ZSize, "left"   == =  g ? (v = new s.Line3d({

            x: -m / 2,
            y: -y / 2,
            z: _
        }, {

        x: -m / 2,
        y: -y / 2,
        z: 0
    }), C = new s.Coordinate3({

    x: -m / 2,
    y: -y / 2,
    z: _
}, {

x: 1,
y: 0,
z: 0
}, {

x: 0,
y: -1,
z: 0
})) : "right"   == =  g  &&  (v = new s.Line3d({

x: m / 2,
y: -y / 2,
z: 0
}, {

x: m / 2,
y: -y / 2,
z: _
}), C = new s.Coordinate3({

x: m / 2,
y: -y / 2,
z: _
}, {

x: -1,
y: 0,
z: 0
}, {

x: 0,
y: -1,
z: 0
})), v  &&  C) {

e.next = 2;
break
}
return e.abrupt("return");
case 2:
b = {

    coord: C,
    faceTag: "",
    flip: !1,
    flipX: !1,
    flipY: !1,
    offsetX: 0,
    offsetY: 0,
    path: [v],
    profileHeight: c.profileSizeY ? c.profileSizeY : .06,
    profileWidth: c.profileSizeX ? c.profileSizeX : .06,
    materialData: l,
    selfMoldingType: g,
    offset: h
}, S = {

moldingInfo: b,
moldingType: g,
meta: c
}, w = i.createRequest(HSFPConstants.RequestType.EditNCPBackgroundWallUnitSelfMolding, [a, r, S]), i.commit(w), (I = f.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools))  &&  I.refresh(void 0, {

refreshStatusBar: !1
}), (M = f.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar))  &&  M.update();
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e, t) {

return m.apply(this, arguments)
})
};
return "material"   == =  d ? [t,
    y,
    "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"] : [t,
    y]
}
}
