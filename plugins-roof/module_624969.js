/**
 * Module: module_624969
 * Original ID: 624969
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = g(n(815362)),
p = g(n(336612)),
f = n(635589);

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return (g = function(e, t) {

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

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function m(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var y = n(367441),
S = y.Node,
b = y.Vector3,
_ = y.Quaternion,
C = y.MeshBasicMaterial,
k = y.LineMeshMaterial,
P = {

    line: 3763966,
    circle: 3763966,
    triangle: 16777215
},
w = {

    line: 8289918,
    circle: 15921906,
    triangle: 0
},
M = {

    line: 8289918,
    circle: 15921906,
    triangle: 3763966
},
x = 1,
H = .7,
R = .7;
t.default = function(e) {

    function t(e, n, a, r, i, s, l) {

        var u;
        return (0, o.default)(this, t),
        (u = h(this, t, [e, n, void 0]))._line = void 0,
        u._roof = void 0,
        u._height = void 0,
        u._offset = void 0,
        u._scale = 1,
        u._isSelected = void 0,
        u.node = void 0,
        u.elements = [],
        u._lineMaterial = new k({

            color: w.line,
            lineWidth: .5,
            renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
        }),
    u._circleMaterial = new C({

        color: w.circle,
        transparent: !0,
        opacity: H,
        renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
    }),
u._triangleMaterial = new C({

    color: w.triangle,
    transparent: !1,
    renderGroupId: HSApp.View.T3d.Constants.HS_RPG_GIZMO
}),
u._line = a,
u._roof = r,
u._height = i,
u._offset = s,
u._isSelected = l,
u
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_transformNode",
        value: function(e) {

            var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0;
            e.setTranslation(new b(0, this._height + t, 0));
            var n = new p.Euler;
            n.set(p.Math.degToRad(-90), 0, 0);
            var a = new p.Quaternion;
            return a.setFromEuler(n), e.setRotation(new _(a.x, a.z, -a.y, a.w)), e
        }
}, {

key: "_createTriNode",
value: function(e) {

    var t = new p.Shape;
    e.forEach((function(n, a) {

        var r = n[0],
        o = n[1];
        0   == =  a  &&  t.moveTo(r.x, r.y), t.lineTo(o.x, o.y);
        var i = e[a   == =  e.length - 1 ? 0 : a + 1];
        i  &&  t.quadraticCurveTo(n[3].x, n[3].y, i[0].x, i[0].y)
    }));
var n = new p.ShapeBufferGeometry(t);
this._isSelected  &&  this._triangleMaterial.setColor(P.triangle);
var a = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(n), this._triangleMaterial);
return a.setName("3DRoofInitEdgeTriangleFace"), this._transformNode(a)
}
}, {

key: "_createCirNode",
value: function(e) {

    var t = [];
    e.forEach((function(e) {

        var n = t[t.length - 1];
        n  &&  d.MathUtil.isNearlyEqual(n.x, e.x)  &&  d.MathUtil.isNearlyEqual(n.y, e.y)  ||  t.push(e)
    }));
var n = new p.Shape(t),
a = new p.ShapeBufferGeometry(n);
this._isSelected  &&  (this._circleMaterial.setColor(P.circle), this._circleMaterial.setOpacity(x));
var r = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(a), this._circleMaterial);
return r.setName("3DRoofInitEdgeCircleFace"), this._transformNode(r, -.002 * (this._scale < 1 ? 1 : this._scale))
}
}, {

key: "_createEdgeNode",
value: function(e) {

    var t = [];
    e.forEach((function(e) {

        return t.push.apply(t, [e.x, e.y, 0])
    }));
var n = T3Dx.Line2Mesh.setFromPositions(t, [], "3DRoofInitEdgeTriangleEdge");
this._isSelected  &&  this._lineMaterial.setColor(P.line);
var a = T3Dx.Three2T3d.createMeshNode(n, this._lineMaterial);
return this._transformNode(a)
}
}, {

key: "_createNode",
value: function() {

    var e;
    this.node = new S("3DRoofInitEdgeTriangle");
    var t = this._line.getDirection(),
    n = this._line.getMidPt(),
    a = .2 * this._scale,
    r = t.vecRotated(135 * -Math.PI / 180).multiply(a).add(n),
    o = t.vecRotated(45 * -Math.PI / 180).multiply(a).add(n),
    i = t.vecRotated(90 * -Math.PI / 180).multiply(.29 * this._scale + this._offset),
    s = [{

            s: n,
            e: r,
            sa: 45,
            ea: 22.5
        }, {

        s: r,
        e: o,
        sa: 22.5,
        ea: 22.5
    }, {

    s: o,
    e: n,
    sa: 22.5,
    ea: 45
}].map((function(e) {

var t = e.s,
n = e.e,
a = e.sa,
r = e.ea,
o = n.subtracted(t);
return [t.added(o.clone().multiply(.03 / Math.tan(a / 180))), n.subtracted(o.clone().multiply(.03 / Math.tan(r / 180))), t, n].map((function(e) {

    return new p.Vector2(e.x + i.x, e.y + i.y)
}))
})),
l = this._createTriNode(s);
this.elements.push(l), this.node.addChild(l);
var u = t.vecRotated(90 * -Math.PI / 180).multiply(Math.cos(45 * Math.PI / 180) * (.11 * this._scale)).add(n),
c = d.Arc2d.makeArcByStartEndAngles(u, a, 0, 2 * Math.PI, !1),
f = t.vecRotated(90 * -Math.PI / 180).multiply(.3 * this._scale + this._offset),
g = c.discrete(d.DiscreteParameter.HIGH).map((function(e) {

    return new p.Vector2(e.x + f.x, e.y + f.y)
})),
h = this._createCirNode(g);
this.elements.push(h), this.node.addChild(h);
var v = [],
m = g.length;
g.forEach((function(e, t) {

    t < m - 1  &&  v.push.apply(v, [e, g[t + 1]])
}));
var y = this._createEdgeNode(v);
this.elements.push(y), this.node.addChild(y), null   == =  (e = this.layer)  ||  void 0   == =  e  ||  e.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "_updateScale",
value: function() {

    var e = 1;
    if (this._roof.getUniqueParent() instanceof f.HSCore.Model.Layer) {

        var t = HSApp.App.getApp().floorplan.active_camera;
        if (t.type   == =  f.HSCore.Model.CameraTypeEnum.FirstPerson  ||  t.type   == =  f.HSCore.Model.CameraTypeEnum.OrbitView) {

            var n = this._line.getMidPt(),
            a = new b(n.x, n.y, this._height).distance(new b(t.x, t.y, t.z)) / 10;
            e = a < 1 ? 1 : a
        }
}
this._scale = e
}
}, {

key: "draw",
value: function() {

    this.node  ||  (this._updateScale(), this._createNode(), this.node.setVisible(!0), this.context.needsRendering = !0)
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

    this._clearNode(), m(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this._clearNode(), m(t, "onCleanup", this, 3)([])
}
}, {

key: "_clearNode",
value: function() {

    var e = this;
    this.layer  &&  this.elements.length > 0  &&  (this.layer.removeChild(this), this.elements.forEach((function(t) {

        e.node.removeChild(t)
    })), this.node = null, this.elements = [], this.context.needsRendering = !0)
}
}, {

key: "onMouseOver",
value: function(e) {

    var t;
    null   == =  (t = this.canvas)  ||  void 0   == =  t  ||  null   == =  (t = t.context)  ||  void 0   == =  t  ||  t.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer), updateMouseTips(ResourceManager.getString("roof_change_start_position"), {

        x: e.event.clientX,
        y: e.event.clientY
    }), this._isSelected  ||  this._triangleMaterial.getColor()   == =  M.triangle  ||  (this._triangleMaterial.setColor(M.triangle), this._circleMaterial.setColor(M.circle), this._circleMaterial.setOpacity(R), this._lineMaterial.setColor(M.line), this.context.needsRendering = !0)
}
}, {

key: "onMouseOut",
value: function(e) {

    var t;
    null   == =  (t = this.canvas)  ||  void 0   == =  t  ||  null   == =  (t = t.context)  ||  void 0   == =  t  ||  t.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), updateMouseTips("", {

        x: e.event.clientX,
        y: e.event.clientY
    }), this._isSelected  ||  this._triangleMaterial.getColor()   == =  w.triangle  ||  (this._triangleMaterial.setColor(w.triangle), this._circleMaterial.setColor(w.circle), this._circleMaterial.setOpacity(H), this._lineMaterial.setColor(w.line), this.context.needsRendering = !0)
}
}, {

key: "onMouseDown",
value: function(e) {

    if (!this._isSelected  &&  e  &&  e.event  &&  0   == =  e.event.button  &&  this._roof.parameters.roomLoop) {

        updateMouseTips("", {

            x: e.event.clientX,
            y: e.event.clientY
        });
    var t = HSApp.App.getApp().cmdManager,
    n = t.createCommand(HSFPConstants.CommandType.UpdateRoofDirection, [this._roof, this._line.clone().scale(1e3)]);
    t.execute(n)
}
}
}, {

key: "isSelected",
value: function() {

    return this._isSelected
}
}, {

key: "updateScale",
value: function() {

    this._clearNode(), this.node = void 0, this.draw()
}
}])
}(HSApp.View.Base.Gizmo)
}
