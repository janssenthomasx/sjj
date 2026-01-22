/**
 * Module: ContentRotation
 * Original ID: 449406
 * Exports: ContentRotationController, ContentRotation
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentRotationController = t.ContentRotation = void 0;
var o,
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = n(289659),
h = i(n(941587));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function m(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var v = n(204106),
y = n(136753),
b = t.ContentRotation = function(e) {

    function t(e, n, i, o, r, s, l) {

        var c;
        return (0, a.default)(this, t),
        (c = f(this, t, [e, n, i, r  ||  new _(i, e, void 0, void 0, s, l)])).content = void 0,
        c.is1080 = void 0,
        c.signalHook1 = void 0,
        c.content_start_rotation = void 0,
        c.rotation = void 0,
        c.view_rotation = void 0,
        c.start_angle = void 0,
        c.contentBoundingLength = void 0,
        c.activeType = void 0,
        c.activeContext = void 0,
        c.positionUpdateSuspended = !1,
        c._hideFromCameraChanging = !1,
        c.defaultColor = void 0,
        c.activeColor = void 0,
        c.rotationMesh = void 0,
        c.fullMesh = void 0,
        c.fillMesh = void 0,
        c.strokeMesh = void 0,
        c.ring = void 0,
        c.meshGroup = void 0,
        c._enableRotationSnap = !0,
        c.content = i,
        c.is1080 = !0,
        c.content_start_rotation = void 0,
        c.rotation = 0,
        c.view_rotation = 0,
        c.start_angle = 0,
        c.contentBoundingLength = o  ||  Math.max(i.XSize, i.YSize, i.ZSize),
        c.activeType = s,
        c.activeContext = l,
        c.positionUpdateSuspended = !1,
        c._hideFromCameraChanging = !1,
        c.signalHook1 = new HSCore.Util.SignalHook(c),
        c.signalHook1.listen(c.activeContext.signalChange, c._onActiveChange),
        c.signalHook1.listen(c.context.signalCameraChanged, c._onContentFieldChange),
        c.signalHook.listen(c.content.signalFieldChanged, c._onContentFieldChange),
        c.signalHook.listen(c.content.signalDirty, c._onContentFieldChange),
        c.signalHook.listen(HSApp.App.getApp().cmdManager.signalCommandTerminated, c._onContentFieldChange),
        c.signalHook.listen(HSApp.App.getApp().signalCameraChangeStart, c._onCameraChangeStart),
        c.signalHook.listen(HSApp.App.getApp().signalCameraChangeEnd, c._onCameraChangeEnd),
        c.controller.setListener(c),
        c._initMesh(),
        c.defaultColor = c.checkIsRotateable() ? 3309055 : 9868955,
        c.activeColor = 24063,
        c._setMeshColor(c.rotationMesh, c.defaultColor),
        c._setMeshOpacity(c.rotationMesh, c.isMainRotate() ? .75 : .5),
        c._enableRotationSnap = !(c.content instanceof HSCore.Model.Light),
        c.dirty = !0,
        c
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_buildMesh",
        value: function(e) {

            var t = {

                mesh: void 0,
                strokeMesh: void 0
            },
        n = new d.Node,
        i = new d.Node;
        i.setName("fillMesh"), n.addChild(i);
        var o = new d.Node;
        o.setName("strokeMesh"), n.addChild(o), t.mesh = n, t.strokeMesh = o;
        for (var a = e.paths, r = 0; r < a.length; r++) {

            var s = a[r],
            l = s.userData.style.fill;
            if (void 0  ! ==   l  &&  "none"  ! ==   l)
            for (var c = h.default.createGizmoMaterial(d.MeshBasicMaterial, {

                color: HSApp.View.T3d.Util.cssColorToNumber(l),
                opacity: s.userData.style.fillOpacity,
                cullMode: d.RasterizerCullMode.CM_None,
                transparent: !0,
                depthTest: !1
            }), u = s.toShapes(!0), p = 0; p < u.length; p++) {

            var f = u[p],
            g = new THREE.ShapeBufferGeometry(f),
            m = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(g), c);
            m.setName(s.userData.node.id), i.addChild(m)
        }
    var v = s.userData.style.stroke;
    if (void 0  ! ==   v  &&  "none"  ! ==   v) {

        var y = void 0;
        y = s.userData.node.getAttribute("stroke-dasharray") ? h.default.createGizmoLineMaterial(HSApp.View.T3d.Constants.CONTENT_POINT_MARKER_END_LINE_COLOR, s.userData.style.strokeWidth, {

            dashSize: 40,
            gapSize: 40
        }) : h.default.createGizmoLineMaterial(HSApp.View.T3d.Util.cssColorToNumber(v), 1, {

        opacity: s.userData.style.strokeOpacity,
        transparent: !0
    });
for (var b = 0, _ = s.subPaths.length; b < _; b++) {

    var C = s.subPaths[b].getPoints();
    if (C  &&  C.length > 0) {

        var k = C.map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: e.z  ||  0
            }
    })),
x = T3Dx.Three2T3d.createMeshNode(T3Dx.Line2Mesh.setFromPositions(HSApp.View.T3d.Util.convertPositionsToLineSegments(k), [], "ContentRotation"), y);
o.addChild(x)
}
}
}
}
return t
}
}, {

key: "_initMesh",
value: function() {

    this.node = new d.Node, this.meshGroup = new d.Node;
    var e = new d.Matrix,
    n = this._buildMesh(t._meshData.ringMeshData.data);
    this.ring = n.mesh, this.ring.setName("ring");
    var i = this.ring.getLocalTransform().getMatrix(),
    o = this.ring.getWorldBoundingBox(),
    a = o.getCenter();
    d.Matrix.TranslationToRef(-a.x, -a.y, 0, e), i = i.multiply(e), a.copyFrom(o.getSize());
    var r = Math.max(a.x, a.y, a.z);
    d.Matrix.ScalingToRef(2 / r, 2 / r, 2, e), i = i.multiply(e), this.activeType   == =  p.ActiveType.xy ? (d.Matrix.RotationXToRef(Math.PI / 2, e), i = i.multiply(e)) : this.activeType   == =  p.ActiveType.xz ? (d.Matrix.RotationYToRef(Math.PI / 2, e), i = i.multiply(e)) : (this.activeType, p.ActiveType.yz), this.ring.setLocalMatrix(i), this.node.addChild(this.ring), this.ring.setVisible(!1), this.ring.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

        e.setRenderOrder(0);
        var t = e.getMaterial();
        t  &&  (t.setDepthTest(!1), t.setRenderGroupId(HSApp.View.T3d.Constants.HS_RPG_OUTLINE_STRUCTURE))
    })), n.strokeMesh.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

    e.setRenderOrder(1)
}));
var s = this.ring.getChild(0).getChild(0);
i = s.getLocalTransform().getMatrix(), a = (o = s.getWorldBoundingBox()).getCenter(), d.Matrix.TranslationToRef(-a.x, -a.y, 0, e), i = i.multiply(e), d.Matrix.ScalingToRef(20, 20, 20, e), i = i.multiply(e), s.setLocalMatrix(i), n = this._buildMesh(t._meshData.rotateMeshData.data), this.fullMesh = n.mesh, this.strokeMesh = this.fullMesh.getChild(1), this.fillMesh = this.fullMesh.getChild(0), this.fullMesh.setName("rotation"), i = this.fullMesh.getLocalTransform().getMatrix(), o = this.fullMesh.getWorldBoundingBox(), d.Matrix.TranslationToRef(-o.min.x, -o.max.y, 0, e), i = i.multiply(e), a = o.getSize(), r = Math.max(a.x, a.y, a.z), d.Matrix.ScalingToRef(1 / r, 1 / r, 1, e), i = i.multiply(e), this.activeType   == =  p.ActiveType.xy ? (d.Matrix.RotationXToRef(Math.PI / 2, e), i = i.multiply(e)) : this.activeType   == =  p.ActiveType.xz ? (d.Matrix.RotationXToRef(Math.PI, e), i = i.multiply(e), d.Matrix.RotationYToRef(Math.PI / 2, e), i = i.multiply(e)) : this.activeType   == =  p.ActiveType.yz  &&  (d.Matrix.RotationXToRef(Math.PI, e), i = i.multiply(e)), this.fullMesh.setLocalMatrix(i), this.fullMesh.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

    var t = e.getMaterial();
    t  &&  t.setDepthTest(!1)
})), this.rotationMesh = this.fullMesh.getChild(0).getChild(0), this.fullMesh.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

e.setRenderOrder(2);
var t = e.getMaterial();
t  &&  t.setDepthTest(!1)
})), this.meshGroup.addChild(this.fullMesh), this.node.addChild(this.meshGroup), this.layer.addChild(this)
}
}, {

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

key: "onCleanup",
value: function() {

    this.hide(), this.layer.removeChild(this), HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.node = null, this.controller.setListener(null), this.signalHook1.dispose(), this.signalHook1 = void 0, m(t, "onCleanup", this, 3)([])
}
}, {

key: "_onActiveChange",
value: function(e) {

    this.activeContext.active   == =  this.activeType  ||  (this.activeContext.hoverType   == =  this.activeType ? this.checkIsRotateable()  &&  this._setMeshOpacity(this.rotationMesh, 1) : this.activeContext.active ? this._setMeshOpacity(this.rotationMesh, 0) : this.activeContext.hoverType ? this._setMeshOpacity(this.rotationMesh, .2) : this.isMainRotate() ? this._setMeshOpacity(this.rotationMesh, .75) : this._setMeshOpacity(this.rotationMesh, .5)), this.activeContext.active ? this.activeContext.active   == =  this.activeType ? (this.dirty = !0, this.updateRingMesh()) : this.hide() : (this.ring  &&  (this.layer.removeChild(this), this.ring.setVisible(!1), this.layer.addChild(this)), this.dirty = !0)
}
}, {

key: "_initStartGizmoRotation",
value: function() {

    var e = HSApp.App.getApp().floorplan.active_camera,
    t = this.content,
    n = new THREE.Vector3(0, 1, 0),
    i = new THREE.Vector3(t.x - e.x, t.y - e.y, 0),
    o = GeLib.VectorUtils.angleToIn2PI(n, i, new THREE.Vector3(0, 0, -1)),
    a = new THREE.Vector3(0, 1, 0),
    r = new THREE.Vector3(0, t.y - e.y, t.z - e.z),
    s = GeLib.VectorUtils.angleToIn2PI(a, r, new THREE.Vector3(-1, 0, 0)),
    l = new THREE.Vector3(1, 0, 0),
    c = new THREE.Vector3(t.x - e.x, 0, t.z - e.z),
    u = GeLib.VectorUtils.angleToIn2PI(l, c, new THREE.Vector3(0, -1, 0)),
    d = 0;
    return this.activeType   == =  p.ActiveType.xy ? o > 0  &&  o  <=  .5 * Math.PI ? d = 1 * Math.PI : o > .5 * Math.PI  &&  o  <=  Math.PI ? d = -1.5 * Math.PI : o > Math.PI  &&  o  <=  1.5 * Math.PI ? d = 0 * Math.PI : o > 1.5 * Math.PI  &&  o  <=  2 * Math.PI  &&  (d = -.5 * Math.PI) : this.activeType   == =  p.ActiveType.xz ? s > 0  &&  s  <=  .5 * Math.PI ? d = .5 * Math.PI : s > .5 * Math.PI  &&  s  <=  Math.PI ? d = 0 * Math.PI : s > Math.PI  &&  s  <=  1.5 * Math.PI ? d = 1.5 * Math.PI : s > 1.5 * Math.PI  &&  s  <=  2 * Math.PI  &&  (d = 1 * Math.PI) : this.activeType   == =  p.ActiveType.yz  &&  (u > 0  &&  u  <=  .5 * Math.PI ? d = 1 * Math.PI : u > .5 * Math.PI  &&  u  <=  Math.PI ? d = 1.5 * Math.PI : u > Math.PI  &&  u  <=  1.5 * Math.PI ? d = 0 * Math.PI : u > 1.5 * Math.PI  &&  u  <=  2 * Math.PI  &&  (d = .5 * Math.PI)), d
}
}, {

key: "initStartRotation",
value: function() {

    this.activeType   == =  p.ActiveType.xy ? this.content_start_rotation = this.entity.ZRotation : this.activeType   == =  p.ActiveType.xz ? this.content_start_rotation = this.entity.YRotation : this.activeType   == =  p.ActiveType.yz  &&  (this.content_start_rotation = this.entity.XRotation)
}
}, {

key: "_getGizmoScale",
value: function(e, t) {

    var n, i = this.context.application.floorplan,
    o = i.scene.getLayerAltitude(i.scene.activeLayer),
    a = new d.Vector3(t.x, t.y, t.z + o).distance(new d.Vector3(e.x, e.y, e.z));
    return e.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? n = new d.Vector3(1, 1, 1).scaleInPlace(a * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 5) : e.type   == =  HSCore.Model.CameraTypeEnum.OrbitView ? n = new d.Vector3(1, 1, 1).scaleInPlace(a * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10) : e.type   == =  HSCore.Model.CameraTypeEnum.OrthView  &&  (a = e.zoom, n = new d.Vector3(1, 1, 1).scaleInPlace(a * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10)), n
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

key: "_updateGizmoShow",
value: function() {

    this.node.setVisible(!0), this.node.setTranslation(this._getPosition(this.content));
    var e = HSApp.App.getApp().floorplan.active_camera,
    t = this.content,
    n = this._getGizmoScale(e, t);
    this.node.setScale(n);
    var i = this._initStartGizmoRotation(),
    o = new THREE.Euler;
    this.activeType   == =  p.ActiveType.xy ? (i  -=  this.view_rotation, o.set(0, i, 0, "XYZ")) : this.activeType   == =  p.ActiveType.xz ? (i  -=  this.view_rotation, o.set(i, 0, 0, "XYZ")) : this.activeType   == =  p.ActiveType.yz  &&  (i  +=  this.view_rotation, o.set(0, 0, i, "XYZ"));
    var a = T3Dx.Three2T3d.convertThreeEulerToQuaternion(o);
    this.meshGroup.setRotation(a), this.dirty = !0, this.show(), this.context.needsRendering = !0
}
}, {

key: "hide",
value: function() {

    this.node.setVisible(!1), this.context.needsRendering = !0
}
}, {

key: "updateRingMesh",
value: function() {

    this.layer.removeChild(this), this.is1080  ||  this.activeType  ! ==   p.ActiveType.yz  &&  this.activeType  ! ==   p.ActiveType.xz ? this.ring.setVisible(!0) : this.ring.setVisible(!1), this.layer.addChild(this), this.context.needsRendering = !0
}
}, {

key: "_getPosition",
value: function(e) {

    var t = e.z,
    n = e.getUniqueParent();
    return t  +=  HSApp.App.getApp().floorplan.scene.getLayerAltitude(n), new d.Vector3(e.x, t + HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_HEIGHT_OFFSET, -e.y)
}
}, {

key: "getContentRotation",
value: function() {

    return "xy"   == =  this.activeType ? this.contentRotation = Math.round(this.content.rotation) : "xz"   == =  this.activeType ? this.contentRotation = Math.round(this.content.XRotation) : "yz"   == =  this.activeType  &&  (this.contentRotation = Math.round(this.content.YRotation)), this.contentRotation
}
}, {

key: "_onContentFieldChange",
value: function(e) {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    var e = !0,
    t = HSApp.App.getApp();
    if (t.cmdManager.current) {

        var n = [HSFPConstants.CommandType.MoveContent, "hsw.plugin.customization.DuplicateSequence", HSFPConstants.CommandType.PlaceProduct, HSFPConstants.CommandType.DuplicateSequence, "hsw.plugin.customization.AddModelCollection", "hsw.plugin.customization.PlaceModelCollection"];
        (this._hideFromCameraChanging  ||  n.includes(t.cmdManager.current.type)  ||  t.cmdManager.current.type   == =  HSFPConstants.CommandType.RotateContent  &&  this.activeContext.active  &&  this.activeContext.active  ! ==   this.activeType)  &&  (e = !1)
    }
var i = t.getActive3DView().displayList[this.entity.id];
i  &&  i.node  &&  !i.node.getVisible()  &&  (e = !1), e ? this._updateGizmoShow() : this.hide()
}
}, {

key: "getContentCircleRotation",
value: function() {

    return this.activeType   == =  p.ActiveType.xy ? T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(.5 * Math.PI, 0, this.rotation)) : this.activeType   == =  p.ActiveType.xz ? T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, -.5 * Math.PI, this.rotation)) : this.activeType   == =  p.ActiveType.yz ? T3Dx.Three2T3d.convertThreeEulerToQuaternion(new THREE.Euler(0, 0, this.rotation)) : void 0
}
}, {

key: "onDragStart",
value: function() {

    return this.initStartRotation(), !1
}
}, {

key: "onDragEnd",
value: function() {

    return this.view_rotation = 0, updateMouseTips(), this.dirty = !0, !1
}
}, {

key: "onMouseMove",
value: function(e) {

    this.context  &&  (this.checkIsRotateable()  &&  (this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.grab), this._setMeshOpacity(this.rotationMesh, 1), this._setMeshColor(this.rotationMesh, this.activeColor)), this.context.needsRendering = !0)
}
}, {

key: "onMouseOut",
value: function() {

    var e = !!HSApp.App.getApp().cmdManager.current;
    this.context  &&  !e  &&  (this.context.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), this._setMeshColor(this.rotationMesh, this.defaultColor), this._setMeshOpacity(this.rotationMesh, this.isMainRotate() ? .75 : .5), this.context.needsRendering = !0)
}
}, {

key: "onRotate",
value: function(e, t) {

    var n = THREE.Math.radToDeg(t),
    i = n;
    if (this._enableRotationSnap  &&  (!e.event  ||  !e.event.ctrlKey)) {

        var o = this.content_start_rotation,
        a = o + n,
        r = Math.round(n / 45),
        s = Math.round(a / 90),
        l = Math.abs(45 * r - n),
        c = Math.abs(90 * s - a);
        0  ==  this.content.XRotation  &&  0  ==  this.content.YRotation  ||  (c = Number.MAX_VALUE), l < 7 ? i = 45 * r : c < 7  &&  (i = 90 * s - o)
    }
i = (i + 360) % 360;
var u = THREE.Math.degToRad(i);
this.view_rotation = u;
var d = Math.round(THREE.Math.radToDeg(u));
return e.event  &&  updateMouseTips("".concat(d, "°"), {

    x: e.event.clientX,
    y: e.event.clientY
}), this.rotation = this.start_angle + u, this.dirty = !0, u
}
}, {

key: "checkIsRotateable",
value: function() {

    return "xy"   == =  this.activeType  ||  this.is1080
}
}, {

key: "isMainRotate",
value: function() {

    return "xy"   == =  this.activeType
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
b._meshData = function() {

    var e = void 0;
    if (!e) {

        e = {
        };
    var t = o.loadSVG(v),
    n = o.loadSVG(y);
    e.ringMeshData = t,
    e.rotateMeshData = n
}
return e
}();
var _ = t.ContentRotationController = function(e) {

    function t(e, n, i, o, r, s) {

        var l;
        return (0, a.default)(this, t),
        (l = f(this, t, [e, n])).view_rotation = void 0,
        l._opType = void 0,
        l.defaultController = void 0,
        l._listener = void 0,
        l.activeType = void 0,
        l._enableOrientationSnap = void 0,
        l._enableOrientationSnap = l.entity instanceof HSCore.Model.Light,
        l._listener = null,
        l.view_rotation = 0,
        l._opType = i  ||  HSFPConstants.CommandType.RotateContent,
        e instanceof HSCore.Model.CustomizedPMInstanceModel ? (l.defaultController = new HSApp.View.T3d.CustomizedPMInstanceModelController(e, n, "rotate"), l._opType = HSFPConstants.CommandType.RotateCustomizedPMInstanceModel) : l.defaultController = o  ||  new HSApp.View.T3d.ContentController(e, n),
        l.activeContext = s,
        l.activeType = r,
        l.signalHook = new HSCore.Util.SignalHook(l),
        l.app = HSApp.App.getApp(),
        l.layerHeight = l.app.floorplan.scene.getLayerAltitude(e.getUniqueParent()),
        l
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "setListener",
        value: function(e) {

            this._listener = e
        }
}, {

key: "ondragstart",
value: function(e) {

    if (!this.entity.canEdit()) return !1;
    var t = this._cmdMgr.current;
    if (!t  ||  t.type   == =  HSFPConstants.CommandType.SmartReplaceContent) {

        if (this._listener.checkIsRotateable(e)) {

            t = this._cmdMgr.createCommand(this._opType, [this.entity, this.activeType, this._enableOrientationSnap]), this._cmdMgr.execute(t), this._cmd = t, this.signalHook.listen(this._cmdMgr.signalCommandTerminated, this._onCommandTerminate), this._basePoint = (new THREE.Vector3).copy(e.modelPos);
            var n = new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z + this.layerHeight);
            this._basePoint = this.get3DPos(e.modelPos, n), this.view_rotation = 0, this.activeContext.setActive(this.activeType), this._onTrackEvent()
        } else {

        this.context.document.active_camera.type   == =  HSCore.Model.CameraTypeEnum.FirstPerson ? e.constraintInRoom = !0 : e.constraintInRoom = !1, e.ignoreSnapOffset = !0, e.lightingMatrixArrangedEnable = !1, this.entity instanceof HSCore.Model.PAssembly  &&  (e.forceKeepZAxis = !0), this._opType = HSFPConstants.CommandType.MoveContent, t = this._cmdMgr.createCommand(this._opType, [this.entity, void 0, e]), this._cmdMgr.execute(t), this._cmdMgr.receive("dragstart", e), this._cmd = t
    }
return !0
}
return !1
}
}, {

key: "_onTrackEvent",
value: function() {

    if (HSApp.App.getApp().environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.ManualLighting  &&  this.entity instanceof HSCore.Model.Light) {

        var e = null;
        this.activeType   == =  p.ActiveType.xy ? e = "plugin_render_lighting_axis_blue_changed" : this.activeType   == =  p.ActiveType.xz ? e = "plugin_render_lighting_axis_red_changed" : this.activeType   == =  p.ActiveType.yz  &&  (e = "plugin_render_lighting_axis_green_changed"), e  &&  HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Render, e, {

            sLightName: HSApp.Util.Light.getLightTypeNameInCHN(this.entity),
            sTrigger: "Gizmo"
        })
}
}
}, {

key: "get3DPos",
value: function(e, t) {

    var n, i = HSApp.App.getApp().floorplan.active_camera,
    o = new THREE.Ray(new THREE.Vector3(i.x, i.y, i.z), new THREE.Vector3(e.x - i.x, e.y - i.y, e.z - i.z).normalize()),
    a = new THREE.Vector3;
    if (this.activeType   == =  p.ActiveType.xy) {

        n = new THREE.Vector3(0, 0, 1);
        var r = (new THREE.Plane).setFromNormalAndCoplanarPoint(n, t);
        o.intersectPlane(r, a)
    } else if (this.activeType   == =  p.ActiveType.xz) {

    n = new THREE.Vector3(1, 0, 0);
    var s = (new THREE.Plane).setFromNormalAndCoplanarPoint(n, t);
    o.intersectPlane(s, a)
} else if (this.activeType   == =  p.ActiveType.yz) {

n = new THREE.Vector3(0, 1, 0);
var l = (new THREE.Plane).setFromNormalAndCoplanarPoint(n, t);
o.intersectPlane(l, a)
}
return a
}
}, {

key: "_calculateRotateDelta",
value: function(e) {

    var t, n, i, o, a, r = new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z + this.layerHeight);
    HSApp.App.getApp().floorplan.active_camera;
    this.activeType   == =  p.ActiveType.xy ? (o = new THREE.Vector3(this._basePoint.x - r.x, this._basePoint.y - r.y, this._basePoint.z - r.z).normalize(), a = new THREE.Vector3(0, 0, -1)) : this.activeType   == =  p.ActiveType.xz ? (o = new THREE.Vector3(this._basePoint.x - r.x, this._basePoint.y - r.y, this._basePoint.z - r.z).normalize(), a = new THREE.Vector3(-1, 0, 0)) : this.activeType   == =  p.ActiveType.yz  &&  (o = new THREE.Vector3(this._basePoint.x - r.x, this._basePoint.y - r.y, this._basePoint.z - r.z).normalize(), a = new THREE.Vector3(0, -1, 0)), e.modelPos = e.modelPos  ||  e.groundPos  ||  new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z + this.layerHeight);
    var s = this.get3DPos(e.modelPos, r);
    t = new THREE.Vector3(s.x - r.x, s.y - r.y, s.z - r.z).normalize();
    var l = n = GeLib.VectorUtils.angleToIn2PI(o, t, a);
    return this._listener  &&  this._listener.onRotate  &&  (l = this._listener.onRotate(e, n)), i = l - this.view_rotation, this.view_rotation = l, THREE.Math.radToDeg(i)
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = this._cmdMgr.current;
    return !t  ||  this._opType  ! ==   HSFPConstants.CommandType.RotateContent  &&  !HSFPConstants.CommandType.RotateCustomizedPMInstanceModel  ||  t.type  ! ==   this._opType ? (this.defaultController.composedragmoveparam(e), e) : (e.delta = this._calculateRotateDelta(e), e)
}
}, {

key: "_onCommandTerminate",
value: function(e) {

    e.data.cmd   == =  this._cmd  &&  (this._cmd = void 0, this.activeContext.setActive(void 0), this.signalHook.unlistenAll())
}
}, {

key: "destroy",
value: function(e) {

    m(t, "destroy", this, 3)([]), this.signalHook.dispose(), this.signalHook = void 0, this.defaultController = void 0
}
}])
}(HSApp.View.Base.DisplayController)
}
