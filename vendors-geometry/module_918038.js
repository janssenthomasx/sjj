/**
 * Module: module_918038
 * Original ID: 918038
 */

(e, t, n) => {

    "use strict";

    function o(e, t) {

        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    }

function r(e, t) {

    for (var n = 0; n < t.length; n++) {

        var o = t[n];
        o.enumerable = o.enumerable  ||  !1,
        o.configurable = !0,
        "value" in o  &&  (o.writable = !0),
        Object.defineProperty(e, o.key, o)
    }
}

function a(e, t, n) {

    return t  &&  r(e.prototype, t),
    n  &&  r(e, n),
    e
}

function i(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            writable: !0,
            configurable: !0
        }
}),
t  &&  c(e, t)
}

function s(e) {

    return s = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {

        return e.__proto__  ||  Object.getPrototypeOf(e)
    },
s(e)
}

function c(e, t) {

    return c = Object.setPrototypeOf  ||  function(e, t) {

        return e.__proto__ = t,
        e
    },
c(e, t)
}

function l(e) {

    if (void 0   == =  e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function d(e) {

    var t = function() {

        if ("undefined"  ==  typeof Reflect  ||  !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function"  ==  typeof Proxy) return !0;
        try {

            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
            }))),
        !0
    } catch (e) {

    return !1
}
}();
return function() {

    var n,
    o = s(e);
    if (t) {

        var r = s(this).constructor;
        n = Reflect.construct(o, arguments, r)
    } else n = o.apply(this, arguments);
return function(e, t) {

    if (t  &&  ("object"  ==  typeof t  ||  "function"  ==  typeof t)) return t;
    if (void 0  ! ==   t) throw new TypeError("Derived constructors may only return object or undefined");
    return l(e)
}(this, n)
}
}

function u(e, t) {

    for (; !Object.prototype.hasOwnProperty.call(e, t)  &&  null  ! ==   (e = s(e)););
    return e
}

function h() {

    return h = "undefined"  !=  typeof Reflect  &&  Reflect.get ? Reflect.get : function(e, t, n) {

        var o = u(e, t);
        if (o) {

            var r = Object.getOwnPropertyDescriptor(o, t);
            return r.get ? r.get.call(arguments.length < 3 ? e : n) : r.value
        }
},
h.apply(this, arguments)
}

