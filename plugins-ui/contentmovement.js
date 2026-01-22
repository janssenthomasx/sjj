/**
 * Module: ContentMovement
 * Original ID: 770439
 * Exports: ContentMovementController, ContentMovement
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentMovementController = t.ContentMovement = void 0;
var o,
a = i(n(684190)),
r = i(n(999944)),
s = i(n(429592)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(367441),
h = n(289659),
f = i(n(941587));

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
var v,
y = n(336751),
b = t.ContentMovement = function(e) {

    function t(e, n, i, o, r, l, c, u) {

        var d;
        return (0, a.default)(this, t),
        l ? (d = g(this, t, [e, n, o, l])).frontDirectionVector = {

            x: 0,
            y: 1,
            z: 0
        } : (d = g(this, t, [e, n, o, new _(o, e, void 0, c, u)])).frontDirectionVector = {

        x: 0,
        y: 1,
        z: 0
    },
d.content = o,
d.rotation = i,
d.activeType = c,
d.activeContext = u,
d.contentBoundingLength = r  ||  Math.max(o.XSize, o.YSize, o.ZSize),
d.positionUpdateSuspended = !1,
d.scaleX = HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE * d.contentBoundingLength / 3,
d.scaleY = HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE * d.contentBoundingLength / 2,
d.scaleRadius = 1,
d._hideFromCameraChanging = !1,
d._initMesh(e),
d.controller.setListener((0, s.default)(d)),
d.signalHook1 = new HSCore.Util.SignalHook((0, s.default)(d)),
d.signalHook1.listen(d.activeContext.signalChange, d._onActiveChange),
d.signalHook1.listen(d.context.signalCameraChanged, d._onContentFieldChange),
d.signalHook.listen(d.content.signalFieldChanged, d._onContentFieldChange),
d.signalHook.listen(d.content.signalDirty, d._onContentFieldChange),
d.signalHook.listen(HSApp.App.getApp().cmdManager.signalCommandTerminated, d._onContentFieldChange),
d.signalHook.listen(HSApp.App.getApp().signalCameraChangeStart, d._onCameraChangeStart),
d.signalHook.listen(HSApp.App.getApp().signalCameraChangeEnd, d._onCameraChangeEnd),
d._updateGizmoShow(),
d._setMeshOpacity(d.node, .75),
(0, s.default)(d)
}
return (0, d.default)(t, e),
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

    this._hideFromCameraChanging  ! ==   e  &&  (this._hideFromCameraChanging = e, this.dirty = !0)
}
}, {

key: "_buildMesh",
value: function(e) {

    var t = {
    },
n = new p.Node,
i = new p.Node;
n.addChild(i);
var o = new p.Node;
n.addChild(o);
var a = new p.Node;
a.addChild(n), t.mesh = a, t.strokeMesh = o;
for (var r = e.paths, s = 0; s < r.length; s++) {

    var l = r[s],
    c = l.userData.style.fill;
    if (void 0  ! ==   c  &&  "none"  ! ==   c)
    for (var u = f.default.createGizmoMaterial(p.MeshBasicMaterial, {

        color: HSApp.View.T3d.Util.cssColorToNumber(c),
        opacity: l.userData.style.fillOpacity,
        cullMode: p.RasterizerCullMode.CM_None,
        transparent: !0
    }), d = l.toShapes(!0), h = 0; h < d.length; h++) {

    var g = d[h],
    m = new THREE.ShapeBufferGeometry(g),
    v = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(m), u);
    i.addChild(v)
}
var y = l.userData.style.stroke;
if (void 0  ! ==   y  &&  "none"  ! ==   y)
for (var b = f.default.createGizmoMaterial(p.MeshBasicMaterial, {

    color: HSApp.View.T3d.Util.cssColorToNumber(y),
    opacity: l.userData.style.strokeOpacity,
    cullMode: p.RasterizerCullMode.CM_None,
    transparent: !0
}), _ = 0, C = l.subPaths.length; _ < C; _++) {

var k = l.subPaths[_],
x = THREE.SVGLoader.pointsToStroke(k.getPoints(), l.userData.style);
if (x) {

    var S = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(x), b);
    o.addChild(S)
}
}
}
var w = new p.Matrix,
T = n.getLocalTransform().getMatrix(),
M = n.getWorldBoundingBox(),
P = M.getCenter();
p.Matrix.TranslationToRef(-P.x, -P.y, P.z, w), T = T.multiply(w), P.copyFrom(M.getSize());
var E = Math.max(P.x, P.y, P.z);
return p.Matrix.ScalingToRef(.7 / E, .7 / E, 1, w), T = T.multiply(w), p.Matrix.RotationXToRef(Math.PI, w), T = T.multiply(w), p.Matrix.TranslationToRef(0, 0, 0, w), T = T.multiply(w), n.setLocalMatrix(T), t
}
}, {

key: "_setMeshOpacity",
value: function(e, t) {

    e.getComponentsInChildren(p.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setOpacity(t)
    })), this.context.needsRendering = !0
}
}, {

key: "_setMeshColor",
value: function(e, t) {

    e.getComponentsInChildren(p.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setColor(t)
    })), this.context.needsRendering = !0
}
}, {

key: "_initMesh",
value: function() {

    var e = t._meshData,
    n = this._buildMesh(e.data);
    this.arrowMesh = n.mesh, this.node  ||  (this.node = new p.Node, this.moveBtn = this.arrowMesh, this.setArrowDefultColor(this.moveBtn), this.node.addChild(this.moveBtn), this.dirty = !0, this.layer.addChild(this))
}
}, {

key: "setArrowDefultColor",
value: function(e) {

    var t;
    "left"   == =  this.activeType  ||  "near"   == =  this.activeType ? t = 5293848 : "far"  ! ==   this.activeType  &&  "right"  ! ==   this.activeType  ||  (t = 16206924), this._setMeshColor(e, t)
}
}, {

key: "setArrowActiveColor",
value: function(e) {

    var t;
    "left"   == =  this.activeType  ||  "near"   == =  this.activeType ? t = 4445184 : "far"  ! ==   this.activeType  &&  "right"  ! ==   this.activeType  ||  (t = 15999008), this._setMeshColor(e, t)
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this.hide(), HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.layer.removeChild(this), this.controller.setListener(null), this.signalHook1.dispose(), this.signalHook1 = void 0, this.dragging = !1, (e = t, n = "onCleanup", i = this, o = 3, a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "show",
value: function() {

    this.updateMesh(), this.node.setVisible(!0), this.context.needsRendering = !0
}
}, {

key: "hide",
value: function() {

    this.node.setVisible(!1), this.context.needsRendering = !0
}
}, {

key: "_onActiveChange",
value: function(e) {

    this.activeContext.active   == =  this.activeType  ||  (this.activeContext.hoverType   == =  this.activeType ? this._setMeshOpacity(this.node, 1) : this.activeContext.active ? this._setMeshOpacity(this.node, 0) : this.activeContext.hoverType ? this._setMeshOpacity(this.node, .2) : this._setMeshOpacity(this.node, .75))
}
}, {

key: "_getAngle",
value: function() {

    var e = HSApp.App.getApp().floorplan.active_camera,
    t = this.contentPosition,
    n = new THREE.Vector3(t.x - e.x, t.y - e.y, 0),
    i = new THREE.Vector3(0, 1, 0);
    return GeLib.VectorUtils.angleToIn2PI(i, n, new THREE.Vector3(0, 0, -1))
}
}, {

key: "_getAngleY",
value: function() {

    var e = HSApp.App.getApp().floorplan.active_camera,
    t = this.contentPosition,
    n = new THREE.Vector3(0, 1, 0),
    i = new THREE.Vector3(0, t.y - e.y, t.z - e.z);
    return GeLib.VectorUtils.angleToIn2PI(n, i, new THREE.Vector3(0, 0, -1))
}
}, {

key: "_updateGizmoScale",
value: function() {

    var e, t, n, i = this.context.application.floorplan,
    o = i.scene.getLayerAltitude(i.scene.activeLayer),
    a = HSApp.App.getApp().floorplan.active_camera,
    r = this.contentPosition,
    s = new p.Vector3(r.x, r.y, r.z + o).distance(new p.Vector3(a.x, a.y, a.z));
    return a.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? (e = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10), t = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 6), n = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 4)) : a.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? (e = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 20), t = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 12), n = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 8)) : a.type   == =  HSCore.Model.CameraTypeEnum.OrthView  &&  (s = a.zoom, e = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 20), t = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 12), n = new p.Vector3(1, 1, 1).scaleInPlace(s * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 8)), [e, t, n]
}
}, {

key: "_isTowardsCamra",
value: function() {

    var e = this._getAngle(),
    t = this.rotation;
    return t < 0  &&  (t  +=  2 * Math.PI), !(Math.cos(e - t) < 0)
}
}, {

key: "_updateGizmoShow",
value: function() {

    var e = this._updateGizmoScale();
    this.scaleX = e[0].x, this.scaleY = e[1].y, this.scaleRadius = e[2].x, this.show(), this.activeContext.active ? this.activeContext.active  ! ==   this.activeType  &&  this.hide() : this._isTowardsCamra()  ||  this.hide()
}
}, {

key: "updateMesh",
value: function() {

    this.positionUpdateSuspended  ||  (this.moveBtn.setScale(new p.Vector3(this.scaleX, this.scaleY, 1)), this.moveBtn.setTranslation(this._getPosition())), this.moveBtn.setRotation(this._getRotation()), this.context.needsRendering = !0
}
}, {

key: "getDirection",
value: function() {

    var e = this._getBaseRotation().transformVector((new p.Vector3).copyFrom(this.frontDirectionVector));
    return this.controller.setDirection(e), e
}
}, {

key: "_getPosition",
value: function() {

    var e = (this.contentBoundingLength + .1) * this.scaleRadius,
    t = this.getDirection().scaleInPlace(e),
    n = this.contentPosition,
    i = n.z,
    o = this.content.getUniqueParent();
    return i  +=  HSApp.App.getApp().floorplan.scene.getLayerAltitude(o), new p.Vector3(n.x + t.x, i + t.y + HSApp.View.T3d.Constants.CONTENT_MOVEMENT_INDICATOR_HEIGHT_OFFSET, -n.y + t.z)
}
}, {

key: "_getBaseRotation",
value: function() {

    return p.Quaternion.EulerToQuaternion(new p.Vector3(.5 * Math.PI, 0, this.rotation))
}
}, {

key: "_getRotation",
value: function() {

    var e = this._getBaseRotation(),
    t = HSApp.App.getApp().floorplan.active_camera,
    n = this.contentPosition,
    i = new THREE.Vector3(0, -1, 0),
    o = void 0;
    o = t.view_type   == =  HSCore.Model.CameraViewTypeEnum.Orthographic ? new THREE.Vector3(t.x - t.target_x, -t.z + t.target_z, -t.y + t.target_y).normalize() : new THREE.Vector3(t.x - n.x, -t.z + n.z, -t.y + n.y).normalize();
    var a = this.getDirection(),
    r = HSCore.Util.Math.getAngleCW(i, o, (new THREE.Vector3).copy(a));
    return p.Quaternion.RotationAxis(a, r).multiply(e)
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "contentPosition",
get: function() {

    return new THREE.Vector3(this.content.x, this.content.y, this.content.z)
}
}, {

key: "draw",
value: function() {

    if (this) {

        var e = !0,
        t = HSApp.App.getApp();
        if (t.cmdManager.current) {

            var n = [HSFPConstants.CommandType.MoveContent, "hsw.plugin.customization.DuplicateSequence", HSFPConstants.CommandType.PlaceProduct, HSFPConstants.CommandType.DuplicateSequence, "hsw.plugin.customization.AddModelCollection", "hsw.plugin.customization.PlaceModelCollection"];
            (this._hideFromCameraChanging  ||  n.includes(t.cmdManager.current.type))  &&  (this.activeContext.active ? this.activeContext.active  ! ==   this.activeType  &&  (e = !1) : e = !1)
        }
    var i = t.getActive3DView().displayList[this.entity.id];
    i  &&  i.node  &&  !i.node.getVisible()  &&  (e = !1), e ? this._updateGizmoShow() : this.node.setVisible(!1)
} else this._updateGizmoShow()
}
}, {

key: "onMouseMove",
value: function() {

    if (this.context) return this._setMeshOpacity(this.node, 1), this.setArrowActiveColor(this.node), this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer), !1
}
}, {

key: "onMouseOut",
value: function(e) {

    if (this.context) {

        var t = HSApp.App.getApp().cmdManager.current;
        t  &&  t.type   == =  HSFPConstants.CommandType.MoveContent  ||  (this._setMeshOpacity(this.node, .75), this.setArrowDefultColor(this.node), this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), this.context.needsRendering = !0)
    }
}
}], [{

key: "loadSVG",
value: function(e) {

    var t = new THREE.SVGLoader,
    n = {
    };
return t.load(e, (function(e) {

    n.data = e
})), n
}
}])
}(HSApp.View.T3d.Gizmo);
o = b,
b._meshData = ((v = void 0)  ||  (v = o.loadSVG(y)), v);
var _ = t.ContentMovementController = function(e) {

    function t(e, n, i, o, r) {

        var s;
        return (0, a.default)(this, t),
        (s = g(this, t, [e, n])).direction = new THREE.Vector3,
        s._listener = null,
        e instanceof HSCore.Model.CustomizedPMInstanceModel ? s.defaultController = new HSApp.View.T3d.CustomizedPMInstanceModelController(e, n, "move") : s.defaultController = i  ||  new HSApp.View.T3d.ContentController(e, n),
        s.activeContext = r,
        s.activeType = o,
        s
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "setDirection",
        value: function(e) {

            this.direction.copy(e)
        }
}, {

key: "setListener",
value: function(e) {

    this._listener = e
}
}, {

key: "ondragstart",
value: function(e) {

    return this.context.document.active_camera.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? e.constraintInRoom = !0 : e.constraintInRoom = !1, e.moveby = "contentmovement", this.activeContext.setActive(this.activeType), e.moveDir = this.direction  &&  {

        x: this.direction.x,
        y: -this.direction.z,
        z: this.direction.y
    }, this.defaultController.ondragstart(e), !0
}
}, {

key: "ondragend",
value: function() {

    this.activeContext.setActive(void 0);
    var e = HSApp.App.getApp().activeEnvironmentId;
    if (e   == =  HSFPConstants.Environment.ManualLighting  ||  e   == =  HSFPConstants.Environment.Render) {

        var t = HSApp.Util.Light.getLightTypeNameInCHN(this.entity);
        if (t) {

            var n = "plugin_render_lighting_blue_axis_drag";
            this.activeType   == =  h.ActiveType.left  ||  this.activeType   == =  h.ActiveType.near ? n = "plugin_render_lighting_green_axis_drag" : this.activeType  ! ==   h.ActiveType.far  &&  this.activeType  ! ==   h.ActiveType.right  ||  (n = "plugin_render_lighting_red_axis_drag"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Render, n, {

                sLightName: t
            })
    }
}
return !0
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = this.direction;
    if (e.linearMove = !0, e.offset) {

        var n = new THREE.Vector3(e.offset[0], e.offset[1], e.offset[2]).projectOnVector(t);
        e.offset[0] = n.x, e.offset[1] = -n.z, e.offset[2] = n.y, e.moveDir = new THREE.Vector3(t.x, -t.z, t.y)
    }
return e.moveby = "contentmovement", e
}
}, {

key: "composedragendparam",
value: function(e) {

    return e.trackingMouse = !0, e
}
}, {

key: "onmousedown",
value: function() {
}
}])
}(HSApp.View.Base.DisplayController)
}
