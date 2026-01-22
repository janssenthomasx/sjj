/**
 * Module: HoleType
 * Original ID: 919367
 * Exports: Utils, HoleType
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Utils = t.HoleType = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = a(635589),
c = a(815362),
s = a(518193);

function u(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}
var p = t.HoleType = function(e) {

    return e.door = "door",
    e.window = "window",
    e
}({
}),
f = [l.HSCatalog.ContentTypeEnum.Beam,
    l.HSCatalog.ContentTypeEnum.Column,
    l.HSCatalog.ContentTypeEnum.ColumnDiyRound,
    l.HSCatalog.ContentTypeEnum.ColumnDiySquare,
    l.HSCatalog.ContentTypeEnum.Flue,
    l.HSCatalog.ContentTypeEnum.Riser],
m = [l.HSCatalog.ContentTypeEnum.CeilingMolding,
    l.HSCatalog.ContentTypeEnum.CustomizedCeiling,
    l.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling,
    l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel,
    l.HSCatalog.ContentTypeEnum.CustomizedPMCeiling,
    l.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling,
    l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMCeilingModel],
g = [l.HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
    l.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall,
    l.HSCatalog.ContentTypeEnum.BackgroundWall,
    l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedBackgroundWall,
    l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMBackgroundWall],
h = [l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform,
    l.HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMPlatform,
    l.HSCatalog.ContentTypeEnum.Column,
    l.HSCatalog.ContentTypeEnum.ColumnDiyRound,
    l.HSCatalog.ContentTypeEnum.ColumnDiySquare,
    l.HSCatalog.ContentTypeEnum.Flue,
    l.HSCatalog.ContentTypeEnum.Riser],
y = t.Utils = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "getAreaByCurve2D",
        value: function(t, a) {

            var n = 0,
            r = new l.HSPaveSDK.Path(t),
            o = a  &&  new l.HSPaveSDK.Path(a);
            return (o ? l.HSPaveSDK.ClipperService.ins.clip([r], [o], l.HSPaveSDK.ClipMode.Inter) : [r]).forEach((function(e) {

                n  +=  l.HSPaveSDK.MathService.ins.getArea(l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e.outer))
            })), e.formatNumberPoints(n)
    }
}, {

key: "getArea",
value: function(t, a) {

    var n = 0,
    r = Array.isArray(t) ? t : [t],
    o = Array.isArray(a) ? a : a  &&  [a];
    return (o ? l.HSPaveSDK.ClipperService.ins.clip(r, o, l.HSPaveSDK.ClipMode.Inter) : r).forEach((function(e) {

        var t = l.HSPaveSDK.MathService.ins.getArea(l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e.outer));
        e.holes.forEach((function(e) {

            var a = l.HSPaveSDK.MathService.ins.getArea(l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e));
            t  -=  a
        })), n  +=  t
})), e.formatNumberPoints(n)
}
}, {

key: "getAreaIgnoreHoles",
value: function(t, a) {

    var n = 0,
    r = Array.isArray(t) ? t : [t],
    o = Array.isArray(a) ? a : a  &&  [a];
    return (o ? l.HSPaveSDK.ClipperService.ins.clip(r, o, l.HSPaveSDK.ClipMode.Inter) : r).forEach((function(e) {

        n  +=  l.HSPaveSDK.MathService.ins.getArea(l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e.outer))
    })), e.formatNumberPoints(n)
}
}, {

key: "getCategoryData",
value: function(t) {

    var a = t.meta ? t.meta : s.HSApp.App.getApp().catalogManager.getBuildingProductMeta(t.seekId),
    n = void 0;
    return l.HSCore.Material.Util.isUseColorOfMaterial(t) ? n = t.color : l.HSCore.Material.Util.isUseBlendOfMaterial(t)  &&  (n = t.blendColor), a ? {

        seekId: a.seekId,
        aliModelId: a.aliModelId,
        categoryType: a.categories  &&  a.categories.join(", "),
        displayName: a.name,
        textureUrl: a.textureUrl,
        color: n,
        size: a.tileSize_x  &&  a.tileSize_y ? e.formatNumberPoints([a.tileSize_x, a.tileSize_y]) : void 0,
        brand: a.v,
        brandId: a.vId,
        refs: a.refSeekIds ? a.refSeekIds.concat() : void 0
    } : {

    seekId: t.seekId,
    aliModelId: t.aliModelId,
    categoryType: t.categoryId,
    displayName: t.name,
    textureUrl: t.textureURI,
    color: n,
    brand: t.v,
    brandId: t.vId,
    size: t.tileSize_x  &&  t.tileSize_y ? e.formatNumberPoints([t.tileSize_x, t.tileSize_y]) : void 0
}
}
}, {

key: "getExportDIYFaces",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return e instanceof l.HSCore.Model.CustomizedModel ? this.getExportDIY1Faces(e, t) : e instanceof l.HSCore.Model.NCustomizedFeatureModel ? this.getExportDIY2Faces(e, t) : (console.assert(!1, "getExportDIYFaces - wrong input models!"), [])
}
}, {

key: "getExportDIY1Faces",
value: function(e) {

    var t = this,
    a = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = [],
    r = l.HSCore.Util.Room.getRoomContentIn(e, void 0, void 0);
    if (!r) return n;
    var o = r.worldRawPath2d,
    i = e.getLocalToWorldMatrix(),
    s = (new c.Matrix4).fromArray(i.toArray());
    return e.getGraphicsData().faces.forEach((function(d, p) {

        if (t.isDIYFaceData(d)) {

            var f = d.facePaths[0];
            if (a) {

                var m = e.getHost();
                if (!(m  &&  m instanceof l.HSCore.Model.Face)) return !1;
                var g = 1.000001 * l.HSCore.Model.NCustomizedSketchModel.DEFAULT_Z_OFFSET;
                if (!l.HSCore.Util.NCustomizedFeatureModel.checkOverlapWall(f, m, s, !(e.host instanceof l.HSCore.Model.Ceiling), g)) return
            } else {

            if (function(e, t, a) {

                var n = e[0],
                o = new THREE.Vector3(n.x, n.y, n.z);
                o.applyMatrix4(i);
                var s = l.HSCore.Util.Layer.getEntityLayer(r),
                u = l.HSCore.Util.Layer.getLayerHeight(s),
                d = l.HSCore.Util.Layer.getEntityBaseHeight(r),
                p = c.Vector3.Z(1).dot(t);
                return !(!l.HSCore.Util.Math.nearlyEquals(Math.abs(p), 1)  ||  a.includes("<bottomFace>")  ||  !l.HSCore.Util.Math.nearlyEquals(o.z, d + u)  &&  !l.HSCore.Util.Math.nearlyEquals(o.z, d))
            }(f, d.faceNormal, p)) return;
        if (function(e, t) {

            return !t.includes("<bottomFace>")  &&  !!o.outer.find((function(t) {

                var a, n = u(e);
                try {

                    for (n.s(); !(a = n.n()).done;) {

                        var r = a.value,
                        o = new THREE.Vector3(r.x, r.y, r.z);
                        o.applyMatrix4(i);
                        var c = 0   == =  (t.side  &&  t.side(o, l.HSCore.Util.Unit.ConvertToMeterFactor.mm)),
                        s = t.getParamAt(o) / t.getLength();
                        if (!c  ||  s < 0  &&  s > 1) return !1
                    }
            } catch (e) {

            n.e(e)
        } finally {

        n.f()
    }
return !0
}))
}(f, p)) return
}(function(t) {

var a = l.HSCore.Util.Paints.getCustomizedModelFacePaintInfo(e, t);
if (!a) return !1;
var n = a.facePaths2d[0],
r = new c.Box2(n).getSize();
return !(r.x < l.HSCore.Util.Unit.ConvertToMeterFactor.mm  ||  r.y < l.HSCore.Util.Unit.ConvertToMeterFactor.mm)
})(p)  &&  n.push(p)
}
})), n
}
}, {

key: "getExportDIY2Faces",
value: function(e) {

    var t = this,
    a = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = [],
    r = l.HSCore.Util.Room.getRoomContentIn(e, void 0, void 0);
    if (!r) return n;
    var o = e.host instanceof l.HSCore.Model.Ceiling ? e.host.worldRawPath2d : r.worldRawPath2d,
    i = e.getLocalToWorldMatrix(),
    s = (new c.Matrix4).fromArray(i.toArray());
    return e.getGraphicsData().faces.forEach((function(d, p) {

        if (t.isDIYFaceData(d)) {

            var f = d.facePaths[0];
            if (a) {

                var m = e.getHost();
                if (!(m  &&  m instanceof l.HSCore.Model.Face)) return !1;
                var g = 1.000001 * l.HSCore.Model.NCustomizedSketchModel.DEFAULT_Z_OFFSET;
                if (!l.HSCore.Util.NCustomizedFeatureModel.checkOverlapWall(f, m, s, !(e.host instanceof l.HSCore.Model.Ceiling), g)) return
            } else {

            if (function(e, t) {

                if (!t  ||  !t.isParallel(c.Vector3.Z(1))) return !1;
                var a = e[0],
                n = new THREE.Vector3(a.x, a.y, a.z);
                n.applyMatrix4(i);
                var o = r.parent,
                s = l.HSCore.Util.Layer.getLayerHeight(o),
                u = l.HSCore.Util.Layer.getEntityBaseHeight(r),
                d = l.HSCore.Util.Unit.ConvertToMeterFactor.mm;
                return !(!c.MathUtil.isNearlyEqual(u, n.z, d)  &&  !c.MathUtil.isNearlyEqual(u + s, n.z, d))
            }(f, d.faceNormal)) return;
        if (function(t, a) {

            if (e instanceof l.HSCore.Model.NCustomizedSketchModel) {

                var n = e.getFaceTagByMeshKey(a);
                if (e.sketch.faces.map((function(e) {

                    return e.id
                })).includes(n)  &&  e.sketch.getExtrusionValue(n) < 3e-4) return !0
        }
    return !!o.outer.find((function(e) {

        var a, n = u(t);
        try {

            for (n.s(); !(a = n.n()).done;) {

                var r = a.value,
                o = new THREE.Vector3(r.x, r.y, r.z);
                if (o.applyMatrix4(i), !e.containsPoint(o, l.HSCore.Util.Unit.ConvertToMeterFactor.mm)) return !1
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
return !0
}))
}(f, p)) return
}(function(t) {

var a = l.HSCore.Util.Paints.getCustomizedModelFacePaintInfo(e, t);
if (!a) return !1;
var n = a.facePaths2d[0],
r = new c.Box2(n).getSize();
return !(r.x < l.HSCore.Util.Unit.ConvertToMeterFactor.mm  ||  r.y < l.HSCore.Util.Unit.ConvertToMeterFactor.mm)
})(p)  &&  n.push(p)
}
})), n
}
}, {

key: "isDIYFaceData",
value: function(e) {

    return "FACE"   == =  e.sketchModelData.type  ||  "GROUPFACE"   == =  e.sketchModelData.type
}
}, {

key: "getProjection",
value: function(t) {

    return e.isCeiling(t) ? t.getBottomProjection() : e.isBackgroundWall(t) ? t.getFrontProjection() : e.isPlatform(t) ? t.getTopProjection() : t.getBottomProjection()
}
}, {

key: "getTotalProjectionArea",
value: function(t) {

    var a = 0,
    n = this.getProjection(t);
    if (n)
    for (var r = n.filter((function(e) {

        return e.distance > .001
    })), o = 0; o < r.length; o++) a  +=  r[o].area;
return e.formatNumberPoints(a)
}
}, {

key: "getExportSketchDIYPath2d",
value: function(e, t) {

    var a = [],
    n = t.surfaceObj,
    o = (new c.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray()),
    i = n.getNormal();
    if (e instanceof l.HSCore.Model.NCustomizedPlatform) e.breps.forEach((function(e) {

        var t = e.getFaces().filter((function(e) {

            var t = e.getSurface();
            return t instanceof c.Plane  &&  !!t.getNorm().isParallel(i)
        })),
    l = t.map((function(e) {

        var t = e.getWires()[0].getCoedge3ds().map((function(e) {

            return e.getCurve().transformed(o)
        }));
    return n.getCurve2ds(t)
}));
a.push.apply(a, (0, r.default)(l))
}));
else {

    var s = e.breps[0].getFaces().filter((function(e) {

        var t = e.getSurface();
        if (!(t instanceof c.Plane)) return !1;
        if (!t.getNorm().isParallel(i)) return !1;
        var a = e.getCentroidPoint().transform(o);
        return !(n.surface.distanceToPoint(a) < .001)
    })),
u = s.map((function(e) {

    var t = e.getWires()[0].getCoedge3ds().map((function(e) {

        return e.getCurve()
    })).map((function(e) {

    return e.transform(o)
}));
return n.getCurve2ds(t)
}));
a.push.apply(a, (0, r.default)(u))
}
return a.map((function(e) {

    var t = e;
    return l.HSPaveSDK.MathService.ins.isClockWise(e)  &&  (t = e.map((function(e) {

        return e.reversed()
    })).reverse()), {

    outer: t,
    holes: []
}
}))
}
}, {

key: "getExportParamDIYPath2d",
value: function(e, t) {

    var a = [],
    n = t.parent,
    r = (new HSMath.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray()),
    o = t.surfaceObj.localToWorld.inversed().multiply(r).getTranslation(),
    i = HSMath.Matrix3.makeTranslate(o),
    s = [];
    return e instanceof l.HSCore.Model.NCustomizedParametricCeiling ? s = e.getTopProjection(!1).filter((function(e) {

        return n.height - e.distance > .001
    })) : e instanceof l.HSCore.Model.NCustomizedParametricBackgroundWall  &&  (s = e.getFrontProjection(!1).filter((function(e) {

    return e.distance > .001
}))), s.forEach((function(e) {

for (var t = e.paths[0].paths, n = new c.Loop(t[0]).transformed(i).getAllCurves(), r = [], o = 1; o < t.length; o++) {

    var l = new c.Loop(t[o]).transformed(i);
    r.push(l.getAllCurves())
}
a.push({

    outer: n,
    holes: r
})
})), a
}
}, {

key: "getOpeningPath",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    a = [];
    if (0   == =  e.roomInfos.length) return a;
    var n = e.getMaster(),
    r = e.holesPath2d,
    o = e.surfaceObj.localToWorld.inversed(),
    i = e.parent,
    s = function(t, a) {

        for (var n, r = 0; r < t.faceList.length; r++) {

            var i = t.faceList[r].rawPath.outer.find((function(t) {

                return e.surfaceObj.surface.containsPoint(t.getMidPt())
            }));
        if (i) {

            n = i.getMidPt();
            break
        }
}
if (n) {

    var l = e.surfaceObj.surface.getProjectedPtBy(new HSMath.Vector3(n)),
    s = new HSMath.Vector3(l).transform(o);
    return c.MathAlg.PositionJudge.ptToLoop(s, a).type  ! ==   c.MathAlg.PtLoopPositonType.OUT
}
};
return r.forEach((function(r) {

    if (t) {

        var o, u = new c.Loop(r.outer);
        if (o = (o = e.openings.find((function(e) {

            return s(e, u)
        })))  ||  Object.values(i.parametricOpenings).find((function(e) {

        return !!e.relatedWalls.find((function(e) {

            return e   == =  n
        }))  &&  s(e, u)
}))) {

var d = p.door;
(o instanceof l.HSCore.Model.Window  ||  o instanceof l.HSCore.Model.ParametricWindow  ||  o instanceof l.HSCore.Model.ParametricOpening  ||  o instanceof l.HSCore.Model.Parametrization.WindowHole  ||  o instanceof l.HSCore.Model.Parametrization.Window)  &&  (d = p.window), a.push({

    type: d,
    id: o.id,
    path: r
})
} else a.push({

type: "",
id: "",
path: r
})
} else a.push(r)
})), a
}
}, {

key: "getObstaclePath",
value: function(t) {

    var a = this,
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    if (!t.contents  ||  !e.isGetObstaclePath) return [];
    var o = t.rawPath2d,
    i = [];
    Object.values(t.contents).forEach((function(e) {

        if (e instanceof l.HSCore.Model.NCustomizedSketchModel) {

            var n, o = a.getExportSketchDIYPath2d(e, t);
            (n = i).push.apply(n, (0, r.default)(o))
        } else if (e instanceof l.HSCore.Model.NCustomizedParametricModel) {

        var c, s = a.getExportParamDIYPath2d(e, t);
        (c = i).push.apply(c, (0, r.default)(s))
    }
}));
var c = l.HSCore.Util.Face.getFaceType(t);
return s.HSApp.Util.CustomizedModel.getCustomizedModelsProjectionOnFace(t, c, n).forEach((function(e) {

    var t = l.HSCore.Model.DataModelConvertor.convertPathFromPoints(e, []);
    i.push(t)
})), i = this.getClipPaths(i, o), this.getValidBreppPath(i)
}
}, {

key: "getValidBreppPath",
value: function(e) {

    if (0   == =  e.length) return [];
    for (var t = [], a = e.length > 0 ? [e[0]] : [], n = 1; n < e.length; n++) a = l.HSCore.Geometry.TgUtil.clip(a, [e[n]], l.HSPaveSDK.ClipMode.Union);
    return t.push.apply(t, (0, r.default)(a)), t
}
}, {

key: "getPathLength",
value: function(t) {

    var a = this,
    n = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    r = 0;
    return t[0]  &&  t[0].x ? this.get3DPathLength(t, n) : (t.forEach((function(e) {

        r  +=  a.get3DPathLength(e, n)
    })), e.formatNumberPoints(r))
}
}, {

key: "get3DPathLength",
value: function(t, a) {

    var n = t.slice();
    a  &&  !l.HSCore.Util.Math.isSamePoint3(n[0], n[n.length - 1])  &&  n.push(n[0]);
    for (var r = 0, o = n.length - 1, i = 0; i < o; i++) {

        var c = n[i],
        s = n[i + 1];
        r  +=  l.HSCore.Util.Math.getDistance3(c, s)
    }
return e.formatNumberPoints(r)
}
}, {

key: "get2DPathLength",
value: function(t, a) {

    if (!t) return 0;
    var n = function(e) {

        return {

            x: void 0  ! ==   e.X ? e.X : e.x,
            y: void 0  ! ==   e.Y ? e.Y : e.y
        }
},
r = t.slice();
a  &&  !l.HSCore.Util.Math.isSamePoint(r[0], r[r.length - 1])  &&  r.push(r[0]);
for (var o = 0, i = 0; i < r.length - 1; i++) {

    var c = n(r[i]),
    s = n(r[i + 1]);
    o  +=  l.HSCore.Util.Math.getDistance(c, s)
}
return e.formatNumberPoints(o)
}
}, {

key: "checkWallIntersection",
value: function(e, t) {

    e.refreshBoundInternal();
    var a = !1;
    return s.HSApp.App.getApp().floorplan.forEachWall((function(n) {

        if (!n.isValid()  &&  !l.HSCore.Util.Wall.isValidWall(n)) return !1;
        if (!l.HSCore.Util.Geometry.getWallGeometryInfo(n)) return !1;
        var r = l.HSCore.Util.Wall.isLeftSide(n, e);
        Object.values(n.getFaces(r ? l.HSCore.Model.WallFaceType.left : l.HSCore.Model.WallFaceType.right)).forEach((function(n) {

            for (var r = l.HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(n).faceGeomPath, o = r[0], i = r.find((function(e) {

                return e  ! ==   o  &&  l.HSCore.Util.Math.nearlyEquals(e.z, o.z)
            })), c = new l.HSCore.Util.Math.Line(o.x, o.y, i.x, i.y), s = 0; s < e.outline.length; s++) {

            var u = e.outline[s],
            d = s   == =  e.outline.length - 1 ? 0 : s + 1,
            p = e.outline[d],
            f = new l.HSCore.Util.Math.Line(u.x, u.y, p.x, p.y);
            l.HSCore.Util.Math.isSegmentsOverlapped(c.getInterpolatedPoint(0), c.getInterpolatedPoint(1), f.getInterpolatedPoint(0), f.getInterpolatedPoint(1))  &&  (t.push(f.getSegmentLength()), a = !0)
        }
}))
})), a
}
}, {

key: "getClipPaths",
value: function(e, t) {

    if (!e) return [];
    var a = [];
    return e.forEach((function(e) {

        var n = new l.HSPaveSDK.Path(e.outer, e.holes).BBox;
        if (!(n  &&  (l.HSCore.Util.Math.nearlyEquals(n.x, 0, l.HSConstants.Constants.TOLERANCE)  ||  l.HSCore.Util.Math.nearlyEquals(n.y, 0, l.HSConstants.Constants.TOLERANCE)))) {

            var r = l.HSCore.Geometry.TgUtil.clip([e], [t], l.HSPaveSDK.ClipMode.Inter);
            r  &&  r.length > 0  &&  a.push(r[0])
        }
})), a
}
}, {

key: "collectPaintsProductIdsByFace",
value: function(e) {

    var t = this,
    a = new Set;
    if (!(e instanceof l.HSCore.Model.Face)) return a;
    var n = e.material;
    return this.isValidMaterial(n)  &&  a.add(n.seekId), n.mixpaint  &&  this.getMixPaintMaterials(n.mixpaint, (function(e) {

        t.isValidMaterial(e)  &&  a.add(e.seekId)
    })), Array.from(a)
}
}, {

key: "isValidMaterial",
value: function(e) {

    return e instanceof l.HSCore.Material.Material  &&  "generated"  ! ==   e.seekId  ||  !(!e.seekId  ||  "generated"   == =  e.seekId)
}
}, {

key: "getMoldingPath",
value: function(e) {

    var t, a, n = s.HSApp.App.getApp().geometryManager.getGeometryObject(e.id);
    return e instanceof l.HSCore.Model.Pocket  &&  (null   == =  (t = n._moldingfront)  ||  void 0   == =  t  ||  null   == =  (t = t.owner)  ||  void 0   == =  t  ||  null   == =  (t = t.getPaths())  ||  void 0   == =  t ? void 0 : t.length) > 0 ? n._moldingfront.owner.getPaths() : e instanceof l.HSCore.Model.Pocket  &&  (null   == =  (a = n._moldingouter)  ||  void 0   == =  a  ||  null   == =  (a = a.owner)  ||  void 0   == =  a  ||  null   == =  (a = a.getPaths())  ||  void 0   == =  a ? void 0 : a.length) > 0 ? n._moldingouter.owner.getPaths() : (e instanceof l.HSCore.Model.Cornice  ||  e instanceof l.HSCore.Model.Baseboard)  &&  n._molding ? n._molding.owner.getPaths() : []
}
}, {

key: "isFaceGroupIndependentOutput",
value: function() {

    return !0
}
}, {

key: "formatNumberPoints",
value: function(t) {

    return "number"  ==  typeof t ? parseFloat(t.toFixed(4)) : "string"  !=  typeof t  ||  Number.isNaN(parseFloat(t))  ||  "number"  !=  typeof parseFloat(t) ? Array.isArray(t) ? t.map((function(t) {

        return e.formatNumberPoints(t)
    })) : t : parseFloat(parseFloat(t).toFixed(4))
}
}, {

key: "convertLengthToDatabaseUnit",
value: function(e) {

    var t = s.HSApp.App.getApp().floorplan.displayLengthUnit;
    return e.map((function(e) {

        return l.HSCore.Util.Unit.ConvertLengthToDatabaseUnit(e, t)
    }))
}
}])
}();
y.isGetObstaclePath = !0,
y.isStructContent = function(e) {

    return f.some((function(t) {

        return e.contentType.isTypeOf(t)
    }))
},
y.isParameterCeiling = function(e) {

    return e.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  ||  e.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)
},
y.isSketchMolding = function(e) {

    return e instanceof l.HSCore.Model.CustomizedFeatureModel  ||  e instanceof l.HSCore.Model.NCustomizedSketchModel
},
y.isCeiling = function(e) {

    return m.some((function(t) {

        return e.contentType.isTypeOf(t)
    }))
},
y.isBackgroundWall = function(e) {

    return g.some((function(t) {

        return e.contentType.isTypeOf(t)
    }))
},
y.isPlatform = function(e) {

    return h.some((function(t) {

        return e.contentType.isTypeOf(t)
    }))
},
y.isNotOverlappingBeamFaces = function(e) {

    var t = l.HSCore.Util.Face.getFaceType(e);
    return !!["bottom",
        "front",
        "back"].includes(t)
},
y.getMixPaintMaterials = function(e, t) {

    e instanceof l.HSCore.Model.MixPaint  &&  0  ! ==   e.mixPave.regions.length  &&  e.mixPave.forEachRegion((function(e) {

        e.pattern  &&  (e.pattern instanceof l.HSPaveSDK.DefaultPattern ? t(e.pattern.material) : (e.pattern.getMaterials().forEach((function(e) {

            return t(e)
        })), e.freeRegions.forEach((function(e) {

        e.pattern.getMaterials().forEach((function(e) {

            return t(e)
        }))
})), e.modifyBricks.forEach((function(e) {

t(e.material)
}))))
}))
}
}