function f(e, t, n, o) {

    return f = "undefined"  !=  typeof Reflect  &&  Reflect.set ? Reflect.set : function(e, t, n, o) {

        var r,
        a = u(e, t);
        if (a) {

            if ((r = Object.getOwnPropertyDescriptor(a, t)).set) return r.set.call(o, n),
            !0;
            if (!r.writable) return !1
        }
    if (r = Object.getOwnPropertyDescriptor(o, t)) {

        if (!r.writable) return !1;
        r.value = n,
        Object.defineProperty(o, t, r)
    } else ! function(e, t, n) {

    t in e ? Object.defineProperty(e, t, {

        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n
}(o, t, n);
return !0
},
f(e, t, n, o)
}

function g(e, t, n, o, r) {

    if (!f(e, t, n, o  ||  e)  &&  r) throw new Error("failed to set property");
    return n
}
n.r(t),
n.d(t, {

    BoxGizmo: () => C,
    EdgeGizmo: () => S,
    FaceGizmo: () => I,
    Factory: () => D,
    FuzzyDirection: () => m,
    FuzzyGizmo: () => O,
    GizmoBaseAgent: () => F,
    GizmoBaseController: () => k,
    GizmoConstants: () => y,
    GizmoCore: () => b,
    GizmoCore3D: () => v,
    GizmoCoreManager: () => N,
    GizmoCoreType: () => p,
    InnerSpaceDirection: () => w,
    InnerSpaceGizmo: () => A,
    LinearDimensionGizmo: () => M,
    PointMarkerGizmo: () => L,
    SvgShapeGizmo: () => R
});
var p,
y,
m,
b = function() {

    function e(t, n) {

        o(this, e),
        this._dirty = !1,
        this._parent = null,
        this._onmousemove = null,
        this._onmouseout = null,
        this._onmousedown = null,
        this._ondragstart = null,
        this._ondragend = null,
        this._composedragmoveparam = null,
        this._composedragendparam = null,
        this._show = !0,
        this._children = [],
        this._isInitialized = !1,
        this._id = t  ||  THREE.Math.generateUUID(),
        this._name = n  ||  "gizmocore"
    }
return a(e, [{

        key: "agent",
        get: function() {

            return this._agent
        },
    set: function(e) {

        this._agent = e, this.forEachChild((function(t) {

            t._agent = e
        }))
}
}, {

key: "type",
get: function() {

    return this._type
},
set: function(e) {

    this._type = e
}
}, {

key: "id",
get: function() {

    return this._id
},
set: function(e) {

    this._id = e
}
}, {

key: "name",
get: function() {

    return this._name
},
set: function(e) {

    this._name = e
}
}, {

key: "initialized",
get: function() {

    return this._isInitialized
}
}, {

key: "mousemove",
set: function(e) {

    this._onmousemove = e
}
}, {

key: "mouseout",
set: function(e) {

    this._onmouseout = e
}
}, {

key: "composedragmoveparam",
set: function(e) {

    this._composedragmoveparam = e
}
}, {

key: "composedragendparam",
set: function(e) {

    this._composedragendparam = e
}
}, {

key: "dirty",
get: function() {

    return this._dirty
},
set: function(e) {

    this._dirty = e, this._agent  &&  (this._agent.dirty = e)
}
}, {

key: "camera",
get: function() {

    return this._camera
},
set: function(e) {

    this._camera = e, this.forEachChild((function(t) {

        t._camera = e
    }))
}
}, {

key: "parent",
get: function() {

    return this._parent
}
}, {

key: "allChildren",
get: function() {

    return this._children
}
}, {

key: "children",
get: function() {

    return this._children
}
}, {

key: "removeChildren",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._children.forEach((function(n, o) {

        e.removeChild(n, t)
    }))
}
}, {

key: "_removeChild",
value: function(e, t) {

    var n = this._children.findIndex((function(t) {

        return t.id   == =  e
    }));
if (n > -1) {

    var o = this._children[n];
    return t  &&  o.removeChildren(t), this._children.splice(n, 1), o._parent = null, !0
}
return !1
}
}, {

key: "addChild",
value: function(e) {

    this._children.push(e), e._parent = this
}
}, {

key: "removeChild",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this._removeChild(e.id, t)
}
}, {

key: "forEachChild",
value: function(e) {

    e  &&  this._children  &&  Object.values(this._children).forEach((function(t) {

        e(t)
    }))
}
}, {

key: "load",
value: function(e) {
}
}, {

key: "dump",
value: function() {
}
}, {

key: "onActivate",
value: function() {
}
}, {

key: "update",
value: function() {
}
}, {

key: "initialize",
value: function() {

    this._isInitialized  ||  (this.forEachChild((function(e) {

        return e.initialize()
    })), this._isInitialized = !0)
}
}, {

key: "getGraphicsNode",
value: function() {

    return null
}
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "isShow",
get: function() {

    return this._show
},
set: function(e) {

    this._show = e
}
}, {

key: "show",
value: function() {

    this._show = !0
}
}, {

key: "hide",
value: function() {

    this._show = !1, this.forEachChild((function(e) {

        e._show = !1
    }))
}
}, {

key: "onMouseMove",
value: function(e, t) {

    return !!this._onmousemove  &&  this._onmousemove(e, t)
}
}, {

key: "onMouseOut",
value: function(e, t) {

    return !!this._onmouseout  &&  this._onmouseout(e, t)
}
}, {

key: "ondragstart",
value: function(e, t) {

    return !!this._ondragstart  &&  this._ondragstart(e, t)
}
}, {

key: "ondragend",
value: function(e, t) {

    return !!this._ondragend  &&  this._ondragend(e, t)
}
}, {

key: "composedragmoveparamCallback",
value: function(e, t) {

    return !!this._composedragmoveparam  &&  this._composedragmoveparam(e, t)
}
}, {

key: "composedragendparamCallback",
value: function(e, t) {

    return !!this._composedragendparam  &&  this._composedragendparam(e, t)
}
}, {

key: "onmousedown",
value: function(e, t) {

    return !!this._onmousedown  &&  this._onmousedown(e, t)
}
}]),
e
}();
! function(e) {

    e.SvgShape = "svgshape",
    e.Face = "face",
    e.Edge = "edge",
    e.Box = "box",
    e.LinearDimension = "linearDimension",
    e.PointMarker = "pointmarker"
}(p  ||  (p = {
})),
function(e) {

    e[e.HS_RPG_GIZMO = 221] = "HS_RPG_GIZMO"
}(y  ||  (y = {
})),
function(e) {

    e.LEFT = "left",
    e.RIGHT = "right",
    e.BOTTOM = "bottom",
    e.TOP = "top",
    e.FRONT = "front",
    e.BACK = "back"
}(m  ||  (m = {
}));
var v = function(e) {

    i(n, e);
    var t = d(n);

    function n() {

        var e;
        return o(this, n),
        (e = t.apply(this, arguments))._scale = new T3D.Vector3(1, 1, 1),
        e._rotation = new T3D.Quaternion,
        e._position = new T3D.Vector3,
        e._width = 1,
        e._depth = 1,
        e._height = 1,
        e._color = 0,
        e._opacity = 1,
        e._matrix = new T3D.Matrix,
        e._worldMatrix = new T3D.Matrix,
        e
    }
return a(n, [{

        key: "node",
        get: function() {

            return this._node
        }
}, {

key: "scale",
get: function() {

    return this._scale
},
set: function(e) {

    var t = this;
    this._scale = e;
    var n = new T3D.Matrix;
    T3D.Matrix.ScalingToRef(this._scale.x, this._scale.y, this._scale.z, n);
    var o = new T3D.Vector3,
    r = new T3D.Quaternion,
    a = new T3D.Vector3;
    this._matrix.decompose(o, r, a), this._matrix = T3D.Matrix.Compose(e, r, a), this.forEachChild((function(e) {

        e.xformMatrix = t._matrix
    })), this.dirty = !0
}
}, {

key: "width",
get: function() {

    return this._width
},
set: function(e) {

    this._width = e, this._scale.x = e
}
}, {

key: "depth",
get: function() {

    return this._depth
},
set: function(e) {

    this._depth = e, this._scale.z = e
}
}, {

key: "height",
get: function() {

    return this._height
},
set: function(e) {

    this._height = e, this._scale.y = e
}
}, {

key: "rotation",
get: function() {

    return this._rotation
},
set: function(e) {

    var t = this;
    this._rotation = e;
    var n = new T3D.Matrix;
    e.toRotationMatrix(n);
    var o = new T3D.Vector3,
    r = new T3D.Quaternion,
    a = new T3D.Vector3;
    this._matrix.decompose(o, r, a), this._matrix = T3D.Matrix.Compose(o, e, a), this.forEachChild((function(e) {

        e.xformMatrix = t._matrix
    })), this.dirty = !0
}
}, {

key: "position",
get: function() {

    return this._position
},
set: function(e) {

    var t = this;
    this._position = e;
    var n = new T3D.Matrix;
    T3D.Matrix.TranslationToRef(e.x, e.y, e.z, n);
    var o = new T3D.Vector3,
    r = new T3D.Quaternion,
    a = new T3D.Vector3;
    this._matrix.decompose(o, r, a), this._matrix = T3D.Matrix.Compose(o, r, e), this.forEachChild((function(e) {

        e.xformMatrix = t._matrix
    })), this.dirty = !0
}
}, {

key: "xformMatrix",
get: function() {

    return this._worldMatrix
},
set: function(e) {

    this._worldMatrix = e, this.dirty = !0
}
}, {

key: "localMatrix",
get: function() {

    return this._matrix
},
set: function(e) {

    this._matrix = e
}
}, {

key: "initialize",
value: function() {

    this._isInitialized  ||  (this.initMesh(), h(s(n.prototype), "initialize", this).call(this))
}
}, {

key: "getGraphicsNode",
value: function() {

    return this._node
}
}, {

key: "update",
value: function() {

    this.updateMesh()
}
}, {

key: "buildMesh",
value: function() {

    this._node = new T3D.Node
}
}, {

key: "initMesh",
value: function() {

    this._node  ||  (this.buildMesh(), this.dirty = !0)
}
}, {

key: "updateMesh",
value: function() {

    this.updateViewParameters(), this.node.setScale(this.viewParameters.scale), this.node.setRotation(this.viewParameters.rotation), this.node.setTranslation(this.viewParameters.position), this.dirty = !1
}
}, {

key: "viewParameters",
get: function() {

    return this._viewParameters
}
}, {

key: "updateViewParameters",
value: function() {

    if (this.dirty) {

        var e = T3D.Matrix.Compose(this._scale, this._rotation, this._position).multiply(this._worldMatrix),
        t = {

            scale: new T3D.Vector3,
            rotation: new T3D.Quaternion,
            position: new T3D.Vector3
        };
    e.decompose(t.scale, t.rotation, t.position), this._viewParameters = t
}
}
}, {

key: "addChild",
value: function(e) {

    h(s(n.prototype), "addChild", this).call(this, e), e.initialized  ||  e.initialize(), this.node.addChild(e.node)
}
}, {

key: "removeChild",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return h(s(n.prototype), "removeChild", this).call(this, e, t), this.node.removeChild(e.node), !0
}
}, {

key: "createGizmoMaterial",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = y.HS_RPG_GIZMO;
return new e(Object.assign({

    renderGroupId: n
}, t))
}
}, {

key: "cssColorToNumber",
value: function(e) {

    return (new THREE.Color).setStyle(e).getHex()
}
}, {

key: "setMeshOpacity",
value: function(e, t) {

    e  &&  (e.getComponentsInChildren(T3D.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setOpacity(t)
    })), this.dirty = !0)
}
}, {

key: "setMeshColor",
value: function(e, t) {

    e  &&  (e.getComponentsInChildren(T3D.MeshComponent).forEach((function(e) {

        var n = e.getMaterial();
        n  &&  n.setColor(t)
    })), this.dirty = !0)
}
}, {

key: "color",
get: function() {

    return this._color
},
set: function(e) {

    this._color = e, this.setMeshColor(this._node, this._color)
}
}, {

key: "opacity",
set: function(e) {

    this._opacity = e, this.setMeshOpacity(this._node, this._opacity)
}
}, {

key: "show",
value: function() {

    h(s(n.prototype), "show", this).call(this), this.update(), this._node.setVisible(!0)
}
}, {

key: "hide",
value: function() {

    h(s(n.prototype), "hide", this).call(this), this._node.setVisible(!1)
}
}]),
n
}(b),
T = window.HSApp,
_ = window.T3Dx,
C = function(e) {

    i(n, e);
    var t = d(n);

    function n(e) {

        var r;
        return o(this, n),
        (r = t.call(this))._lineWidth = 1,
        r._isDashLine = !1,
        r._polygonOffsetFactor = 0,
        r._pickable = !1,
        r._origin = e  ||  new T3D.Vector3(0, 0, 0),
        r
    }
return a(n, [{

        key: "lineWidth",
        set: function(e) {

            this._lineWidth = e
        }
}, {

key: "isDashLine",
set: function(e) {

    this._isDashLine = e
}
}, {

key: "polygonOffsetFactor",
get: function() {

    return this._polygonOffsetFactor
},
set: function(e) {

    this._polygonOffsetFactor = e
}
}, {

key: "pickable",
set: function(e) {

    this._pickable = e
}
}, {

key: "buildMesh",
value: function() {

    var e = new T3D.Node,
    t = new T3D.Node;
    t.addChild(e), this._node = t, t.setPickable(this._pickable);
    var n, o = new T3D.Vector3(this._origin.x - .5, this._origin.y, this._origin.z - .5),
    r = new T3D.Vector3(this._origin.x + .5, this._origin.y + 1, this._origin.z + .5),
    a = new T3D.BoundingBox(o, r);
    if (this._isDashLine) {

        var i = T.View.T3d.Util.createBoxHelper(a);
        n = this.createGizmoMaterial(T3D.LineDashedMaterial, {

            color: this._color,
            dashSize: T.View.T3d.Constants.CONTENT_LINEDIMENSION_ENDLINE_DASHSIZE,
            gapSize: T.View.T3d.Constants.CONTENT_LINEDIMENSION_ENDLINE_GAPSIZE,
            lineWidth: this._lineWidth,
            polygonOffsetFactor: this._polygonOffsetFactor
        });
    var s = _.Three2T3d.createMeshNode(i, n);
    s.getComponent(T3D.MeshComponent).getMesh().setBoundingBox(a.clone()), e.addChild(s)
} else {

n = this.createGizmoMaterial(T3D.LineMeshMaterial, {

    color: this._color,
    lineWidth: this._lineWidth,
    polygonOffsetFactor: this._polygonOffsetFactor
});
var c = a.min,
l = a.max,
d = [];
d[0] = l.x, d[1] = l.y, d[2] = l.z, d[3] = c.x, d[4] = l.y, d[5] = l.z, d[6] = c.x, d[7] = l.y, d[8] = l.z, d[9] = c.x, d[10] = c.y, d[11] = l.z, d[12] = c.x, d[13] = c.y, d[14] = l.z, d[15] = l.x, d[16] = c.y, d[17] = l.z, d[18] = l.x, d[19] = c.y, d[20] = l.z, d[21] = l.x, d[22] = l.y, d[23] = l.z, d[24] = l.x, d[25] = l.y, d[26] = c.z, d[27] = c.x, d[28] = l.y, d[29] = c.z, d[30] = c.x, d[31] = l.y, d[32] = c.z, d[33] = c.x, d[34] = c.y, d[35] = c.z, d[36] = c.x, d[37] = c.y, d[38] = c.z, d[39] = l.x, d[40] = c.y, d[41] = c.z, d[42] = l.x, d[43] = c.y, d[44] = c.z, d[45] = l.x, d[46] = l.y, d[47] = c.z, d[48] = l.x, d[49] = l.y, d[50] = l.z, d[51] = l.x, d[52] = l.y, d[53] = c.z, d[54] = c.x, d[55] = l.y, d[56] = l.z, d[57] = c.x, d[58] = l.y, d[59] = c.z, d[60] = c.x, d[61] = c.y, d[62] = l.z, d[63] = c.x, d[64] = c.y, d[65] = c.z, d[66] = l.x, d[67] = c.y, d[68] = l.z, d[69] = l.x, d[70] = c.y, d[71] = c.z;
var u = _.Line2Mesh.setFromPositions(d, [], "boxgizmoseg"),
h = _.Three2T3d.createMeshNode(u, n);
h.getComponent(T3D.MeshComponent).getMesh().setBoundingBox(a.clone()), e.addChild(h)
}
if (this._pickable) {

    var f = this._buildFaceMesh(o, r);
    e.addChild(f)
}
}
}, {

key: "_buildFaceMesh",
value: function(e, t) {

    for (var n = e, o = t, r = [n, new T3D.Vector3(o.x, n.y, n.z), new T3D.Vector3(o.x, n.y, o.z), new T3D.Vector3(n.x, n.y, o.z), new T3D.Vector3(n.x, o.y, n.z), new T3D.Vector3(o.x, o.y, n.z), o, new T3D.Vector3(n.x, o.y, o.z)], a = [new T3D.Vector3(0, -1, 0), new T3D.Vector3(0, 1, 0), new T3D.Vector3(1, 0, 0), new T3D.Vector3(-1, 0, 0), new T3D.Vector3(0, 0, 1), new T3D.Vector3(0, 0, -1)], i = [0, 1, 2, 3, 4, 7, 6, 5, 1, 5, 6, 2, 7, 4, 0, 3, 2, 6, 7, 3, 1, 0, 4, 5], s = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5], c = [], l = [], d = [], u = 0; u < i.length; u  +=  4) {

        d.push(u, u + 1, u + 2, u + 2, u + 3, u);
        for (var h = u; h < u + 4; h++) {

            var f = r[i[h]],
            g = a[s[h]];
            c.push(f.x, f.y, f.z), l.push(g.x, g.y, g.z)
        }
}
var p = new THREE.BufferGeometry;
p.setIndex(d), p.addAttribute("position", new THREE.Float32BufferAttribute(c, 3)), p.addAttribute("normal", new THREE.Float32BufferAttribute(l, 3));
var m = new T3D.MeshBasicMaterial({

    renderGroupId: y.HS_RPG_GIZMO,
    color: this.color,
    opacity: .1,
    transparent: !0
}),
b = _.Three2T3d.convertBufferGeometryToMesh(p);
return _.Three2T3d.createMeshNode(b, m)
}
}, {

key: "getCorners",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = [],
    n = this.viewParameters.position,
    o = new T3D.Vector3(0, 1, 0),
    r = new T3D.Vector3(1, 0, 0),
    a = new T3D.Vector3(0, 0, 1),
    i = this.viewParameters.rotation,
    s = i.transformVector(o),
    c = i.transformVector(r),
    l = i.transformVector(a),
    d = this.height * this.scale.y,
    u = this.width * this.scale.x,
    h = this.depth * this.scale.z,
    f = n.clone().add(s.multiplyByFloats(d + e, d + e, d + e)),
    g = f.clone().add(c.multiplyByFloats(u / 2 + e, u / 2 + e, u / 2 + e)).add(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)),
    p = f.clone().add(c.multiplyByFloats(-u / 2 - e, -u / 2 - e, -u / 2 - e)).add(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)),
    y = f.clone().subtract(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)).add(c.multiplyByFloats(u / 2 + e, u / 2 + e, u / 2 + e)),
    m = f.clone().subtract(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)).add(c.multiplyByFloats(-u / 2 - e, -u / 2 - e, -u / 2 - e)),
    b = n.clone().add(c.multiplyByFloats(u / 2 + e, u / 2 + e, u / 2 + e)).add(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)),
    v = n.clone().add(c.multiplyByFloats(-u / 2 - e, -u / 2 - e, -u / 2 - e)).add(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)),
    T = n.clone().subtract(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)).add(c.multiplyByFloats(u / 2 + e, u / 2 + e, u / 2 + e)),
    _ = n.clone().subtract(l.multiplyByFloats(h / 2 + e, h / 2 + e, h / 2 + e)).add(c.multiplyByFloats(-u / 2 - e, -u / 2 - e, -u / 2 - e));
    return t.push(g), t.push(p), t.push(v), t.push(b), t.push(y), t.push(m), t.push(_), t.push(T), t
}
}, {

key: "getFacePoints",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = [],
    o = this.getCorners(t);
    switch (e) {

        case m.FRONT:
        n.push(o[0]), n.push(o[1]), n.push(o[2]), n.push(o[3]);
        break;
        case m.BACK:
        n.push(o[4]), n.push(o[5]), n.push(o[6]), n.push(o[7]);
        break;
        case m.LEFT:
        n.push(o[1]), n.push(o[2]), n.push(o[6]), n.push(o[5]);
        break;
        case m.RIGHT:
        n.push(o[0]), n.push(o[3]), n.push(o[7]), n.push(o[4]);
        break;
        case m.TOP:
        n.push(o[0]), n.push(o[1]), n.push(o[5]), n.push(o[4]);
        break;
        case m.BOTTOM:
        n.push(o[2]), n.push(o[3]), n.push(o[6]), n.push(o[7])
    }
return n
}
}, {

key: "getFaceCenter",
value: function(e) {

    var t = this.getFacePoints(e),
    n = new T3D.BoundingBox;
    return t.forEach((function(e) {

        return n.mergePoint(e)
    })), n.getCenter()
}
}]),
n
}(v),
E = window.HSApp,
x = window.T3Dx,
S = function(e) {

    i(n, e);
    var t = d(n);

    function n() {

        var e;
        return o(this, n),
        (e = t.apply(this, arguments))._edgeWidth = 2,
        e
    }
return a(n, [{

        key: "createGizmoLineMaterial",
        value: function(e, t) {

            var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
            },
        o = y.HS_RPG_GIZMO;
        return E.View.T3d.Material.OutlineMaterial(e, t, Object.assign({

            renderGroupId: o,
            polygonOffsetFactor: 0
        }, n))
}
}, {

key: "_constructEdgeLines",
value: function(e, t, n) {

    var o = new THREE.Geometry,
    r = -e / 2,
    a = e / 2,
    i = t / 2,
    s = -t / 2;
    return [
        [a, 0, i],
        [r, 0, i],
        [r, 0, s],
        [a, 0, s],
        [a, 0, i]
    ].forEach((function(e) {

    var t = (new THREE.Vector3).fromArray(e);
    t = t.add(n), o.vertices.push(t)
})), o
}
}, {

key: "buildMesh",
value: function() {

    var e = this.createGizmoLineMaterial(this._color, this._edgeWidth, {

        opacity: 1,
        transparent: !1
    }),
t = new T3D.Vector3,
n = t.add(new T3D.Vector3(0, -1, 0)),
o = t,
r = n,
a = this._edgeWidth,
i = r.subtract(o).length(),
s = o.add(r).divide(new T3D.Vector3(2, 2, 2)),
c = E.View.T3d.Util.convertPositionsToLineSegments(this._constructEdgeLines(a, i, s).vertices),
l = x.Line2Mesh.setFromPositions(c, [], "edge");
this._node = x.Three2T3d.createMeshNode(l, e)
}
}]),
n
}(v),
I = function(e) {

    i(n, e);
    var t = d(n);

    function n() {

        return o(this, n),
        t.apply(this, arguments)
    }
return a(n, [{

        key: "width",
        get: function() {

            return this._width
        },
    set: function(e) {

        this._width = e, this._scale.x = e
    }
}, {

key: "depth",
get: function() {

    return this._depth
},
set: function(e) {

    this._depth = e, this._scale.z = e
}
}, {

key: "height",
get: function() {

    return this._height
},
set: function(e) {

    this._height = e, this._scale.y = e
}
}, {

key: "buildMesh",
value: function() {

    var e = new T3D.Node,
    t = new T3D.Node;
    t.addChild(e), this._node = t, t.setPickable(!1);
    var n = this.createGizmoMaterial(T3D.MeshBasicMaterial, {

        color: this._color,
        opacity: this._opacity,
        cullMode: T3D.RasterizerCullMode.CM_None,
        transparent: !0
    }),
o = new THREE.PlaneGeometry(1, 1),
r = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertGeometryToStreamingMesh(o), n);
e.addChild(r);
var a = new T3D.Matrix,
i = e.getLocalTransform().getMatrix(),
s = e.getWorldBoundingBox().getCenter();
T3D.Matrix.TranslationToRef(-s.x, -s.y, s.z, a), i = i.multiply(a), e.setLocalMatrix(i)
}
}]),
n
}(v);
const P = n.g.HSCore;
var w,
R = function(e) {

    i(n, e);
    var t = d(n);

    function n(e, r) {

        var a;
        return o(this, n),
        (a = t.call(this, e, r))._xInitScale = .7,
        a._yInitScale = .7,
        a._xInitRotation = 0,
        a._up = !0,
        a._scaleWithCamera = !0,
        a._rotateWithCamera = !0,
        a
    }
return a(n, [{

        key: "up",
        get: function() {

            return this._up
        },
    set: function(e) {

        this._up = e
    }
}, {

key: "scaleWithCamera",
get: function() {

    return this._scaleWithCamera
},
set: function(e) {

    this._scaleWithCamera = e
}
}, {

key: "rotateWithCamera",
get: function() {

    return this._rotateWithCamera
},
set: function(e) {

    this._rotateWithCamera = e
}
}, {

key: "xInitScale",
get: function() {

    return this._xInitScale
},
set: function(e) {

    this._xInitScale = e
}
}, {

key: "yInitScale",
get: function() {

    return this._yInitScale
},
set: function(e) {

    this._yInitScale = e
}
}, {

key: "xInitRotation",
get: function() {

    return this._xInitRotation
},
set: function(e) {

    this._xInitRotation = e
}
}, {

key: "fillColor",
set: function(e) {

    this._fillColor = e, this.setMeshColor(this._fillMesh, this._fillColor)
}
}, {

key: "strokeColor",
set: function(e) {

    this._strokeColor = e, this.setMeshColor(this._strokeMesh, this._strokeColor)
}
}, {

key: "fillMesh",
get: function() {

    return this._fillMesh
}
}, {

key: "strokeMesh",
get: function() {

    return this._strokeMesh
}
}, {

key: "opacity",
set: function(e) {

    this._opacity = e, this.setMeshOpacity(this._node, this._opacity)
}
}, {

key: "buildMesh",
value: function() {

    var e = n.getSvgMeshData();
    this._node = this._buildMesh(e.data)
}
}, {

key: "_buildMesh",
value: function(e) {

    var t = new T3D.Node,
    n = new T3D.Node;
    n.addChild(t);
    for (var o = n, r = e.paths, a = 0; a < r.length; a++) {

        var i = r[a],
        s = i.userData.style.fill;
        if (s  &&  "none"  ! ==   s) {

            var c = new T3D.Node;
            t.addChild(c);
            for (var l = this.createGizmoMaterial(T3D.MeshBasicMaterial, {

                color: this.cssColorToNumber(s),
                opacity: i.userData.style.fillOpacity,
                cullMode: T3D.RasterizerCullMode.CM_None,
                transparent: !0
            }), d = i.toShapes(!0), u = 0; u < d.length; u++) {

            var h = d[u],
            f = new THREE.ShapeBufferGeometry(h),
            g = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(f), l);
            c.addChild(g), this._fillMesh = c
        }
}
var p = i.userData.style.stroke;
if (p  &&  "none"  ! ==   p) {

    var y = new T3D.Node;
    t.addChild(y);
    for (var m = this.createGizmoMaterial(T3D.MeshBasicMaterial, {

        color: this.cssColorToNumber(p),
        opacity: i.userData.style.strokeOpacity,
        cullMode: T3D.RasterizerCullMode.CM_None,
        transparent: !0
    }), b = 0, v = i.subPaths.length; b < v; b++) {

    var T = i.subPaths[b],
    _ = THREE.SVGLoader.pointsToStroke(T.getPoints(), i.userData.style);
    if (_) {

        var C = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(_), m);
        y.addChild(C), this._strokeMesh = y
    }
}
}
}
var E = new T3D.Matrix,
x = t.getLocalTransform().getMatrix(),
S = t.getWorldBoundingBox(),
I = S.getCenter();
T3D.Matrix.TranslationToRef(-I.x, this.up ? -S.getSize().y : 0, I.z, E), x = x.multiply(E), I.copyFrom(S.getSize());
var P = Math.max(I.x, I.y, I.z);
return T3D.Matrix.ScalingToRef(this.xInitScale / P, this.yInitScale / P, 1, E), x = x.multiply(E), T3D.Matrix.RotationXToRef(this.xInitRotation, E), x = x.multiply(E), t.setLocalMatrix(x), o
}
}, {

key: "updateViewParameters",
value: function() {

    if (h(s(n.prototype), "updateViewParameters", this).call(this), this._scaleWithCamera) {

        var e = this._adjustScaleByCamera();
        this._viewParameters.scale = this._viewParameters.scale.multiply(e)
    }
if (this._rotateWithCamera) {

    var t = new T3D.Vector3(0, 1, 0);
    this._viewParameters.rotation.transformVectorToRef(t, t);
    var o = this._getRotationByCamera(t);
    o ? this._viewParameters.rotation = o : this._viewParameters.scale = new T3D.Vector3(0, 0, 0)
}
}
}, {

key: "_adjustScaleByCamera",
value: function() {

    var e = this.viewParameters.position.distance(new T3D.Vector3(this.camera.x, this.camera.z, -this.camera.y)),
    t = new T3D.Vector3;
    "orthographic"   == =  this.camera.view_type ? t = new T3D.Vector3(1, 1, 1).scaleInPlace(.05 * this.camera.zoom) : "firstperson"   == =  this.camera.type ? t = new T3D.Vector3(1, 1, 1).scaleInPlace(.65 * e / 6) : "orbitview"   == =  this.camera.type  &&  (t = new T3D.Vector3(1, 1, 1).scaleInPlace(.65 * e / 12));
    var n = Math.min(1, t.x),
    o = Math.min(1, t.y);
    return new T3D.Vector3(n, o, 1)
}
}, {

key: "_getRotationByCamera",
value: function(e) {

    e.normalize();
    var t = this.xformMatrix.clone(),
    n = this.position.clone();
    t.transformPointToRef(n);
    var o = new T3D.Vector3(this.camera.x, this.camera.z, -this.camera.y),
    r = new THREE.Matrix4,
    a = o.subtract(n);
    this.camera.view_type   == =  P.Model.CameraViewTypeEnum.Orthographic ? (a = new T3D.Vector3(this.camera.target_x, this.camera.target_z, -this.camera.target_y).subtract(o), r.lookAt(new THREE.Vector3(n.x + a.x, n.y + a.y, n.z + a.z), new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(e.x, e.y, e.z))) : r.lookAt(new THREE.Vector3(o.x, o.y, o.z), new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(e.x, e.y, e.z));
    if (a.normalize(), !(Math.abs(a.dot(e)) > .99)) return function(e) {

        var t = (new THREE.Euler).setFromRotationMatrix(e);
        return T3Dx.Three2T3d.convertThreeEulerToQuaternion(t)
    }(r)
}
}], [{

key: "getSvgMeshData",
value: function() {

    if (!n._arrowSvgData) {

        var e = new THREE.SVGLoader;
        n._arrowSvgData = {

            data: e.parse('<?xml version="1.0" encoding="utf-8"?>\n\x3c!-- Generator: Adobe Illustrator 23.0.4, SVG Export Plug-In . SVG Version: 6.00 Build 0) --\x3e\n<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\n\t viewBox="0 0 45 63.619" style="enable-background:new 0 0 45 63.619;
            " xml:space="preserve">\n<title>形状结合</title>\n<desc>Created with Sketch.</desc>\n<g>\n\t<g transform="translate(-545.000000, -270.000000)">\n\t\t<path id="形状结合" style="fill-rule:evenodd;
            clip-rule:evenodd;
            fill:#327DFF;
            " d="M568.979, 270.561\n\t\t\tc0.078, 0.067, 0.15, 0.14, 0.217, 0.219l20.327, 23.926c0.715, 0.842, 0.612, 2.104-0.229, 2.819c-0.362, 0.307-0.82, 0.476-1.295, 0.476\n\t\t\tl-9.773-0.001l0, 33.625c0, 1.105-0.895, 2-2, 2h-17.082c-1.105, 0-2-0.895-2-2l0-33.625L547.002, 298c-1.105, 0-2-0.895-2-2\n\t\t\tc0-0.48, 0.173-0.944, 0.487-1.307l20.67-23.926C566.88, 269.931, 568.143, 269.839, 568.979, 270.561z"/>\n\t</g>\n</g>\n</svg>\n')
        }
}
return n._arrowSvgData
}
}]),
n
}(v),
M = function(e) {

    i(n, e);
    var t = d(n);

    function n() {

        return o(this, n),
        t.apply(this, arguments)
    }
return n
}(v),
L = function(e) {

    i(n, e);
    var t = d(n);

    function n() {

        return o(this, n),
        t.apply(this, arguments)
    }
return n
}(v),
D = function() {

    function e() {

        o(this, e)
    }
return a(e, null, [{

        key: "create",
        value: function(e) {

            var t;
            switch (e.gizmoType) {

                case p.SvgShape:
                t = new R;
                break;
                case p.Face:
                t = new I;
                break;
                case p.Edge:
                t = new S;
                break;
                case p.Box:
                t = new C;
                break;
                case p.LinearDimension:
                t = new M;
                break;
                case p.PointMarker:
                t = new L;
                break;
                default:
                t = new b
            }
        return t
    }
}, {

key: "createGizmo",
value: function(e) {

    var t;
    switch (e) {

        case p.SvgShape:
        t = new R;
        break;
        case p.Face:
        t = new I;
        break;
        case p.Edge:
        t = new S;
        break;
        case p.Box:
        t = new C;
        break;
        case p.LinearDimension:
        t = new M;
        break;
        case p.PointMarker:
        t = new L;
        break;
        default:
        t = new b
    }
return t
}
}]),
e
}(),
O = function(e) {

    i(n, e);
    var t = d(n);

    function n(e, r, a, i, s) {

        var c;
        o(this, n),
        (c = t.call(this, r, a))._boxGizmo = new C,
        c._faceGizmos = [],
        c._svgGizmos = [],
        c._faceGizmoMap = new Map,
        c._svgGizmoMap = new Map,
        c._directions = [m.LEFT,
            m.RIGHT,
            m.BOTTOM,
            m.TOP,
            m.FRONT,
            m.BACK],
        e  &&  (c._directions = e);
        var l = i  ||  .7,
        d = s  ||  .7;
        return c._directions.forEach((function(e) {

            switch (c._faceGizmos.push(new I(void 0, e)), c._faceGizmoMap.set(e, c._faceGizmos[c._faceGizmos.length - 1]), c._svgGizmos.push(new R(void 0, e)), c._svgGizmoMap.set(e, c._svgGizmos[c._svgGizmos.length - 1]), e) {

                case m.FRONT:
                case m.BACK:
                case m.LEFT:
                case m.RIGHT:
                case m.TOP:
                case m.BOTTOM:
                c._svgGizmoMap.get(e)  &&  (c._svgGizmoMap.get(e).xInitRotation = Math.PI), c._svgGizmoMap.get(e)  &&  (c._svgGizmoMap.get(e).xInitScale = l), c._svgGizmoMap.get(e)  &&  (c._svgGizmoMap.get(e).yInitScale = d)
            }
    })),
c
}
return a(n, [{

        key: "initialize",
        value: function() {

            var e = this;
            if (h(s(n.prototype), "initialize", this).call(this), this.addChild(this._boxGizmo), this._faceGizmos.forEach((function(t) {

                return e.addChild(t)
            })), this._svgGizmos.forEach((function(t) {

            return e.addChild(t)
        })), this._highlightFaceGizmo) switch (this.addChild(this._highlightFaceGizmo), this._highlightFaceDirection) {

        case m.FRONT:
        this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth);
        break;
        case m.BACK:
        this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth), this._highlightFaceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI);
        break;
        case m.LEFT:
        this._highlightFaceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0), this._highlightFaceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI / 2);
        break;
        case m.RIGHT:
        this._highlightFaceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0), this._highlightFaceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), -Math.PI / 2);
        break;
        case m.TOP:
        this._highlightFaceGizmo.position = new T3D.Vector3(0, this._height, 0), this._highlightFaceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), -Math.PI / 2);
        break;
        case m.BOTTOM:
        this._highlightFaceGizmo.position = new T3D.Vector3(0, 0, 0), this._highlightFaceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), Math.PI / 2)
    }
