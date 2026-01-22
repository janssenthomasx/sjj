/**
 * Module: WFACompsRotation
 * Original ID: 852229
 * Exports: WFACompsRotation
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFACompsRotation = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(367441),
d = n(815362),
p = n(635589),
h = n(518193),
f = n(289659),
g = i(n(941587)),
m = n(122206),
v = n(449406),
y = n(44182);

function b(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}

function C(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.WFACompsRotation = function(e) {

    function t(e, n, i, a, r, s, l) {

        var c;
        return (0, o.default)(this, t),
        (c = b(this, t, [e, n, i, a, r, s, l  ||  new k(i, e)])).ringNode = void 0,
        c.rotationMesh = void 0,
        c._startRotation = void 0,
        c._curRotation = void 0,
        c._curRotation = 0,
        c._startRotation = 0,
        c._initMesh(),
        c._setNormalStyler(),
        c
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "_isMainRotate",
        value: function() {

            return this._activeType   == =  f.ActiveType.xy
        }
}, {

key: "_onActiveChange",
value: function() {

    if (C(t, "_onActiveChange", this, 3)([]), this._activeContext.active  ! ==   this._activeType) {

        var e = this._activeContext.active ? 0 : this._isMainRotate() ? y.RotationColor.normalArcColor_xy : y.RotationColor.normalOpacity;
        this._setMeshColor(this.rotationMesh, void 0, e), this.ringNode.setVisible(!1)
    } else this.ringNode.setVisible(!0)
}
}, {

key: "onDragStart",
value: function() {

    return this._initStartRotation(), !1
}
}, {

key: "onDragEnd",
value: function() {

    return this._curRotation = 0, updateMouseTips(), this.dirty = !0, !1
}
}, {

key: "onMouseMove",
value: function() {

    return C(t, "onMouseMove", this, 3)([])  &&  this.context.cursorStatus.setCurrentStatus(h.HSApp.View.CursorEnum.grab), !1
}
}, {

key: "onRotate",
value: function(e, t) {

    var n = THREE.Math.radToDeg(t),
    i = n;
    if (!e.event  ||  !e.event.ctrlKey) {

        var o = this._startRotation,
        a = o + n,
        r = Math.round(n / 45),
        s = Math.round(a / 90),
        l = Math.abs(45 * r - n),
        c = Math.abs(90 * s - a),
        u = this.contents[0];
        0  ==  u.XRotation  &&  0  ==  u.YRotation  ||  (c = Number.MAX_VALUE), l < 7 ? i = 45 * r : c < 7  &&  (i = 90 * s - o)
    }
i = (i + 360) % 360;
var d = THREE.Math.degToRad(i);
this._curRotation = d;
var p = Math.round(THREE.Math.radToDeg(d));
return e.event  &&  updateMouseTips("".concat(p, "°"), {

    x: e.event.clientX,
    y: e.event.clientY
}), d
}
}, {

key: "_initStartRotation",
value: function() {

    var e = this.contents[0];
    this._activeType   == =  f.ActiveType.xy ? this._startRotation = e.ZRotation : this._activeType   == =  f.ActiveType.yz ? this._startRotation = e.YRotation : this._activeType   == =  f.ActiveType.xz  &&  (this._startRotation = e.XRotation)
}
}, {

key: "_updateNodeTransform",
value: function() {

    var e = this._getGizmoPosition(),
    t = this._getGizmoScale(),
    n = this._getGizmoRotation(),
    i = this._getCoordRotation();
    this.node.setTranslation(new u.Vector3(e.x, e.z, -e.y)), this.node.setScale(new u.Vector3(t.x, t.z, t.y)), this.node.setRotation(new u.Quaternion(i.x, i.z, -i.y, i.w)), this.rotationMesh.setRotation(new u.Quaternion(n.x, n.z, -n.y, n.w))
}
}, {

key: "_getGizmoScale",
value: function() {

    var e, t = this.getBottomCenterPos(),
    n = h.HSApp.App.getApp().floorplan.active_camera,
    i = new d.Vector3(t.x, t.y, t.z).distanceTo(new d.Vector3(n));
    switch (n.type) {

        case p.HSCore.Model.CameraTypeEnum.FirstPerson:
        e = i * y.RotationScaleFactor.FPScale;
        break;
        case p.HSCore.Model.CameraTypeEnum.OrbitView:
        e = i * y.RotationScaleFactor.OrbitScale;
        break;
        case p.HSCore.Model.CameraTypeEnum.OrthView:
        default:
        e = (i = n.zoom) * y.RotationScaleFactor.OrthScale
    }
return new d.Vector3(e, e, e)
}
}, {

key: "_getGizmoPosition",
value: function() {

    var e = this.getBottomCenterPos();
    return e.z  +=  h.HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_HEIGHT_OFFSET, e
}
}, {

key: "_getGizmoRotation",
value: function() {

    var e = h.HSApp.App.getApp().floorplan.active_camera,
    t = this.getBottomCenterPos(),
    n = new d.Vector3(e).subtracted(t),
    i = this._getDirection(),
    o = i.zeroDir,
    a = i.normal,
    r = i.basicNormal,
    s = this._getAngle(n, o, a),
    l = 0;
    return s > 0  &&  s  <=  .5 * Math.PI ? l = 0 * Math.PI : s > .5 * Math.PI  &&  s  <=  Math.PI ? l = -.5 * Math.PI : s > Math.PI  &&  s  <=  1.5 * Math.PI ? l = 1 * Math.PI : s > 1.5 * Math.PI  &&  s  <=  2 * Math.PI  &&  (l = .5 * Math.PI), l  +=  this._curRotation, (new d.Quaternion).setFromAxisAngle(r, l)
}
}, {

key: "_getDirection",
value: function() {

    var e, t, n;
    switch (this._activeType) {

        case f.ActiveType.yz:
        e = this._coord.getDz(), t = this._coord.getDx(), n = y.ConstantVector.yzNormal;
        break;
        case f.ActiveType.xz:
        e = this._coord.getDx(), t = this._coord.getDy(), n = y.ConstantVector.xzNormal;
        break;
        case f.ActiveType.xy:
        default:
        e = this._coord.getDy(), t = this._coord.getDz(), n = y.ConstantVector.xyNormal
    }
return {

    zeroDir: e,
    normal: t,
    basicNormal: n
}
}
}, {

key: "_setNormalStyler",
value: function() {

    this._isMainRotate() ? this._setMeshColor(this.rotationMesh, y.RotationColor.normalArcColor_xy, y.RotationColor.normalOpacity_xy) : this._setMeshColor(this.rotationMesh, y.RotationColor.normalArcColor, y.RotationColor.normalOpacity)
}
}, {

key: "_setHoverStyler",
value: function() {

    this._setMeshColor(this.rotationMesh, y.RotationColor.hoverArcColor, y.RotationColor.hoverOpacity)
}
}, {

key: "_buildMesh",
value: function(e) {

    var t = new u.Node,
    n = new u.Node,
    i = new u.Node;
    t.addChild(n), t.addChild(i);
    for (var o = {

        node: t,
        strokeMesh: i
    }, a = e.paths, r = 0; r < a.length; r++) {

    var s = a[r],
    l = s.userData.style.fill;
    if (void 0  ! ==   l  &&  "none"  ! ==   l)
    for (var c = g.default.createGizmoMaterial(u.MeshBasicMaterial, {

        color: h.HSApp.View.T3d.Util.cssColorToNumber(l),
        opacity: s.userData.style.fillOpacity,
        cullMode: u.RasterizerCullMode.CM_None,
        transparent: !0,
        depthTest: !1
    }), d = s.toShapes(!0), p = 0; p < d.length; p++) {

    var f = d[p],
    m = new THREE.ShapeBufferGeometry(f),
    v = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(m), c);
    v.setName(s.userData.node.id), n.addChild(v)
}
var y = s.userData.style.stroke;
if (void 0  ! ==   y  &&  "none"  ! ==   y) {

    var b = void 0;
    b = s.userData.node.getAttribute("stroke-dasharray") ? g.default.createGizmoLineMaterial(h.HSApp.View.T3d.Constants.CONTENT_POINT_MARKER_END_LINE_COLOR, s.userData.style.strokeWidth, {

        dashSize: 40,
        gapSize: 40
    }) : g.default.createGizmoLineMaterial(h.HSApp.View.T3d.Util.cssColorToNumber(y), 1, {

    opacity: s.userData.style.strokeOpacity,
    transparent: !0
});
for (var _ = 0, C = s.subPaths.length; _ < C; _++) {

    var k = s.subPaths[_].getPoints();
    if (k  &&  k.length > 0) {

        var x = k.map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: e.z  ||  0
            }
    })),
S = T3Dx.Three2T3d.createMeshNode(T3Dx.Line2Mesh.setFromPositions(h.HSApp.View.T3d.Util.convertPositionsToLineSegments(x), [], "ContentRotation"), b);
i.addChild(S)
}
}
}
}
return o
}
}, {

key: "_initMesh",
value: function() {

    this.node = new u.Node, this.rotationMesh = new u.Node;
    var e = new u.Matrix,
    t = this._buildMesh(this.meshData.ringMeshData.data);
    this.ringNode = t.node;
    var n = this.ringNode.getLocalTransform().getMatrix(),
    i = this.ringNode.getWorldBoundingBox(),
    o = i.getCenter();
    u.Matrix.TranslationToRef(-o.x, -o.y, o.z, e), n = n.multiply(e);
    var a = i.getSize(),
    r = Math.max(a.x, a.y, a.z);
    u.Matrix.ScalingToRef(2 / r, 2 / r, 2, e), n = n.multiply(e), this._activeType   == =  f.ActiveType.xy ? (u.Matrix.RotationXToRef(Math.PI / 2, e), n = n.multiply(e)) : this._activeType   == =  f.ActiveType.yz ? (u.Matrix.RotationYToRef(Math.PI / 2, e), n = n.multiply(e)) : (this._activeType, f.ActiveType.xz), this.ringNode.setLocalMatrix(n), this.node.addChild(this.ringNode), this.ringNode.setVisible(!1), this.ringNode.getComponentsInChildren(u.MeshComponent).forEach((function(e) {

        e.setRenderOrder(0);
        var t = e.getMaterial();
        t  &&  t.setDepthTest(!1)
    })), t.strokeMesh.getComponentsInChildren(u.MeshComponent).forEach((function(e) {

    e.setRenderOrder(1)
}));
var s = t.node.getChild(0).getChild(0);
n = s.getLocalTransform().getMatrix(), o = (i = s.getWorldBoundingBox()).getCenter(), u.Matrix.TranslationToRef(-o.x, -o.y, -o.z, e), n = n.multiply(e), u.Matrix.ScalingToRef(20, 20, 20, e), n = n.multiply(e), s.setLocalMatrix(n);
var l = (t = this._buildMesh(this.meshData.rotateMeshData.data)).node;
n = l.getLocalTransform().getMatrix(), i = l.getWorldBoundingBox(), u.Matrix.TranslationToRef(-i.min.x, -i.max.y, 0, e), n = n.multiply(e), o = i.getSize(), r = Math.max(o.x, o.y, o.z), u.Matrix.ScalingToRef(1 / r, 1 / r, 1, e), n = n.multiply(e), this._activeType   == =  f.ActiveType.xy ? (u.Matrix.RotationXToRef(Math.PI / 2, e), n = n.multiply(e)) : this._activeType   == =  f.ActiveType.yz ? (u.Matrix.RotationXToRef(Math.PI, e), n = n.multiply(e), u.Matrix.RotationYToRef(Math.PI / 2, e), n = n.multiply(e)) : this._activeType   == =  f.ActiveType.xz  &&  (u.Matrix.RotationXToRef(Math.PI, e), n = n.multiply(e)), l.setLocalMatrix(n), l.getComponentsInChildren(u.MeshComponent).forEach((function(e) {

    var t = e.getMaterial();
    t  &&  t.setDepthTest(!1)
})), l.getComponentsInChildren(u.MeshComponent).forEach((function(e) {

e.setRenderOrder(2);
var t = e.getMaterial();
t  &&  t.setDepthTest(!1)
})), this.rotationMesh.addChild(l), this.node.addChild(this.rotationMesh), this.layer.addChild(this)
}
}, {

key: "meshData",
get: function() {

    return v.ContentRotation._meshData
}
}])
}(m.WFABase);
var k = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = b(this, t, [e, n])).view_rotation = void 0,
        i.signalHook = void 0,
        i._basePoint = void 0,
        i._cmd = void 0,
        i._listener = null,
        i.view_rotation = 0,
        i.signalHook = new p.HSCore.Util.SignalHook(i),
        i
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "ondragstart",
        value: function(e) {

            if (void 0  ! ==   this._cmdMgr.current) return !1;
            if (!this._contents.every((function(e) {

                return e.canEdit()
            }))) return !1;
        var t = this._cmdMgr.createCommand(HSFPConstants.CommandType.RotateInHardDecoration, [this._contents, this._getRingFaceNormal(), !1]);
        this._cmdMgr.execute(t), this._cmd = t, this.signalHook.listen(this._cmdMgr.signalCommandTerminated, this._onCommandTerminate);
        var n = this._listener.getBottomCenterPos();
        return this._basePoint = this.get3DPos(e.modelPos, n), this.view_rotation = 0, this.activeContext.setActive(this.activeType), !0
    }
}, {

key: "_getRingFaceNormal",
value: function() {

    switch (this.activeType) {

        case f.ActiveType.yz:
        return this.coord ? this.coord.getDx() : y.ConstantVector.yzNormal;
        case f.ActiveType.xz:
        return this.coord ? this.coord.getDy() : y.ConstantVector.xzNormal;
        case f.ActiveType.xy:
        default:
        return this.coord ? this.coord.getDz() : y.ConstantVector.xyNormal
    }
}
}, {

key: "get3DPos",
value: function(e, t) {

    var n = this._getRingFaceNormal(),
    i = d.Plane.makePlaneByPointNormal(t, n),
    o = h.HSApp.App.getApp().floorplan.active_camera,
    a = new d.Line3d(e, o);
    a.setRangeInfinit();
    var r = d.MathAlg.Intersect.curveSurface(a, i);
    return r.length ? r[0] : d.Vector3.readonlyO()
}
}, {

key: "_calculateRotateDelta",
value: function(e) {

    var t = this._listener.getBottomCenterPos(),
    n = this._basePoint.subtracted(t).normalize(),
    i = this._getRingFaceNormal();
    e.modelPos = e.modelPos  ||  e.groundPos  ||  t;
    var o = this.get3DPos(e.modelPos, t).subtracted(t).normalize(),
    a = n.angleTo(o, i),
    r = a;
    this._listener  &&  (r = this._listener.onRotate(e, a));
    var s = r - this.view_rotation;
    return this.view_rotation = r, THREE.Math.radToDeg(s)
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = this._cmdMgr.current;
    if (!t  ||  t.type  ! ==   HSFPConstants.CommandType.RotateInHardDecoration) {

        var n = this._getSelectViewObjController();
        return null  ==  n  ||  n.composedragmoveparam(e), e
    }
return e.delta = this._calculateRotateDelta(e), e
}
}, {

key: "_onCommandTerminate",
value: function(e) {

    e.data.cmd   == =  this._cmd  &&  (this._cmd = void 0, this.activeContext.setActive(void 0), this.signalHook.unlistenAll())
}
}, {

key: "destroy",
value: function() {

    C(t, "destroy", this, 3)([]), this.signalHook.dispose(), this.signalHook = void 0
}
}])
}(m.WFABaseController)
}
