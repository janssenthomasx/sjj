/**
 * Module: ActiveContext
 * Original ID: 289659
 * Exports: ContentLiftController, ContentLift, ActiveType, ActiveContext
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentLiftController = t.ContentLift = t.ActiveType = t.ActiveContext = void 0;
var o = i(n(429592)),
a = i(n(126007)),
r = i(n(474653)),
s = i(n(713688)),
l = i(n(690294)),
c = i(n(684190)),
u = i(n(999944)),
d = n(367441),
p = n(770439),
h = i(n(941587));

function f(e, t, n) {

    return t = (0, r.default)(t),
    (0, a.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, r.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.ActiveType = {

    top: "top",
    bottom: "bottom",
    near: "near",
    far: "far",
    left: "left",
    right: "right",
    xy: "xy",
    yz: "yz",
    xz: "xz"
},
t.ActiveContext = function() {

    return (0, u.default)((function e() {

        (0, c.default)(this, e), this.active = void 0, this.signalChange = new HSCore.Util.Signal(this)
    }), [{

        key: "setActive",
        value: function(e) {

            this.active = e, this.signalChange.dispatch()
        }
}, {

key: "setHover",
value: function(e) {

    this.hoverType = e, this.signalChange.dispatch()
}
}])
}();
var m = "top",
v = "bottom";
(t.ContentLift = function(e) {

    function t(e, n, i, a, r, s, l, u) {

        var d;
        return (0, c.default)(this, t), (d = f(this, t, s ? [e, n, i, s] : [e, n, i, new y(i, e, void 0, l, u)])).defaultColor = 3309055, d.activeColor = 24063, d.content = i, d.contentBoundingLength = r  ||  Math.max(i.XSize, i.YSize, i.ZSize), d.activeType = l, d.activeContext = u, d.positionUpdateSuspended = !1, d.rotation = 0, d.scaleX = HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE * d.contentBoundingLength / 3, d.scaleY = HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE * d.contentBoundingLength / 2, d.scaleRadius = 1, d.direction = "top", d.draging = !0, d._hideFromCameraChanging = !1, d.signalHook1 = new HSCore.Util.SignalHook((0, o.default)(d)), d.signalHook1.listen(d.activeContext.signalChange, d._onActiveChange), d.signalHook1.listen(d.context.signalCameraChanged, d._onContentFieldChange), d.signalHook.listen(d.content.signalFieldChanged, d._onContentFieldChange), d.signalHook.listen(d.content.signalDirty, d._onContentFieldChange), d.signalHook.listen(HSApp.App.getApp().cmdManager.signalCommandTerminated, d._onContentFieldChange), d.signalHook.listen(HSApp.App.getApp().signalCameraChangeStart, d._onCameraChangeStart), d.signalHook.listen(HSApp.App.getApp().signalCameraChangeEnd, d._onCameraChangeEnd), d._initMesh(e), d._updateGizmoShow(), d.layer.addChild((0, o.default)(d)), d._setMeshOpacity(d.node, .75), (0, o.default)(d)
    }
return (0, l.default)(t, e), (0, u.default)(t, [{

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
n = new d.Node,
i = new d.Node;
n.addChild(i);
var o = new d.Node;
n.addChild(o);
var a = new d.Node;
a.addChild(n), t.mesh = a, t.strokeMesh = o;
for (var r = e.paths, s = 0; s < r.length; s++) {

    var l = r[s],
    c = l.userData.style.fill;
    if (void 0  ! ==   c  &&  "none"  ! ==   c)
    for (var u = h.default.createGizmoMaterial(d.MeshBasicMaterial, {

        color: HSApp.View.T3d.Util.cssColorToNumber(c),
        opacity: l.userData.style.fillOpacity,
        cullMode: d.RasterizerCullMode.CM_None,
        transparent: !0
    }), p = l.toShapes(!0), f = 0; f < p.length; f++) {

    var g = p[f],
    m = new THREE.ShapeBufferGeometry(g),
    v = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(m), u);
    i.addChild(v)
}
var y = l.userData.style.stroke;
if (void 0  ! ==   y  &&  "none"  ! ==   y)
for (var b = h.default.createGizmoMaterial(d.MeshBasicMaterial, {

    color: HSApp.View.T3d.Util.cssColorToNumber(y),
    opacity: l.userData.style.strokeOpacity,
    cullMode: d.RasterizerCullMode.CM_None,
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
var w = new d.Matrix,
T = n.getLocalTransform().getMatrix(),
M = n.getWorldBoundingBox(),
P = M.getCenter();
d.Matrix.TranslationToRef(-P.x, -P.y, P.z, w), T = T.multiply(w), P.copyFrom(M.getSize());
var E = Math.max(P.x, P.y, P.z);
return d.Matrix.ScalingToRef(.7 / E, .7 / E, 1, w), T = T.multiply(w), d.Matrix.RotationXToRef(Math.PI, w), T = T.multiply(w), n.setLocalMatrix(T), t
}
}, {

key: "_initMesh",
value: function() {

    var e = p.ContentMovement._meshData,
    t = this._buildMesh(e.data);
    this.arrowMesh = t.mesh, this.node  ||  (this.node = new d.Node("contentlift"), this.moveBtn = this.arrowMesh, this.node.addChild(this.moveBtn), this.dirty = !0, this.layer.addChild(this))
}
}, {

key: "_setMeshOpacity",
value: function(e, t) {

    e.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setOpacity(t)
    })), this.context.needsRendering = !0
}
}, {

key: "_setMeshColor",
value: function(e, t) {

    e.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setColor(t)
    })), this.context.needsRendering = !0
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this.hide(), this.layer.removeChild(this), this.signalHook1.dispose(), this.signalHook1 = void 0, HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.node = null, (e = t, n = "onCleanup", i = this, o = 3, a = (0, s.default)((0, r.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "show",
value: function() {

    this.node.setVisible(!0), this.context.needsRendering = !0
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

key: "_updateGizmoScale",
value: function(e, t) {

    var n, i, o, a = this.context.application.floorplan,
    r = a.scene.getLayerAltitude(a.scene.activeLayer),
    s = this.contentPosition,
    l = new d.Vector3(s.x, s.y, s.z + r).distance(new d.Vector3(e.x, e.y, e.z));
    return e.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? (n = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10), i = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 6), o = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 4)) : e.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? (n = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 20), i = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 12), o = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 8)) : e.type   == =  HSCore.Model.CameraTypeEnum.OrthView  &&  (l = e.zoom, n = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 20), i = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 12), o = new d.Vector3(1, 1, 1).scaleInPlace(l * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 8)), [n, i, o]
}
}, {

key: "_updateGizmoShow",
value: function() {

    if (this.activeContext.active  &&  this.activeContext.active  ! ==   this.activeType) this.hide();
    else {

        var e = HSApp.App.getApp().floorplan.active_camera,
        t = this.content,
        n = this._updateGizmoScale(e, t);
        this.scaleX = n[0].x, this.scaleY = n[1].y, this.scaleRadius = n[2].x;
        var i = this.getAngleX(e);
        this.rotation = i;
        var o = this.getAngleY(e);
        this.draging  &&  (o > 0  &&  o  <=  Math.PI ? this.direction = m : o > Math.PI  &&  o  <=  2 * Math.PI  &&  (this.direction = v)), this.show(), this.updateMesh()
    }
}
}, {

key: "getAngleY",
value: function(e) {

    var t = this.contentPosition,
    n = new THREE.Vector3(0, 1, 0),
    i = new THREE.Vector3(0, t.y - e.y, t.z - e.z);
    return e.view_type   == =  HSCore.Model.CameraViewTypeEnum.Orthographic  &&  (i = new THREE.Vector3(0, e.target_y - e.y, e.target_z - e.z)), GeLib.VectorUtils.angleToIn2PI(n, i, new THREE.Vector3(-1, 0, 0))
}
}, {

key: "getAngleX",
value: function(e) {

    var t = this.contentPosition,
    n = new THREE.Vector3(0, 1, 0),
    i = new THREE.Vector3(t.x - e.x, t.y - e.y, 0);
    return e.view_type   == =  HSCore.Model.CameraViewTypeEnum.Orthographic  &&  (i = new THREE.Vector3(e.target_x - e.x, e.target_y - e.y, 0)), GeLib.VectorUtils.angleToIn2PI(n, i, new THREE.Vector3(0, 0, -1))
}
}, {

key: "updateMesh",
value: function() {

    this.positionUpdateSuspended  ||  (this.moveBtn.setScale(new d.Vector3(this.scaleX, this.scaleY, 1)), this.moveBtn.setRotation(this.getContentRotation()), this.moveBtn.setTranslation(this._getPosition())), this.context.needsRendering = !0
}
}, {

key: "onDragStart",
value: function(e) {

    return this.draging = !1, !1
}
}, {

key: "onDragEnd",
value: function(e) {

    return this.draging = !0, !1
}
}, {

key: "getContentRotation",
value: function() {

    return this.direction   == =  m ? T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, -this.rotation, 0)) : this.direction   == =  v ? T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, -this.rotation, Math.PI)) : void 0
}
}, {

key: "_getPosition",
value: function() {

    var e = this.contentPosition,
    t = (this.contentBoundingLength + .1) * this.scaleRadius,
    n = e.z,
    i = this.content.getUniqueParent();
    return n  +=  HSApp.App.getApp().floorplan.scene.getLayerAltitude(i), this.direction   == =  m ? new d.Vector3(e.x, n + t + HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_HEIGHT_OFFSET, -e.y) : this.direction   == =  v ? new d.Vector3(e.x, n - t + HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_HEIGHT_OFFSET, -e.y) : void 0
}
}, {

key: "contentPosition",
get: function() {

    return new THREE.Vector3(this.content.x, this.content.y, this.content.z)
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    if (this) {

        var e = !0,
        t = HSApp.App.getApp();
        if (t.cmdManager.current) {

            var n = [HSFPConstants.CommandType.MoveContent, "hsw.plugin.customization.DuplicateSequence", HSFPConstants.CommandType.PlaceProduct, HSFPConstants.CommandType.DuplicateSequence, "hsw.plugin.customization.AddModelCollection", "hsw.plugin.customization.PlaceModelCollection"];
            this._hideFromCameraChanging  ||  n.includes(t.cmdManager.current.type) ? this.activeContext.active ? this.activeContext.active  ! ==   this.activeType  &&  (e = !1) : e = !1 : t.cmdManager.current.type   == =  HSFPConstants.CommandType.RotateContent  &&  (e = !1)
        }
    var i = t.getActive3DView().displayList[this.entity.id];
    i  &&  i.node  &&  !i.node.getVisible()  &&  (e = !1), e ? this._updateGizmoShow() : this.hide()
} else this._updateGizmoShow()
}
}, {

key: "onMouseMove",
value: function(e) {

    if (this.context) return this._setMeshOpacity(this.node, 1), this._setMeshColor(this.node, this.activeColor), this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer), !1
}
}, {

key: "onMouseOut",
value: function(e) {

    var t = !!HSApp.App.getApp().cmdManager.current;
    this.context  &&  !t  &&  (this._setMeshOpacity(this.node, .75), this._setMeshColor(this.node, this.defaultColor), this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), this.context.needsRendering = !0)
}
}])
}(HSApp.View.T3d.Gizmo))._meshData = null;
var y = t.ContentLiftController = function(e) {

    function t(e, n, i, o, a) {

        var r;
        return (0, c.default)(this, t),
        r = f(this, t, [e, n]),
        e instanceof HSCore.Model.CustomizedPMInstanceModel ? r.defaultController = new HSApp.View.T3d.CustomizedPMInstanceModelController(e, n, "move") : r.defaultController = i  ||  new HSApp.View.T3d.ContentController(e, n),
        r.activeContext = a,
        r.activeType = o,
        r.originPos = r.contentPosition,
        r
    }
return (0, l.default)(t, e),
(0, u.default)(t, [{

        key: "ondragstart",
        value: function(e) {

            return this.context.document.active_camera.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? e.constraintInRoom = !0 : e.constraintInRoom = !1, e.moveby = "contentlift", this.activeContext.setActive(this.activeType), this.defaultController.ondragstart(e), this.originPos = this.contentPosition, !0
        }
}, {

key: "ondragend",
value: function() {

    return this.activeContext.setActive(void 0), !0
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = this.contentPosition;
    if (e.linearMove = !0, e.offset) {

        e.offset[2] = e.offset[1], e.offset[0] = 0, e.offset[1] = 0;
        var n = HSApp.View.T3d.Util.ModelSpaceToViewSpace(t);
        e.modelToScreen = HSApp.View.T3d.Util.ModelToScreenFactor(new d.Vector3(n.x, n.y, n.z), this.context);
        var i = {

            x: t.x,
            y: t.y,
            z: this.originPos.z + e.offset[2] + 30 / e.modelToScreen
        },
    o = {

        x: t.x,
        y: t.y,
        z: i.z - 1
    };
e.vectors = [{

        start: i,
        end: o
    }]
}
return e.moveby = "contentlift", e
}
}, {

key: "composedragendparam",
value: function(e) {

    e.trackingMouse = !0;
    var t = HSApp.App.getApp().activeEnvironmentId;
    if (t   == =  HSFPConstants.Environment.ManualLighting  ||  t   == =  HSFPConstants.Environment.Render) {

        var n = HSApp.Util.Light.getLightTypeNameInCHN(this.entity);
        n  &&  HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Render, "plugin_render_lighting_blue_axis_drag", {

            sLightName: n
        })
}
return e
}
}, {

key: "onmousedown",
value: function() {
}
}, {

key: "contentPosition",
get: function() {

    return new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z)
}
}])
}(HSApp.View.Base.DisplayController)
}