this._directions.forEach((function(t) {

    switch (t) {

        case m.FRONT:
        e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).position = new T3D.Vector3(0, .5 * e._height, .5 * e._depth)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(0, .5 * e._height, .5 * e._depth)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), Math.PI / 2)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = Math.PI);
        break;
        case m.BACK:
        e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).position = new T3D.Vector3(0, .5 * e._height, .5 * -e._depth)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(0, .5 * e._height, .5 * -e._depth)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), -Math.PI / 2)), e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = Math.PI);
        break;
        case m.LEFT:
        e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).position = new T3D.Vector3(.5 * -e._width, .5 * e._height, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(.5 * -e._width, .5 * e._height, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 0, 1), Math.PI / 2)), e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI / 2)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = Math.PI);
        break;
        case m.RIGHT:
        e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).position = new T3D.Vector3(.5 * e._width, .5 * e._height, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(.5 * e._width, .5 * e._height, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 0, 1), -Math.PI / 2)), e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), -Math.PI / 2)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = Math.PI);
        break;
        case m.TOP:
        e._faceGizmoMap.get(t).position = new T3D.Vector3(0, e._height, 0), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(0, e._height, 0)), e._faceGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), -Math.PI / 2), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = 0), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).up = !1);
        break;
        case m.BOTTOM:
        e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).position = new T3D.Vector3(0, 0, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).position = new T3D.Vector3(0, 0, 0)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 0, 1), Math.PI)), e._faceGizmoMap.get(t)  &&  (e._faceGizmoMap.get(t).rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), Math.PI / 2)), e._svgGizmoMap.get(t)  &&  (e._svgGizmoMap.get(t).xInitRotation = Math.PI)
    }
}))
}
}, {

key: "highlightFaceDirection",
get: function() {

    return this._highlightFaceDirection
},
set: function(e) {

    e  &&  e  ! ==   this._highlightFaceDirection  &&  (this._highlightFaceGizmo  &&  (this.removeChild(this._highlightFaceGizmo), this._highlightFaceGizmo.onCleanup(), this._highlightFaceGizmo = void 0, this._highlightFaceDirection = void 0), this._highlightFaceDirection = e, this._highlightFaceGizmo = new I(void 0, e))
}
}, {

key: "boxGizmo",
get: function() {

    return this._boxGizmo
}
}, {

key: "faceGizmos",
get: function() {

    return this._faceGizmos
}
}, {

key: "svgGizmos",
get: function() {

    return this._svgGizmos
}
}, {

key: "faceGizmoMap",
get: function() {

    return this._faceGizmoMap
}
}, {

key: "svgGizmoMap",
get: function() {

    return this._svgGizmoMap
}
}, {

key: "hightlightFaceGizmo",
get: function() {

    return this._highlightFaceGizmo
}
}, {

key: "width",
get: function() {

    return h(s(n.prototype), "width", this)
},
set: function(e) {

    if (this._width = e, this._faceGizmoMap.get(m.FRONT)) {

        var t = this._faceGizmoMap.get(m.FRONT).scale;
        this._faceGizmoMap.get(m.FRONT).scale = new T3D.Vector3(this._width, t.y, t.z)
    }
if (this._faceGizmoMap.get(m.BACK)) {

    var n = this._faceGizmoMap.get(m.BACK).scale;
    this._faceGizmoMap.get(m.BACK).scale = new T3D.Vector3(this._width, n.y, n.z)
}
if (this._faceGizmoMap.get(m.BOTTOM)) {

    var o = this._faceGizmoMap.get(m.BOTTOM).scale;
    this._faceGizmoMap.get(m.BOTTOM).scale = new T3D.Vector3(this._width, o.y, o.z)
}
if (this._faceGizmoMap.get(m.TOP)) {

    var r = this._faceGizmoMap.get(m.TOP).scale;
    this._faceGizmoMap.get(m.TOP).scale = new T3D.Vector3(this._width, r.y, r.z)
}
if (this._highlightFaceGizmo) {

    var a = this._highlightFaceGizmo.scale;
    this._highlightFaceDirection   == =  m.FRONT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z)), this._highlightFaceDirection   == =  m.BACK  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z)), this._highlightFaceDirection   == =  m.BOTTOM  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z)), this._highlightFaceDirection   == =  m.TOP  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z)), this._highlightFaceDirection   == =  m.LEFT  &&  (this._highlightFaceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._highlightFaceDirection   == =  m.RIGHT  &&  (this._highlightFaceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0))
}
this._faceGizmoMap.get(m.LEFT)  &&  (this._faceGizmoMap.get(m.LEFT).position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._svgGizmoMap.get(m.LEFT)  &&  (this._svgGizmoMap.get(m.LEFT).position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._faceGizmoMap.get(m.RIGHT)  &&  (this._faceGizmoMap.get(m.RIGHT).position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0)), this._svgGizmoMap.get(m.RIGHT)  &&  (this._svgGizmoMap.get(m.RIGHT).position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0)), this._boxGizmo.scale = new T3D.Vector3(this._width, this._boxGizmo.scale.y, this._boxGizmo.scale.z), this.dirty = !0
}
}, {

key: "depth",
get: function() {

    return h(s(n.prototype), "depth", this)
},
set: function(e) {

    if (this._depth = e, this._faceGizmoMap.get(m.LEFT)) {

        var t = this._faceGizmoMap.get(m.LEFT).scale;
        this._faceGizmoMap.get(m.LEFT).scale = new T3D.Vector3(this._depth, t.y, t.z)
    }
if (this._faceGizmoMap.get(m.RIGHT)) {

    var n = this._faceGizmoMap.get(m.RIGHT).scale;
    this._faceGizmoMap.get(m.RIGHT).scale = new T3D.Vector3(this._depth, n.y, n.z)
}
if (this._faceGizmoMap.get(m.BOTTOM)) {

    var o = this._faceGizmoMap.get(m.BOTTOM).scale;
    this._faceGizmoMap.get(m.BOTTOM).scale = new T3D.Vector3(o.x, this._depth, o.z)
}
if (this._faceGizmoMap.get(m.TOP)) {

    var r = this._faceGizmoMap.get(m.TOP).scale;
    this._faceGizmoMap.get(m.TOP).scale = new T3D.Vector3(r.x, this._depth, r.z)
}
if (this._highlightFaceGizmo) {

    var a = this._highlightFaceGizmo.scale;
    this._highlightFaceDirection   == =  m.FRONT  &&  (this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._highlightFaceDirection   == =  m.BACK  &&  (this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._highlightFaceDirection   == =  m.BOTTOM  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._depth, a.z)), this._highlightFaceDirection   == =  m.TOP  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._depth, a.z)), this._highlightFaceDirection   == =  m.LEFT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._depth, a.y, a.z)), this._highlightFaceDirection   == =  m.RIGHT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._depth, a.y, a.z))
}
this._faceGizmoMap.get(m.FRONT)  &&  (this._faceGizmoMap.get(m.FRONT).position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._svgGizmoMap.get(m.FRONT)  &&  (this._svgGizmoMap.get(m.FRONT).position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._faceGizmoMap.get(m.BACK)  &&  (this._faceGizmoMap.get(m.BACK).position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._svgGizmoMap.get(m.BACK)  &&  (this._svgGizmoMap.get(m.BACK).position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._boxGizmo.scale = new T3D.Vector3(this._boxGizmo.scale.x, this._boxGizmo.scale.y, this._depth), this.dirty = !0
}
}, {

key: "height",
get: function() {

    return h(s(n.prototype), "height", this)
},
set: function(e) {

    if (this._height = e, this._faceGizmoMap.get(m.LEFT)) {

        var t = this._faceGizmoMap.get(m.LEFT).scale;
        this._faceGizmoMap.get(m.LEFT).scale = new T3D.Vector3(t.x, this._height, t.z)
    }
if (this._faceGizmoMap.get(m.RIGHT)) {

    var n = this._faceGizmoMap.get(m.RIGHT).scale;
    this._faceGizmoMap.get(m.RIGHT).scale = new T3D.Vector3(n.x, this._height, n.z)
}
if (this._faceGizmoMap.get(m.BACK)) {

    var o = this._faceGizmoMap.get(m.BACK).scale;
    this._faceGizmoMap.get(m.BACK).scale = new T3D.Vector3(o.x, this._height, o.z)
}
if (this._faceGizmoMap.get(m.FRONT)) {

    var r = this._faceGizmoMap.get(m.FRONT).scale;
    this._faceGizmoMap.get(m.FRONT).scale = new T3D.Vector3(r.x, this._height, r.z)
}
if (this._highlightFaceGizmo) {

    var a = this._highlightFaceGizmo.scale;
    this._highlightFaceDirection   == =  m.FRONT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._height, a.z), this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._highlightFaceDirection   == =  m.BACK  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._height, a.z), this._highlightFaceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._highlightFaceDirection   == =  m.BOTTOM  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z)), this._highlightFaceDirection   == =  m.TOP  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(this._width, a.y, a.z), this._highlightFaceGizmo.position = new T3D.Vector3(0, this._height, 0)), this._highlightFaceDirection   == =  m.LEFT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._height, a.z), this._highlightFaceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._highlightFaceDirection   == =  m.RIGHT  &&  (this._highlightFaceGizmo.scale = new T3D.Vector3(a.x, this._height, a.z), this._highlightFaceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0))
}
this._faceGizmoMap.get(m.FRONT)  &&  (this._faceGizmoMap.get(m.FRONT).position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._svgGizmoMap.get(m.FRONT)  &&  (this._svgGizmoMap.get(m.FRONT).position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth)), this._faceGizmoMap.get(m.BACK)  &&  (this._faceGizmoMap.get(m.BACK).position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._svgGizmoMap.get(m.BACK)  &&  (this._svgGizmoMap.get(m.BACK).position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)), this._faceGizmoMap.get(m.LEFT)  &&  (this._faceGizmoMap.get(m.LEFT).position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._svgGizmoMap.get(m.LEFT)  &&  (this._svgGizmoMap.get(m.LEFT).position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0)), this._faceGizmoMap.get(m.RIGHT)  &&  (this._faceGizmoMap.get(m.RIGHT).position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0)), this._svgGizmoMap.get(m.RIGHT)  &&  (this._svgGizmoMap.get(m.RIGHT).position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0)), this._faceGizmoMap.get(m.TOP)  &&  (this._faceGizmoMap.get(m.TOP).position = new T3D.Vector3(0, this._height, 0)), this._svgGizmoMap.get(m.TOP)  &&  (this._svgGizmoMap.get(m.TOP).position = new T3D.Vector3(0, this._height, 0)), this._boxGizmo.scale = new T3D.Vector3(this._boxGizmo.scale.x, this._height, this._boxGizmo.scale.z), this.dirty = !0
}
}]),
n
}(v);
! function(e) {

    e.LEFT = "left",
    e.RIGHT = "right",
    e.BOTTOM = "bottom",
    e.TOP = "top",
    e.FRONT = "front",
    e.BACK = "back"
}(w  ||  (w = {
}));
var A = function(e) {

    i(n, e);
    var t = d(n);

    function n(e, r, a) {

        var i;
        return o(this, n),
        (i = t.call(this, r, a))._boxGizmo = new C,
        i._faceGizmo = new I,
        i._direction = w.FRONT,
        i._direction = null  !=  e ? e : w.FRONT,
        i
    }
return a(n, [{

        key: "initialize",
        value: function() {

            switch (h(s(n.prototype), "initialize", this).call(this), this.addChild(this._boxGizmo), this.addChild(this._faceGizmo), this._direction) {

                case w.FRONT:
                this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth);
                break;
                case w.BACK:
                this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth), this._faceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI);
                break;
                case w.LEFT:
                this._faceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0), this._faceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), Math.PI / 2);
                break;
                case w.RIGHT:
                this._faceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0), this._faceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(0, 1, 0), -Math.PI / 2);
                break;
                case w.TOP:
                this._faceGizmo.position = new T3D.Vector3(0, this._height, 0), this._faceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), -Math.PI / 2);
                break;
                case w.BOTTOM:
                this._faceGizmo.position = new T3D.Vector3(0, 0, 0), this._faceGizmo.rotation = T3D.Quaternion.RotationAxis(new T3D.Vector3(1, 0, 0), Math.PI / 2)
            }
    }
}, {

key: "boxGizmo",
get: function() {

    return this._boxGizmo
}
}, {

key: "faceGizmo",
get: function() {

    return this._faceGizmo
}
}, {

key: "width",
get: function() {

    return h(s(n.prototype), "width", this)
},
set: function(e) {

    g(s(n.prototype), "width", e, this, !0);
    var t = this._faceGizmo.scale;
    switch (this._direction) {

        case w.FRONT:
        case w.BACK:
        case w.BOTTOM:
        case w.TOP:
        this._faceGizmo.scale = new T3D.Vector3(this._width, t.y, t.z);
        break;
        case w.LEFT:
        this._faceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0);
        break;
        case w.RIGHT:
        this._faceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0)
    }
