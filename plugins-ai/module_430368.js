/**
 * Module: module_430368
 * Original ID: 430368
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(386757)),
u = n(917361),
p = a(n(78023)),
d = n(413157),
g = a(n(916746));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e.app]))._handler = e.handler,
        n._app = e.app,
        n.context = e.context,
        n._contextualToolsPlugin = e.contextualToolsPlugin,
        n._toolbarPlugin = e.toolbarPlugin,
        n._catalogPlugin = e.catalogPlugin,
        n._menuPlugin = e.menuPlugin,
        n._resizeWidgetPlugin = e.resizeWidgetPlugin,
        n._viewSwitchPlugin = e.viewSwitchPlugin,
        n._pageheaderPlugin = e.pageheaderPlugin,
        n._contentMaterialReplaceStyler = new c.default(e),
        n._selectedEntity = void 0,
        n.__camera = void 0,
        n._disableHotkey(),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_camera",
        get: function() {

            return this.__camera  ||  (this.__camera = HSCore.Model.Camera.create(HSCore.Model.CameraTypeEnum.OrbitView)), this.__camera
        }
}, {

key: "onActivate",
value: function() {

    var e = this;
    this._from3DViewMode = this._app.is3DViewActive(), this._from3DViewMode  ||  this._app.switchTo3DView(), this.auxCanvas = this._app.getAux3DView(), this._setGizmoValidator(), this._selectedEntity = this._handler.getSelectedEntity(), this._app.switchToAuxView();
    var t = this._app.secondaryActiveView;
    t  &&  t.hide(), this._hidePropertyBar(), this._viewSwitchPlugin.hide(), this.auxCanvas.onSizeChange(), this.updateCamera();
    var n = this._selectedEntity,
    a = new Set;
    if (n) {

        if (a.add(n), n instanceof HSCore.Model.Group) n.toFlatMemberList(!0).forEach((function(e) {

            return a.add(e)
        })), n.toFlatGroupList().forEach((function(e) {

        return a.add(e)
    }));
a.add(n.getUniqueParent())
}
this.auxCanvas.context.environmentId = "contentmaterialreplace", this.auxCanvas.setupCanvas({

    canCreateEntity: function(e) {

        return a.has(e)
    },
camera: this._camera
}), this._contentMaterialReplaceStyler._setSelectedEntity(this._selectedEntity), this._contentMaterialReplaceStyler.enterStyler(), this.registerCatalog(), this._session = void 0, this.startSession(), this._pageheaderPlugin.beforeEnterEnv(this.getPageHeaderCompleteBtn(), "left"), this.leftmenuStrategy = {

name: "contentMaterialReplaceEnv",
isApplied: function() {

    return !(e._app.cmdManager.current instanceof u.CmdMaterialBrush)
},
getItems: function() {

    return []
}
}, this._menuPlugin.registerStrategy(this.leftmenuStrategy), this._contextualToolsPlugin.hideStatusBar()
}
}, {

key: "_disableHotkey",
value: function() {

    var e = this._app.hotkey;
    e.disable("tab", HSFPConstants.Environment.ContentMaterialReplace), e.disable("ctrl+d", HSFPConstants.Environment.ContentMaterialReplace), e.disable("meta+d", HSFPConstants.Environment.ContentMaterialReplace)
}
}, {

key: "_setGizmoValidator",
value: function() {

    var e = new p.default;
    this.canvas = this._app.getAux3DView(), this._gizmoManager = this.canvas.gizmoManager, this._gizmoManager.setValidator(e), this._gizmoManager.updateGizmo()
}
}, {

key: "_resetGizmoValidator",
value: function() {

    this._gizmoManager.setValidator(null), this._gizmoManager.updateGizmo()
}
}, {

key: "startSession",
value: function() {

    var e = this._app.transManager;
    this._session = e.startSession()
}
}, {

key: "endSession",
value: function() {

    this._session  &&  this._session.commit({

        mergeRequest: !1
    }), this._session = void 0
}
}, {

key: "onDeactivate",
value: function(e) {

    this._app.selectionManager.unselectAll(), this.auxCanvas.context.environmentId = void 0, this._catalogPlugin.hideCatalog(), this._showPropertyBar(), this._viewSwitchPlugin.show();
    var t = this._app.secondaryActiveView;
    t  &&  t.show(), this._app.switchToMainView(), this._from3DViewMode  ||  (this._app.switchTo2DView(), this._app.getActive2DView().onResized()), this._contentMaterialReplaceStyler.exitStyler(), e  &&  e.closingDocument  ||  this.endSession(), this._pageheaderPlugin.afterOuterEnv(), this._menuPlugin.unregisterStrategy(this.leftmenuStrategy), this._resetGizmoValidator(), this._contextualToolsPlugin.showStatusBar()
}
}, {

key: "registerCatalog",
value: function() {

    (new d.ContentMaterialReplaceCatalog).init()
}
}, {

key: "getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = {

        envName: ResourceManager.getString("content_contextmenu_material_replace_done"),
        handleClick: function() {

            e._handler.exitStyler()
        }
};
return {

    getRenderItem: function() {

        return React.createElement(g.default, {

            data: t
        })
}
}
}
}, {

key: "getEntityLayerHeight",
value: function() {

    return this._app.floorplan.scene.getLayerAltitude(this._selectedEntity.getUniqueParent())
}
}, {

key: "updateCamera",
value: function() {

    var e = this._camera;
    e.target_x = this._selectedEntity.x, e.target_y = this._selectedEntity.y, e.target_z = this._selectedEntity.z + this.getEntityLayerHeight() + this._selectedEntity.ZSize / 2;
    var t = new THREE.Vector3(e.x, e.y, e.z + this.getEntityLayerHeight()),
    n = new THREE.Vector3(e.target_x, e.target_y, e.target_z);
    t.sub(n);
    var a = t.length(),
    o = THREE.Math.degToRad(this._camera.pitch),
    i = -Math.sin(o) * a,
    r = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y);
    e.x = e.target_x - r.x, e.y = e.target_y - r.y, e.z = i + e.target_z
}
}, {

key: "_hidePropertyBar",
value: function() {

    this._resizeWidgetPlugin.animateHide()
}
}, {

key: "_showPropertyBar",
value: function() {

    this._resizeWidgetPlugin.animateShow()
}
}])
}(HSApp.Environment.CommonEnvironment)
}
