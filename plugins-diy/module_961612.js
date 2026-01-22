/**
 * Module: module_961612
 * Original ID: 961612
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(485155)),
s = a(n(495260)),
c = a(n(966413)),
d = a(n(384316)),
u = a(n(651212)),
p = a(n(696702)),
g = a(n(555814)),
f = n(327377),
h = n(997385);
t.default = function() {

    return (0, r.default)((function e(t) {

        var n = this;
        (0, i.default)(this, e), this.getCorniceCategoriesIds = function() {

            return n.corniceCategories.map((function(e) {

                return e.id
            })).join(", ")
    }, this.entryData = [], this.pageData = [], this.catalogPlugin = t, this.appCatalogManager = HSApp.Catalog.Manager, this.treeIdEnum = HSApp.Catalog.DataConfig.TreeIdEnum, this.menuIdEnum = HSApp.Catalog.DataConfig.MenuIdEnum
}), [{

    key: "initCatalog",
    value: function() {

        var e = this;
        return this._init().then((function() {

            var t = HSApp.App.getApp().activeEnvironmentId;
            e.appCatalogManager.registerEnv(t)  ||  (e.appCatalogManager.setMenuData(e.entryData), e.appCatalogManager.registerPageMap(e.pageData));
            var n = document.querySelector(".catalogLibContainer");
            e.appCatalogManager.showCatalog(n), e.appCatalogManager.setCatalogPageShow(!1)
        }))
}
}, {

key: "_init",
value: function() {

    var e = this,
    t = this.catalogPlugin.BaseApiManager,
    n = [],
    a = t.getCategoryTree({

        treeId: HSApp.Config.DEFAULT_CATEGORY_TREE_ID
    });
if (!a) {

    var i = {

        treeId: HSApp.Config.DEFAULT_CATEGORY_TREE_ID
    };
a = t.getCategoryTree(i)
}
return a  &&  n.push(a), Promise.all(n).then((function(t) {

    var n = "ezhome"   == =  HSApp.Config.TENANT ? "fbc947a6-0b75-374f-a915-20c2bd0073d1" : "6975c960-17a8-492c-a283-4e46966dd611",
    a = [];
    e.corniceCategories = [], e._getCategoryPathById(n, t[0], a)  &&  (e.corniceCategories = (0, o.default)(a[a.length - 1].categories), e.corniceCategories.forEach((function(e) {

        e.fake_id = "plugin_ceiling_add_".concat(e.id)
    }))), "fp"   == =  HSApp.Config.TENANT ? e.corniceCategories = e.corniceCategories.filter((function(e) {

    return "95311609-2561-4880-8c84-d455797afa04"   == =  e.id  ||  "23b9e96d-bd96-403e-888c-04aaca9cf08d"   == =  e.id  ||  "b1ca3908-87eb-4fce-ae64-3db07f80f341"   == =  e.id
})) : e.corniceCategories = e.corniceCategories.filter((function(e) {

return "3c3b6443-82a7-3439-92d8-dc77f41a2644"  ! ==   e.id  &&  "5fa21405-9bc8-4bfc-ae78-b7c0a20233cc"  ! ==   e.id  &&  "dc590f05-41c4-3e04-ba99-2e5eb17a38e6"  ! ==   e.id
})), e.entryData = e.getEntryData(), e.pageData = e.getPageData()
})).catch((function(e) {
}))
}
}, {

key: "getEntryData",
value: function() {

    var e = {

        categoryTreeFilter: {

            include: [].concat((0, o.default)(HSCatalog.CategoryTypeEnum.ext_diy_material), [HSCatalog.CategoryTypeEnum.MyDIY]),
            exclude: HSCatalog.CategoryTypeEnum.MyTile
        },
    modelSearchFilter: {

        filterType: "material",
        excludeCategoryIdList: ["67b6c605-9789-4bf3-99df-daaa349c86e1"]
    },
merchantSearchFilter: {

    filterType: "material"
}
};
return [{

        icon: "hs_catalog_cebianlan_zujian",
        text: ResourceManager.getString("plugin_catalog_diy_component"),
        data: [{

                name: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_add_lines"),
                categories: this.corniceCategories,
                id: this.getCorniceCategoriesIds()
            }, {

            name: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_light_slot_strip"),
            id: "customized_feature_model_lightslot"
        }, {

        name: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_3d_text"),
        id: "customized_feature_model_3d_text"
    }, {

    name: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_pm_shape"),
    id: "plugin_cusomized_feature_modeling_catalog_pm_shape"
}],
id: "diy_component",
isSelected: !0
}, {

icon: "hs_catalog_cebianlan_jingpinku",
text: ResourceManager.getString("plugin_catalog_replace_premium_model_library"),
data: [],
params: {

    treeId: this.treeIdEnum.PremiumModelLibraryRoot
},
id: "customized_feature_model_material",
isSelected: !1
}, {

icon: "hs_catalog_cebianlan_jiucaizhiku",
text: ResourceManager.getString("plugin_catalog_replace_old_model_library"),
data: [],
params: {

    treeId: this.treeIdEnum.MaterialReplaceCategoryRoot
},
id: "customized_feature_model_old_material",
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
checkMenuStatus: function() {

    return !adskUser.isEnterprise  ||  adskUser.isEnterpriseMember
}
}, {

icon: "hs_catalog_cebianlan_wode1",
text: ResourceManager.getString("new_catalog_mycategory_name"),
data: [{

        id: this.menuIdEnum.myModelLibrary,
        name: ""
    }],
disableCategoryPanel: !0,
params: {

    treeId: this.treeIdEnum.MyCategoryRoot
},
filters: e,
isSelected: !1,
id: this.menuIdEnum.myModelLibrary
}]
}
}, {

key: "getPageData",
value: function() {

    var e = this.getLightSlotPageData(),
    t = this.get3DTextPageData(),
    n = this.getPMShapePageData(),
    a = new Map;
    return a.set("customized_feature_model_lightslot", React.createElement(l.default, {

        pageData: e
    })), a.set("customized_feature_model_3d_text", React.createElement(l.default, {

    pageData: t
})), a.set("plugin_cusomized_feature_modeling_catalog_pm_shape", React.createElement(l.default, {

pageData: n
})), a
}
}, {

key: "getLightSlotPageData",
value: function() {

    return [{

            type: ResourceManager.getString("plugin_ceiling_add_light_slot_light_band"),
            isSettingVisible: !1,
            values: [{

                    label: ResourceManager.getString("plugin_ceiling_add_light_slot"),
                    icon: s.default,
                    iconHover: s.default,
                    type: "ceiling-imagebutton",
                    largeViewImg: s.default,
                    onMouseDown: function() {

                        f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_ADD_LIGHT_SLOT)
                    }
            }, {

            label: ResourceManager.getString("plugin_ceiling_add_light_band"),
            icon: c.default,
            iconHover: c.default,
            type: "ceiling-imagebutton",
            largeViewImg: c.default,
            onMouseDown: function() {

                f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_ADD_LIGHT_BAND)
            }
    }]
}]
}
}, {

key: "get3DTextPageData",
value: function() {

    return [{

            type: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_3d_text"),
            isSettingVisible: !1,
            values: [{

                    label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_3d_text"),
                    icon: d.default,
                    iconHover: d.default,
                    type: "ceiling-imagebutton",
                    largeViewImg: d.default,
                    onMouseDown: function() {

                        f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_CREATE_TEXT)
                    }
            }]
}]
}
}, {

key: "getPMShapePageData",
value: function() {

    return [{

            type: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_pm_shape"),
            isSettingVisible: !1,
            values: [{

                    label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_cone_shape"),
                    icon: u.default,
                    iconHover: u.default,
                    type: "ceiling-imagebutton",
                    largeViewImg: u.default,
                    onMouseDown: function() {

                        f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_CREATE_PM_SHAPE, "cone")
                    }
            }, {

            label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_sphere_shape"),
            icon: p.default,
            iconHover: p.default,
            type: "ceiling-imagebutton",
            largeViewImg: p.default,
            onMouseDown: function() {

                f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_CREATE_PM_SHAPE, "sphere")
            }
    }, {

    label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_torus_shape"),
    icon: g.default,
    iconHover: g.default,
    type: "ceiling-imagebutton",
    largeViewImg: g.default,
    onMouseDown: function() {

        f.MessageHandler.instance().sendCmd(h.DiyCmdIds.CMD_CREATE_PM_SHAPE, "torus")
    }
}]
}]
}
}, {

key: "_getCategoryPathById",
value: function(e, t, n) {

    if (!e) return !1;
    for (var a = t.length, o = 0; o < a; o++) {

        var i = t[o];
        if (i  &&  i.id   == =  e) return n.push(i), !0;
        if (i  &&  i.categories  &&  i.categories.length > 0) {

            if (n.push(i), this._getCategoryPathById(e, i.categories, n)) return !0;
            n.pop(i)
        }
}
return !1
}
}])
}()
}
