/**
 * Module: ContentMaterialReplaceCatalog
 * Original ID: 413157
 * Exports: ContentMaterialReplaceCatalog
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentMaterialReplaceCatalog = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = n(518193),
s = n(323348);
t.ContentMaterialReplaceCatalog = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.appCatalogManager = void 0, this.menuData = void 0, this.rootContainer = void 0, this.menuIdEnum = l.HSApp.Catalog.DataConfig.MenuIdEnum, this.treeIdEnum = l.HSApp.Catalog.DataConfig.TreeIdEnum, this.appCatalogManager = l.HSApp.Catalog.Manager, this.rootContainer = document.querySelector(".catalogLibContainer")
    }), [{

        key: "init",
        value: function() {

            this.appCatalogManager.registerEnv(l.HSApp.App.getApp().activeEnvironmentId);
            var e = this.getPageMap();
            this.appCatalogManager.registerPageMap(e), this.buildMenuData(), this.appCatalogManager.setMenuData(this.menuData), this.appCatalogManager.showCatalog(this.rootContainer)
        }
}, {

key: "buildMenuData",
value: function() {

    var e = this.buildFilters(),
    t = e.filter,
    n = e.myFilter;
    this.menuData = [{

            icon: "hs_catalog_cebianlan_jingpinku",
            text: ResourceManager.getString("plugin_catalog_replace_premium_model_library"),
            data: [],
            id: this.menuIdEnum.premiumModelLibrary,
            params: {

                treeId: this.treeIdEnum.PremiumModelLibraryRoot
            },
        filters: t,
        isSelected: !0
    }, {

    icon: "hs_catalog_cebianlan_jiucaizhiku",
    text: ResourceManager.getString("plugin_catalog_replace_old_model_library"),
    data: [],
    id: this.menuIdEnum.MaterialReplaceCategoryRoot,
    params: {

        treeId: this.treeIdEnum.MaterialReplaceCategoryRoot
    },
filters: t,
isSelected: !1
}, {

icon: "hs_catalog_cebianlan_qiyesucai",
text: ResourceManager.getString("catalog_enterprise_model_library"),
data: [{

        id: this.menuIdEnum.enterpriseModelLibrary,
        name: ""
    }],
id: this.menuIdEnum.enterpriseModelLibrary,
isSelected: !1,
filters: {

    sceneType: l.HSApp.Catalog.DataConfig.SceneType.Material
},
disable: !adskUser.isEnterprise  ||  adskUser.hideTeamModelLibrary
}, {

icon: "hs_catalog_cebianlan_wode1",
text: ResourceManager.getString("catalog_my"),
data: [{

        id: this.menuIdEnum.myModelLibrary
    }],
disableCategoryPanel: !0,
params: {

    treeId: this.treeIdEnum.MyCategoryRoot
},
filters: n,
id: this.menuIdEnum.myModelLibrary,
isSelected: !1
}]
}
}, {

key: "getPageMap",
value: function() {

    var e = new Map;
    return "fp"   == =  l.HSApp.Config.TENANT  &&  e.set("airesult", React.createElement(s.AIResultPage, null)), e
}
}, {

key: "buildFilters",
value: function() {

    return {

        filter: {

            exclude: r.HSCatalog.CategoryTypeEnum.ext_mixpaint_material_exclude
        },
    myFilter: {

        categoryTreeFilter: {

            include: r.HSCatalog.CategoryTypeEnum.ext_diy_material,
            exclude: r.HSCatalog.CategoryTypeEnum.MyTile
        },
    modelSearchFilter: {

        filterType: "material",
        excludeCategoryIdList: ["67b6c605-9789-4bf3-99df-daaa349c86e1"]
    },
merchantSearchFilter: {

    filterType: "material"
}
}
}
}
}])
}()
}
