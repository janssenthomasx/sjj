/**
 * Module: FaceMaterialEnv
 * Original ID: 70794
 * Exports: FaceMaterialEnv
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceMaterialEnv = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(674877),
d = n(56466),
p = n(635589);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.FaceMaterialEnv = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e.app]))._app = void 0,
        n._handler = void 0,
        n._catalogPlugin = void 0,
        n._pageHeaderPlugin = void 0,
        n._toolbarPlugin = void 0,
        n._resizeWidgetPlugin = void 0,
        n._menuPlugin = void 0,
        n._propertyBarPlugin = void 0,
        n._ui = void 0,
        n._selEntity = void 0,
        n._meshHandler = void 0,
        n._faceMaterialCatalogIns = void 0,
        n.onPopulatePropertyBar = function(e) {

            n._handler.onPopulatePropertyBar(e)
        },
    n._executeCmd = function() {

        n._meshHandler.isCmdActive  ||  n._app.cmdManager.executeCommand(HSFPConstants.CommandType.AddMaterial, [n._handler, n._meshHandler])
    },
n._completeCmd = function() {

    n._meshHandler.isCmdActive  &&  n._app.cmdManager.complete(n._app.cmdManager.current)
},
n._hookEvents = function() {

    HSApp.Config.ENABLE_CUSTOMIZED_MODELING  &&  (n._app.transManager.signalUndoRedoStateChanged.listen(n._updateToolbarResetItem), n._menuPlugin.signalPopulateCustomizedItems.listen(n._populateMenuCustomizedItems), n._propertyBarPlugin.signalPopulatePropertyBar.listen(n.onPopulatePropertyBar))
},
n._unhookEvents = function() {

    n._app.transManager.signalUndoRedoStateChanged.unlisten(n._updateToolbarResetItem),
    n._menuPlugin.signalPopulateCustomizedItems.unlisten(n._populateMenuCustomizedItems),
    n._propertyBarPlugin.signalPopulatePropertyBar.unlisten(n.onPopulatePropertyBar)
},
n._onProductPageShown = function() {

    if (n._meshHandler.isCmdActive) {

        var e = n._meshHandler.getSelectedMaterialData();
        e  &&  e.textureURI
    }
},
n._updateToolbarResetItem = function() {

    n._ui.updateToolbarResetItem()
},
n._populateMenuCustomizedItems = function(e) {

    n._ui.populateMenuCustomizedItems(e)
},
n._app = e.app,
n._handler = e.handler,
n._catalogPlugin = e.catalogPlugin,
n._pageHeaderPlugin = e.pageHeaderPlugin,
n._toolbarPlugin = e.toolbarPlugin,
n._resizeWidgetPlugin = e.resizeWidgetPlugin,
n._propertyBarPlugin = e.propertyBarPlugin,
n._menuPlugin = e.menuPlugin,
n._meshHandler = e.faceMeshHandler,
n._ui = null,
n._selEntity = null,
n
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActivate",
        value: function(e) {

            this._selEntity = e, this._ui  ||  (this._ui = new u.UI({

                app: this._app,
                handler: this._handler,
                faceMeshHandler: this._meshHandler,
                catalogPlugin: this._catalogPlugin,
                pageHeaderPlugin: this._pageHeaderPlugin,
                toolbarPlugin: this._toolbarPlugin,
                resizeWidgetPlugin: this._resizeWidgetPlugin,
                menuPlugin: this._menuPlugin
            })), this.registerCatalog(), null  ==  appSettingsUtil.showEditingContentOnly  &&  (appSettingsUtil.showEditingContentOnly = !0), appSettingsUtil.showEditingContentOnly  &&  this.displayOtherContents(!1), this._handler.activate(), this._meshHandler.init(this._selEntity), this._meshHandler.entity3d.groupMesh = !1, this._ui.activate(), this._session = this._app.transManager.startSession(), this._ui.updateToolbarResetItem(), this._hookEvents(), this._executeCmd()
    }
}, {

key: "onDeactivate",
value: function() {

    if (this._selEntity  &&  this._selEntity.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)) {

        var e = this._selEntity;
        e.materialManager.updateMaterialData(e);
        var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets();
        e.getMoldingEntities().forEach((function(t) {

            var i = n.getProfileTypeByMoldingId(e, t.moldingId).profileType;
            if (i  &&  e.metadata.parameters  &&  e.metadata.parameters[i]) {

                var o = e.metadata.parameters[i],
                a = t.getMaterialData();
                o.materialData = a instanceof p.HSCore.Material.MaterialData ? a.toJson() : a, e.materialManager.setMoldingMaterialDirty(i)
            }
    }))
}
this._selEntity = null, this._session  &&  (this._session.commit(), this._session = null), this._unhookEvents(), appSettingsUtil.showEditingContentOnly  &&  this.displayOtherContents(!0), this._visibleContentsOnCmdStart = null, this._handler.deactivate(), this._ui  &&  this._ui.deactivate(), LiveHint.hide(), this._meshHandler.entity3d.groupMesh = !0, this._meshHandler.dispose(), this._completeCmd(), g(t, "onDeactivate", this, 3)([])
}
}, {

key: "registerCatalog",
value: function() {

    this._faceMaterialCatalogIns  ||  (this._faceMaterialCatalogIns = new d.FaceMaterialCatalog), this._faceMaterialCatalogIns.init()
}
}, {

key: "onSuspend",
value: function() {

    this._unhookEvents(), this._ui.deactivate(), LiveHint.hide(), this._completeCmd(), g(t, "onSuspend", this, 3)([])
}
}, {

key: "onResume",
value: function() {

    g(t, "onResume", this, 3)([]);
    var e = this._app;
    this.registerCatalog(), e.switchPrimaryViewMode(e.viewMode3D), this._ui.activate(), this._hookEvents(), this._executeCmd(), this._meshHandler.onESC()
}
}, {

key: "getToolbarId",
value: function() {

    return this._ui  &&  this._ui.getToolbarId()
}
}, {

key: "displayOtherContents",
value: function(e) {

    var t = this;
    if (!e  &&  !this._visibleContentsOnCmdStart) {

        this._visibleContentsOnCmdStart = [];
        var n = function(e) {

            var n = [p.HSCatalog.ContentTypeEnum.ext_opening, p.HSCatalog.ContentTypeEnum.ext_window, p.HSCatalog.ContentTypeEnum.KitchenCeiling3d];
            e   == =  t._selEntity  ||  !t.isSpecifiedEnv()  &&  !e.isFlagOff(p.HSCore.Model.EntityFlagEnum.hidden)  ||  e.metadata.contentType.isTypeOf(n)  ||  e instanceof p.HSCore.Model.Pocket  ||  t._visibleContentsOnCmdStart.push(e)
        },
    i = function(e) {

        n(e)
    },
o = this._app.floorplan;
o.forEachGroup(i), o.forEachContent(i), o.forEachMolding(i), o.scene.getCustomizedPms().forEach((function(e) {

    e.getAllChildren().forEach((function(e) {

        n(e)
    }))
}))
}
this._visibleContentsOnCmdStart  &&  this._visibleContentsOnCmdStart.forEach((function(t) {

    return t[e ? "setFlagOff" : "setFlagOn"](p.HSCore.Model.EntityFlagEnum.hidden, !0)
}))
}
}, {

key: "isSpecifiedEnv",
value: function() {

    return HSApp.App.getApp().environmentManager.isWallCeilingPlatformEnv(this._handler.fromEnvironmentId)
}
}])
}(HSApp.Environment.CommonEnvironment)
}
