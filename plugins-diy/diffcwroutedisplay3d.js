/**
 * Module: DiffCWRouteDisplay3D
 * Original ID: 310613
 * Exports: DiffCWRouteDisplay3D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWRouteDisplay3D = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589),
u = n(518193),
p = n(367441),
g = n(82794);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.DiffCWRouteDisplay3D = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = f(this, t, [e, n, a, i, r  ||  new g.DiffCWRouteController(i, e)])).diameter = void 0,
        l._mtlColor = {

            normal: 16752675,
            hover: 62975,
            selected: 618239
        },
    l._material = void 0,
    l._outlineMtl = void 0,
    l._meshNode = void 0,
    l._outlineMeshNode = void 0,
    l.diameter = i.diameter,
    l._material = new p.MeshBasicMaterial({

        color: l._mtlColor.normal,
        cullMode: p.RasterizerCullMode.CM_None
    }),
l._outlineMtl = new p.MeshBasicMaterial({

    color: 16777215,
    cullMode: p.RasterizerCullMode.CM_None,
    transparent: !0,
    opacity: .4
}),
l._meshNode = [],
l._outlineMeshNode = [],
l
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "init",
        value: function() {

            this.node = u.HSApp.View.T3d.Util.createObject3D(), this.group.addChild(this.node), m(t, "init", this, 3)([])
        }
}, {

key: "onDraw",
value: function() {

    (this.geometryDirty  ||  this.materialDirty)  &&  (this._draw(), this.context.needsRendering = !0)
}
}, {

key: "onCleanup",
value: function() {

    this._clearMesh(), m(t, "onCleanup", this, 3)([])
}
}, {

key: "onFlagChanged",
value: function(e) {

    m(t, "onFlagChanged", this, 3)([e]), this._updateStyle()
}
}, {

key: "updateVisibleStatus",
value: function(e) {

    this.node.setVisible(e), this.context.needsRendering = !0
}
}, {

key: "_clearMesh",
value: function() {

    var e = this;
    this._meshNode.length > 0  &&  (this.node  &&  this._meshNode.forEach((function(t) {

        return e.node.removeChild(t)
    })), this._meshNode.length = 0), this._outlineMeshNode.length > 0  &&  (this.node  &&  this._outlineMeshNode.forEach((function(t) {

    return e.node.removeChild(t)
})), this._outlineMeshNode.length = 0), this.node  &&  (this.context.hscanvas.selector.picker.removeTrackingNodeByNode(this.context.hscanvas.EPickLayer.concealedwork, this.node), this.node.clear()), this.group.removeChild(this.node)
}
}, {

key: "_draw",
value: function() {

    var e = this;
    (this.geometryDirty  ||  this.materialDirty)  &&  (this._clearMesh(), this._createTubeMesh(), this._createArrowMesh(), this._meshNode.forEach((function(t) {

        return e.node.addChild(t)
    })), this._outlineMeshNode.forEach((function(t) {

    return e.node.addChild(t)
})), this.context.hscanvas.selector.picker.addTrackingNodeByNode(this.context.hscanvas.EPickLayer.concealedwork, this, this.node), this.group.addChild(this.node), this.updateVisibleStatus(!0))
}
}, {

key: "_createArrowMesh",
value: function() {

    var e = this.entity,
    t = this.entity.diameter / 2,
    n = e.path.length,
    a = e.path[n - 1],
    o = a.getEndPt(),
    i = a.getStartPt(),
    r = new THREE.Vector3(i.x, i.z, -i.y),
    l = new THREE.Vector3(o.x, o.z, -o.y),
    s = l.clone().sub(r).normalize(),
    c = new THREE.Vector3(0, 1, 0),
    u = c.angleTo(s),
    p = (new THREE.Vector3).crossVectors(c, s);
    d.HSCore.Util.Math.nearlyEquals(u, Math.PI)  &&  (p = new THREE.Vector3(0, 0, 1));
    var g = (new THREE.Quaternion).setFromAxisAngle(p, u),
    f = new THREE.Matrix4;
    f.compose(l, g, new THREE.Vector3(1, 1, 1));
    var h = Math.tan(1 / 3 * Math.PI),
    m = new THREE.ConeBufferGeometry(4 * t, 4 * h * t, 16).applyMatrix(f),
    y = new THREE.ConeBufferGeometry(4.5 * t, 4.5 * h * t, 16).applyMatrix(f),
    _ = T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(m),
    v = T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(y),
    C = T3Dx.Three2T3d.createMeshNode(_, this._material),
    b = T3Dx.Three2T3d.createMeshNode(v, this._outlineMtl);
    this._meshNode.push(C), this._outlineMeshNode.push(b)
}
}, {

key: "_createTubeMesh",
value: function() {

    for (var e = this, t = this.entity, n = this.entity.diameter / 2, a = [], o = [], i = t.path.length, r = 0; r < i; r++) {

        var l = t.path[r],
        s = l.getStartPt(),
        c = l.getEndPt(),
        d = c.subtracted(s).normalize().multiply(n);
        if (c.translate(d.reversed()), r > 0) {

            s = s.translated(d);
            var p = t.path[r - 1],
            g = p.getStartPt(),
            f = p.getEndPt(),
            h = f.subtracted(g).normalize().multiply(n);
            f.translate(h.reverse());
            var m = new THREE.Vector3(f.x, f.z, -f.y),
            y = new THREE.Vector3(s.x, s.z, -s.y),
            _ = l.getStartPt(),
            v = new THREE.Vector3(_.x, _.z, -_.y),
            C = new THREE.CatmullRomCurve3([m, v, y]),
            b = new THREE.TubeBufferGeometry(C, 8, n, 16, !1);
            a.push(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(b));
            var S = new THREE.TubeBufferGeometry(C, 8, 2 * n, 16, !1);
            o.push(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(S))
        }
    var w = new THREE.Vector3(s.x, s.z, -s.y),
    I = new THREE.Vector3(c.x, c.z, -c.y),
    M = new THREE.LineCurve3(w, I),
    A = new THREE.TubeBufferGeometry(M, 1, n, 16, !1);
    a.push(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(A));
    var T = new THREE.TubeBufferGeometry(new THREE.LineCurve3(w, I), 1, 1.5 * n, 16, !1);
    o.push(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(T))
}
var x = a.map((function(t) {

    return T3Dx.Three2T3d.createMeshNode(t, e._material)
}));
this._meshNode.push(u.HSApp.View.T3d.Util.mergeMeshes(x));
var E = o.map((function(t) {

    return T3Dx.Three2T3d.createMeshNode(t, e._outlineMtl)
}));
this._outlineMeshNode.push(u.HSApp.View.T3d.Util.mergeMeshes(E))
}
}, {

key: "_updateStyle",
value: function() {

    var e = this.entity;
    switch (!0) {

        case e.isFlagOn(d.HSCore.Model.EntityFlagEnum.selected):
        this._material.setColor(this._mtlColor.selected);
        break;
        case e.isFlagOn(d.HSCore.Model.WallFlagEnum.hoverOn):
        this._material.setColor(this._mtlColor.hover);
        break;
        default:
        this._material.setColor(this._mtlColor.normal)
    }
this.materialDirty = !0, this.context.needsRendering = !0
}
}])
}(u.HSApp.View.T3d.Base.Display3D)
}
