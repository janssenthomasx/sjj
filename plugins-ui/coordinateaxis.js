/**
 * Module: CoordinateAxis
 * Original ID: 247160
 * Exports: CoordinateAxis
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CoordinateAxis = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = i(n(941587));

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CoordinateAxis = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = h(this, t, [e, n, i])).init(),
        r.activeContext = o,
        r.signalHook.listen(r.entity.signalFieldChanged, r.hide),
        r.signalHook.listen(r.entity.signalDirty, r.hide),
        r.signalHook.listen(HSApp.App.getApp().cmdManager.signalCommandTerminated, r.show),
        r.signalHook.listen(r.activeContext.signalChange, r._onActiveChange),
        r.signalHook.listen(HSApp.App.getApp().signalCameraChangeStart, r._onCameraChangeStart),
        r.signalHook.listen(HSApp.App.getApp().signalCameraChangeEnd, r._onCameraChangeEnd),
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_onCameraChangeStart",
        value: function() {

            this.setHideFromCameraChanging(!0)
        }
}, {

key: "_onCameraChangeEnd",
value: function() {

    this.setHideFromCameraChanging(!1)
}
}, {

key: "setHideFromCameraChanging",
value: function(e) {

    this._hideFromCameraChanging  ! ==   e  &&  (this.node.setVisible(!e), this.context.needsRendering = !0)
}
}, {

key: "show",
value: function() {

    this.canShow() ? g(t, "show", this, 3)([]) : this.hide()
}
}, {

key: "canShow",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.getActive3DView().displayList[this.entity.id],
    n = t  &&  t.node  &&  t.node.getVisible(),
    i = e.cmdManager.current  &&  e.cmdManager.current.type  ! ==   HSFPConstants.CommandType.SmartReplaceContent;
    return this.entity instanceof HSCore.Model.Group  &&  HSCore.Util.Entity.traverseApplyFuncForEntity(this.entity, (function(t) {

        var i = e.getActive3DView().displayList[t.id];
        n = n  ||  i  &&  i.node  &&  i.node.getVisible()
    })), n  &&  !i
}
}, {

key: "_onActiveChange",
value: function(e) {

    this.activeContext.active ? (this.node.setVisible(!1), this.context.needsRendering = !0) : (this.node.setVisible(!0), this.context.needsRendering = !0)
}
}, {

key: "init",
value: function(e) {

    this.node = new d.Node;
    var t = {

        x: 0,
        y: 0,
        z: 0
    },
n = p.default.createGizmoLineMaterial(16206924, 2, {

    polygonOffsetFactor: -2
});
this.lineX = this._createLine(t, {

    x: .5,
    y: 0,
    z: 0
}, n), this.node.addChild(this.lineX), n = p.default.createGizmoLineMaterial(3309055, 2, {

polygonOffsetFactor: -2
}), this.lineY = this._createLine(t, {

x: 0,
y: .5,
z: 0
}, n), this.node.addChild(this.lineY), n = p.default.createGizmoLineMaterial(5293848, 2, {

polygonOffsetFactor: -2
}), this.lineZ = this._createLine(t, {

x: 0,
y: 0,
z: .5
}, n), this.node.addChild(this.lineZ), this.layer.addChild(this)
}
}, {

key: "_createLine",
value: function(e, t, n) {

    var i = [];
    return [e, t].forEach((function(e) {

        i.push.apply(i, (0, o.default)(Object.values(e)))
    })), T3Dx.Three2T3d.createMeshNode(T3Dx.Line2Mesh.setFromPositions(i, [], "CoordinateAxis"), n)
}
}, {

key: "draw",
value: function() {

    if (this.canShow()) {

        this.node.setVisible(this.visible);
        var e = HSApp.App.getApp().floorplan.active_camera,
        t = this.getGizmoRotation(e);
        this.lineX.setRotation(T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, 0, t.x))), this.lineY.setRotation(T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, 0, t.y))), this.lineZ.setRotation(T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(t.z, 0, 0)));
        var n = this.contentPosition,
        i = n.z,
        o = this.entity.getUniqueParent();
        i  +=  HSApp.App.getApp().floorplan.scene.getLayerAltitude(o), this.node.setTranslation(new d.Vector3(n.x, i, -n.y));
        var a = this._getGizmoScale(e, this.entity);
        this.node.setScale(a)
    } else this.node.setVisible(!1)
}
}, {

key: "getGizmoRotation",
value: function(e) {

    var t = this.contentPosition,
    n = new THREE.Vector3(0, 1, 0),
    i = new THREE.Vector3(t.x - e.x, t.y - e.y, 0),
    o = GeLib.VectorUtils.angleToIn2PI(n, i, new THREE.Vector3(0, 0, -1)),
    a = new THREE.Vector3(0, 0, 1),
    r = new THREE.Vector3(0, t.y - e.y, t.z - e.z),
    s = GeLib.VectorUtils.angleToIn2PI(a, r, new THREE.Vector3(1, 0, 0)),
    l = new THREE.Vector3(1, 0, 0),
    c = new THREE.Vector3(t.x - e.x, 0, t.z - e.z),
    u = GeLib.VectorUtils.angleToIn2PI(l, c, new THREE.Vector3(0, -1, 0));
    return {

        x: Math.abs(o % (2 * Math.PI)) > Math.PI ? 0 : Math.PI,
        y: Math.abs(u % (2 * Math.PI)) > Math.PI ? 0 : Math.PI,
        z: Math.abs(s % (2 * Math.PI)) > Math.PI ? 0 : Math.PI
    }
}
}, {

key: "_getGizmoScale",
value: function(e, t) {

    var n, i = this.contentPosition,
    o = new d.Vector3(i.x, i.y, i.z).distance(new d.Vector3(e.x, e.y, e.z));
    return e.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? n = new d.Vector3(1, 1, 1).scaleInPlace(o * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 5) : e.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? n = new d.Vector3(1, 1, 1).scaleInPlace(o * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10) : e.type   == =  HSCore.Model.CameraTypeEnum.OrthView  &&  (n = new d.Vector3(1, 1, 1).scaleInPlace(HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE)), n
}
}, {

key: "onCleanup",
value: function() {

    this.hide(), this.layer.removeChild(this), this.signalHook.dispose(), this.signalHook = void 0, HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.node = null, g(t, "onCleanup", this, 3)([])
}
}, {

key: "contentPosition",
get: function() {

    return new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z)
}
}])
}(HSApp.View.T3d.Gizmo)
}
