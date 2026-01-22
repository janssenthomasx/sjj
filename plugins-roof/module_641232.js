/**
 * Module: module_641232
 * Original ID: 641232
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
i = a(n(339304)),
s = a(n(390220)),
l = n(733670),
u = a(n(189947));
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._editGroupPanel = void 0, this._currentMeta = void 0
    }), [{

        key: "init",
        value: function(e) {

            this._createHtmlDoms(), this._app = e.app;
            var t = e.dependencies[HSFPConstants.PluginType.ContextualTools];
            e.dependencies[HSFPConstants.PluginType.PropertyBar];
            this._contexualToolsPlugin = t, this._catalogPlugin = e.dependencies[HSFPConstants.PluginType.Catalog], this.showEditGroupPanel = this.showEditGroupPanel.bind(this), this.hideEditGroupPanel = this.hideEditGroupPanel.bind(this), this.saveGroupMeta = this.saveGroupMeta.bind(this), this.showProductRename = this.showProductRename.bind(this), this._registerMetaProcessor()
        }
}, {

key: "uninit",
value: function() {

    this._destroyHtmlDoms()
}
}, {

key: "_showGroupPanel",
value: function(e, t, n) {

    var a = this;
    return this._currentMeta = e, new Promise((function(r, o) {

        a._editGroupPanelDomNode = document.querySelector(".popupcontainer");
        var i = a._app.pluginManager.getPlugin(HSFPConstants.PluginType.CommonUI);
        if (!a._editGroupPanelDomNode) return o("cannot find dom .popupcontainer to show save dialog");
        var s = function() {

            a.hideEditGroupPanel()
        },
    u = {

        windowname: "mygroup-dialog",
        title: t,
        contents: React.createElement(l.EditGroupPanel, {

            imgData: n,
            onCancel: s,
            onSave: function(e) {

                return a.hideEditGroupPanel(), r({

                    status: "success",
                    data: e
                })
        },
    meta: e
}),
width: 500,
submitcall: new Function,
cancelcall: s
},
c = i.createPopupwindow(u);
a._editGroupPanel = ReactDOM.render(c, a._editGroupPanelDomNode)
}))
}
}, {

key: "showEditGroupPanel",
value: function(e, t) {

    var n = this;
    this._showGroupPanel(e, t).then((function(e) {

        e.data  &&  n.saveGroupMeta(e.data)
    }))
}
}, {

key: "showSaveGroupPanel",
value: function(e, t, n) {

    return this._showGroupPanel(e, t, n)
}
}, {

key: "showProductRename",
value: function(e) {

    HSApp.Catalog.Manager.signalToCatalog(u.default.EventBusType.showProductRename, e)
}
}, {

key: "hideEditGroupPanel",
value: function() {

    ReactDOM.unmountComponentAtNode(this._editGroupPanelDomNode), this._editGroupPanel = null
}
}, {

key: "saveGroupMeta",
value: function(e) {

    (new i.default).updateMyGroup(e)
}
}, {

key: "_getSelectedGroup",
value: function() {

    var e = this._app.selectionManager.selected();
    if (1   == =  e.length) {

        var t = e[0];
        if (t.instanceOf(HSConstants.ModelClass.NgGroup)) return t
    }
}
}, {

key: "_onAddMyGroupBtnClk",
value: function() {

    var e = this._getSelectedGroup();
    e  &&  (this._app.userTrackLogger.push("addMyGroup", {

        description: "收藏到素材库",
        group: HSFPConstants.LogGroupTypes.ContentOperation,
        argInfo: {

            id: e.id
        }
}), this.uploadGroup(e))
}
}, {

key: "uploadGroup",
value: function(e) {

    var t = this,
    n = new i.default;
    LiveHint.show(ResourceManager.getString("plugin_mygroup_adding_to_mygroup"), 3e4, null, {

        status: "loading"
    }), n.addToMyGroup(e).then((function(e) {

    return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "add_customized_product_to_catalog_event", {

        GUID: e,
        sModelType: ResourceManager.getString("myGroup_model")
    }), e
})).then((function(e) {

return LiveHint.hide(), t.addFavorite(e), !0
})).then((function() {

setTimeout((function() {

    HSApp.Catalog.Manager.signalToCatalog(u.default.EventBusType.refreshMaterialProductPage)
}), 400)
}))
}
}, {

key: "addFavorite",
value: function(e) {

    var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
    n = ResourceManager.getString("productDetailsTab_freegroup_name"),
    a = this._getSelectedGroup();
    a  &&  a.displayName  &&  (n = a.displayName), t.showPopupGroupPanel(e, !0, n)
}
}, {

key: "_registerMetaProcessor",
value: function() {

    var e = {

        catalogPlugin: this._catalogPlugin,
        onClickEdit: this.showEditGroupPanel,
        onClickDelete: void 0
    },
t = new s.default(e);
this._metaProces = t, HSCatalog.Builder.addMetaProcessor((function(e, n) {

    return t.process(e, n)
})), this._catalogPlugin.addMiniMetaProcessor(t.miniProcess.bind(t))
}
}, {

key: "_createHtmlDoms",
value: function() {

    this._enumDomNodeName = {

        EDIT_GROUP_PANEL: "editGroupPanelNode"
    }, this._pluginContainerDomNode = document.querySelector("#plugin-container"), this._rootDomNode = document.createElement("div"), this._rootDomNode.className = "mygroupplugin", this._pluginContainerDomNode.appendChild(this._rootDomNode), this._editGroupPanelDomNode = document.createElement("div"), this._editGroupPanelDomNode.setAttribute("data-panelName", this._enumDomNodeName.EDIT_GROUP_PANEL), this._rootDomNode.appendChild(this._editGroupPanelDomNode)
}
}, {

key: "_destroyHtmlDoms",
value: function() {

    this._pluginContainerDomNode.removeChild(this._rootDomNode)
}
}])
}()
}
