/**
 * Module: MixPaintUpdaterV3
 * Original ID: 36695
 * Exports: MixPaintUpdaterV3
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintUpdaterV3 = void 0;
const i = o(83037),
n = o(41464),
r = o(94828),
a = o(86866),
s = o(47264),
l = o(43113),
c = o(10850),
d = o(51048),
h = o(6814),
u = o(42052),
g = o(46368),
p = o(47414),
f = o(34996),
m = o(62888),
y = o(43832),
_ = o(1288),
C = o(42395),
S = o(482),
P = o(95896),
E = o(7947),
M = o(99837),
v = o(62786),
b = o(20198),
T = o(55256),
x = o(41861);
class I {

    constructor() {

        this._cachedComputerMap = new Map,
        this._patternDumps = []
    }
get blockGroupMap() {

    return this._blockGroupMap  ||  (this._blockGroupMap = new M.BlockGroupMap)
}
getCoordinateComputer(e) {

    let t = this._cachedComputerMap.get(e);
    return t  ||  (t = new E.CoordinateComputerV3(e), this._cachedComputerMap.set(e, t)),
    t
}
updateFromPaintData(e, t, o) {

    const i = new d.MixPaintUpdaterV2,
    n = new h.MixPaintV2;
    return i.updateFromPaintData(n, t, o),
    this._updateMixPaint(n, e),
    e
}
updateFromDump(e, t, o) {

    this._version = o.version;
    const i = new d.MixPaintUpdaterV2,
    n = new h.MixPaintV2;
    i.updateFromDump(n, t, o),
    this._updateMixPaint(n, e),
    this._version = void 0
}
postUpdateFloorplan(e, t) {

    this._version = t;
    const o = new Set;
    e.forEachMaterial(((e, t) => {

        const i = e.mixpaint;
        if (i  &&  (o.add(i), !i.faceEntity))
        if (t instanceof l.CustomizedModel  ||  t instanceof c.CustomizedPMModel)
        for (const [e, o] of t.faceMaterials) {

            const i = o.mixpaint;
            i  &&  !i.faceEntity  &&  (i.faceEntity = t, i.faceId = e)
        } else (t instanceof n.Wall  ||  t instanceof r.Slab  ||  t instanceof a.Opening)  &&  t.forEachFace((e => {

        var t;
        const o = null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.mixpaint;
        o  &&  !o.faceEntity  &&  (o.faceEntity = e)
    }))
})),
o.forEach((e => {

    e.faceEntity instanceof s.Floor  &&  this._translateFloorYWithDoorHole(e), this._updateWaterJetTiles(e)
})),
this._cachedComputerMap.clear(),
this._coordinateComputer = void 0,
this._version = void 0
}
_translateFloorYWithDoorHole(e) {

    const t = new T.Box2;
    if (e.faceGroup.faceGroupId) {

        const o = Object.values(e.faceGroup.faceGroupBoundMap);
        for (let e = 0, i = o.length; e < i; ++e) {

            const i = o[e],
            n = {

                x: i.left,
                y: i.top - i.height
            },
        r = {

            x: i.left + i.width,
            y: i.top
        };
    t.expandByPoint(n, r)
}
} else {

const o = v.PaintsUtil.getFaceGeometry2D(e.faceEntity);
t.setFromPoints(o)
}
t.translate(t.min.multiplied(-1));
const o = e.mixPave.BBox,
i = t.getCenter(),
n = o.getCenter();
if (!T.MathUtil.isNearlyEqual(i.y, n.y, 1e-4)) {

    const t = T.Matrix3.makeTranslate({

        x: 0,
        y: 2 * (i.y - n.y)
    });
b.ServiceManager.getMixPaveService().transform(e.mixPave, t),
e.sketch2d.transform((new THREE.Matrix3).fromArray(t.toArray()))
}
}
_updateMixPaint(e, t) {

    const o = e.faceEntity;
    if (o  &&  (t.faceEntity = o), t.faceId = e.faceId, !HSCore.Util.Entity.isValidSeekId(e.backgroundMaterial.seekId)) {

        const t = HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(e.backgroundMaterial);
        e.backgroundMaterial.seekId = t.seekId
    }
t.backgroundMaterial = e.backgroundMaterial;
const i = e.faceGroupBoundMap;
i  &&  (Object.values(i).forEach((e => {

    e.top = -e.top
})), t.faceGroup.init(e.faceGroupId, i));
const n = e.polygons,
r = t.sketch2d,
a = new Map;
r._setBackground(e.background);
for (let e = 0, t = n.length; e < t; ++e) {

    const t = this._convertPolygonToFace2d(n[e]);
    a.set(n[e].id, t.id),
    r.addChild(t, !1)
}
Object.values(r.children).forEach((e => {

    Object.values(e.children).forEach((e => {

        Object.values(e.parents).forEach((t => {

            t instanceof u.Polygon  &&  t.removeChild(e, !1, !1)
        }))
}))
}));
const s = new E.CoordinateComputerV3(t);
this._coordinateComputer = s,
this._cachedComputerMap.set(t, s);
const l = new Map,
c = {

    version: b.IOV2.Version,
    regions: n.map((e => this._dumpPolygon(e, a.get(e.id), l))),
    pats: this._patternDumps
};
r.idMap = l;
const d = b.ServiceManager.getMixPaveService().loadMixPaveV2(c);
return t.mixPave.regions = d.regions,
r.transform(this._coordinateComputer.toTHREEMatrix()),
this._patternDumps.length = 0,
this._blockGroupMap = void 0,
t
}
_createID(e) {

    return this._version  &&  HSCore.Util.Version.isEarlierThan(this._version, "0.28") ? HSCore.Doc.getDocManager().activeDocument.getIdGenerator(HSCore.Util.IDGeneratorType.Pave).generate(e) : HSCore.Doc.getDocManager().activeDocument.getIdGenerator(HSCore.Util.IDGeneratorType.Pave).generate()
}
_convertPolygonToFace2d(e) {

    const t = e.outerLoop,
    o = e.innerLoops;
    e.removeChild(t, !1, !1);
    for (let t = 0, i = o.length; t < i; ++t) {

        const i = o[t];
        e.removeChild(i, !1, !1)
    }
const i = new S.Face2d(void 0, e.doc);
return i.init(t, o),
i
}
_updateWaterJetTiles(e) {

    const t = e.faceEntity,
    o = t  &&  t.contents,
    i = o ? Object.values(o).filter((e => e instanceof p.WaterJetTile)) : [];
    if (!i.length) return;
    this._coordinateComputer = this.getCoordinateComputer(e);
    const n = {

        version: b.IOV2.Version,
        idpRegions: i.map((e => (HSCore.Util.Content.removeWaterjetTile(e), this._dumpWaterJetTile(e)))),
        pats: this._patternDumps
    },
r = b.ServiceManager.getMixPaveService().loadMixPaveV2(n);
e.mixPave.independentRegions = r.independentRegions,
this._patternDumps.length = 0
}
_dumpPolygon(e, t, o) {

    const i = this._dumpPathFromPolygon(e);
    let n,
    r = [],
    a = [];
    const s = [];
    if (e.boundaries.length > 0) {

        const t = e.grid instanceof y.PatternGrid ? e.grid : void 0;
        a = t ? this._dumpPatternGrid(t) : [];
        const o = e.getBoundaryWidth(),
        i = e.pavingOption,
        l = i.clone({

            point: {

                x: i.point.x - o,
                y: i.point.y - o
            }
    }),
c = Object.values(e.children).find((e => e  ! ==   t  &&  e instanceof _.MixGrid));
n = c  &&  this._dumpPatternFromMixGrid(c, l)  ||  this._dumpPattern(e.pattern, e.material, l);
const d = e.boundaries.filter((e => e.wallPolygons.length));
r = d.map((e => this._dumpBoundary(e))),
r.push({

    id: this._createID(),
    patId: n.id
});
const h = {

    type: b.IOV2.ComponentTypeDump.BoundaryRootComp,
    items: r.map((e => e.id))
};
s.push(h)
} else if (e.layout  &&  e.layout.getItemCount() > 0) {

const t = e.layout.getAllRegions();
r = t.map((e => e instanceof f.Waistline ? this._dumpWaistline(e) : this._dumpRegion(e)));
const o = {

    type: b.IOV2.ComponentTypeDump.WaistlineRootComp,
    items: r.map((e => [e.id]))
};
s.push(o)
} else Object.values(e.children).forEach((t => {

t instanceof y.PatternGrid ? this._dumpPatternGrid(t).forEach((e => a.push(e))) : t instanceof m.Region ? r.push(this._dumpRegion(t)) : t instanceof _.MixGrid ? n = this._dumpPatternFromMixGrid(t, e.pavingOption) : x.Logger.console.warn(`${
    t.constructor.name
}-${
t.id
} is not converted`)
}));
n = n  ||  this._dumpPatternFromShape(e);
const l = {

    id: this._createID(e.id),
    path: i,
    patId: n.id,
    ext: {

        comps: s
    },
frees: a,
childs: r
};
return o.set(t, l.id),
l
}
_dumpRegion(e) {

    const t = e.geomPolygons[0],
    o = t ? this._dumpPathFromPoints(t.outer, t.holes) : {

        cs: [
            []
        ]
};
let i,
n = [];
return Object.values(e.children).forEach((t => {

    if (t instanceof y.PatternGrid) {

        const e = this._dumpPatternGrid(t);
        n = n.concat(e)
    } else t instanceof _.MixGrid  &&  (i = this._dumpPatternFromMixGrid(t, e.pavingOption))
})),
i = i  ||  this._dumpPatternFromShape(e),
{

    id: this._createID(e.id),
    path: o,
    patId: i.id,
    frees: n
}
}
_dumpWaistline(e) {

    const t = {

        type: b.IOV2.ComponentTypeDump.WaistlineComp,
        tk: e.thickness,
        ht: e.bottomLineHeight
    };
return {

    id: this._createID(e.id),
    patId: this._dumpPatternFromShape(e).id,
    ext: {

        comps: [t]
    }
}
}
_dumpBoundary(e) {

    var t;
    const o = !0   == =  e.isBoundaryBrick;
    let i = b.BoundaryCornerTileEnum.Corner1;
    switch (e.cornerType) {

        case HSCore.Model.Boundary.CornerTileTypeEnum.NoCornerTile:
        i = b.BoundaryCornerTileEnum.NoCorner2;
        break;
        case HSCore.Model.Boundary.CornerTileTypeEnum.CornerTile1:
        i = b.BoundaryCornerTileEnum.Corner1;
        break;
        case HSCore.Model.Boundary.CornerTileTypeEnum.CornerTile2:
        i = b.BoundaryCornerTileEnum.NoCorner1
    }
const n = e.wallCorners.map((e => this._dumpBoundaryBlock(e))),
r = e.wallPolygons.map((e => this._dumpBoundaryBlock(e)));
let a;
if (n.length > 0) a = this._patternDumps.find((e => e.id   == =  n[0].patId));
else if (e.cornerPattern  ||  (null   == =  (t = e.cornerMaterial)  ||  void 0   == =  t ? void 0 : t.seekId)) {

    const t = this._dumpPattern(e.cornerPattern, e.cornerMaterial, new g.PavingOption);
    t.type   == =  b.IOV2.PatternTypeDump.Pave  &&  (a = t, a.seam  &&  (a.seam.width = .002))
}
const s = this._patternDumps.find((e => e.id   == =  r[0].patId)),
l = {

    type: b.IOV2.ComponentTypeDump.BoundaryComp,
    seekId: e.seekId,
    corTp: i,
    corPat: a,
    sidePat: s,
    cors: n.map((e => e.id)),
    sides: r.map((e => e.id)),
    isBB: o,
    width: e.width
};
return {

    id: this._createID(e.id),
    patId: s.id,
    ext: {

        comps: [l]
    },
childs: r.concat(n)
}
}
_dumpWaterJetTile(e) {

    const t = e.metadata,
    o = t.textureUrl ? b.ColorMode.Texture : void 0  ! ==   t.color ? b.ColorMode.Color : void 0,
    i = e.opacityMaskImage,
    n = this._coordinateComputer.transformd(e.position),
    r = {

        x: e.XLength,
        y: e.YLength
    },
a = {

    x: e.XScale,
    y: e.YScale
},
s = e.templateData.params,
l = e.templateData.seamInfo,
c = e.templateData.materials,
d = t.templateData.materials,
h = [];
Object.keys(c).forEach((e => {

    if (d[e].id  ! ==   c[e].id) {

        const t = c[e];
        h.push({

            id: e,
            mat: {

                seekId: t.id  ||  t.seekId,
                pms: {

                    colorM: t.textureURI ? b.ColorMode.Texture : b.ColorMode.Color
                }
        }
})
}
}));
const u = {

    type: b.IOV2.ComponentTypeDump.WaterJetTileComp,
    pos: n,
    len: r,
    scale: a,
    rot: -e.ZRotation,
    pes: [],
    opMI: i ? {

        id: i.textureId,
        url: i.textureUrl
    } : void 0,
tempOR: {

    fX: s  &&  s.flipX,
    fY: s  &&  s.flipY,
    seamC: l.seamColor,
    seamW: l.seamWidth,
    faces: h
}
},
g = {

    id: this._createID(),
    type: b.IOV2.PatternTypeDump.Default,
    mat: {

        seekId: t.seekId,
        pms: {

            colorM: o,
            sX: a.x,
            sY: a.y,
            tUrl: e.textureURI
        }
}
};
return this._patternDumps.push(g),
{

    id: this._createID(e.id),
    patId: g.id,
    ext: {

        comps: [u]
    }
}
}
_dumpBoundaryBlock(e) {

    const t = e.pattern ? this._dumpPatternFromPattern(e.pattern, e.pavingOption) : this._dumpPatternFromMaterial(b.PatternTypeSeekId.AlignRect, e.material, e.pavingOption);
    return {

        id: this._createID(e.id),
        patId: t.id
    }
}
_dumpPatternGrid(e) {

    const t = [],
    o = this.blockGroupMap;
    return e.freePatternBlocks.forEach((e => {

        e.pattern ? o.mergeBlock(e) : x.Logger.console.warn(`Pattern of FreePatternBlock-${
            e.id
        } is undefined`)
})),
o.patToRotGroupMap.forEach((e => {

    e.forEach((e => {

        e.forEach((e => {

            this._dumpMergedPatternBlocks(e).forEach((e => t.push(e)))
        }))
}))
})),
o.patToRotGroupMap.clear(),
t
}
_dumpMergedPatternBlocks(e) {

    if (0   == =  e.blocks.length) return [];
    if (1   == =  e.blocks.length) return [this._dumpPatternBlock(e.blocks[0])];
    const t = e.blocks.map((e => this._coordinateComputer.getPathFromPoints(e.points, e.holes))),
    o = e.blocks[0],
    i = e.patternCache.computeGlobalPavingPoint(o);
    this._coordinateComputer.transform(i);
    const n = HSCore.Util.Math.toDegrees(o.rotationAngle);
    return b.ServiceManager.getClipperService().clip([t[0]], t.slice(1), b.ClipMode.Union).map((e => {

        const t = e.outer.reduce(((e, t) => (e.union(t.getBoundingBox()), e)), new T.Box2),
        r = this._dumpPatternFromShape(o);
        return r.pv.p = [i.x - t.min.x, i.y - t.max.y], r.pv.rot = -n, {

            id: this._createID(),
            path: this._dumpPathFromCurves(e),
            patId: r.id
        }
}))
}
_dumpPatternBlock(e) {

    const t = HSCore.Util.Math.toDegrees(e.rotationAngle),
    o = this._dumpPatternFromShape(e),
    i = this.blockGroupMap.getPatternCache(e.pattern).computeLocalPavingPoint(e);
    return o.pv.p = [i.x,
        -i.y],
    {

        id: this._createID(e.id),
        path: this._dumpPathFromPoints(e.points, e.holes),
        patId: o.id,
        ext: {

            cr: -t
        }
}
}
_dumpPavingOption(e) {

    const t = P.MaterialConvertor.convertPavingOption(e);
    return {

        p: [t.point.x,
            t.point.y],
        rot: t.rotation,
        sOX: t.sliderOffsetX,
        sOY: t.sliderOffsetY ? -t.sliderOffsetY : void 0
    }
}
_dumpPatternFromMixGrid(e, t) {

    const o = b.PatternTypeSeekId.AlignRect;
    if (!HSCatalog.MetaManager.instance().getBuildingProductMeta(o)) return void x.Logger.console.warn("can not find alignRect pattern meta");
    if (0   == =  e.blocks.length) return;
    const i = this._dumpSeamFromMaterial(e),
    n = [],
    r = Object.values(e.children),
    a = new Map;
    e.materials.forEach(((t, o) => {

        const i = t.polygons.length > 0 ? e.children[t.polygons[0]] : r[o],
        s = i  &&  i instanceof C.MixBlock  &&  i.material,
        l = t.seekId  ||  s.seekId  ||  s.id;
        if (!l  ||  a.has(l)) return;
        const c = s ? this._dumpMaterial(s) : {

            seekId: l
        };
    c.pms = c.pms  ||  {
    }, c.pms.tUrl = void 0;
const d = s  &&  s.metadata;
d  &&  (c.pms.sX = e.tileSizeX / d.tileSize_x, c.pms.sY = e.tileSizeY / d.tileSize_y), n.push(c), a.set(l, t.percent  ||  0)
}));
const s = {
};
let l = 0;
for (const e of a.keys()) {

    const t = a.get(e);
    t  &&  (s[e] = t, a.delete(e), l  +=  t)
}
if (a.size) l = T.MathUtil.clamp((1 - l) / a.size, 0, 1),
a.forEach(((e, t) => {

    s[t] = l
}));
else {

    const e = {

        seekId: HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT.seekId,
        pms: {

            colorM: b.ColorMode.Color
        }
};
n.push(e),
s[e.seekId] = 1
}
const c = {

    id: o,
    map: {

        ID_BRICK_W: e.tileSizeX,
        ID_BRICK_H: e.tileSizeY,
        ID_BRICK_GAP: i.width
    }
},
d = this._dumpPavingOption(t),
h = {

    mats: n,
    id: 0,
    pct: s
},
u = {

    id: this._createID(),
    type: b.IOV2.PatternTypeDump.Pave,
    tmpl: c,
    pv: d,
    seam: i,
    units: [h]
};
return this._patternDumps.push(u),
u
}
_dumpPatternFromShape(e) {

    return this._dumpPattern(e.pattern, e.material, e.pavingOption)
}
_dumpPattern(e, t, o) {

    return e ? this._dumpPatternFromPattern(e, o) : this._dumpPatternFromMaterial(void 0, t, o)
}
_dumpPatternFromPattern(e, t) {

    const o = e.metadata,
    i = {

        id: e.seekId,
        map: {
        }
};
e.propertiesInfos.forEach((t => {

    const o = e.states[t.state];
    o  &&  (i.map[t.state] = o.value)
}));
const n = Object.values(e.children).map((e => {

    const t = o.userFreeData.children.findIndex((t => t.localId   == =  e.localId));
    return this._dumpBlock(e, void 0  ! ==   t ? t : 0)
})),
r = {

    id: this._createID(),
    type: b.IOV2.PatternTypeDump.Pave,
    tmpl: i,
    pv: this._dumpPavingOption(t),
    seam: this._dumpSeam(e.seam),
    units: n
};
return this._patternDumps.push(r),
r
}
_dumpPatternFromMaterial(e, t, o) {

    var i;
    const n = t  &&  HSCatalog.MetaManager.instance().getBuildingProductMeta(t.seekId);
    let r;
    if (void 0   == =  e  &&  (e = new b.MetaDecorator(n).getTemplateMetaSeekId()), e) {

        const i = this._dumpSeamFromMaterial(t),
        n = {

            id: e,
            map: {

                ID_BRICK_GAP: void 0  ! ==   i.width ? i.width : 0,
                ID_BRICK_W: t  &&  t.tileSize_x  ||  .6,
                ID_BRICK_H: t  &&  t.tileSize_y  ||  .6
            }
    },
a = [{

        id: 0,
        mats: [this._dumpMaterial(t)]
    }];
r = {

    id: this._createID(),
    type: b.IOV2.PatternTypeDump.Pave,
    tmpl: n,
    pv: this._dumpPavingOption(o),
    seam: i,
    units: a
}
} else {

const e = this._dumpMaterial(t),
n = this._dumpPavingOption(o);
(null   == =  (i = e.pms)  ||  void 0   == =  i ? void 0 : i.rot)  &&  !n.rot  &&  (n.rot = e.pms.rot, e.pms.rot = 0),
r = {

    id: this._createID(),
    type: b.IOV2.PatternTypeDump.Default,
    mat: e,
    pv: n
}
}
return this._patternDumps.push(r),
r
}
_dumpPathFromCurves(e) {

    var t;
    const o = e.outer.map((e => e.dump())),
    i = (null   == =  (t = e.holes)  ||  void 0   == =  t ? void 0 : t.map((e => e.map((e => e.dump())))))  ||  [];
    return {

        cs: [o].concat(i)
    }
}
_dumpPathFromPolygon(e) {

    const t = this._coordinateComputer.getPathFromWires(e);
    return this._dumpPathFromCurves(t)
}
_dumpPathFromPoints(e, t) {

    const o = this._coordinateComputer.getPathFromPoints(e, t);
    return this._dumpPathFromCurves(o)
}
_dumpSeam(e) {

    var t;
    const o = this._dumpMaterial((null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.seekId) ? e.material : HSConstants.Constants.DEFAULT_SEAM_MATERIAL);
    return {

        width: e.width,
        mat: o
    }
}
_dumpSeamFromMaterial(e) {

    var t;
    let o = e.seamWidth  ||  0;
    return o > 1 ? o = T.MathUtil.clamp(Math.trunc(o) / 1e3, 0, .01) : o > .01  &&  (o = .002),
    {

        width: o,
        mat: (null   == =  (t = e.seamMaterial)  ||  void 0   == =  t ? void 0 : t.seekId) ? this._dumpMaterial(e.seamMaterial) : {

            seekId: HSConstants.Constants.DEFAULT_SEAM_MATERIAL.seekId,
            pms: {

                color: void 0  ! ==   e.seamColor ? e.seamColor : HSConstants.Constants.DEFAULT_SEAM_MATERIAL.color,
                colorM: e.colorMode
            }
    }
}
}
_dumpBlock(e, t) {

    return {

        id: t,
        mats: [this._dumpMaterial(e.material)],
        pms: this._dumpGroovingChamferData(e.groovingChamferData)
    }
}
_dumpMaterial(e) {

    let t = e.seekId  ||  e.id;
    if (!HSCore.Util.Entity.isValidSeekId(t)) {

        const o = HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(e);
        e.seekId = o.seekId,
        t = o.seekId
    }
const o = e.metadata  ||  HSCatalog.MetaManager.instance().getBuildingProductMeta(t),
i = e.userDefined  &&  !1   == =  e.userDefined.notExtendImageToFitFace,
n = P.MaterialConvertor.getTileSizeScale(e);
return {

    seekId: t,
    pms: {

        color: e.color,
        bColor: e.blendColor,
        colorM: e.colorMode,
        oX: e.offsetX,
        oY: e.offsetY  &&  -e.offsetY,
        rot: e.rotation,
        sX: 1  ! ==   n[0] ? n[0] : void 0,
        sY: 1  ! ==   n[1] ? n[1] : void 0,
        fX: e.flipX,
        fY: e.flipY,
        fit: i,
        tUrl: o  &&  o.textureUrl   == =  e.textureURI ? void 0 : e.textureURI,
        nPs: [{

                tUrl: e.normalTexture,
                tX: e.normalTileSize_x,
                tY: e.normalTileSize_y
            }]
}
}
}
_dumpGroovingChamferData(e) {

    return {

        clip: [],
        cf: {

            ce: e.edgesChamferInfo.slice(),
            cw: e.chamferWidth,
            gw: e.groovingWidth,
            hgc: e.hGroovingCount,
            vgc: e.vGroovingCount,
            hga: e.hGroovingAngle,
            vga: e.vGroovingAngle,
            opt: {

                tUrl: e.customizedTextureURI
            }
    }
}
}
}
t.MixPaintUpdaterV3 = I,
i.MixPaintUpdaterProxy.registerUpdater(I)
}
