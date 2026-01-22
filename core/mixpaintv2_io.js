/**
 * Module: MixPaintV2_IO
 * Original ID: 6814
 * Exports: MixPaintV2, MixPaintV2_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintV2 = t.MixPaintV2_IO = void 0;
const i = o(24567),
n = o(79117),
r = o(42052),
a = o(65906),
s = o(42395),
l = o(1288),
c = o(91132),
d = o(43832),
h = o(3499),
u = o(97027),
g = o(47414),
p = o(89497),
f = o(96415),
m = o(59145),
y = o(43297),
C = o(34927),
S = o(46368),
P = o(47195),
E = o(67342),
M = o(9318),
v = o(55995),
b = o(59145),
T = o(97842),
x = o(41861);
class I extends i.Entity_IO {

    static instance() {

        return I._MixPaintV2_IO_instance  ||  (I._MixPaintV2_IO_instance = new I),
        I._MixPaintV2_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.background = e.background.dump(),
r.backgroundMaterial = e.backgroundMaterial  &&  e.backgroundMaterial.id,
e.backgroundMaterial  &&  P.MaterialData.dumpMaterialData(e.backgroundMaterial, i),
r.faceEntity = e.faceEntity ? e.faceEntity.id : null,
r.faceId = e.faceId,
r.faceGroupId = e.faceGroupId,
r.faceGroupBoundMap = e.faceGroupBoundMap,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

let i;
super.load(e, t, o),
e.background.load(t.background),
HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  t.backgroundMaterial ? (t.backgroundMaterial.useColor  &&  (t.backgroundMaterial.colorMode = HSCore.Material.ColorModeEnum.color, t.backgroundMaterial.useColor = void 0), i = P.MaterialData.create(t.backgroundMaterial)) : t.backgroundMaterial  &&  (i = P.MaterialData.loadFromDumpById(t.backgroundMaterial, o)),
e.backgroundMaterial = i;
const n = HSCore.Util.Version.isEarlierThan(o.version, "0.13");
if (e.faceGroupId = n ? this.migrateFaceGroupId(t.faceGroupId) : t.faceGroupId  ||  "", e.faceGroupBoundMap = t.faceGroupBoundMap, t.faceEntity) {

    let i = t.faceEntity;
    o.migrateEntitiesMap  &&  o.migrateEntitiesMap.get(i)  &&  (i = o.migrateEntitiesMap.get(i).id);
    let n = o.entities[i];
    n  ||  (n = HSCore.Doc.getDocManager().activeDocument.getEntityById(i)),
    n ? e.faceEntity = n : e.faceEntityId = i
}
if (e.faceGroupId) {

    const t = e.faceGroupId.split(";
    ");
    let i = "";
    const n = {
    };
t.forEach((t => {

    let r = t;
    o.migrateEntitiesMap  &&  o.migrateEntitiesMap.get(t)  &&  (r = o.migrateEntitiesMap.get(t).id), i = i + r + ";", n[r] = e.faceGroupBoundMap[t]
})),
e.faceGroupId = i.substring(0, i.length - 1),
e.faceGroupBoundMap = n
}
t.faceId  &&  (e.faceId = t.faceId)
}
migrateFaceGroupId(e) {

    return e  &&  e.replace(new RegExp("-", "gm"), ";
    ")  ||  ""
}
}
t.MixPaintV2_IO = I;
class w extends i.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._faceGroupId = "",
        this._faceGroupBoundMap = {
        },
    this._dataVersion = 0,
    this._background = new p.Background,
    this._backgroundMaterial = null,
    this._faceEntity = null,
    this._faceId = null,
    this.signalPatternChanged = new v.Signal(this),
    this.signalWaterjetTileAdded = new v.Signal(this),
    this.signalWaterjetTileRemoved = new v.Signal(this),
    this.signalBuildComplete = new v.Signal(this),
    this._signalHook = new v.SignalHook(this)
}
destroy() {

    this._disposed  ||  (this._signalHook.dispose(), this._signalHook = void 0, super.destroy())
}
get background() {

    return this._background
}
set background(e) {

    this._background  ! ==   e  &&  (this.transact(), e instanceof p.Background ? this._background = e : (DEBUG  &&  x.Logger.console.log(!1, "set background without Background type"), this._background.setFromData(e)))
}
setBackgroundData(e) {

    const t = new p.Background;
    t.setFromData(e),
    this._background.isSameBackground(t)  ||  (this.background = t)
}
getBackgroundOuter() {

    return this._background ? this._background.getFirstPolygonOuter() : []
}
get backgroundMaterial() {

    return this._backgroundMaterial  ||  (this._backgroundMaterial = new HSCore.Material.MaterialData, (0, T.bindMaterialData)(this, "backgroundMaterial", this._backgroundMaterial)),
    this._backgroundMaterial
}
set backgroundMaterial(e) {

    this.transact(),
    this._backgroundMaterial  &&  (0, T.unbindMaterialData)(this, this._backgroundMaterial),
    this._backgroundMaterial = M.Util.getSafeMaterialData(e),
    this._backgroundMaterial  &&  (0, T.bindMaterialData)(this, "backgroundMaterial", this._backgroundMaterial)
}
get faceEntityId() {

    return this._faceEntityId
}
set faceEntityId(e) {

    this._faceEntityId = e
}
get faceEntity() {

    return this._faceEntity
}
set faceEntity(e) {

    x.Logger.console.assert(e, "face should not be null"),
    this._faceEntity  &&  e.id   == =  this._faceEntity.id  ||  (this.transact(), this._signalHook.unlistenAll(), this._faceEntity = e, this._faceEntity  &&  (this._signalHook.listen(this._faceEntity.signalContentAdded, this.onFaceAddContent), this._signalHook.listen(this._faceEntity.signalContentRemoved, this.onFaceRemoveContent), this._signalHook.listen(this._faceEntity.signalDirty, this.onFaceDirty)))
}
get faceId() {

    return this._faceId
}
set faceId(e) {

    this._faceId = e
}
get polygons() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.Polygon  &&  e.push(t)
    })),
e
}
set polygons(e) {

    const t = this.polygons;
    HSCore.Util.Object.isSameArray(e, t)  ||  (this.transact(), this.replaceChildren(t, e))
}
get faces() {

    return this.polygons
}
set faces(e) {

    this.polygons = e
}
get waterJetTiles() {

    return this.faceEntity  &&  this.faceEntity.contents ? Object.values(this.faceEntity.contents).filter((e => e instanceof g.WaterJetTile)) : []
}
set waterJetTiles(e) {

    x.Logger.console.assert(!1, "you cannot set waterjettiles into mixpaint directlly")
}
get dataVersion() {

    return this._dataVersion
}
onFaceAddContent(e) {

    e.data  &&  e.data.content instanceof g.WaterJetTile  &&  (this.signalWaterjetTileAdded.dispatch({

        content: e.data.content,
        mixpaint: this
    }), this.faceEntity.dirtyMaterial())
}
onFaceRemoveContent(e) {

    e.data  &&  e.data.content instanceof g.WaterJetTile  &&  (this.signalWaterjetTileRemoved.dispatch({

        content: e.data.content,
        mixpaint: this
    }), this.faceEntity.dirtyGeometry())
}
onFaceDirty(e) {

    e.data  &&  "material"  ! ==   e.data.type  &&  this.faceEntity instanceof HSCore.Model.Face  &&  this.faceEntity.forEachContent((e => {

        e  &&  e instanceof g.WaterJetTile  &&  e.dirtyGeometry()
    }))
}
findWaterJetTiles(e, t) {

    e.forEach((e => {

        this.faceEntity.contents[e]  &&  t.set(e, this.faceEntity.contents[e])
    }))
}
createWaterJetTiles(e, t, o) {

    return g.WaterJetTile.create_(o, e, t)
}
removeWaterJetTiles() {

    this.waterJetTiles.forEach((e => HSCore.Util.Content.removeWaterjetTile(e)))
}
removeWaterJetTile(e) {

    this.faceEntity.contents[e.id]  &&  this.faceEntity.removeContent(e.id)
}
getGrids() {

    const e = [],
    t = [],
    o = this.polygons;
    for (let e = 0, i = o.length; e < i; ++e) {

        const i = o[e],
        n = i.getAllChildRegions();
        t.push(...n),
        t.push(i)
    }
for (let o = 0, i = t.length; o < i; ++o) {

    const i = t[o].grid;
    i  &&  e.push(i)
}
return e
}
getGussetBlocks() {

    let e = [];
    const t = this.getGrids();
    for (let o = 0, i = t.length; o < i; ++o) {

        const i = t[o].gussetBlocks;
        e = e.concat(i)
    }
return e
}
hasGussetBlocks() {

    return -1  ! ==   this.getGrids().findIndex((e => e.hasGussetBlocks()))
}
updateGussetBlocks(e) {

    this._faceId  ! ==   e  &&  e  &&  (this._faceId = e),
    u.GussetGroup.dirtyGussetSurface(this)
}
getIO() {

    return I.instance()
}
isRoot() {

    return !0
}
dispatchBuildCompleteSignal(e) {

    const t = {

        copyFacePropsPairs: e
    };
this.signalBuildComplete.dispatch(t)
}
createBuilder() {

    return new n.MixpaintBuilder(this, this.backgroundMaterial)
}
_createPolygonByPaint(e, t) {

    const o = r.Polygon.createPolygon(e.path, []);
    o.setMaterial(e.material),
    o.setPavingOptionArgs(e.pavingOption);
    const i = e.pattern;
    return i  &&  (i instanceof c.Pattern ? o.setPattern(i) : t[i] ? o.setPattern(t[i]) : this.logger.assert(t[i], "pattern does not exist")),
    o
}
transform(e) {

    if (!this.polygons.length) return;
    const t = new Set,
    o = (e, o) => {

        t.has(e)  ||  (t.add(e), o())
    },
{

    xAxis: i,
    yAxis: n
} = (0, m.decomposeAxis)(e),
r = (0, m.getCrossValue)(i, n) < 0,
a = i.length(),
s = !(0, m.nearlyEquals)(i.dot(n), 0)  ||  !(0, m.nearlyEquals)(a, n.length());
this.polygons.forEach((t => {

    [t.outerLoop].concat(t.innerLoops).forEach((t => {

        t.curves.forEach((t => {

            if (t instanceof y.Line2d) {

                if (!t.from  ||  !t.to) return void x.Logger.console.assert(!1, "invalid curve!");
                o(t.from.id, (() => (0, m.transformPoint)(t.from, e))), o(t.to.id, (() => (0, m.transformPoint)(t.to, e)))
            } else if (t instanceof f.Circle2d) {

            if (s) return void x.Logger.console.assert(!1, "圆暂不支持变换成椭圆！！！");
            o(t.id, (() => {

                (0, m.transformPoint)(t.center, e), t.radius  *=  a
            }))
    } else if (t instanceof C.CircleArc2d) {

    if (!t.from  ||  !t.to) return void x.Logger.console.assert(!1, "invalid curve!");
    if (s) return void x.Logger.console.assert(!1, "圆弧暂不支持变换成椭圆弧！！！");
    o(t.from.id, (() => (0, m.transformPoint)(t.from, e))), o(t.to.id, (() => (0, m.transformPoint)(t.to, e))), o(t.id, (() => {

        (0, m.transformPoint)(t.center, e), t.radius  *=  a, r  &&  (t.clockwise = !t.clockwise)
    }))
}
})), r  &&  (t.curves = t.curves.reverse())
})), t.grid  &&  t.grid.forEachChild((t => {

t instanceof HSCore.Model.FreePatternBlock  &&  t.points.forEach((t => (0, m.transformPoint)(t, e)))
}))
})),
this._transformFaceGroupBoundMap(e),
this.background.transform(e),
this.updateGeometryChanged()
}
_transformFaceGroupBoundMap(e) {

    if (!this.faceGroupBoundMap) return;
    const t = Object.keys(this.faceGroupBoundMap);
    if (!t.length) return;
    const o = new Map,
    i = [];
    if (t.forEach((t => {

        if (void 0   == =  this.faceGroupBoundMap[t]) return;
        const {

            left: n,
            top: r,
            width: a,
            height: s
        } = this.faceGroupBoundMap[t], l = [new THREE.Vector2(n, r), new THREE.Vector2(n, r + s), new THREE.Vector2(n + a, r + s), new THREE.Vector2(n + a, r)].map((t => t.applyMatrix3(e)));
    i.xPushCollection(l), o.set(t, (0, m.getBounds)(l))
})), !i.length) return;
const [n,
    r] = (0, m.getBounds)(i);
o.forEach(((e, t) => {

    const [o, i, a, s] = e;
    this.faceGroupBoundMap[t] = {

        left: o - n,
        top: i - r,
        width: a,
        height: s
    }
}))
}
loadMigrationData(e, t) {

    if (this.backgroundMaterial = P.MaterialData.create(e.backgroundMaterial), !e.paints  ||  !e.paints.length) return;
    let o;
    if (e.background ? o = e.background : e.paints  &&  e.paints[0]  &&  e.paints[0].path  &&  (o = e.paints[0].path), o) {

        const e = new p.Background;
        e.setFromData(o),
        this.updateBackgroundPolygon(e)
    }
const i = [],
n = [];
if (e.boundaries  &&  e.boundaries.length  &&  !e.boundaries[0].wallPolygons[0].path)
for (let t = 0; t < e.boundaries.length; t++) {

    const o = e.boundaries[t],
    r = o.parent;
    - 1   == =  n.findIndex((e => e   == =  r)) ? o.parent  -=  i.length : o.parent = e.boundaries[t - 1].parent,
    n.push(r),
    o.wallPolygons[0].path  ||  (o.wallPolygons.forEach((e => {

        i.push(e)
    })), o.wallCorners.forEach((e => {

    i.push(e)
})))
}
let r = [];
for (let t = 0; t < e.paints.length; t++) {

    const o = e.paints[t];
    o.waistline  &&  Array.isArray(o.waistline.waistlinePolygons) ? r = r.concat(o.waistline.waistlinePolygons) : -1   == =  i.findIndex((e => e   == =  t))  &&  r.push(o)
}
r.forEach((e => {

    const o = HSCore.Util.Math.simplifyPolygon(e.path);
    o.close = !0;
    const i = this._migratePolygon(o, e.material, e.pavingOption);
    if (i  &&  (e.grid  &&  !e.pattern  &&  this._migrateGird(i, e), e.pattern)) {

        let o;
        if (e.pattern instanceof c.Pattern ? (o = e.pattern, i.setPattern(e.pattern)) : t[e.pattern] ? (o = t[e.pattern], i.setPattern(t[e.pattern])) : this.logger.assert(t[e.pattern], "pattern does not exist"), e.grid  &&  o) {

            const t = d.PatternGrid.create();
            i.addChild(t), i.grid = t, i.updateMixGrid();
            const o = [];
            e.grid.gridPolygons.forEach((e => {

                const t = h.PatternBlock.create(e.path);
                t.setOriginPoints(e.path), t.localId = e.localId, t.originalMaterial = e.originalMaterial  ||  e.material, t.setMaterial(e.material), t.key = e.key, t.pavingOption = e.pavingOption, o.push(t)
            })), t.addModifiedBlocks(o)
    }
}
})),
this.updateBackgroundFlag()
}
updateBackgroundFlag() {

    this.createBuilder().updateBackgroundFlag()
}
_migrateGird(e, t) {

    const o = [];
    for (const e of t.grid.gridPolygons) {

        const t = s.MixBlock.create(e.path, []),
        i = P.MaterialData.create(e.material);
        i.extMaterials  &&  delete i.extMaterials,
        t.setMaterial(i),
        t.setPavingOptionArgs(e.pavingOption),
        o.push(t)
    }
const i = t.grid.seamColor,
n = t.grid.seamWidth,
r = t.grid.tileSizeX,
a = t.grid.tileSizeY,
c = {

    type: HSCore.Model.GridTypeEnum.MixedPaint
},
d = P.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
h = HSCore.Material.Util.convertColorToNumber(t.grid.seamColor);
d.color = h,
d.colorMode = HSCore.Material.ColorModeEnum.color;
const u = l.MixGrid.create(e, o, r, a, i, n, d, c);
u.materials = _.cloneDeep(t.grid.materials),
e.grid = u
}
_migrateBoundary(e, t) {

    if (t.boundaries  &&  t.boundaries.length)
    for (const o of t.boundaries) {

        const i = e[o.parent];
        if (!i) continue;
        let n,
        r;
        if (o.wallPolygons[0].path) {

            const e = o.wallCorners[0],
            t = o.wallPolygons[0];
            e  &&  (r = P.MaterialData.create(e.material)),
            n = P.MaterialData.create(t.material)
        } else {

        if (o.wallCorners.length > 0) {

            const e = o.wallCorners[0];
            t.paints[e]  &&  (r = P.MaterialData.create(t.paints[e].material))
        }
    const e = o.wallPolygons[0];
    t.paints[e]  &&  (n = P.MaterialData.create(t.paints[e].material))
}
const s = a.Boundary.create(o.cornerType, o.boundaryType, o.width, n, r, o.seekId, o.isBoundaryBrick, void 0, void 0);
i.addBoundary(s),
i.grid,
i.isDefaultPavingPoint()  &&  (i.pavingOption.point.x  +=  s.width, i.pavingOption.point.y  +=  s.width)
}
}
isValidChild(e) {

    return !!super.isValidChild(e)  &&  (e instanceof r.Polygon  ||  e instanceof g.WaterJetTile  ||  (x.Logger.console.assert(!1, "invalid type of child."), !1))
}
getPatterns() {

    const e = {
    };
return this.polygons.forEach((t => {

    t.pattern  &&  (e[t.pattern.id] = t.pattern), t.grid  &&  t.grid.freePatterns  &&  Object.values(t.grid.freePatterns).forEach((t => {

        e[t.id] = t
    })), t.grid  &&  t.grid.children  &&  t.grid.forEachChild((t => {

    t instanceof h.PatternBlock  &&  t.pattern  &&  (e[t.pattern.id] = t.pattern)
})), t.boundaries  &&  t.boundaries.length > 0  &&  t.boundaries.forEach((t => {

t.wallPolygons.forEach((t => {

    t.pattern  &&  (e[t.pattern.id] = t.pattern)
})), t.wallCorners.forEach((t => {

t.pattern  &&  (e[t.pattern.id] = t.pattern)
}))
})), t.hasWaistline()  &&  t.getAllRegions().forEach((t => {

t.pattern  &&  (e[t.pattern.id] = t.pattern), t.grid  &&  t.grid.freePatterns  &&  Object.values(t.grid.freePatterns).forEach((t => {

    e[t.id] = t
})), t.grid  &&  t.grid.children  &&  t.grid.forEachChild((t => {

t instanceof h.PatternBlock  &&  t.pattern  &&  (e[t.pattern.id] = t.pattern)
}))
}))
})),
e
}
setOutline(e) {

    this.background = e,
    this.updateBackgroundFlag()
}
clear(e) {

    this.transact();
    const t = this.background.clone();
    this.polygons = [],
    this.background.clear(),
    this.updateBackgroundPolygon(t);
    for (const t of this.polygons) t.setMaterial(e)
}
isPointInBackground(e) {

    return !this.background  ||  b.isPointInPolygon(e, this.background, !0)
}
_removeOutsidePointCurves(e) {

    const t = E.Util.getPointsCurves(e);
    for (const e of t) {

        const t = e.middle;
        this.isPointInBackground(t)  &&  this.isPointInBackground(e.from)  &&  this.isPointInBackground(e.to)  ||  (e.from = void 0, e.to = void 0, e.remove())
    }
const o = [];
for (const t of e) t.getFirstParent()  ||  o.push(t);
for (const t of o) e.delete(t)
}
_migratePolygon(e, t, o) {

    if (t  &&  t.seamFillerSupported  &&  !(e => !(!e.seamMaterial  ||  !e.seamMaterial.hasOwnProperty("color")))(t)) {

        const e = P.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL),
        o = HSCore.Material.Util.convertColorToNumber(t.seamColor);
        e.color = o,
        e.colorMode = HSCore.Material.ColorModeEnum.color,
        t.seamMaterial = e
    }
const i = this.polygons.map((e => e.id));
this.addPaths([e], t);
const n = this.polygons.find((e => !i.includes(e.id)));
return n  &&  (n.pavingOption = new S.PavingOption(o)),
n
}
splitMixGridPolygon(e) {

    if (!e  ||  !e.grid) return;
    const t = e.grid.polygons;
    e.boundaries.length > 0  ||  this.removeChild(e);
    const o = {

        operation: HSCore.Util.Collision.ClipType.inter,
        subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
        clip_fillType: HSCore.Util.Collision.PolyFillType.positive
    },
i = E.Util.getDiscretePolygonClipFace(e),
n = e => {

    if (e.length < 3) return null;
    for (let n = 0; n < e.length; n++) {

        const r = (t = e[n % e.length], o = e[(n + 1) % e.length], i = e[(n + 2) % e.length], {

            x: (t.x + o.x + i.x) / 3,
            y: (t.y + o.y + i.y) / 3
        });
    if (b.isPointInPolygon(r, e)) return r
}
var t,
o,
i
},
r = [];
for (const e of t) {

    const t = E.Util.getMixBlockClipFace(e);
    if (i  &&  t) {

        const a = HSCore.Util.Collision.ClipFaces([t], [i], o);
        if (a)
        for (const t of a) t.outer.mixblock = e,
        t.outer.close = !0,
        t.outer.center = n(t.outer),
        r.push(t.outer)
    }
}
const a = this.polygons.map((e => e.id));
this.addPaths(r);
const s = this.polygons.filter((e => !a.includes(e.id)));
for (const e of s)
for (const t of r)
if (t.center  &&  e.isPointInside(t.center)) {

    e.material = t.mixblock.material,
    e.setPavingOptionArgs(t.mixblock.pavingOption);
    break
}
}
getExistingCirclesFromClipPoints(e) {

    let t = [];
    for (const e of this.polygons)
    for (const o of e.getAllCurves()) o instanceof f.Circle2d  &&  t.push(o);
    t = E.Util.removeDuplicateCircleCurves(t);
    const o = [];
    for (const i of t) {

        const t = i.toTHREECurve();
        let n = !0;
        for (const o of e) {

            const e = GeLib.VectorUtils.toTHREEVector3(o);
            if (b.isPointOnCurve(e, t)) {

                n = !1;
                break
            }
    } !0   == =  n  &&  o.push(i)
}
return o
}
mergeWithOtherMixPaintV2(e) {

    const t = new Set;
    for (const o of e.getAllCurves()) o.isBackground()  &&  t.add(o);
    const o = {
    };
this.traverse((e => {

    o[e.id] = e
})),
e.traverse((e => {

    o[e.id] = e
}));
const i = E.Util.getPolygonInfoMap(this),
n = E.Util.getPolygonInfoMap(e);
for (const [e, t] of n) i.set(e, t);
const r = E.Util.getDiscretePolygonInfoMap(this),
a = E.Util.getDiscretePolygonInfoMap(e);
for (const [e, t] of a) r.set(e, t);
const s = E.Util.getChildPoint2d(this),
l = E.Util.getChildPoint2d(e);
l.forEach((e => {

    s.add(e)
})),
E.Util.mergeSamePoints(l, s),
E.Util.splitCrossedCurves(t, E.Util.getPointsCurves(s), s),
E.Util.removeDuplicateCurves(E.Util.getPointsCurves(s)),
E.Util.tryMergeReduntPoints(s);
let c = this.getExistingCirclesFromClipPoints(s);
const d = e.getExistingCirclesFromClipPoints(s);
c = c.concat(d);
const h = E.Util.getPointsCurves(s),
u = [...c,
    ...h],
g = E.Util.updatePolygonsByNoCrossCurves(u, i, r, void 0);
this.polygons = g,
E.Util.clearOrphanedEntities(o),
this.updateGeometryChanged(),
this.updateBackgroundFlag(),
this.verify(),
e.polygons.forEach((t => {

    t.removeFromParent(e)
}))
}
addPaths(e, t) {

    t = t  ||  this.backgroundMaterial,
    new n.MixpaintBuilder(this, t).addPaths(e),
    this.updateGeometryChanged()
}
addCirclePath(e, t) {

    t = t  ||  this.backgroundMaterial,
    new n.MixpaintBuilder(this, t).addCirclePath(e),
    this.updateGeometryChanged()
}
addCurvesPath(e, t, o) {

    t = t  ||  this.backgroundMaterial,
    new n.MixpaintBuilder(this, t).addCurvePath(e),
    this.updateGeometryChanged()
}
updateMixpaintAfterChangePoints(e, t) {

    t = t  ||  this.backgroundMaterial;
    const o = new n.MixpaintBuilder(this, t),
    i = E.Util.getPointsCurves(e);
    o.updateAfterChanges(i, e),
    this.updateGeometryChanged()
}
updateMixpaintAfterChangePolygon(e, t) {

    t = t  ||  this.backgroundMaterial;
    const o = new n.MixpaintBuilder(this, t),
    i = e.getAllCurves(),
    r = e.getAllPoints();
    o.updateAfterChanges(i, r),
    this.updateGeometryChanged()
}
removeCurves(e, t, o) {

    const i = o  &&  o.defaultMaterial  ||  this.backgroundMaterial,
    r = new Set(e);
    for (const t of e)
    for (const e of E.Util.getCurvesWithSameWires(t)) r.add(e);
    new n.MixpaintBuilder(this, i).removeCurves(r, t),
    this.updateGeometryChanged()
}
isSameBackground(e) {

    if (!(e instanceof p.Background)) {

        const t = new p.Background;
        t.setFromData(e),
        e = t
    }
return this.background.isSameBackground(e)
}
updateBackgroundPolygon(e, t) {

    if (!(e instanceof p.Background)) {

        const t = new p.Background;
        t.setFromData(e),
        e = t
    }
if (this._background.isSameBackground(e)) return;
const o = new n.MixpaintBuilder(this, void 0).changeBackground(e, t);
(void 0  ! ==   t  &&  t.updateGeometry  ||  o  &&  (!t  ||  !1  ! ==   t.statusBarRefresh))  &&  this.updateGeometryChanged()
}
dirtyPreview() {

    this.updateBoundaries(),
    this.updateLayout()
}
updateGeometryChanged() {

    this.updateBoundaries(),
    this.updateMixGrid(),
    this.updateLayout()
}
onChildDirty(e, t) {

    "geometry"   == =  t.type  &&  this.dirtyGeometry(),
    super.onChildDirty(e, t),
    this._dataVersion++
}
onPatternChanged(e) {

    this.signalPatternChanged.dispatch({

        pattern: e,
        parent: this
    }),
this._dataVersion++
}
dirtyPattern() {

    const e = this.getPatterns();
    Object.values(e).forEach((e => e.setReady(!1)))
}
dirtyWaterJetTiles() {

    this.waterJetTiles.forEach((e => {

        e.dirtyGeometry()
    }))
}
updateBoundaries() {

    for (const e of this.polygons) e.updateBoundaries()
}
updateMixGrid() {

    for (const e of this.polygons) e.updateMixGrid()
}
updateLayout() {

    for (const e of this.polygons) e.updateLayout()
}
getAllCurves() {

    return Array.from(E.Util.getChildCurves(this))
}
getAllPoints() {

    return Array.from(E.Util.getChildPoint2d(this))
}
cleanup() {

    this.removeAllChildren()
}
getPaintData(e = !0) {

    return E.Util.getPaintData(this, e)
}
repair() {

    const e = [];
    this.forEachChild((t => {

        t instanceof HSCore.Model.Polygon  &&  (t.verify()  ||  e.push(t))
    })),
e.forEach((e => {

    this.removeChild(e, !0, !1)
}))
}
updateAfterChanges(e, t) {

    const o = this.backgroundMaterial;
    new n.MixpaintBuilder(this, o).updateAfterChanges(e, t),
    this.updateGeometryChanged()
}
clearFaceGroup() {

    this.faceGroupId = "",
    this.faceGroupBoundMap = {
    }
}
checkClonedResult(e) {

    if (this.polygons)
    for (const t of this.polygons) t.checkClonedResult(e)
}
set faceGroupId(e) {

    this._faceGroupId = e
}
get faceGroupId() {

    return this._faceGroupId
}
getFaceIds() {

    return this._faceGroupId  &&  this._faceGroupId.split(";
    ")  ||  []
}
set faceGroupBoundMap(e) {

    this._faceGroupBoundMap = e
}
get faceGroupBoundMap() {

    return this._faceGroupBoundMap
}
verify() {

    if (!this.background.verify()  ||  !this.polygons.length) {

        if (x.Logger.console.assert(!1, `${
            this.tag
        }: invalid data!`), !this.faceEntity) return !1;
    const e = HSCore.Paint.PaintsUtil.getBackgroundPaintPath(this.faceEntity);
    this.updateBackgroundPolygon(e)
}
return super.verify()
}
}
t.MixPaintV2 = w
}
