/**
 * Module: ThreedmeasureAxis
 * Original ID: 556558
 * Exports: ThreedmeasureAxis
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThreedmeasureAxis = void 0;
var o = i(n(420799)),
a = i(n(416996)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(367441),
h = i(n(941587));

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

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function y(e, t, n, i) {

    var o = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ThreedmeasureAxis = function(e) {

    function t(e, n, i) {

        var o;
        return (0, r.default)(this, t),
        (o = m(this, t, [e, n, i])).positionMap = [],
        o.lines = new Array,
        o.arrowMeshs = new Map,
        o.signalHook.listen(o.context.signalCameraChanged, o._onContentFieldChange),
        o
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "hide",
        value: function() {

            y(t, "hide", this, 3)([]), this.layer.removeChild(this);
            for (var e = 0; e < this.lines.length; ++e) this.node.removeChild(this.lines[e]);
            this.lines.length = 0;
            var n, i = f(this.arrowMeshs);
            try {

                for (i.s(); !(n = i.n()).done;) {

                    var o = (0, a.default)(n.value, 2),
                    r = (o[0], o[1]);
                    this.node.removeChild(r)
                }
        } catch (e) {

        i.e(e)
    } finally {

    i.f()
}
this.node = void 0, this.arrowMeshs.clear(), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "_drawMesh",
value: function() {

    var e = this;
    this._createLines(), this._createDashBox(), this._buildArrowMeshs(), this.lines.forEach((function(t) {

        return e.node.addChild(t)
    }));
var t, n = f(this.arrowMeshs);
try {

    for (n.s(); !(t = n.n()).done;) {

        var i = (0, a.default)(t.value, 2),
        o = (i[0], i[1]);
        this.node.addChild(o)
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "updateMesh",
value: function() {

    this.node  ||  (this.node = new p.Node, this._drawMesh(), this.layer.addChild(this)), this.context  &&  (this.context.needsRendering = !0)
}
}, {

key: "canShow",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.getActive3DView().displayList[this.entity.id],
    n = t  &&  t.node  &&  t.node.getVisible(),
    i = e.cmdManager.current  &&  e.cmdManager.current.type  ! ==   HSFPConstants.CommandType.SmartReplaceContent;
    return this.entity instanceof HSCore.Model.Group  &&  HSCore.Util.Entity.traverseApplyFuncForEntity(this.entity, (function(t) {

        var i = e.getActive3DView().displayList[t.id];
        n = n  ||  i  &&  i.node  &&  i.node.getVisible()
    })), n  &&  !i
}
}, {

key: "checkLine",
value: function(e) {

    return !(!e.start  ||  !e.end)  &&  !(!HSCore.Util.Math.isValidPoint(e.start)  ||  !HSCore.Util.Math.isValidPoint(e.end))
}
}, {

key: "_createLines",
value: function() {

    if (this.positionMap.size) {

        var e, t = f(this.positionMap);
        try {

            for (t.s(); !(e = t.n()).done;) {

                var n = (0, a.default)(e.value, 2),
                i = (n[0], n[1]),
                o = 16206924;
                if (i  &&  this.checkLine(i)) {

                    "x"   == =  i.type ? o = 16206924 : "y"   == =  i.type ? o = 3309055 : "z"   == =  i.type  &&  (o = 5293848);
                    var r = {

                        x: i.start.x,
                        y: i.start.y,
                        z: i.start.z
                    },
                s = {

                    x: i.end.x,
                    y: i.end.y,
                    z: i.end.z
                },
            l = h.default.createGizmoLineMaterial(o, 2, {

                polygonOffsetFactor: -2
            });
        this.lines.push(this._createLine(r, s, l))
    }
}
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}
}, {

key: "_createLine",
value: function(e, t, n) {

    e = HSApp.View.T3d.Util.ModelSpaceToViewSpace(e), t = HSApp.View.T3d.Util.ModelSpaceToViewSpace(t);
    var i = [];
    return [e, t].forEach((function(e) {

        i.push.apply(i, (0, o.default)(Object.values(e)))
    })), T3Dx.Three2T3d.createMeshNode(T3Dx.Line2Mesh.setFromPositions(i, [], "CoordinateAxis"), n)
}
}, {

key: "_createDashBox",
value: function() {

    var e, t = [],
    n = f(this.positionMap);
    try {

        for (n.s(); !(e = n.n()).done;) {

            var i = (0, a.default)(e.value, 2),
            o = (i[0], i[1]);
            if (o  &&  this.checkLine(o)) {

                var r = [new THREE.Vector3(o.start.x, o.start.y, o.start.z), new THREE.Vector3(o.end.x, o.end.y, o.end.z)];
                t.push(r)
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
if (t.length  &&  1  ! ==   t.length) {

    var s = h.default.createBoxMesh(t),
    l = h.default.createGizmoMaterial(p.LineDashedMaterial, {

        color: 6315871,
        dashSize: HSApp.View.T3d.Constants.CONTENT_SELECTION_BOUNDING_DASHSIZE,
        gapSize: HSApp.View.T3d.Constants.CONTENT_SELECTION_BOUNDING_GAPSIZE,
        linewidth: 2
    }),
c = T3Dx.Three2T3d.createMeshNode(s, l);
this.lines.push(c)
}
}
}, {

key: "_buildArrowMeshs",
value: function() {

    if (this.positionMap.size) {

        var e, t = f(this.positionMap);
        try {

            for (t.s(); !(e = t.n()).done;) {

                var n = (0, a.default)(e.value, 2),
                i = n[0],
                o = n[1],
                r = 16206924;
                if (o  &&  this.checkLine(o)) {

                    "x"   == =  o.type ? r = 16206924 : "y"   == =  o.type ? r = 3309055 : "z"   == =  o.type  &&  (r = 5293848);
                    var s = {

                        x: o.end.x,
                        y: o.end.y,
                        z: o.end.z
                    };
                this.arrowMeshs.get(i)  ||  this.arrowMeshs.set(i, this._buildArrowMesh(r, s, .1, .1))
            }
    }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}
}, {

key: "_buildArrowMesh",
value: function(e, t, n, i) {

    t = HSApp.View.T3d.Util.ModelSpaceToViewSpace(t);
    var o = h.default.createGizmoMaterial(p.MeshBasicMaterial, {

        color: e,
        opacity: 1,
        cullMode: p.RasterizerCullMode.CM_None,
        transparent: !0
    }),
a = new THREE.ShapePath;
a.moveTo(0, 0), a.lineTo(-i, n / 2), a.lineTo(-i, -n / 2);
var r, s = new p.Node,
l = f(a.toShapes(!0));
try {

    for (l.s(); !(r = l.n()).done;) {

        var c = r.value,
        u = new THREE.ShapeBufferGeometry(c),
        d = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(u), o);
        s.addChild(d)
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
return s.setTranslation(new p.Vector3(t.x, t.y, t.z)), s
}
}, {

key: "_getArrowRotation",
value: function(e, t, n) {

    t.normalize();
    var i = new p.Vector3(e.x - n.x, e.y - n.y, e.z - n.z);
    i.normalize();
    var o = p.Vector3.Cross(i, t).normalize(),
    a = p.Vector3.Cross(t, o).normalize(),
    r = new THREE.Matrix4;
    r.set(t.x, t.z, -t.y, 0, o.x, o.z, -o.y, 0, a.x, a.z, -a.y, 0, 0, 0, 0, 1), r.transpose();
    var s = (new THREE.Quaternion).setFromRotationMatrix(r);
    return new p.Quaternion(s.x, s.y, s.z, s.w)
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    var e = HSApp.App.getApp().floorplan.active_camera;
    this.updateMesh();
    var t = this._getGizmoScale(e);
    if (this.arrowMeshs.size) {

        var n, i = f(this.arrowMeshs);
        try {

            for (i.s(); !(n = i.n()).done;) {

                var o = (0, a.default)(n.value, 2),
                r = o[0],
                s = o[1];
                s.setScale(t);
                var l = this.positionMap.get(r),
                c = this._getArrowRotation(e, new p.Vector3(l.end.x - l.start.x, l.end.y - l.start.y, l.end.z - l.start.z), l.end);
                s.setRotation(c)
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
}
}
}, {

key: "updateAxisGizmo",
value: function(e) {

    this.hide(), this.positionMap = e
}
}, {

key: "_getGizmoScale",
value: function(e) {

    var t = this.contentPosition,
    n = new p.Vector3(t.x, t.y, t.z).distance(new p.Vector3(e.x, e.y, e.z)),
    i = new p.Vector3(1, 1, 1);
    return "firstperson"   == =  e.type ? i = new p.Vector3(1, 1, 1).scaleInPlace(n * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 5) : "orbitview"   == =  e.type  &&  (i = new p.Vector3(1, 1, 1).scaleInPlace(n * HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10)), i
}
}, {

key: "onCleanup",
value: function() {

    this.hide(), this.positionMap.clear(), this.layer.removeChild(this), this.signalHook.dispose(), this.signalHook = void 0, this.node  &&  (HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.node = null), y(t, "onCleanup", this, 3)([])
}
}, {

key: "contentPosition",
get: function() {

    return new THREE.Vector3(this.entity.x, this.entity.y, this.entity.z)
}
}])
}(HSApp.View.T3d.Gizmo)
}
