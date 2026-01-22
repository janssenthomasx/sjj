/**
 * Module: module_335404
 * Original ID: 335404
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
u = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = n(367441),
h = f.Node,
m = f.Vector3,
y = f.BoundingBox,
_ = f.MeshLambertMaterial,
v = f.LineMeshMaterial,
C = f.Quaternion,
b = f.MeshComponent,
S = (t.default = function(e) {

    function t(e, n, a, o, r) {

        var l;
        (0, i.default)(this, t);
        var s = new S(a, e, r);
        (l = p(this, t, [e, n, a, s])).app = void 0, l.node = void 0, l.elements = void 0, l.color = void 0, l.entity = void 0, l.show = function() {

            l.node  ||  l._createNode(), l.node.setVisible(!0), l.context.needsRendering = !0
        }, l.hide = function() {

        l.node  &&  (l.node.setVisible(!1), l.context.needsRendering = !0)
    };
var c = {

    strokeColor: "0xffa023",
    fillColor: "0xffe823",
    strokeWidth: 2
};
return l.context = e, l.entity = a, l.app = e.application, l.elements = [], l.node = null, l.color = o ? Object.assign(c, o) : c, l
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "deactivate",
        value: function() {

            this._clearNode()
        }
}, {

key: "onCleanup",
value: function() {

    this._clearNode()
}
}, {

key: "draw",
value: function() {

    this.node  ||  (this._createNode(), this.node.setVisible(!0), this.context.needsRendering = !0)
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

key: "_createNode",
value: function() {

    this.node = new h("3DDiffContentGizmo");
    var e = new d.Quaternion,
    t = new d.Vector3,
    n = new d.Vector3(1, 1, 1),
    a = HSApp.Util.Entity.getEntityTransform([this.entity]),
    o = a  &&  this.getMatrix4FromTransform(a);
    null  ==  o  ||  o.decompose(t, e, n);
    var i = u.HSCore.Util.Layer.getEntityBaseHeight(this.entity),
    r = (null  ==  a ? void 0 : a.XSize)  ||  0,
    l = (null  ==  a ? void 0 : a.YSize)  ||  0,
    s = (null  ==  a ? void 0 : a.ZSize)  ||  0,
    c = new d.BoxGeometry(r, s, l),
    p = T3Dx.Three2T3d.convertGeometryToStreamingMesh(c),
    g = new _({

        color: this.color.fillColor,
        transparent: !0,
        opacity: this.color.fillOpacity  ||  .7
    }),
f = T3Dx.Three2T3d.createMeshNode(p, g),
S = new m(-.5, -.5, -.5),
w = new m(.5, .5, .5),
I = new y(S, w),
M = new v({

    color: this.color.strokeColor,
    lineWidth: this.color.strokeWidth,
    opacity: 1,
    transparent: !0
});
S = I.min, w = I.max;
var A = [];
A[0] = w.x, A[1] = w.y, A[2] = w.z, A[3] = S.x, A[4] = w.y, A[5] = w.z, A[6] = S.x, A[7] = w.y, A[8] = w.z, A[9] = S.x, A[10] = S.y, A[11] = w.z, A[12] = S.x, A[13] = S.y, A[14] = w.z, A[15] = w.x, A[16] = S.y, A[17] = w.z, A[18] = w.x, A[19] = S.y, A[20] = w.z, A[21] = w.x, A[22] = w.y, A[23] = w.z, A[24] = w.x, A[25] = w.y, A[26] = S.z, A[27] = S.x, A[28] = w.y, A[29] = S.z, A[30] = S.x, A[31] = w.y, A[32] = S.z, A[33] = S.x, A[34] = S.y, A[35] = S.z, A[36] = S.x, A[37] = S.y, A[38] = S.z, A[39] = w.x, A[40] = S.y, A[41] = S.z, A[42] = w.x, A[43] = S.y, A[44] = S.z, A[45] = w.x, A[46] = w.y, A[47] = S.z, A[48] = w.x, A[49] = w.y, A[50] = w.z, A[51] = w.x, A[52] = w.y, A[53] = S.z, A[54] = S.x, A[55] = w.y, A[56] = w.z, A[57] = S.x, A[58] = w.y, A[59] = S.z, A[60] = S.x, A[61] = S.y, A[62] = w.z, A[63] = S.x, A[64] = S.y, A[65] = S.z, A[66] = w.x, A[67] = S.y, A[68] = w.z, A[69] = w.x, A[70] = S.y, A[71] = S.z;
var T = T3Dx.Line2Mesh.setFromPositions(A, [], "boxgizmoseg"),
x = T3Dx.Three2T3d.createMeshNode(T, M);
x.getComponent(b).getMesh().setBoundingBox(I.clone());
var E = t.z + i + s / 2;
f.setTranslation(new m(t.x, E, -t.y)), f.setRotation(new C(e.x, e.z, -e.y, e.w)), x.setTranslation(new m(t.x, E, -t.y)), x.setRotation(new C(e.x, e.z, -e.y, e.w)), x.setScale(new m(r, s, l)), this.elements.push(f), this.elements.push(x), this.node.addChild(f), this.node.addChild(x), this.layer.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "getMatrix4FromTransform",
value: function(e) {

    var t = e.x,
    n = e.y,
    a = e.z,
    o = e.XRotation,
    i = e.YRotation,
    r = e.ZRotation,
    l = e.XScale,
    s = void 0   == =  l ? 1 : l,
    c = e.YScale,
    u = void 0   == =  c ? 1 : c,
    p = e.ZScale,
    g = void 0   == =  p ? 1 : p,
    f = new d.Vector3(t, n, a),
    h = (new d.Quaternion).setFromEuler(new d.Euler(-o * d.Math.DEG2RAD, -i * d.Math.DEG2RAD, -r * d.Math.DEG2RAD)),
    m = new d.Vector3(s, u, g),
    y = new d.Matrix4;
    return y.compose(f, h, m), y
}
}])
}(HSApp.View.Base.Gizmo), function(e) {

function t(e, n, a) {

    var o;
    return (0, i.default)(this, t), (o = p(this, t, [e, n])).app = void 0, o.disableClick = void 0, o.entity = e, o.disableClick = a, o.app = n.application, o
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "onclick",
        value: function() {

            return this.disableClick  ||  (this.app.selectionManager.unselectAll(), this.app.selectionManager.select(this.entity)), !this.context.isActive
        }
}])
}(HSApp.View.Base.DisplayController))
}
