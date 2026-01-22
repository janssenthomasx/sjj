/**
 * Module: module_188432
 * Original ID: 188432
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
c = a(n(616632)),
u = n(518193),
p = n(635589),
d = a(n(302011));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e.app])).app = void 0,
        n.camera = void 0,
        n.session = void 0,
        n.auxCanvas = void 0,
        n.gizmoManager = void 0,
        n.handler = void 0,
        n.selectedEntity = void 0,
        n.from3DViewMode = !1,
        n.ui = void 0,
        n.meshNames = [],
        n.app = e.app,
        n.handler = e.handler,
        n.ui = new d.default(e),
        n.disableHotkey(),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function() {

            var e = this;
            this.handler.getProductOrderList().then((function() {

                e.meshNames = e.handler.getContentPartIds(), e.setCanHighlightMeshes(), e.needSetDefaultMeshName()
            })), this.selectedEntity = this.handler.getSelectedEntity(), this.ui.setSelectedEntity(this.selectedEntity), this.ui.enterStyler(), this.updateCamera(), this.buildCanvas(), this.startSession()
    }
}, {

key: "buildCanvas",
value: function() {

    this.from3DViewMode = this.app.is3DViewActive(), this.from3DViewMode  ||  this.app.switchTo3DView(), this.setGizmoValidator(), this.app.switchToAuxView(), this.auxCanvas = this.app.getAux3DView(), this.auxCanvas.onSizeChange();
    var e = new Set;
    if (this.selectedEntity) {

        if (e.add(this.selectedEntity), this.selectedEntity instanceof p.HSCore.Model.Group) this.selectedEntity.toFlatMemberList(!0).forEach((function(t) {

            return e.add(t)
        })), this.selectedEntity.toFlatGroupList().forEach((function(t) {

        return e.add(t)
    }));
e.add(this.selectedEntity.getUniqueParent())
}
this.auxCanvas.context.environmentId = HSFPConstants.Environment.ContentPartMaterialReplace, this.auxCanvas.setupCanvas({

    canCreateEntity: function(t) {

        return e.has(t)
    },
camera: this.camera
})
}
}, {

key: "onDeactivate",
value: function(e) {

    this.ui.exitStyler(), this.app.switchToMainView(), this.from3DViewMode  ||  (this.app.switchTo2DView(), this.app.getActive2DView().onResized()), e  &&  e.closingDocument  ||  this.endSession(), this.resetData()
}
}, {

key: "resetData",
value: function() {

    this.app.getActive3DView().displayList[this.selectedEntity.id].clearSelectableMeshes(), this.camera = void 0, this.app.selectionManager.unselectAll(), this.resetGizmoValidator(), this.auxCanvas.context.environmentId = void 0
}
}, {

key: "updateCamera",
value: function() {

    this.camera = p.HSCore.Model.Camera.create(p.HSCore.Model.CameraTypeEnum.OrbitView);
    var e = this.camera;
    e.target_x = this.selectedEntity.x, e.target_y = this.selectedEntity.y, e.target_z = this.selectedEntity.z + this.getEntityLayerHeight() + this.selectedEntity.ZSize / 2;
    var t = new THREE.Vector3(e.x, e.y, e.z + this.getEntityLayerHeight()),
    n = new THREE.Vector3(e.target_x, e.target_y, e.target_z);
    t.sub(n);
    var a = t.length(),
    o = THREE.Math.degToRad(e.pitch),
    i = -Math.sin(o) * a,
    r = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y);
    e.x = e.target_x - r.x, e.y = e.target_y - r.y, e.z = i + e.target_z
}
}, {

key: "setGizmoValidator",
value: function() {

    var e = new c.default,
    t = this.app.getAux3DView();
    this.gizmoManager = t.gizmoManager, this.gizmoManager.setValidator(e), this.gizmoManager.updateGizmo()
}
}, {

key: "resetGizmoValidator",
value: function() {

    this.gizmoManager.setValidator(null), this.gizmoManager.updateGizmo()
}
}, {

key: "startSession",
value: function() {

    var e = this.app.transManager;
    this.session = e.startSession()
}
}, {

key: "endSession",
value: function() {

    var e;
    null   == =  (e = this.session)  ||  void 0   == =  e  ||  e.commit({

        mergeRequest: !1
    }), this.session = void 0
}
}, {

key: "disableHotkey",
value: function() {

    var e = this.app.hotkey;
    e.disable("tab", HSFPConstants.Environment.ContentPartMaterialReplace), e.disable("ctrl+d", HSFPConstants.Environment.ContentPartMaterialReplace), e.disable("meta+d", HSFPConstants.Environment.ContentPartMaterialReplace)
}
}, {

key: "getEntityLayerHeight",
value: function() {

    return this.app.floorplan.scene.getLayerAltitude(this.selectedEntity.getUniqueParent())
}
}, {

key: "onReceive",
value: function(e, t) {

    return "click"   == =  e  &&  this.mouseOnClick(t)
}
}, {

key: "mouseOnClick",
value: function(e) {

    return e.pickResults.length  <=  0  &&  this.handler.getSelectMeshName()  &&  this.handler.changeSelectPart(void 0), !1
}
}, {

key: "needSetDefaultMeshName",
value: function() {

    var e, t = null   == =  (e = this.app.selectionManager.selected(!1)[0])  ||  void 0   == =  e ? void 0 : e.meshName;
    t  &&  this.meshNames.includes(t) ? this.handler.getMaterialList({
    }) : this.handler.changeSelectPart(this.meshNames[0])
}
}, {

key: "setCanHighlightMeshes",
value: function() {

    u.HSApp.App.getApp().getActive3DView().displayList[this.selectedEntity.id].setSelectableMeshes(this.meshNames)
}
}])
}(u.HSApp.Environment.CommonEnvironment)
}
