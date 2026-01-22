/**
 * Module: MetaProcess
 * Original ID: 724410
 * Exports: MetaProcess
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MetaProcess = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(500992),
l = n(635589),
s = n(518193);
t.MetaProcess = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "processMiniMeta",
        value: function(e) {

            if (e  &&  e.isUserUpload  &&  e.productType   == =  l.HSCatalog.ProductTypeEnum.WallFaceAssembly) {

                var t = ResourceManager.getString("catalog_menu_edit"),
                n = ResourceManager.getString("catalog_menu_delete");
                e.contextmenu = {

                    name: t,
                    items: [{

                            id: "rename",
                            name: t,
                            icon: "hs_mian_bianji",
                            onclick: function() {

                                adskUser.isLogin()  &&  s.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).showProductRename(e)
                            }
                    }, {

                    id: "delete",
                    name: n,
                    icon: "hs_mian_shanchu",
                    onclick: function(e) {

                        if (adskUser.isLogin()) {

                            var t = s.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
                            if (t) {

                                var n = e.productType,
                                i = e.aliModelId,
                                a = function(e, t) {

                                    LiveHint.show(ResourceManager.getString("plugin_customtails_delete"), void 0, void 0, {

                                        status: "loading"
                                    }), e.deleteProduct(t).then((function() {

                                    LiveHint.show(ResourceManager.getString("plugin_customtails_delete_success"), 6e3, void 0, {

                                        status: "completed"
                                    })
                            })).catch((function() {

                            LiveHint.show(ResourceManager.getString("plugin_customtails_delete_error"), 6e3, void 0, {

                                status: "warning"
                            })
                    }))
            };
        t.checkModelDelete(i, n).then((function(n) {

            if (!0   == =  (null  ==  n ? void 0 : n.result)) {

                var i = ResourceManager.getString("plugin_catalog_mygroups_delete"),
                o = ResourceManager.getString("plugin_catalog_mygroups_delete_desc"),
                l = ResourceManager.getString("plugin_catalog_mygroups_delete_ok"),
                s = ResourceManager.getString("plugin_catalog_mygroups_delete_cancel");
                r.Modal.basic({

                    title: i,
                    content: o,
                    enableCheckbox: !1,
                    okButtonContent: l,
                    cancelButtonContent: s,
                    onOk: function() {

                        a(t, e.id)
                    }
            })
    } else a(t, e.id)
}))
}
}
}
}]
}
}
}
}])
}()
}
