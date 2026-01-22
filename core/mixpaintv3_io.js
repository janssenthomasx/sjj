/**
 * Module: MixPaintV3_IO
 * Original ID: 99692
 * Exports: MixPaintV3, MixPaintV3_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintV3 = t.MixPaintV3_IO = void 0;
const i = o(24567),
n = o(67342),
r = o(69417),
a = o(46368),
s = o(7513),
l = o(88801),
c = o(89724),
d = o(20198),
h = o(55256),
u = o(97508),
g = o(41861);
class p extends i.Entity_IO {

    static instance() {

        return p._MixPaintV3_IO_instance  ||  (p._MixPaintV3_IO_instance = new p),
        p._MixPaintV3_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.host = e.host.dump(),
r.faceGroup = e.faceGroup.dump(),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
t.host  &&  e.host.load(t.host, o),
t.faceGroup  &&  e.faceGroup.load(t.faceGroup, o)
}
}
t.MixPaintV3_IO = p;
class f extends i.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._host = new l.MixHost,
        this._faceGroup = new s.FaceGroup,
        this._dataVersion = 0,
        this._sketch2d = void 0
    }
destroy() {

    this._disposed  ||  super.destroy()
}
getIO() {

    return p.instance()
}
isRoot() {

    return !0
}
copyFrom(e) {

    this._host.copyFrom(e._host),
    this._faceGroup.copyFrom(e._faceGroup);
    const t = e.sketch2d.clone();
    this.addChild(t)
}
get host() {

    return this._host
}
get faceEntity() {

    return this._host.faceEntity
}
set faceEntity(e) {

    this._host.faceEntity = e
}
get faceId() {

    return this._host.faceId
}
set faceId(e) {

    this._host.faceId = e
}
get dataVersion() {

    return this._dataVersion
}
get backgroundMaterial() {

    return this.sketch2d.backgroundMaterial
}
set backgroundMaterial(e) {

    this.sketch2d.backgroundMaterial = e
}
get sketch2d() {

    if (this._sketch2d) return this._sketch2d;
    const e = new r.MixSketch2d;
    return this.addChild(e),
    e
}
get mixPave() {

    return this.sketch2d.mixPave
}
set mixPave(e) {

    this.sketch2d.mixPave = e
}
get polygons() {

    return []
}
get faceGroup() {

    return this._faceGroup
}
set faceGroupId(e) {

    this._faceGroup.faceGroupId = e
}
get faceGroupId() {

    return this._faceGroup.faceGroupId
}
getFaceIds() {

    return this._faceGroup.getFaceIds()
}
set faceGroupBoundMap(e) {

    this._faceGroup.faceGroupBoundMap = e
}
get faceGroupBoundMap() {

    return this._faceGroup.faceGroupBoundMap
}
clearFaceGroup() {

    this._faceGroup.clear()
}
transform(e) {

    this.sketch2d.transform(e),
    d.ServiceManager.getMixPaveService().transform(this.mixPave, c.DataModelConvertor.convertMatrix(e)),
    this._faceGroup.transformBoundMap(e)
}
mergeBackgroundWithOtherMixPaves(e) {

    u.ToSketchConvertor.mergeBackgroundWithOtherMixPaves(this.mixPave, e, this.sketch2d.background)
}
updateBackgroundPolygon(e, t) {

    const {

        regions: o,
        independentRegions: i
    } = (new d.MixPaveUpdateBkgApi).getUpdateRegions(this.mixPave, [e], t);
this.sketch2d.independentRegions = i,
this.sketch2d.regions = o
}
setBackgroundData(e, t) {

    var o;
    if (null   == =  (o = e.outer)  ||  void 0   == =  o ? void 0 : o.every((e => e instanceof h.Curve2d))) {

        const o = u.ToSketchConvertor.fromPathToBackground(e);
        this.sketch2d.setBackgroundData(o, !1, t)
    } else this.sketch2d.setBackgroundData(e, !1, t)
}
getBackgroundPath() {

    const e = this.mixPave.regions.map((e => e.path));
    if (1   == =  e.length) return e[0];
    if (e.length > 1) {

        const t = d.ServiceManager.getClipperService().clip(e, [], d.ClipMode.Union);
        if (1   == =  t.length) return t[0]
    }
}
getBackgroundOuter() {

    return this.sketch2d.getBackgroundOuter()
}
clear(e) {

    var t;
    const o = this.getBackgroundPath(),
    i = [];
    if (o) {

        const n = null  ! ==   (t = null  ==  e ? void 0 : e.seekId)  &&  void 0  ! ==   t ? t : this.mixPave.backgroundMaterial.seekId,
        r = (new d.PatternApi).createDefaultPattern(n),
        a = (new d.RegionApi).createRegion(o, r);
        i.push(a)
    }
this.sketch2d.independentRegions = [],
this.sketch2d.regions = i
}
isValidChild(e) {

    return !!super.isValidChild(e)  &&  (e instanceof r.MixSketch2d  ||  (g.Logger.console.assert(!1, "invalid type of child."), !1))
}
onChildAdded(e) {

    super.onChildAdded(e),
    e instanceof r.MixSketch2d  &&  (this._sketch2d = e, this._sketch2d.host = this._host)
}
onChildRemoved(e, t = !0) {

    super.onChildRemoved(e, t),
    e instanceof r.MixSketch2d  &&  (this._sketch2d = void 0)
}
onChildDirty(e, t) {

    "geometry"   == =  t.type  &&  this.dirtyGeometry(),
    super.onChildDirty(e, t),
    this._dataVersion++
}
getPaintData(e = !0) {

    const t = this.backgroundMaterial,
    o = e ? n.Util.getMaterialDataForFGI : n.Util.getMaterialData,
    i = {

        backgroundMaterial: void 0,
        paints: [],
        boundaries: [],
        background: void 0
    };
i.backgroundMaterial = o(this.backgroundMaterial);
const r = this.getBackgroundOuter();
i.background = r  ||  [];
const s = r ? _.cloneDeep(r) : [];
return i.paints.push({

    id: void 0,
    path: s,
    innerPath: s,
    pavingOption: a.PavingOption.create(),
    holes: [],
    material: o(t),
    grid: void 0,
    pattern: void 0,
    leftTop: {

        x: 0,
        y: 0
    }
}),
i
}
loadMigrationData(e, t) {

    this.sketch2d.createBackground(e)
}
get waterJetTiles() {

    return []
}
}
t.MixPaintV3 = f
}