this._boxGizmo.scale = new T3D.Vector3(this._width, this._boxGizmo.scale.y, this._boxGizmo.scale.z), this.dirty = !0
}
}, {

key: "depth",
get: function() {

    return h(s(n.prototype), "depth", this)
},
set: function(e) {

    g(s(n.prototype), "depth", e, this, !0);
    var t = this._faceGizmo.scale;
    switch (this._direction) {

        case w.LEFT:
        case w.RIGHT:
        this._faceGizmo.scale = new T3D.Vector3(this._depth, t.y, t.z);
        break;
        case w.BOTTOM:
        case w.TOP:
        this._faceGizmo.scale = new T3D.Vector3(t.x, this._depth, t.z);
        break;
        case w.FRONT:
        this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth);
        break;
        case w.BACK:
        this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth)
    }
this._boxGizmo.scale = new T3D.Vector3(this._boxGizmo.scale.x, this._boxGizmo.scale.y, this._depth), this.dirty = !0
}
}, {

key: "height",
get: function() {

    return h(s(n.prototype), "height", this)
},
set: function(e) {

    g(s(n.prototype), "height", e, this, !0);
    var t = this._faceGizmo.scale;
    switch (this._direction) {

        case w.LEFT:
        this._faceGizmo.scale = new T3D.Vector3(t.x, this._height, t.z), this._faceGizmo.position = new T3D.Vector3(.5 * -this._width, .5 * this._height, 0);
        break;
        case w.RIGHT:
        this._faceGizmo.scale = new T3D.Vector3(t.x, this._height, t.z), this._faceGizmo.position = new T3D.Vector3(.5 * this._width, .5 * this._height, 0);
        break;
        case w.BACK:
        this._faceGizmo.scale = new T3D.Vector3(t.x, this._height, t.z), this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * -this._depth);
        break;
        case w.FRONT:
        this._faceGizmo.scale = new T3D.Vector3(t.x, this._height, t.z), this._faceGizmo.position = new T3D.Vector3(0, .5 * this._height, .5 * this._depth);
        break;
        case w.TOP:
        this._faceGizmo.position = new T3D.Vector3(0, this._height, 0)
    }
this._boxGizmo.scale = new T3D.Vector3(this._boxGizmo.scale.x, this._height, this._boxGizmo.scale.z), this.dirty = !0
}
}]),
n
}(v),
B = window.HSApp,
F = function(e) {

    i(n, e);
    var t = d(n);

    function n(e, r, a, i, s) {

        var c;
        return o(this, n),
        (c = t.call(this, e, a, i, s  ||  new k(r, i, e))).dirty = !1,
        c._layer = a,
        c._gizmoCore = r,
        c._gizmoCore.agent = l(c),
        c.initialize(),
        c
    }
return a(n, [{

        key: "initialize",
        value: function() {

            var e;
            this._gizmoCore.initialize(), this.syncFromGizmoCore(this._gizmoCore), this.node = this._gizmoCore.getGraphicsNode(), this.dirty = !0, null   == =  (e = this.layer)  ||  void 0   == =  e  ||  e.addChild(this)
        }
}, {

key: "refresh",
value: function() {

    this.dirty = !0, this._dirtyChildren(), this.redraw()
}
}, {

key: "gizmoCore",
get: function() {

    return this._gizmoCore
},
set: function(e) {

    this._gizmoCore = e
}
}, {

key: "syncFromGizmoCore",
value: function(e, t) {

    var o = this;
    this._gizmoCore = e, e.forEachChild((function(e) {

        e.initialize();
        var r = new n(o.context, e, o._layer);
        o.addChildGizmo(r), t  &&  r.syncFromGizmoCore(e)
    }))
}
}, {

key: "onActivate",
value: function() {

    h(s(n.prototype), "onActivate", this).call(this), this._gizmoCore.onActivate(), this.hookEvents()
}
}, {

key: "hookEvents",
value: function() {
}
}, {

key: "onCleanup",
value: function() {

    var e;
    this.hide(), this._gizmoCore.onCleanup(), null   == =  (e = this.layer)  ||  void 0   == =  e  ||  e.removeChild(this), this.node  &&  B.View.T3d.Util.cleanupMeshGeometry(this.node), this.node = void 0, this.context  &&  h(s(n.prototype), "onCleanup", this).call(this)
}
}, {

key: "show",
value: function() {

    this.node  &&  (this.node.setVisible(!0), this.context.needsRendering = !0)
}
}, {

key: "hide",
value: function() {

    this.node  &&  (this.node.setVisible(!1), this.context.needsRendering = !0)
}
}, {

key: "updateGizmoShow",
value: function() {

    this.show(), this.update()
}
}, {

key: "update",
value: function() {

    this._gizmoCore.dirty  &&  (this._gizmoCore.update(), this.context.needsRendering = !0)
}
}, {

key: "draw",
value: function() {

    this  &&  (this.gizmoCore.isShow ? this.updateGizmoShow() : this.hide())
}
}, {

key: "couldShow",
value: function() {

    return !0
}
}, {

key: "onMouseMove",
value: function(e) {

    return this._gizmoCore.onMouseMove(e, this._gizmoCore)
}
}, {

key: "onMouseOut",
value: function(e) {

    return this._gizmoCore.onMouseOut(e, this._gizmoCore)
}
}, {

key: "onMouseDown",
value: function(e) {

    return this._gizmoCore.onmousedown(e, this._gizmoCore)
}
}]),
n
}(B.View.T3d.Gizmo),
k = function(e) {

    i(n, e);
    var t = d(n);

    function n(e, r, a) {

        var i;
        return o(this, n),
        (i = t.call(this, r, a))._gizmoCore = e,
        i
    }
return a(n, [{

        key: "ondragstart",
        value: function(e) {

            return this._gizmoCore.ondragstart(e, this._gizmoCore)
        }
}, {

key: "ondragend",
value: function(e) {

    return this._gizmoCore.ondragend(e, this._gizmoCore)
}
}, {

key: "composedragmoveparam",
value: function(e) {

    return this._gizmoCore.composedragmoveparamCallback(e, this._gizmoCore)
}
}, {

key: "composedragendparam",
value: function(e) {

    return this._gizmoCore.composedragendparamCallback(e, this._gizmoCore)
}
}]),
n
}(B.View.Base.DisplayController),
N = function() {

    function e() {

        o(this, e)
    }
return a(e, [{

        key: "syncFromGizmoCore",
        value: function(e, t) {
        }
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}]),
e
}()
}
