/**
 * Module: CmdMoveNCPBgWallInWFA
 * Original ID: 991793
 * Exports: CmdMoveNCPBgWallInWFA
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveNCPBgWallInWFA = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(815362),
p = n(518193),
d = n(635589),
g = n(862898);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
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
var i,
r = !0,
l = !1;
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

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function v(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdMoveNCPBgWallInWFA = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = h(this, t, [e, n]))._highlightPath = void 0,
        a._highLightNCustomizedBackgroundId = void 0,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onComplete",
        value: function() {

            this._setNCPContentFlag(d.HSCore.Model.StructureFlagEnum.dragOn, !1), v(t, "onComplete", this, 3)([])
        }
}, {

key: "onCancel",
value: function() {

    this._setNCPContentFlag(d.HSCore.Model.StructureFlagEnum.dragOn, !1), this.onComplete()
}
}, {

key: "_getHost",
value: function(e) {

    var t;
    if (this._snappedEntity) t = this._snappedEntity;
    else {

        var n = this._firstContent.getHost();
        t = n instanceof d.HSCore.Model.Face  &&  this._hostFaces.includes(n) ? n : e.host  ||  n
    }
return t
}
}, {

key: "_preMoving",
value: function(e) {

    if (this._setNCPContentFlag(d.HSCore.Model.StructureFlagEnum.dragOn, !0), this._firstContent.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  &&  this._highLightBackground(), e.position) {

        var n = p.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall;
        if ((this._firstContent instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallUnit)  &&  n  &&  this._is2D) {

            var a = p.HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel.sketch.convert3dMatrix.toArray(),
            o = (new u.Matrix4).fromArray(a),
            i = new u.Vector3(e.position[0], e.position[1], 0).transformed(o),
            r = [i.x, i.y, i.z];
            e.position = r, e.offset = void 0
        }
}
v(t, "_preMoving", this, 3)([e])
}
}, {

key: "_postMoving",
value: function(e) {

    if (this._isCanDoSnapping()) {

        var n = this._firstContent.getHost();
        this._showTipView(n, e)
    }
this._changeCursorStatus(), v(t, "_postMoving", this, 3)([e])
}
}, {

key: "_movingEnd",
value: function(e) {

    this._setNCPContentFlag(d.HSCore.Model.StructureFlagEnum.dragOn, !1), v(t, "_movingEnd", this, 3)([e])
}
}, {

key: "_setNCPContentFlag",
value: function(e, t) {

    (this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallContent  ||  this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallArray  ||  this._firstContent instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallSubpart  ||  this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallUnit)  &&  (t ? this._firstContent.setFlagOn(e, !0) : this._firstContent.setFlagOff(e, !0))
}
}, {

key: "_isCanDoSnapping",
value: function() {

    if (this._firstContent instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall  ||  this._firstContent instanceof d.HSCore.Model.NCPBackgroundWallUnit) {

        if (this._option  &&  ("contentmovement"   == =  this._option.moveby  ||  "contentlift"   == =  this._option.moveby)) return !1;
        var e = p.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall,
        t = this._is2D,
        n = d.HSCore.Util.Content.getHostedFace(this._firstContent);
        if (e  &&  t  &&  n) {

            var a = p.HSApp.App.getApp().activeEnvironment.face;
            return p.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(n)  ! ==   a
        }
}
return !0
}
}, {

key: "_highLightBackground",
value: function() {

    var e;
    if ((this._clearBackgroundwallHighLight(), !1  ! ==   this._firstContent.parameters.isAutoFit)  &&  (p.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedBackgroundWall  &&  this._firstContent.host)) {

        var t = d.HSCore.Util.Content.getHostedFace(this._firstContent);
        if (!(!t  ||  t  &&  (t instanceof d.HSCore.Model.Ceiling  ||  t instanceof d.HSCore.Model.Floor))) {

            var n = p.HSApp.App.getApp().activeEnvironment.face,
            a = p.HSApp.Util.Face.getInLineFaceCanAddFeatureModel(t);
            if (a   == =  n) {

                var o, i = d.HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(t),
                r = null   == =  (e = u.Plane.makePlaneByPoints(i.faceGeomPath))  ||  void 0   == =  e ? void 0 : e.getNorm();
                a.getUniqueParent().forEachContent((function(e) {

                    if (e instanceof d.HSCore.Model.NCustomizedBackgroundWall) {

                        var t = e.breps[0].getFaces()[0].getSurface().getNorm();
                        r  &&  t.equals(r)  &&  (o = e)
                    }
            }));
        var l = p.HSApp.App.getApp().getActive3DView();
        if (o) {

            var s = o.sketch.faces,
            c = new THREE.Vector3,
            g = d.HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this._firstContent);
            c.applyMatrix4(g);
            var m = c.setZ(c.z + d.HSCore.Util.Content.getAltitude(this._firstContent) + this._firstContent.ZSize / 2),
            h = o.sketch.convert3dMatrix.toArray(),
            y = (new u.Matrix4).fromArray(h),
            v = d.HSCore.Util.Layer.getEntityBaseHeight(this._firstContent),
            C = new u.Vector3(m.x, m.y, m.z - v);
            C.transform(y.inversed());
            var _ = s.find((function(e) {

                return d.HSCore.Util.Curve2d.isPointInsideFace2d(C, e)
            })),
        S = null  ==  _ ? void 0 : _.id;
        if (S) {

            var b, M = _.outerLoop.getDiscretePoints();
            if (M  &&  M.length > 0) {

                M.push(M[0]);
                var P = p.HSApp.View.SVG.Util.buildSvgPath(M),
                x = this._app.getActive2DView();
                this._highlightPath  ||  (this._highlightPath = x.context.path().attr({

                    "stroke-width": 4,
                    stroke: "#327DFF",
                    fill: "url(res/view/svg/highlight_ceiling_pattern.svg)",
                    "pointer-events": "none"
                })), this._highlightPath.attr({

                d: P
            }), this._highlightPath.show()
    } else this._highlightPath  &&  this._highlightPath.hide(), this._highlightPath  &&  this._highlightPath.remove();
var w, T = l.displayList[o.id],
H = f(T.meshMap.keys());
try {

    for (H.s(); !(w = H.n()).done;) {

        var k = w.value,
        E = T.meshMap.get(k);
        if (E.mName.startsWith("NCustomizedBackgroundWall")) {

            var R = E.mName.split("/");
            S   == =  R[R.length - 1]  &&  (b = k)
        }
}
} catch (e) {

H.e(e)
} finally {

H.f()
}
b  &&  (T.highlightMesh(b), this._highLightNCustomizedBackgroundId = o.id)
}
}
}
}
}
}
}, {

key: "_clearBackgroundwallHighLight",
value: function() {

    this._highlightPath  &&  this._highlightPath.hide();
    var e = p.HSApp.App.getApp().getActive3DView();
    this._highLightNCustomizedBackgroundId  &&  e.displayList[this._highLightNCustomizedBackgroundId].highlightMesh()
}
}, {

key: "_getSnappingStrategies",
value: function() {

    var e = this,
    n = v(t, "_getSnappingStrategies", this, 3)([]),
    a = this._firstContent.contentType,
    o = HSCatalog.ContentTypeEnum;
    (a.isTypeOf(o.CustomizedFeaturewall)  ||  a.isTypeOf(o.CustomizedPersonalizedModel))  &&  (this._is2D ? n.strategies.push(p.HSApp.Snapping.SnapToWall2D) : n.strategies.push(p.HSApp.Snapping.SnapToWall3D));
    var i = this._is2D ? p.HSApp.Snapping.SnapToWall2D.ClassName : p.HSApp.Snapping.SnapToWall3D.ClassName;
    return n.option[i] = {

        vialidatorCallback: function(t) {

            return !e._hostFaces  ||  e._hostFaces.includes(t)
        }
}, n
}
}])
}(g.CmdMoveInHardDecoration)
}
