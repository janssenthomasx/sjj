/**
 * Module: module_184662
 * Original ID: 184662
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(85093)),
c = n(635589),
d = n(815362);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t))._dependencies = e,
        n.highLightEntity = null,
        n.oldFaceType = null,
        n.oldMaterialData = null,
        n.mixPaintData = {

            index: null,
            paint: null,
            oldMaterialData: null
        },
    n.PaintService = HSApp.PaintPluginHelper.Util.PaintService,
    n.type = "FaceStrategy",
    n
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            if (!(e.entity instanceof c.HSCore.Model.Face  ||  e.entity instanceof c.HSCore.Model.Baseboard  ||  e.entity instanceof c.HSCore.Model.Cornice  ||  e.entity instanceof c.HSCore.Model.WallBoardBaseboard  ||  e.entity instanceof c.HSCore.Model.WallBoardWaistLine)) return !1;
            var t = Object.values(e.entity.parents);
            return !!(t  &&  0  ! ==   t.length  &&  (t[0] instanceof c.HSCore.Model.Door  ||  t[0] instanceof c.HSCore.Model.Window)  &&  c.HSCore.Util.Content.isWallOpening(t[0]))  ||  (!(t  &&  0  ! ==   t.length  &&  t[0] instanceof c.HSCore.Model.Opening)  ||  t[0] instanceof c.HSCore.Model.Hole)
        }
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = e.extOption  &&  e.extOption.face;
    if (t instanceof c.HSCore.Model.Baseboard  ||  t instanceof c.HSCore.Model.Cornice  ||  t instanceof c.HSCore.Model.WallBoardBaseboard  ||  t instanceof c.HSCore.Model.WallBoardWaistLine  ||  t instanceof c.HSCore.Model.Face) {

        if (!e  ||  !e.modelPos) return;
        var i = c.HSCore.Util.Layer.getEntityBaseHeight(t),
        a = {

            x: e.modelPos.x,
            y: e.modelPos.y,
            z: e.modelPos.z - i
        },
    r = this._getRegionContainingPoint(a, t, n);
    return void 0  ! ==   r ? {

        materialData: r.region.materialData,
        paint: r.region,
        isParamPaint: r.isParamPaint
    } : {

    materialData: this._getMaterialData(t.material)
}
}
return !1
}
}, {

key: "isAppliable",
value: function(e, t) {

    var n = e.entity,
    i = e.modelPos,
    a = c.HSCore.Material.Util.getFaceType(n, e.extOption);
    if (!(n instanceof c.HSCore.Model.Face  ||  n instanceof c.HSCore.Model.Baseboard  ||  n instanceof c.HSCore.Model.Cornice  ||  n instanceof c.HSCore.Model.WallBoardBaseboard  ||  n instanceof c.HSCore.Model.WallBoardWaistLine)) return this.stopPreview(), !1;
    if (!t) return this.stopPreview(), !1;
    var r = Object.values(e.entity.parents);
    return r  &&  0  ! ==   r.length  &&  (r[0] instanceof c.HSCore.Model.Door  ||  r[0] instanceof c.HSCore.Model.Window)  &&  !c.HSCore.Util.Content.isWallOpening(r[0])  ||  r  &&  0  ! ==   r.length  &&  (r[0] instanceof c.HSCore.Model.Door  ||  r[0] instanceof c.HSCore.Model.Window)  &&  c.HSCore.Util.Content.isWallOpening(r[0])  &&  t.paint  &&  !t.paint.pattern ? (this.stopPreview(), !1) : (this.stopPreview({

        entity: n,
        faceType: a,
        modelPos: i
    }), this.startPreview({

    entity: n,
    materialData: t,
    faceType: a,
    modelPos: i
}), !0)
}
}, {

key: "setOpeningBottomFaceMaterial",
value: function(e) {

    if (e instanceof c.HSCore.Model.Face) {

        var t = e.getUniqueParent();
        if (t instanceof c.HSCore.Model.Opening) {

            var n = t.getDoorStoneFace();
            n  &&  n.id   == =  e.id  &&  t.setBottomFaceMaterial(e.material)
        }
}
}
}, {

key: "apply",
value: function(e, t) {

    this.stopPreview();
    var n = e.entity,
    i = c.HSCore.Material.Util.getFaceType(n, e.extOption);
    if (n instanceof c.HSCore.Model.Baseboard  ||  n instanceof c.HSCore.Model.Cornice  ||  n instanceof c.HSCore.Model.WallBoardBaseboard  ||  n instanceof c.HSCore.Model.WallBoardWaistLine) {

        var a;
        if (t.paint  &&  t.paint.pattern) {

            var r = new c.HSCore.Material.Material;
            r.set(t.materialData), a = r
        } else a = this._createNewMaterial(t, n, i);
    return n.setMaterial(a), void n.dirtyMaterial()
}
if (!c.HSCore.Paint.MaterialUtil.isMixPaintMaterial(n.material)) {

    var o = c.HSCore.Util.BackgroundPath.getDiscretePath(n);
    if (o.outer.length < 3) return;
    if (c.HSCore.Util.Math.simplifyPolygon(o.outer, c.HSConstants.Constants.SKETCH2D_LENGTH_TOL).length < 3) return;
    var s = n.material.clone();
    s.createUniquePolygon(c.HSCore.Util.BackgroundPath.toCurvePath(o), n), n.material = s
}
if (n.material.mixpaint.mixPave  &&  n.material.mixpaint.mixPave.regions.length > 0) return HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.applyMaterialData(n.material.mixpaint, t.paint ? t.paint : t), n.dirtyMaterial(), n.material.dirtyForUpdate(), void this.setOpeningBottomFaceMaterial(n)
}
}, {

key: "getUndoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "getRedoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "undo",
value: function(e, t) {

    var n = t.target,
    i = t.faceType,
    a = t.paintData;
    if (a  ||  t.material.mixPaint  &&  0  ! ==   Object.keys(t.material.mixPaint).length) this.PaintService.mixPaint(n, a, {

        face: i
    });
else {

    if (n instanceof c.HSCore.Model.Baseboard  ||  n instanceof c.HSCore.Model.Cornice  ||  n instanceof c.HSCore.Model.Face) return t.material.load(t.data.dumps[0], t.data.context), n.setMaterial(t.material), void n.dirtyMaterial();
    n.material.set(t.material), n.dirtyMaterial()
}
}
}, {

key: "redo",
value: function(e, t) {

    var n = t.target,
    i = t.faceType,
    a = t.paintData;
    if (a  ||  0  ! ==   Object.keys(t.material.paintData).length) this.PaintService.mixPaint(n, a, {

        face: i
    });
else {

    if (n instanceof c.HSCore.Model.Baseboard  ||  n instanceof c.HSCore.Model.Cornice  ||  n instanceof c.HSCore.Model.Face) return t.material.load(t.data.dumps[0], t.data.context), n.setMaterial(t.material), void n.dirtyMaterial();
    n.material.set(t.material), n.dirtyMaterial()
}
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity,
    n = c.HSCore.Material.Util.getFaceType(t, e.extOption),
    i = this._getMaterial(t, n);
    return {

        material: i,
        data: i.getDumpData(),
        target: t,
        faceType: n
    }
}
}, {

key: "_getMaterial",
value: function(e) {

    var t;
    return (e instanceof c.HSCore.Model.Baseboard  ||  e instanceof c.HSCore.Model.Cornice  ||  e instanceof c.HSCore.Model.WallBoardBaseboard  ||  e instanceof c.HSCore.Model.WallBoardWaistLine  ||  e instanceof c.HSCore.Model.Face)  &&  (t = e.material), t
}
}, {

key: "_projectPointToWall",
value: function(e, t) {

    var i, a = HSApp.App.getApp().geometryManager.getFaceGeomInfo(t),
    r = a.matrixToLocal;
    return a.faceGeomPath.surface ? (a.faceGeomPath.surface.segments.forEach((function(t) {

        if (!i) {

            var a = c.HSCore.Util.Transform.getConvertPathMatrix(t.planePath, t.path),
            o = (new THREE.Matrix4).getInverse(a);
            o.premultiply(r);
            var s = (new THREE.Vector3).copy(e).applyMatrix4(o),
            l = t.path.map((function(e) {

                return (new THREE.Vector3).copy(e).applyMatrix4(o)
            }));
        n.g.GeLib.PolygonUtils.pointInPolygon(s, l)  &&  (i = s)
    }
})), i) : (new THREE.Vector3).copy(e).applyMatrix4(r)
}
}, {

key: "_projectPointToFloor",
value: function(e, t) {

    var n = t.surfaceObj.localToWorld,
    i = new d.Vector3(e).transform(n.inverse());
    if (c.HSCore.Util.FaceGroup.isFaceGroup(t)) {

        var a = c.HSCore.Util.FaceGroup.getFaceGroupTransform(t);
        return new d.Vector2(i).transform(a)
    }
return i.toXY()
}
}, {

key: "_isPointInBaseboard",
value: function(e, t, n, i) {

    if (t) {

        var a = this.PaintService.getPaintBoundingSize(n);
        if (n) {

            var r = n.height;
            if (e.y  >=  a.height - r  &&  e.y  <=  a.height  &&  e.x  >=  0  &&  e.x  <=  a.width) return !0
        }
}
return !1
}
}, {

key: "_isPointInCornice",
value: function(e, t, n, i) {

    if (t) {

        var a = this.PaintService.getPaintBoundingSize(n),
        r = 0,
        o = c.HSCore.Util.Wall.getRoomWallIn(n);
        o  &&  (r = a.height - o.ceilingHeight3d);
        var s = n;
        if (s) {

            var l = s.offset + r,
            u = s.height;
            if (e.y  >=  l  &&  e.y  <=  l + u  &&  e.x  >=  0  &&  e.x  <=  a.width) return !0
        }
}
return !1
}
}, {

key: "_isPointInWallBoardBaseboard",
value: function(e, t, n, i) {

    if (t) {

        var a = this.PaintService.getPaintBoundingSize(n);
        if (n) {

            var r = n.height;
            if (e.y  >=  a.height - r  &&  e.y  <=  a.height  &&  e.x  >=  0  &&  e.x  <=  a.width) return !0
        }
}
return !1
}
}, {

key: "_isPointInWallBoardWaistline",
value: function(e, t, n, i) {

    if (t) {

        var a = this.PaintService.getPaintBoundingSize(n),
        r = n,
        o = Object.values(n.contents).filter((function(e) {

            return e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
        }));
    if (!o  ||  0   == =  o.length) return !1;
    if (r) {

        var s = a.height - o[0].ZSize - o[0].__z - r.height,
        l = a.height - o[0].ZSize - o[0].__z;
        if (e.y  >=  s  &&  e.y  <=  l  &&  e.x  >=  0  &&  e.x  <=  a.width) return !0
    }
}
return !1
}
}, {

key: "_isPointInShape",
value: function(e, t) {

    if (0   == =  GeLib.PolygonUtils.pointInPolygon(e, t.path)) return !1;
    if (!t.holes) return !0;
    for (var n = 0; n < t.holes.length; ++n)
    if (1   == =  GeLib.PolygonUtils.pointInPolygon(e, t.holes[n])) return !1;
    return !0
}
}, {

key: "_projectPointToFace",
value: function(e, t) {

    var n = HSApp.App.getApp().geometryManager.getFaceGeomInfo(t);
    if (n) {

        var i = n.faceGeomPath,
        a = n.matrixToLocal;
        if (i  &&  a) {

            var r = (new THREE.Plane).setFromCoplanarPoints(GeLib.VectorUtils.toTHREEVector3(i[0]), GeLib.VectorUtils.toTHREEVector3(i[1]), GeLib.VectorUtils.toTHREEVector3(i[2])).projectPoint(GeLib.VectorUtils.toTHREEVector3(e));
            return r = r.applyMatrix4(a)
        }
}
}
}, {

key: "_getRegionContainingPoint",
value: function(e, t) {

    var n, i;
    if (t) {

        var a = null   == =  (n = t.getMaster)  ||  void 0   == =  n ? void 0 : n.call(t);
        if (t instanceof c.HSCore.Model.Floor ? i = this._projectPointToFloor(e, t) : t instanceof c.HSCore.Model.Face  &&  (a instanceof c.HSCore.Model.Wall  ||  a instanceof c.HSCore.Model.NCustomizedStructure  ||  a instanceof c.HSCore.Model.NCustomizedBeam) ? i = this._projectPointToWall(e, t) : (t instanceof c.HSCore.Model.Ceiling  ||  t instanceof c.HSCore.Model.Face  &&  a instanceof c.HSCore.Model.Opening)  &&  (i = this._projectPointToFace(e, t)), void 0  ! ==   i) {

            if (!t.material.mixpaint  ||  !t.material.mixpaint.mixPave  ||  0   == =  t.material.mixpaint.mixPave.regions.length) return {

                region: {

                    materialData: t.material.getMaterialData()
                },
            isParamPaint: !1
        };
    var r = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint(t.material.mixpaint, i);
    return r ? {

        region: r,
        isParamPaint: !0
    } : void 0
}
}
}
}, {

key: "_findBlock",
value: function(e, t) {

    if (t  &&  t.length)
    for (var n = 0; n < t.length; n++) {

        var i = t[n];
        if (this._isPointInShape(e, i)) return {

            region: {

                material: i.originalMaterial  ||  i.material
            },
        isParamPaint: !1
    }
}
}
}, {

key: "_updateNormalPaintMaterial",
value: function(e, t, n) {

    this.PaintService.normalPaint(t, e, {

        face: n
    })
}
}, {

key: "_createNewMaterial",
value: function(e, t, n) {

    var i, a = this._getMaterial(t, n);
    return (i = a ? a.clone() : new c.HSCore.Material.Material).set(e.materialData), i
}
}, {

key: "startPreview",
value: function(e) {

    var t = e.entity,
    n = e.materialData,
    i = e.faceType;
    e.modelPos;
    n.isParamPaint  ||  this.PaintService.isMixPainted(t, i)  ||  (!this.highLightEntity  ||  this.highLightEntity  &&  this.highLightEntity.id  ! ==   t.id)  &&  (this.highLightEntity = t, this.oldFaceType = i, this.oldMaterialData = t.getMaterial().getMaterialData(), this._previewNormalFace(t, n.materialData, i, !1))
}
}, {

key: "stopPreview",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = e.entity;
e.faceType, e.modelPos;
this.highLightEntity  &&  !this.PaintService.isMixPainted(this.highLightEntity, this.oldFaceType)  &&  (!t  ||  t  &&  this.highLightEntity.id  ! ==   t.id)  &&  this._previewNormalFace(this.highLightEntity, this.oldMaterialData, this.oldFaceType, !0), this.highLightEntity = null, this.oldFaceType = null, this.oldMaterialData = null
}
}, {

key: "_previewNormalFace",
value: function(e, t, n, i) {

    if (e  &&  t  &&  n) {

        var a = HSApp.App.getApp().getMain3DView().displayList[e.ID];
        a  &&  (i ? a.stopPreviewMaterial() : a.startPreviewMaterial(t))
    }
}
}, {

key: "setMaterialPatterns",
value: function(e) {

    var t = e.paintData;
    t.mixpaint  &&  t.mixpaint.data  &&  t.mixpaint.data.paints  &&  Array.isArray(t.mixpaint.data.paints)  &&  (e instanceof c.HSCore.Material.Material  ||  (e.patterns = {
    }))
}
}])
}(u.default)
}
