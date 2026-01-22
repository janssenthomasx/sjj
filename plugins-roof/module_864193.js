/**
 * Module: module_864193
 * Original ID: 864193
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
p = h(n(815362)),
f = h(n(336612)),
g = n(635589);

function h(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return (h = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
})(e, t)
}

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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

function y(e, t, n, a) {

    var r = (0, c.default)((0, u.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var S = n(367441),
b = S.Node,
_ = S.Vector3,
C = S.Quaternion,
k = S.MeshBasicMaterial,
P = S.LineMeshMaterial,
w = 4063218,
M = 3763966,
x = .2,
H = .6;
t.default = function(e) {

    function t(e, n, a) {

        var r;
        return (0, i.default)(this, t),
        (r = v(this, t, [e, n, void 0]))._info = void 0,
        r._levelLayer = void 0,
        r.node = void 0,
        r.elements = [],
        r._faceMaterial = new k({

            color: w,
            transparent: !0,
            opacity: x,
            renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
        }),
    r._edgeMaterial = new P({

        color: w,
        lineWidth: 1,
        renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
    }),
r._info = a,
r._levelLayer = g.HSCore.Util.Roof.getOvergroundLayerByIndex(r._info.level),
r
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_getHeight",
        value: function() {

            var e = HSApp.App.getApp(),
            t = this._levelLayer  ||  e.floorplan.scene.activeLayer;
            return g.HSCore.Util.Layer.getAltitude(t) + this.getRelativeHeight() + .001
        }
}, {

key: "_transformNode",
value: function(e) {

    e.setTranslation(new _(0, this._getHeight(), 0));
    var t = new f.Euler;
    t.set(f.Math.degToRad(-90), 0, 0);
    var n = new f.Quaternion;
    return n.setFromEuler(t), e.setRotation(new C(n.x, n.z, -n.y, n.w)), e
}
}, {

key: "_createFaceNode",
value: function(e) {

    for (var t = [], n = 0; n < e.length - 1; n++) {

        var a = e[n],
        r = t[t.length - 1];
        r  &&  p.MathUtil.isNearlyEqual(r.x, a.x)  &&  p.MathUtil.isNearlyEqual(r.y, a.y)  ||  t.push(a)
    }
t[0]  &&  t.push(t[0].clone());
var o = new f.Shape(t),
i = new f.ShapeBufferGeometry(o),
s = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(i), this._faceMaterial);
return s.setName("3DRoofLoopGizmoFace"), this._transformNode(s)
}
}, {

key: "_createEdgeNode",
value: function(e) {

    for (var t = [], n = 0; n < e.length; n++) {

        var a = e[n],
        r = e[n + 1]  ||  e[0];
        t.push.apply(t, [a.x, a.y, 0, r.x, r.y, 0])
    }
var o = T3Dx.Line2Mesh.setFromPositions(t, [], "3DRoofLoopGizmoEdge"),
i = T3Dx.Three2T3d.createMeshNode(o, this._edgeMaterial);
return this._transformNode(i)
}
}, {

key: "_createNode",
value: function() {

    var e;
    this.node = new b("3DRoofLoopGizmo");
    var t = this._info.loop.loop,
    n = [];
    t.getAllCurves().forEach((function(e) {

        n.push.apply(n, (0, o.default)(e.discrete().map((function(e) {

            return new f.Vector2(e.x, e.y)
        }))))
}));
var a = this._createFaceNode(n);
this.elements.push(a), this.node.addChild(a);
var r = this._createEdgeNode(n.filter((function(e, t) {

    return t % 2  ==  0
})));
this.elements.push(r), this.node.addChild(r), null   == =  (e = this.layer)  ||  void 0   == =  e  ||  e.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "draw",
value: function() {

    this.node  ||  (this._createNode(), this.node.setVisible(!0), this.context.needsRendering = !0)
}
}, {

key: "show",
value: function() {

    this.node  ||  this._createNode(), this.node.setVisible(!0), this.context.needsRendering = !0
}
}, {

key: "hide",
value: function() {

    this.node  &&  (this.node.setVisible(!1), this.context.needsRendering = !0)
}
}, {

key: "onDeactivate",
value: function() {

    this._clearNode(), y(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this._clearNode(), y(t, "onCleanup", this, 3)([])
}
}, {

key: "_clearNode",
value: function() {

    var e = this;
    this.layer  &&  this.elements.length > 0  &&  (this.layer.removeChild(this), this.elements.forEach((function(t) {

        e.node.removeChild(t)
    })), this.elements = [], this.context.needsRendering = !0)
}
}, {

key: "onMouseOver",
value: function(e) {

    var t;
    null   == =  (t = this.canvas)  ||  void 0   == =  t  ||  null   == =  (t = t.context)  ||  void 0   == =  t  ||  t.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer), this._faceMaterial.getColor()  ! ==   M  &&  (this._faceMaterial.setColor(M), this._faceMaterial.setOpacity(H), this._edgeMaterial.setColor(M), this.context.needsRendering = !0)
}
}, {

key: "onMouseOut",
value: function(e) {

    var t;
    null   == =  (t = this.canvas)  ||  void 0   == =  t  ||  null   == =  (t = t.context)  ||  void 0   == =  t  ||  t.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), this._faceMaterial.getColor()  ! ==   w  &&  (this._faceMaterial.setColor(w), this._faceMaterial.setOpacity(x), this._edgeMaterial.setColor(w), this.context.needsRendering = !0)
}
}, {

key: "getLoopInfo",
value: function() {

    return this._info
}
}, {

key: "getLevelLayer",
value: function() {

    return this._levelLayer
}
}, {

key: "getRelativeHeight",
value: function() {

    var e = HSApp.App.getApp(),
    t = this._info.loop.linkWallIds.map((function(t) {

        return e.activeDocument.getEntityById(t)
    })).filter((function(e) {

    return e instanceof g.HSCore.Model.Wall
})),
n = this._levelLayer  ||  e.floorplan.scene.activeLayer;
return t.length > 0 ? Math.max.apply(null, t.map((function(e) {

    return e.height3d
}))) : n.height
}
}])
}(HSApp.View.Base.Gizmo)
}
