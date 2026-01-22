/**
 * Module: module_72461
 * Original ID: 72461
 */

() => {

    ! function(e) {

        HSApp.Util.Core.define(e);
        var t = HSApp.Util.Core.define(e + ".MetaProcess");
        t.process = function(e, n) {

            if (!e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedMaterial)) return e;
            var i = ResourceManager.getString("catalog_menu_edit"),
            o = ResourceManager.getString("catalog_menu_delete");
            return n.isUserUpload  &&  (e.contextmenu = {

                name: i,
                items: [{

                        id: "delete",
                        name: o,
                        icon: "res/svgs/tiles_delete.svg",
                        onclick: t.action.delete
                    }]
        }),
    e
},
t.miniProcess = function(e, n) {

    if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedMaterial)  &&  !n.isUserUpload) {

        var i = ResourceManager.getString("catalog_menu_edit"),
        o = ResourceManager.getString("catalog_menu_delete");
        n.isUserUpload  &&  (e.contextmenu = {

            name: i,
            items: [{

                    id: "delete",
                    name: o,
                    icon: "res/svgs/tiles_delete.svg",
                    onclick: t.action.delete
                }]
    })
}
},
t.action = {

    delete: function(e) {

        if (adskUser.isLogin()) {

            LiveHint.show(ResourceManager.getString("plugin_customtails_delete"), void 0, null, {

                status: "loading"
            });
        var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
        t  &&  t.deleteProduct(e.id).then((function(e) {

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
}("hsw.plugin.facematerial")
}
