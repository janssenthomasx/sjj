/**
 * Module: module_390220
 * Original ID: 390220
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(500992),
s = n(322301),
l = n(254073);
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._catalogPlugin = t.catalogPlugin, this._onClickEdit = t.onClickEdit
    }), [{

        key: "process",
        value: function(e, t) {

            if (t.productType  ! ==   HSCatalog.ProductTypeEnum.Assembly) return e;
            if (!t.isUserUpload) return e;
            if (t.attributes)
            for (var n = 0; n < t.attributes.length; n++)
            if ("attr-postProcessingStatus"   == =  t.attributes[n].id) {

                if (e.postProcessingStatus = t.attributes[n].values[0].id, !e.thumbnail) switch (t.attributes[n].values[0].id) {

                    case "value-postProcessingStatus-success":
                    break;
                    case "value-postProcessingStatus-failed":
                    e.thumbnail = l;
                    break;
                    default:
                    e.thumbnail = s
                }
            break
        }
    return e.status = 1, this._updateContextMenu(e, t), e
}
}, {

key: "miniProcess",
value: function(e, t) {

    if (t.productType   == =  HSCatalog.ProductTypeEnum.Assembly  &&  t.isUserUpload) {

        switch (t.postProcessingStatus) {

            case "value-postProcessingStatus-success":
            break;
            case "value-postProcessingStatus-failed":
            e.image = l, e.imageResized = l;
            break;
            default:
            e.image = s, e.imageResized = s
        }
    e.status = 1, this._updateContextMenu(e, t)
}
}
}, {

key: "_deleteModel",
value: function(e) {

    LiveHint.show(ResourceManager.getString("plugin_customtails_delete"), void 0, null, {

        status: "loading"
    }), this._catalogPlugin.deleteProduct(e).then((function(e) {

    LiveHint.show(ResourceManager.getString("plugin_customtails_delete_success"), 6e3, null, {

        status: "completed"
    })
})).catch((function(e) {

LiveHint.show(ResourceManager.getString("plugin_customtails_delete_error"), 6e3, null, {

    status: "warning"
})
}))
}
}, {

key: "_updateContextMenu",
value: function(e, t) {

    var n = this;
    this._sessionKey = adskUser.sid;
    var a = ResourceManager.getString("catalog_menu_edit"),
    r = ResourceManager.getString("catalog_menu_rename"),
    o = ResourceManager.getString("catalog_menu_delete"),
    s = ResourceManager.getString("plugin_catalog_mygroups_delete"),
    l = ResourceManager.getString("plugin_catalog_mygroups_delete_desc"),
    u = ResourceManager.getString("plugin_catalog_mygroups_delete_ok"),
    c = ResourceManager.getString("plugin_catalog_mygroups_delete_cancel"),
    d = this._catalogPlugin;
    e.contextmenu = {

        name: a,
        items: [{

                id: "rename",
                name: r,
                icon: "res/svgs/tiles_modify.svg",
                onclick: function(e, n) {

                    adskUser.isLogin()  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MyGroup).showProductRename(t)
                }
        }, {

        id: "delete",
        name: o,
        icon: "res/svgs/tiles_delete.svg",
        onclick: function(e) {

            var t = e.id;
            if (adskUser.isLogin()) {

                var a = e.productType,
                r = e.aliModelId;
                d.checkModelDelete(r, a).then((function(e) {

                    !0   == =  (null  ==  e ? void 0 : e.result) ? i.Modal.basic({

                        title: s,
                        content: l,
                        enableCheckbox: !1,
                        okButtonContent: u,
                        cancelButtonContent: c,
                        onOk: function() {

                            n._deleteModel(t)
                        }
                }) : n._deleteModel(t)
        }))
}
}
}]
}
}
}])
}()
}
