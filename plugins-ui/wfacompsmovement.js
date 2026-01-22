/**
 * Module: WFACompsMovement
 * Original ID: 598102
 * Exports: WFACompsMovement
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFACompsMovement = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(367441),
d = n(815362),
p = n(518193),
h = n(635589),
f = i(n(941587)),
g = n(289659),
m = n(770439),
v = n(122206),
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
t.WFACompsMovement = function(e) {

    function t(e, n, i, a, r, s, l) {

        var c;
        return (0, o.default)(this, t),
        (c = b(this, t, [e, n, i, a, r, s, l  ||  new k(i, e)]))._initMesh(),
        c._setNormalStyler(),
        c
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "_isShowEnable",
        value: function() {

            var e = C(t, "_isShowEnable", this, 3)([]);
            return e  &&  !this._isTowardsCamra()  &&  (e = !1), e
        }
}, {

key: "_onActiveChange",
value: function() {

    if (this._activeContext.active  ! ==   this._activeType) {

        var e = this._activeContext.active ? 0 : y.MoveArrowColor.normalOpacity;
        this._setMeshColor(this.node, void 0, e)
    }
}
}, {

key: "onMouseMove",
value: function() {

    return C(t, "onMouseMove", this, 3)([])  &&  this.context.cursorStatus.setCurrentStatus(p.HSApp.View.CursorEnum.pointer), !1
}
}, {

key: "_isTowardsCamra",
value: function() {

    var e = this._getAngleToCamera();
    return !(Math.cos(e) < 0)
}
}, {

key: "_getAngleToCamera",
value: function() {

    var e = p.HSApp.App.getApp().floorplan.active_camera,
    t = this.getBottomCenterPos();
    return new d.Vector3(e).subtract(t).angle(this._getDirection())
}
}, {

key: "_getGizmoScale",
value: function() {

    var e, t, n, i = this.getBottomCenterPos(),
    o = p.HSApp.App.getApp().floorplan.active_camera,
    a = new d.Vector3(i.x, i.y, i.z).distanceTo(new d.Vector3(o));
    switch (o.type) {

        case h.HSCore.Model.CameraTypeEnum.OrbitView:
        e = a * y.MoveArrowScaleFactor.OrbitScaleX, t = a * y.MoveArrowScaleFactor.OrbitScaleY, n = a * y.MoveArrowScaleFactor.OrbitScaleRadius;
        break;
        case h.HSCore.Model.CameraTypeEnum.OrthView:
        e = a * y.MoveArrowScaleFactor.OrthScaleX, t = a * y.MoveArrowScaleFactor.OrthScaleY, n = a * y.MoveArrowScaleFactor.OrthScaleRadius;
        break;
        case h.HSCore.Model.CameraTypeEnum.FirstPerson:
        default:
        e = a * y.MoveArrowScaleFactor.FPScaleX, t = a * y.MoveArrowScaleFactor.FPScaleY, n = a * y.MoveArrowScaleFactor.FPScaleRadius
    }
return {

    scale: new d.Vector3(e, 1, t),
    scaleRadius: n
}
}
}, {

key: "_updateNodeTransform",
value: function() {

    var e = this._getGizmoScale(),
    t = e.scale,
    n = e.scaleRadius,
    i = this._getGizmoPosition(n),
    o = this._getGizmoRotation();
    this.node.setScale(new u.Vector3(t.x, t.z, t.y)), this.node.setTranslation(new u.Vector3(i.x, i.z, -i.y)), this.node.setRotation(new u.Quaternion(o.x, o.z, -o.y, o.w))
}
}, {

key: "_getGizmoRotation",
value: function() {

    var e = this._getBaseRotation(),
    t = new d.Vector3(0, -1, 0);
    t.transform(d.Matrix4.makeRotateFromQuaternion(e));
    var n = p.HSApp.App.getApp().floorplan.active_camera,
    i = n.view_type   == =  h.HSCore.Model.CameraViewTypeEnum.Orthographic ? new d.Vector3(n.target_x, n.target_y, n.target_z) : this.getBottomCenterPos(),
    o = new d.Vector3(n).subtracted(i).normalize(),
    a = this._getDirection(),
    r = this._getAngle(t, o, a);
    return (new d.Quaternion).setFromAxisAngle(a, r).multiply(e)
}
}, {

key: "_getDirection",
value: function() {

    switch (this._activeType) {

        case g.ActiveType.left:
        return this._coord.getDx().multiply(-1);
        case g.ActiveType.right:
        return this._coord.getDx();
        case g.ActiveType.bottom:
        return this._coord.getDz().multiply(-1);
        case g.ActiveType.top:
        return this._coord.getDz();
        case g.ActiveType.near:
        return this._coord.getDy().multiply(-1);
        case g.ActiveType.far:
        return this._coord.getDy();
        default:
        return this._coord.getDx()
    }
}
}, {

key: "getMoveDir",
value: function() {

    return this._getDirection()
}
}, {

key: "_getBaseRotation",
value: function() {

    var e = this,
    t = function(t, n, i) {

        var o = new d.Quaternion;
        return i  &&  o.multiply((new d.Quaternion).setFromAxisAngle(d.Vector3.readonlyZ(), i)), n  &&  o.multiply((new d.Quaternion).setFromAxisAngle(d.Vector3.readonlyY(), n)), t  &&  o.multiply((new d.Quaternion).setFromAxisAngle(d.Vector3.readonlyX(), t)), e._getCoordRotation().multiply(o)
    };
switch (this._activeType) {

    case g.ActiveType.left:
    return t(-Math.PI / 2, 0, Math.PI / 2);
    case g.ActiveType.right:
    return t(-Math.PI / 2, 0, -Math.PI / 2);
    case g.ActiveType.near:
    return t(-Math.PI / 2, 0, Math.PI);
    case g.ActiveType.far:
    return t(-Math.PI / 2, 0, 0);
    case g.ActiveType.bottom:
    return t(-Math.PI, 0, 0);
    case g.ActiveType.top:
    default:
    return t()
}
}
}, {

key: "_getGizmoPosition",
value: function(e) {

    var t = 1.1 * e,
    n = this._getDirection().multiplied(t),
    i = this.getBottomCenterPos();
    return i.z  +=  p.HSApp.View.T3d.Constants.CONTENT_MOVEMENT_INDICATOR_HEIGHT_OFFSET, i.add(n)
}
}, {

key: "_setNormalStyler",
value: function() {

    var e;
    switch (this._activeType) {

        case g.ActiveType.near:
        case g.ActiveType.far:
        e = y.MoveArrowColor.normalGreen;
        break;
        case g.ActiveType.left:
        case g.ActiveType.right:
        e = y.MoveArrowColor.normalRed;
        break;
        case g.ActiveType.top:
        case g.ActiveType.bottom:
        e = y.MoveArrowColor.normalBlue
    }
this._setMeshColor(this.node, e, y.MoveArrowColor.normalOpacity)
}
}, {

key: "_setHoverStyler",
value: function() {

    var e;
    switch (this._activeType) {

        case g.ActiveType.near:
        case g.ActiveType.far:
        e = y.MoveArrowColor.hoverGreen;
        break;
        case g.ActiveType.left:
        case g.ActiveType.right:
        e = y.MoveArrowColor.hoverRed;
        break;
        case g.ActiveType.top:
        case g.ActiveType.bottom:
        e = y.MoveArrowColor.hoverBlue
    }
this._setMeshColor(this.node, e, y.MoveArrowColor.hoverOpacity)
}
}, {

key: "_initMesh",
value: function() {

    var e = m.ContentMovement._meshData,
    t = this._buildMesh(e.data);
    this.node  ||  (this.node = new u.Node, this.node.addChild(t.node), this.layer.addChild(this), this.dirty = !0)
}
}, {

key: "_buildMesh",
value: function(e) {

    var t = new u.Node,
    n = new u.Node,
    i = new u.Node,
    o = new u.Node;
    n.addChild(i), n.addChild(o), t.addChild(n);
    for (var a = {

        node: t,
        strokeMesh: o
    }, r = e.paths, s = 0; s < r.length; s++) {

    var l = r[s],
    c = l.userData.style.fill;
    if (void 0  ! ==   c  &&  "none"  ! ==   c)
    for (var d = f.default.createGizmoMaterial(u.MeshBasicMaterial, {

        color: p.HSApp.View.T3d.Util.cssColorToNumber(c),
        opacity: l.userData.style.fillOpacity,
        cullMode: u.RasterizerCullMode.CM_None,
        transparent: !0
    }), h = l.toShapes(!0), g = 0; g < h.length; g++) {

    var m = h[g],
    v = new THREE.ShapeBufferGeometry(m),
    y = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(v), d);
    i.addChild(y)
}
var b = l.userData.style.stroke;
if (void 0  ! ==   b  &&  "none"  ! ==   b)
for (var _ = f.default.createGizmoMaterial(u.MeshBasicMaterial, {

    color: p.HSApp.View.T3d.Util.cssColorToNumber(b),
    opacity: l.userData.style.strokeOpacity,
    cullMode: u.RasterizerCullMode.CM_None,
    transparent: !0
}), C = 0, k = l.subPaths.length; C < k; C++) {

var x = l.subPaths[C],
S = THREE.SVGLoader.pointsToStroke(x.getPoints(), l.userData.style);
if (S) {

    var w = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(S), _);
    o.addChild(w)
}
}
}
var T = new u.Matrix,
M = n.getLocalTransform().getMatrix(),
P = n.getWorldBoundingBox(),
E = P.getCenter();
u.Matrix.TranslationToRef(-E.x, -E.y, E.z, T), M = M.multiply(T), E.copyFrom(P.getSize());
var A = Math.max(E.x, E.y, E.z);
return u.Matrix.ScalingToRef(.7 / A, .7 / A, 1, T), M = M.multiply(T), u.Matrix.RotationXToRef(Math.PI, T), M = M.multiply(T), u.Matrix.TranslationToRef(0, 0, 0, T), M = M.multiply(T), n.setLocalMatrix(M), a
}
}])
}(v.WFABase);
var k = function(e) {

    function t() {

        return (0, o.default)(this, t),
        b(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "direction",
        get: function() {

            return this._listener.getMoveDir()
        }
}, {

key: "ondragstart",
value: function(e) {

    return void 0  ! ==   this._cmdMgr.current  ||  (this.context.document.active_camera.type   == =  h.HSCore.Model.CameraTypeEnum.FirstPerson ? e.constraintInRoom = !0 : e.constraintInRoom = !1, this.activeContext.setActive(this.activeType), e.moveby = "contentmovement", e.moveDir = this.direction, e.hostFace = h.HSCore.Util.Content.getHostedFace(this._contents[0]), !(t = this._contents.every((function(e) {

        return e instanceof h.HSCore.Model.NCPBackgroundWallBase
    })) ? this._cmdMgr.createCommand(HSFPConstants.CommandType.MoveNCPBgWallInWFA, [this._contents, e]) : this._cmdMgr.createCommand(HSFPConstants.CommandType.MoveInHardDecoration, [this._contents, e]))  ||  (this._cmdMgr.execute(t), this._cmdMgr.receive("dragstart", e), !0));
var t
}
}, {

key: "ondragend",
value: function() {

    this.activeContext.setActive(void 0)
}
}, {

key: "composedragmoveparam",
value: function(e) {

    var t = this.direction;
    if (e.linearMove = !0, e.offset) {

        var n = new d.Vector3(e.offset[0], -e.offset[2], e.offset[1]),
        i = this.direction.multiplied(this.direction.dot(n));
        e.offset[0] = i.x, e.offset[1] = i.y, e.offset[2] = i.z, e.moveDir = t
    }
return e.moveby = "contentmovement", e
}
}])
}(v.WFABaseController)
}
