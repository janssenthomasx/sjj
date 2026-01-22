/**
 * Module: module_298128
 * Original ID: 298128
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
u = function(e, t) {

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
}(n(336612));

function p(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
m = f.LineMeshMaterial;
t.default = function(e) {

    function t(e, n, a, o, i) {

        var l;
        return (0, r.default)(this, t),
        (l = p(this, t, [e, n, void 0])).show = function() {

            l.node  ||  l._createNode(),
            l.node.setEnable(!0),
            l.context.needsRendering = !0
        },
    l.hide = function() {

        l.node  &&  (l.node.setEnable(!1), l.context.needsRendering = !0)
    },
l.context = e,
l.line = a,
l.app = e.application,
l.color = o,
l.lineWidth = i,
l.elements = [],
l.node = void 0,
l
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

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

    this.node  ||  (this._createNode(), this.node.setEnable(!0), this.context.needsRendering = !0)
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

    this.node = new h("exposedCornerGizmo");
    var e = new m({

        color: this.color,
        lineWidth: this.lineWidth,
        opacity: 1,
        transparent: !0
    }),
t = this._createLineMesh(this.line, "sunDir", e);
this.elements.push(t), this.node.addChild(t), this.layer.addChild(this), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "_createLineMesh",
value: function(e, t, n) {

    var a = new u.Geometry;
    e.forEach((function(e) {

        a.vertices.push((new u.Vector3).fromArray(e))
    }));
var o = this._convertPositionsToLineSegments(a.vertices),
i = T3Dx.Line2Mesh.setFromPositions(o, [], t);
return T3Dx.Three2T3d.createMeshNode(i, n)
}
}, {

key: "_convertPositionsToLineSegments",
value: function(e) {

    var t = [];
    if (e.length > 0) {

        t.push.apply(t, (0, i.default)(Object.values(e[0])));
        for (var n = 1; n < e.length - 1; n++) t.push.apply(t, (0, i.default)(Object.values(e[n]))), t.push.apply(t, (0, i.default)(Object.values(e[n])));
        t.push.apply(t, (0, i.default)(Object.values(e[e.length - 1])))
    }
return t
}
}])
}(HSApp.View.Base.Gizmo)
}
