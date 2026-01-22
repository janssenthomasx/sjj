/**
 * Module: ContentBox
 * Original ID: 155747
 * Exports: ContentBox
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentBox = void 0;
var o = i(n(713688)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = n(918038),
d = n(151452),
p = n(367441),
h = n(635589);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n, i) {

    var a = (0, o.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var b = function(e) {

    function t() {

        return (0, a.default)(this, t),
        v(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "buildMesh",
        value: function() {

            var e = new p.Node,
            t = new p.Node;
            t.addChild(e), this._node = t, t.setPickable(this._pickable);
            var n, i = new p.Vector3(this._origin.x - .5, this._origin.y - .5, this._origin.z - .5),
            o = new p.Vector3(this._origin.x + .5, this._origin.y + .5, this._origin.z + .5),
            a = new p.BoundingBox(i, o);
            if (this._isDashLine) {

                var r = HSApp.View.T3d.Util.createBoxHelper(a);
                n = this.createGizmoMaterial(p.LineDashedMaterial, {

                    color: this._color,
                    dashSize: HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_ENDLINE_DASHSIZE,
                    gapSize: HSApp.View.T3d.Constants.CONTENT_LINEDIMENSION_ENDLINE_GAPSIZE,
                    lineWidth: this._lineWidth,
                    polygonOffsetFactor: this._polygonOffsetFactor
                });
            var s = T3Dx.Three2T3d.createMeshNode(r, n);
            s.getComponent(p.MeshComponent).getMesh().setBoundingBox(a.clone()), e.addChild(s)
        } else {

        n = this.createGizmoMaterial(p.LineMeshMaterial, {

            color: this._color,
            lineWidth: this._lineWidth,
            polygonOffsetFactor: this._polygonOffsetFactor
        });
    var l = a.min,
    c = a.max,
    u = [];
    u[0] = c.x, u[1] = c.y, u[2] = c.z, u[3] = l.x, u[4] = c.y, u[5] = c.z, u[6] = l.x, u[7] = c.y, u[8] = c.z, u[9] = l.x, u[10] = l.y, u[11] = c.z, u[12] = l.x, u[13] = l.y, u[14] = c.z, u[15] = c.x, u[16] = l.y, u[17] = c.z, u[18] = c.x, u[19] = l.y, u[20] = c.z, u[21] = c.x, u[22] = c.y, u[23] = c.z, u[24] = c.x, u[25] = c.y, u[26] = l.z, u[27] = l.x, u[28] = c.y, u[29] = l.z, u[30] = l.x, u[31] = c.y, u[32] = l.z, u[33] = l.x, u[34] = l.y, u[35] = l.z, u[36] = l.x, u[37] = l.y, u[38] = l.z, u[39] = c.x, u[40] = l.y, u[41] = l.z, u[42] = c.x, u[43] = l.y, u[44] = l.z, u[45] = c.x, u[46] = c.y, u[47] = l.z, u[48] = c.x, u[49] = c.y, u[50] = c.z, u[51] = c.x, u[52] = c.y, u[53] = l.z, u[54] = l.x, u[55] = c.y, u[56] = c.z, u[57] = l.x, u[58] = c.y, u[59] = l.z, u[60] = l.x, u[61] = l.y, u[62] = c.z, u[63] = l.x, u[64] = l.y, u[65] = l.z, u[66] = c.x, u[67] = l.y, u[68] = c.z, u[69] = c.x, u[70] = l.y, u[71] = l.z;
    var d = T3Dx.Line2Mesh.setFromPositions(u, [], "boxgizmoseg"),
    h = T3Dx.Three2T3d.createMeshNode(d, n);
    h.getComponent(p.MeshComponent).getMesh().setBoundingBox(a.clone()), e.addChild(h)
}
if (this._pickable) {

    var f = this._buildFaceMesh(i, o);
    e.addChild(f)
}
}
}])
}(u.BoxGizmo);
t.ContentBox = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t);
        var r = Array.isArray(i) ? i : [i],
        s = i instanceof h.HSCore.Model.NCustomizedParametricModel ? new u.BoxGizmo : new b;
        return (o = v(this, t, [e, s, n])).boxGizmo = void 0,
        o.transform = void 0,
        o.contents = void 0,
        o.hideFromCameraChanging = void 0,
        o.contents = r,
        o.boxGizmo = s,
        o.hideFromCameraChanging = !1,
        o.init(),
        o
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "hookEvents",
        value: function() {

            var e = this;
            m(t, "hookEvents", this, 3)([]);
            var n = this.context.application;
            this.signalHook  &&  (this.signalHook.listen(this.context.signalCameraChanged, this.onContentFieldChange).listen(n.cmdManager.signalCommandTerminated, this.onContentFieldChange).listen(n.signalCameraChangeStart, this.onCameraChangeStart).listen(n.signalCameraChangeEnd, this.onCameraChangeEnd), this.contents.forEach((function(t) {

                e.signalHook.listen(t.signalFieldChanged, e.onContentFieldChange).listen(t.signalDirty, e.onContentFieldChange)
            })))
    }
}, {

key: "onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "onCameraChangeStart",
value: function() {

    this.setHideFromCameraChanging(!0)
}
}, {

key: "onCameraChangeEnd",
value: function() {

    this.setHideFromCameraChanging(!1)
}
}, {

key: "setHideFromCameraChanging",
value: function(e) {

    this.hideFromCameraChanging  ! ==   e  &&  (this.hideFromCameraChanging = e, this.dirty = !0)
}
}, {

key: "init",
value: function() {

    this.boxGizmo.color = this.boxGizmo.cssColorToNumber("rgb(50, 125, 255)"), this.boxGizmo.opacity = 1, this.dirty = !0
}
}, {

key: "draw",
value: function() {

    this.couldShow() ? (this.buildContentData(), this.boxGizmo.show()) : this.boxGizmo.hide(), m(t, "draw", this, 3)([])
}
}, {

key: "buildContentData",
value: function() {

    var e, t, n, i, o = [],
    a = function(e) {

        e instanceof h.HSCore.Model.Group ? e.members.forEach((function(e) {

            a(e)
        })) : o.push(e)
};
if (this.contents.forEach((function(e) {

    a(e)
})), !(o.length  <=  0)) {

var r = new THREE.Vector3,
s = new THREE.Quaternion,
l = new THREE.Vector3(1, 1, 1),
c = 0,
u = 0,
f = 0;
this.transform = HSApp.Util.Entity.getEntityTransform(o);
var g = this.transform  &&  (0, d.getMatrix4FromTransform)(this.transform);
null  ==  g  ||  g.decompose(r, s, l), c = (null   == =  (e = this.transform)  ||  void 0   == =  e ? void 0 : e.XSize)  ||  0, u = (null   == =  (t = this.transform)  ||  void 0   == =  t ? void 0 : t.YSize)  ||  0, f = (null   == =  (n = this.transform)  ||  void 0   == =  n ? void 0 : n.ZSize)  ||  0;
var m = this.contents[0].getUniqueParent(),
v = this.context.application.floorplan.scene.getLayerAltitude(m),
y = this.contents[0] instanceof h.HSCore.Model.NCustomizedParametricModel ? r.z + v : r.z + v + f / 2;
if (this.boxGizmo.position = new p.Vector3(r.x, y, -r.y), 1   == =  o.length  &&  o[0] instanceof h.HSCore.Model.NCustomizedParametricStairs) {

    var b = o[0],
    _ = b.getMainBox().getSize();
    c = _.x * b.XScale, u = _.y * b.YScale, f = _.z * b.ZScale
}
this.boxGizmo.scale = new p.Vector3(c, f, u), this.boxGizmo.rotation = new p.Quaternion(s.x, s.z, -s.y, s.w);
var C = (null   == =  (i = HSApp.App.getApp().cmdManager)  ||  void 0   == =  i  ||  null   == =  (i = i.current)  ||  void 0   == =  i ? void 0 : i.type)   == =  HSFPConstants.CommandType.SmartReplaceContent;
if (this.contents[0] instanceof h.HSCore.Model.NCPBackgroundWallBase  &&  !C) {

    var k = this.contents[0],
    x = {

        W: 1e3 * k.XSize,
        H: 1e3 * k.ZSize,
        D: 1e3 * k.YSize
    },
S = !k.isSizeInRange(x);
!HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  &&  S  ||  this.contents[0].isCollision() ? this.boxGizmo.color = this.boxGizmo.cssColorToNumber("rgb(255, 0, 0)") : this.boxGizmo.color = this.boxGizmo.cssColorToNumber("rgb(50, 125, 255)")
}
}
}
}, {

key: "couldShow",
value: function() {

    var e, t = this.context.application,
    n = t.getActive3DView().displayList  ||  [],
    i = f(this.contents);
    try {

        for (i.s(); !(e = i.n()).done;) {

            var o = n[e.value.id];
            if (o  &&  o.node  &&  !o.node.getVisible()) return !1
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
return !t.cmdManager.current  ||  !this.hideFromCameraChanging  &&  t.cmdManager.current.type  ! ==   HSFPConstants.CommandType.MoveContent  &&  t.cmdManager.current.type  ! ==   HSFPConstants.CommandType.PlaceProduct  &&  t.cmdManager.current.type  ! ==   HSFPConstants.CommandType.RotateContent
}
}, {

key: "onCleanup",
value: function() {

    this.signalHook  &&  this.signalHook.unlistenAll(), m(t, "onCleanup", this, 3)([])
}
}])
}(u.GizmoBaseAgent)
}
