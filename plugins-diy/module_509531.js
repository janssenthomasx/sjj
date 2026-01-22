/**
 * Module: module_509531
 * Original ID: 509531
 */

() => {

    ! function(e) {

        HSApp.Util.Core.define(e);
        var t = HSApp.Util.Core.define(e + ".MetaProcess");
        t.availableFeatureWallIndex = 1,
        t.availablePlatformIndex = 1,
        t.availableFixedFurnitureIndex = 1,
        t.availableCeilingIndex = 1,
        t.availableFloorIndex = 1,
        t.availableFurnitureIndex = 1,
        t.availablePersonalizedModelIndex = 1;
        var n = [HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
            HSCatalog.ContentTypeEnum.CustomizedPlatform,
            HSCatalog.ContentTypeEnum.CustomizedFixedFurniture,
            HSCatalog.ContentTypeEnum.CustomizedCeiling,
            HSCatalog.ContentTypeEnum.CustomizedFloor,
            HSCatalog.ContentTypeEnum.CustomizedFurniture,
            HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel,
            HSCatalog.ContentTypeEnum.SmartCustomizedCeiling,
            HSCatalog.ContentTypeEnum.Flue,
            HSCatalog.ContentTypeEnum.Riser,
            HSCatalog.ContentTypeEnum.Beam,
            HSCatalog.ContentTypeEnum.SewerPipeRound,
            HSCatalog.ContentTypeEnum.SewerPipeSquare,
            HSCatalog.ContentTypeEnum.ColumnDiyRound,
            HSCatalog.ContentTypeEnum.ColumnDiySquare,
            HSCatalog.ContentTypeEnum.CustomizedBackgroundModel,
            HSCatalog.ContentTypeEnum.CustomizedWainscot,
            HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel];
        t.process = function(e, a) {

            var o = -1,
            i = "";
            if (!e.contentType.isTypeOf(n)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel)) return e;
            e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall) ? (i = ResourceManager.getString("plugin_catalog_diyfeaturewalls_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availableFeatureWallIndex  &&  (t.availableFeatureWallIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPlatform) ? (i = ResourceManager.getString("plugin_catalog_diyplatforms_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availablePlatformIndex  &&  (t.availablePlatformIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture) ? (i = ResourceManager.getString("plugin_catalog_diyfixedfurnitures_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availableFixedFurnitureIndex  &&  (t.availableFixedFurnitureIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling) ? (i = ResourceManager.getString("plugin_catalog_diyceilings_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availableCeilingIndex  &&  (t.availableCeilingIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor) ? (i = ResourceManager.getString("plugin_catalog_diyfloors_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availableFloorIndex  &&  (t.availableFloorIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFurniture) ? (i = ResourceManager.getString("plugin_catalog_diyfurnitures_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availableFurnitureIndex  &&  (t.availableFurnitureIndex = o + 1)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  &&  (i = ResourceManager.getString("plugin_catalog_diypersonalizedmodels_mycustome"), e.name.includes(i)  &&  (o = parseInt(e.name.substr(e.name.indexOf(i) + i.length))), o  >=  t.availablePersonalizedModelIndex  &&  (t.availablePersonalizedModelIndex = o + 1));
            var r = e.userFreeData;
            delete e.userFreeData;
            var l = HSCatalog.Util.getAttribute(a, "CustomizedProductTagUrl");
            if (l  &&  1   == =  l.length) e.customizedProductUrl = l[0];
            else if (r  &&  r.modelInfo  &&  r.model3d) {

                var s = r.modelInfo;
                e.unit = s.unit  ||  "m";
                var c = {

                    XLength: HSCore.Util.Unit.ConvertToMeter(e.unit, s.XLength),
                    YLength: HSCore.Util.Unit.ConvertToMeter(e.unit, s.YLength),
                    ZLength: HSCore.Util.Unit.ConvertToMeter(e.unit, s.ZLength)
                };
            Object.assign(e, c),
            e.webCADDocument = r.model3d,
            r.materialMap  &&  (e.materialMap = r.materialMap, HSCore.Model.CustomizedModel.migrateMetaMaterialMap(e))
        } else r  &&  r.parameters  &&  (e.parameters = r.parameters);
    e.isScalable = !0;
    var d = ResourceManager.getString("catalog_menu_edit"),
    u = ResourceManager.getString("catalog_menu_delete");
    return a.isUserUpload  &&  (e.contextmenu = {

        name: d,
        items: [{

                id: "delete",
                name: u,
                icon: "res/svgs/tiles_delete.svg",
                onclick: function(n) {

                    t.action.delete(n, e.contentType)
                }
        }]
}),
e
},
t.miniProcess = function(e, a) {

    if (e.contentType.isTypeOf(n)  &&  a.isUserUpload) {

        HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedPM  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedContent)  &&  (e.status = 5, e.statusDisableText = ResourceManager.getString("model_status_disable"));
        var o = ResourceManager.getString("catalog_menu_edit"),
        i = ResourceManager.getString("catalog_menu_rename"),
        r = ResourceManager.getString("catalog_menu_delete");
        e.contextmenu = {

            name: o,
            items: [{

                    id: "rename",
                    name: i,
                    icon: "res/svgs/tiles_modify.svg",
                    onclick: function(e, n) {

                        t.action.edit(e, n)
                    }
            },
        {

            id: "delete",
            name: r,
            icon: "res/svgs/tiles_delete.svg",
            onclick: function(n) {

                t.action.delete(n, e.contentType)
            }
    }]
}
}
},
t.getAvailableItemName = function(e) {

    return adskUser.isLogin() ? new Promise((function(n, a) {

        var o = 0,
        i = "",
        r = "";
        e   == =  NWTK.api.catalog.UserDataCategoryType.Ceiling ? (o = t.availableCeilingIndex, r = ResourceManager.getString("plugin_catalog_diyceilings_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.Floor ? (o = t.availableFloorIndex, r = ResourceManager.getString("plugin_catalog_diyfloors_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.Furniture ? (o = t.availableFurnitureIndex, r = ResourceManager.getString("plugin_catalog_diyfurnitures_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.FeatureWall ? (o = t.availableFeatureWallIndex, r = ResourceManager.getString("plugin_catalog_diyfeaturewalls_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.Platform ? (o = t.availablePlatformIndex, r = ResourceManager.getString("plugin_catalog_diyplatforms_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.FixedFurniture ? (o = t.availableFixedFurnitureIndex, r = ResourceManager.getString("plugin_catalog_diyfixedfurnitures_mycustome")) : e   == =  NWTK.api.catalog.UserDataCategoryType.PersonalizedModel  &&  (o = t.availablePersonalizedModelIndex, r = ResourceManager.getString("plugin_catalog_diypersonalizedmodels_mycustome"));
        var l = function() {

            i = r + o, e   == =  NWTK.api.catalog.UserDataCategoryType.Ceiling ? (t.availableCeilingIndex = o, t.availableCeilingIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.Floor ? (t.availableFloorIndex = o, t.availableFloorIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.Furniture ? (t.availableFurnitureIndex = o, t.availableFurnitureIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.FeatureWall ? (t.availableFeatureWallIndex = o, t.availableFeatureWallIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.PersonalizedModel ? (t.availablePersonalizedModelIndex = o, t.availablePersonalizedModelIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.Platform ? (t.availablePlatformIndex = o, t.availablePlatformIndex++) : e   == =  NWTK.api.catalog.UserDataCategoryType.FixedFurniture  &&  (t.availableFixedFurnitureIndex = o, t.availableFixedFurnitureIndex++), n(i)
        };
    o  <=  1 ? NWTK.api.catalog.getCustomizedProducts(e).then((function(e) {

        e.items  &&  e.items.forEach((function(e) {

            var t = parseInt(e.name.substr(e.name.indexOf(r) + r.length));
            t  >=  o  &&  (o = t + 1)
        })), l()
})).catch((function() {

a("")
})) : l()
})) : Promise.reject("")
},
t.action = {

    edit: function(e) {

        adskUser.isLogin()  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).showProductRename(e)
    },
delete: function(e, t) {

    if (adskUser.isLogin()) {

        NWTK.api.catalog.UserDataCategoryType.FeatureWall;
        t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling) ? NWTK.api.catalog.UserDataCategoryType.Ceiling : t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel) ? NWTK.api.catalog.UserDataCategoryType.PersonalizedModel : t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPlatform) ? NWTK.api.catalog.UserDataCategoryType.Platform : t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture) ? NWTK.api.catalog.UserDataCategoryType.FixedFurniture : t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor) ? NWTK.api.catalog.UserDataCategoryType.Floor : t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFurniture)  &&  NWTK.api.catalog.UserDataCategoryType.Furniture,
        LiveHint.show(ResourceManager.getString("plugin_customtails_delete"), void 0, null, {

            status: "loading"
        });
    var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    n  &&  n.deleteProduct(e.id).then((function(e) {

        LiveHint.show(ResourceManager.getString("plugin_customtails_delete_success"), 6e3, null, {

            status: "completed"
        })
}), (function(e) {

LiveHint.show(ResourceManager.getString("plugin_customtails_delete_error"), 6e3, null, {

    status: "warning"
})
}))
}
}
}
}("hsw.plugin.customizedmodeling")
}
