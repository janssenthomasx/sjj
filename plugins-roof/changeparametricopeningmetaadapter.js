/**
 * Module: ChangeParametricOpeningMetaAdapter
 * Original ID: 249287
 * Exports: ChangeParametricOpeningMetaAdapter
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeParametricOpeningMetaAdapter = void 0;
var a = n(635589),
r = n(518193),
o = n(900079),
i = n(500992),
s = n(160760);
t.ChangeParametricOpeningMetaAdapter = function(e) {

    var t,
    n,
    l,
    u = e[0],
    c = e[1],
    d = r.HSApp.App.getApp(),
    p = d.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    f = void 0,
    g = u.metaInfo.subpartMetaDates.find((function(e) {

        return e.seekId   == =  c.value
    }));
g  ||  (g = u.metaInfo.dependentMetaDates.find((function(e) {

    return e.seekId   == =  c.value
})));
var h = u.metadata,
v = h.isFromEnterprise,
m = "hardcover_params_backdrop_product";
switch (c.type) {

    case "WIN_SUB_PART":
    case "CONTENT_PART":
    m = v ? "hardcover_params_backdrop_inner" : "",
    l = {

        customerCategories: [],
        isGetFilteredCategory: !0,
        query: {

            seekId: null   == =  (t = g)  ||  void 0   == =  t ? void 0 : t.seekId,
            categoryId: null   == =  (n = g)  ||  void 0   == =  n ? void 0 : n.categories[0]
        },
    customizedTabs: s.MenuBuilder.getInstance().getEnterpriseTabData(u),
    sceneType: m,
    replaceScene: "general"
};
break;
case "PROFILE":
m = v ? "hardcover_params_backdrop_profile" : "",
l = {

    types: a.HSCatalog.CategoryTypeEnum.ext_opening_pocket,
    customerCategories: [],
    query: {

        seekId: c.value
    },
customizedTabs: s.MenuBuilder.getInstance().getEnterpriseTabData(u),
sceneType: m
};
break;
case "MATERIIAL":
m = "material",
f = "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd",
l = {

    notFilter: !0,
    customerCategories: [p.PanelId.UploadModel],
    sceneType: v ? r.HSApp.Catalog.DataConfig.SceneType.Material : "",
    customizedTabs: s.MenuBuilder.getInstance().getEnterpriseTabData(u),
    mydata: {

        types: [a.HSCatalog.CategoryTypeEnum.SC_Cornice,
            a.HSCatalog.CategoryTypeEnum.SC_Baseboard,
            a.HSCatalog.CategoryTypeEnum.SC_Top_Rail,
            a.HSCatalog.CategoryTypeEnum.SC_Cornice_Material],
        modelSearchFilter: {

            sceneType: r.HSApp.Catalog.DataConfig.SceneType.Material
        }
}
}
}
var y = r.HSApp.App.getApp().catalogManager.getProductBySeekIdSync(c.value, void 0),
S = null  ==  c ? void 0 : c.limitType;
v  &&  (Object.assign(l, {

    customizedTabs: s.MenuBuilder.getInstance().getEnterpriseTabData(u)
}), m  &&  Object.assign(l, {

sceneType: m
}), !S  ||  "INTERVAL"  ! ==   S  &&  "OPTIONS"  ! ==   S ? Object.assign(l, {

categoryIds: [h.categories[0]],
query: {

    categoryId: y.categories[0]
}
}) : Object.assign(l, {

parentModelId: h.aliModelId,
eId: c.eId
}));
var b = {

    productSelectedHandler: function(e, t) {

        var n,
        r = t.transManager,
        s = e;
        if ("WIN_SUB_PART"   == =  c.type) {

            if (!e.data) return;
            s = e.data,
            n = {

                node: c,
                newValue: s.seekId
            },
        u.metaInfo.subpartMetaDates.push(s),
        u.metaInfo.subpartInfos.set(s.seekId, e.depMates);
        var l = u.metaInfo.subpartMetaDates.find((function(e) {

            return e.seekId   == =  c.value
        }));
    if (l  &&  s) {

        var p = a.HSCore.Model.ParametricOpening.getWindowType(l),
        f = a.HSCore.Model.ParametricOpening.getWindowType(s);
        if (!_.isEqual(p, f)) {

            var g = ResourceManager.getString("plugin_parametricopening_replace_type_differance");
            return void LiveHint.show(g, 5e3, void 0, {

                status: "warning"
            })
    }
}
} else n = {

node: c,
newValue: s.seekId
},
u.metaInfo.dependentMetaDates.push(s);
var h = r.createRequest(HSFPConstants.RequestType.EditParametricOpening, [u, "changeend", n]);
if (h.receive("changeend", n), r.commit(h), h.result  &&  c.type   == =  o.IPropertybarUIComponentType.WIN_SUB_PART  ||  c.type   == =  o.IPropertybarUIComponentType.MATERIIAL) {

    var v = ResourceManager.getString("successfully_replace");
    i.Message.success(v, {

        duration: 4e3
    })
}
var m = d.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
m  &&  m.refresh(void 0, {

    refreshStatusBar: !1
});
var y = d.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
y  &&  y.update()
}
};
return f ? [l,
    b,
    f] : [l,
    b]
}
}
