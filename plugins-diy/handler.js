/**
 * Module: Handler
 * Original ID: 609051
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(518193),
s = "common";
t.Handler = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._app = void 0, this._handleMap = void 0, this._editStatusManager = void 0, this._catalogPlugin = void 0, this._toolbarPlugin = void 0, this._propertyBarPlugin = void 0, this._layerEditPlugin = void 0, this._userInfoPlugin = void 0, this._pageheaderPlugin = void 0, this._leftMenuPlugin = void 0, this._cameraPositionPlugin = void 0, this._options = {
        }, this._onDesignLoadedHandle = void 0
}), [{

    key: "init",
    value: function(e, t, n) {

        this._app = e, this._handleMap = {
        };
    this._editStatusManager = t;
    var a = HSFPConstants.PluginType;
    this._pageheaderPlugin = n[a.PageHeader], this._toolbarPlugin = n[a.Toolbar], this._catalogPlugin = n[a.Catalog], this._leftMenuPlugin = n[a.LeftMenu], this._propertyBarPlugin = n[a.PropertyBar], this._layerEditPlugin = n[a.LayerEdit], this._userInfoPlugin = n[a.UserInfo], this._cameraPositionPlugin = n["hsw.plugin.cameraposition.Plugin"], this._app.signalDocumentOpened.listen(this.onDesignLoaded, this)
}
}, {

key: "onDesignLoaded",
value: function() {

    var e;
    null   == =  (e = this._onDesignLoadedHandle)  ||  void 0   == =  e  ||  e.call(this)
}
}, {

key: "registerHandle",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : s;
    this._handleMap[t]  ||  (this._handleMap[t] = []), this._handleMap[t].push(e)
}
}, {

key: "switchModel",
value: function(e) {

    this._app.selectionManager.unselectAll();
    var t = l.HSApp.EditStatus.ENUM_EDIT_MODEL;
    switch (e  ||  this._editStatusManager.status) {

        case t.READONLY:
        this.readonlyModel();
        break;
        case t.VIEWER:
        this.viewerModel();
        break;
        case t.EDIT:
        default:
        this.editModel()
    }
var n = this._app.activeEnvironmentId,
a = [];
this._handleMap[n]  &&  a.push.apply(a, (0, o.default)(this._handleMap[n])), this._handleMap[s]  &&  a.push.apply(a, (0, o.default)(this._handleMap[s])), a.forEach((function(e) {

    return Promise.resolve().then(e).catch((function(t) {

        return console.log(e.name, t)
    }))
}))
}
}, {

key: "readonlyModel",
value: function() {

    this._catalogPlugin.setCatalogReadonly(), this._toolbarPlugin.setToolbarReadonlyModel(), this._layerEditPlugin.setLayerEditReadonlyMode(), this._propertyBarPlugin.setPropertyBarReadonlyMode(), this._userInfoPlugin.setUserInfoReadonlyMode(), this._pageheaderPlugin.setPageHeaderReadonlyMode(this._options.pageHeaderOptions), this._leftMenuPlugin.setLeftMenuReadonlyMode(), this._cameraPositionPlugin.setCameraPositionReadonlyMode(), this.enableHotKey(!1)
}
}, {

key: "viewerModel",
value: function() {

    this._catalogPlugin.setCatalogReadonly(), this._toolbarPlugin.setToolbarViewerModel(), this._layerEditPlugin.setLayerEditReadonlyMode(), this._propertyBarPlugin.setPropertyBarReadonlyMode(), this._userInfoPlugin.setUserInfoReadonlyMode(), this._pageheaderPlugin.setPageHeaderReadonlyMode(this._options.pageHeaderOptions), this._leftMenuPlugin.setLeftMenuReadonlyMode(), this._cameraPositionPlugin.setCameraPositionReadonlyMode(), this.enableHotKey(!1)
}
}, {

key: "editModel",
value: function() {

    this._toolbarPlugin.setToolbarEditModel(), this._catalogPlugin.setCatalogEdit(), this._layerEditPlugin.setLayerEditEditMode(), this._propertyBarPlugin.setPropertyBarEditMode(), this._userInfoPlugin.setUserInfoEditMode(), this._pageheaderPlugin.setPageHeaderEditMode(), this._leftMenuPlugin.setLeftMenuEditMode(), this._cameraPositionPlugin.setCameraPositionEditMode(), this.enableHotKey(!0)
}
}, {

key: "enableHotKey",
value: function(e) {

    var t = l.HSApp.App.getApp(),
    n = this._app.hotkey.hotkeyMap;
    Object.keys(n).forEach((function(n) {

        e ? t.hotkey.enable(n) : t.hotkey.disable(n)
    }))
}
}, {

key: "setOptions",
value: function(e) {

    this._options = e
}
}])
}()
}
