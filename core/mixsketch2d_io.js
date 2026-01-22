/**
 * Module: MixSketch2d_IO
 * Original ID: 69417
 * Exports: MixSketch2d, MixSketch2d_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MixSketch2d = t.MixSketch2d_IO = void 0;
const n = o(59145),
r = o(43297),
a = o(46583),
s = o(31530),
l = o(67342),
c = o(482),
d = o(89497),
h = o(96415),
u = o(24567),
g = o(23005),
p = o(16728),
f = o(47195),
m = o(97842),
y = o(9318),
_ = o(89724),
C = o(20198),
S = o(85409),
P = o(88801),
E = o(97508),
M = o(41861);
class v extends u.Entity_IO {

    static instance() {

        return v._MixSketch2d_IO_instance  ||  (v._MixSketch2d_IO_instance = new v),
        v._MixSketch2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, !1, i),
r = n[0];
return r.c = [],
e.guideLines  &&  e.guideLines.length  &&  (r.guideLines = e.guideLines.map((e => e.dump()))),
r.mixPave = C.ServiceManager.getMixPaveService().dumpMixPave(e.mixPave),
i  &&  i.productsMap  &&  C.ServiceManager.getMixPaveService().refs(e.mixPave).forEach((e => {

    e.includes(C.PaveMetaPrefix)  ||  !i.shallowSaveMeta ? i.productsMap.set(e, HSCatalog.MetaManager.instance().getBuildingProductMeta(e)) : i.productsMap.set(e, {

        id: e,
        seekId: e
    })
})),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = C.ServiceManager.getMixPaveService().loadMixPave(t.mixPave);
if (HSCore.Util.Version.isEarlierThan(o.version, "0.50")  &&  C.ServiceManager.getMixPaveService().fixUnclosedRegions(i), e.mixPave = i, e.refreshGuideLines(t.guideLines, o), HSCore.Util.Version.isEarlierThan(o.version, "0.29")) {

    const i = f.MaterialData.loadFromDumpById(t.backgroundMaterial, o);
    if (i.seekId) {

        if (!HSCore.Util.Entity.isValidSeekId(i.seekId)) {

            const e = HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(i);
            i.seekId = e.seekId
        }
} else i.seekId = HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT.seekId;
e.backgroundMaterial = i
}
}
}
t.MixSketch2d_IO = v;
class b extends a.Sketch2d {

    clearSketch() {

        this.removeAllFaces(!1),
        this.idMap = new Map,
        this.background = new d.Background
    }
getRegionIdBySketchId(e) {

    return this.idMap.get(e)
}
getSketchIdByRegionId(e) {

    let t;
    return this.idMap.forEach(((o, i) => {

        t  ||  o  ! ==   e  ||  (t = i)
    })),
t
}
constructor(e = "", t) {

    super(e, t),
    this._host = new P.MixHost,
    this.idMap = new Map,
    this.regions = [],
    this.independentRegions = [];
    const o = C.ServiceManager.getMixPaveService();
    this._mixPave = o.createMixPave(),
    o.setBackgroundMaterial(this._mixPave, HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT)
}
getIO() {

    return v.instance()
}
get mixPave() {

    return this._mixPave
}
set mixPave(e) {

    this._mixPave = e
}
set host(e) {

    this._host = e
}
get backgroundMaterial() {

    return f.MaterialData.fromMaterialObj(this._mixPave.backgroundMaterial)
}
set backgroundMaterial(e) {

    const t = y.Util.getSafeMaterialData(e);
    C.ServiceManager.getMixPaveService().setBackgroundMaterial(this._mixPave, t.toMaterialObj())
}
refreshSketchByMixPave(e, t = !1) {

    this._mixPave = e,
    E.ToSketchConvertor.fromMixPaveToSketch(this._mixPave, this, t)
}
refreshBackgroundByMixPave(e, t = !1) {

    this._mixPave = e,
    (new E.ToSketchConvertor).fromRegionsToBackground(e.regions, this.background)
}
refreshGuideLines(e, t) {

    e  &&  e.length  &&  e.forEach((e => {

        if (3  ! ==   e.length) return;
        HSCore.Model.Point2d.loadFromDump(e[1], t), HSCore.Model.Point2d.loadFromDump(e[2], t);
        const o = HSCore.Model.GuideLine2d.loadFromDump(e[0], t);
        this.addChild(o)
    }))
}
clone() {

    const e = S.Util.getClonedDumpData(this),
    t = new b;
    t.load(e.dumps[0], e.context),
    t._host = this._host.clone();
    const o = new Map;
    t.faces = this.faces.map((e => e.clone())),
    this.faces.forEach(((e, i) => {

        o.set(e.id, t.faces[i].id)
    })),
t._mixPave = C.ServiceManager.getMixPaveService().cloneMixPave(this._mixPave);
const i = new Map;
return this._mixPave.regions.forEach(((e, n) => {

    const r = this.getSketchIdByRegionId(C.ServiceManager.getMixPaveService().getRegionId(e)),
    a = o.get(r);
    t._mixPave.regions.length > n  &&  a  &&  i.set(a, C.ServiceManager.getMixPaveService().getRegionId(t._mixPave.regions[n]))
})),
t.idMap = i,
t
}
createBuilder() {

    return new s.MixpaintBuilder(this)
}
setBackgroundData(e, t, o) {

    let i;
    e instanceof d.Background ? i = e.clone() : (i = new d.Background, i.setFromData(e)),
    this._background.isSameBackground(i)  ||  (o ? new s.MixpaintBuilder(this).changeBackground(i) : this.background = i)
}
updateBackgroundFlag() {

    this.createBuilder().updateBackgroundFlag()
}
isPointInBackground(e) {

    return !this.background  ||  n.isPointInPolygon(e, this.background, !0)
}
getExistingCirclesFromClipPoints(e) {

    let t = [];
    for (const e of this.faces)
    for (const o of e.getAllCurves()) o instanceof h.Circle2d  &&  t.push(o);
    t = l.Util.removeDuplicateCircleCurves(t);
    const o = [];
    for (const i of t) {

        const t = i.toTHREECurve();
        let r = !0;
        for (const o of e) {

            const e = GeLib.VectorUtils.toTHREEVector3(o);
            if (n.isPointOnCurve(e, t)) {

                r = !1;
                break
            }
    } !0   == =  r  &&  o.push(i)
}
return o
}
mergeWithOtherSketch2d(e) {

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
const i = S.Util.getFaceInfoMap(this),
n = S.Util.getFaceInfoMap(e);
for (const [e, t] of n) i.set(e, t);
const r = l.Util.getChildPoint2d(this),
a = l.Util.getChildPoint2d(e);
a.forEach((e => {

    r.add(e)
})),
l.Util.mergeSamePoints(a, r),
l.Util.splitCrossedCurves(t, l.Util.getPointsCurves(r), r),
l.Util.removeDuplicateCurves(l.Util.getPointsCurves(r)),
l.Util.tryMergeReduntPoints(r);
let s = this.getExistingCirclesFromClipPoints(r);
const c = e.getExistingCirclesFromClipPoints(r);
s = s.concat(c);
const d = l.Util.getPointsCurves(r),
h = [...s,
    ...d],
u = l.Util.updatePolygonsByNoCrossCurves(h, i, i, void 0);
this.faces = u,
l.Util.clearOrphanedEntities(o),
this.updateBackgroundFlag(),
this.verify(),
e.faces.forEach((t => {

    t.removeFromParent(e)
}))
}
addPaths(e, t) {

    super.addPaths(e, t),
    this.updateGeometryChanged()
}
addCirclePath(e, t) {

    super.addCirclePath(e, t),
    this.updateGeometryChanged()
}
addCurvesPath(e, t) {

    super.addCurvesPath(e, t),
    this.updateGeometryChanged()
}
updateMixpaintAfterChangePoints(e) {

    const t = new s.MixpaintBuilder(this),
    o = l.Util.getPointsCurves(e);
    t.updateAfterChanges(o, e),
    this.updateGeometryChanged()
}
updateMixpaintAfterChangePolygon(e) {

    const t = new s.MixpaintBuilder(this),
    o = e.getAllCurves(),
    i = e.getAllPoints();
    t.updateAfterChanges(o, i),
    this.updateGeometryChanged()
}
removeCurves(e, t) {

    const o = new Set(e);
    for (const t of e)
    for (const e of l.Util.getCurvesWithSameWires(t)) o.add(e);
    new s.MixpaintBuilder(this).removeCurves(o, t),
    this.updateGeometryChanged()
}
isSameBackground(e) {

    if (!(e instanceof d.Background)) {

        const t = new d.Background;
        t.setFromData(e),
        e = t
    }
return this.background.isSameBackground(e)
}
updateBackgroundPolygon(e, t) {

    let o;
    e instanceof d.Background ? o = e.clone() : (o = new d.Background, o.setFromData(e));
    const i = new s.MixpaintBuilder(this).changeBackground(o, t);
    (void 0  ! ==   t  &&  t.updateGeometry  ||  i  &&  (!t  ||  !1  ! ==   t.statusBarRefresh))  &&  this.updateGeometryChanged(this._mixPave.backgroundMaterial)
}
updateAfterChanges(e, t) {

    new s.MixpaintBuilder(this).updateAfterChanges(e, t),
    this.updateGeometryChanged()
}
createBackground(e) {

    let t;
    if (e.backgroundMaterial  &&  (this.backgroundMaterial = e.backgroundMaterial), e.background ? t = e.background : e.paints  &&  e.paints[0]  &&  e.paints[0].path  &&  (t = e.paints[0].path), t) {

        const e = new d.Background;
        return e.setFromData(t),
        this.updateBackgroundPolygon(e),
        !0
    }
return !1
}
getGeomPolygons(e) {

    return {

        outer: e.outerLoop ? e.outerLoop.getDiscretePoints() : [],
        holes: e.innerLoops ? e.innerLoops.map((e => e.getDiscretePoints())) : []
    }
}
updateGeometryChanged(e) {

    if (0   == =  this.faces.length) return;
    if (!this._mixPave) return void M.Logger.console.warn("undefined mixPave");
    const t = new Map,
    o = e  ||  f.MaterialData.create(this._host.defaultMaterial).toMaterialObj();
    this.faces.forEach((e => {

        const i = _.DataModelConvertor.convertPathFromWires(e.outerLoop, e.innerLoops),
        n = e.isBackground() ? this._mixPave.backgroundMaterial : o,
        r = e.id;
        t.set(r, {

            path: i,
            material: n
        })
}));
const {

    regions: i,
    idMap: n
} = C.ServiceManager.getMixPaveService().getUpdateRegions(this._mixPave, this.idMap, t);
this.idMap = n,
this.regions = i
}
dirtyGeometry() {

    super.dirtyGeometry(),
    this.updateGeometryChanged()
}
getFace2dById(e) {

    return this.faces.find((t => t.id   == =  e))
}
createPolygon(e, t) {

    const o = new c.Face2d,
    i = [],
    n = [],
    a = e.map((e => g.Point2d.create(e.x, e.y)));
    for (let e = 0; e < a.length - 1; e++) {

        const t = r.Line2d.create(a[e], a[e + 1]);
        n.push(t)
    }
let s = r.Line2d.create(a[a.length - 1], a[0]);
n.push(s);
const l = p.Wire.create(n);
t = t  ||  [];
for (const e of t) {

    const t = [],
    o = e.map((e => HSCore.Model.Point2d.create(e.x, e.y)));
    for (let e = 0; e < o.length - 1; e++) s = r.Line2d.create(o[o.length - 1], o[0]),
    t.push(s);
    r.Line2d.create(o[o.length - 1], o[0]),
    t.push(s),
    i.push(p.Wire.create(t))
}
return o.outerLoop = l,
o.innerLoops = i  ||  [],
o
}
getAllCurves() {

    return Array.from(l.Util.getChildCurves(this))
}
getAllPoints() {

    return Array.from(l.Util.getChildPoint2d(this))
}
}
i([(0, m.EntityField)()], b.prototype, "idMap", void 0),
i([(0, m.EntityField)({

        get() {

            return this._mixPave ? this._mixPave.regions : []
        },
    partialSet(e) {

        this._mixPave  &&  (this._mixPave.regions = e)
    },
postSet(e, t) {

    this._mixPave  &&  this._mixPave.dirtyGeometry()
}
})], b.prototype, "regions", void 0),
i([(0, m.EntityField)({

        get() {

            return this._mixPave ? this._mixPave.independentRegions : []
        },
    partialSet(e) {

        this._mixPave  &&  (this._mixPave.independentRegions = e)
    }
})], b.prototype, "independentRegions", void 0),
t.MixSketch2d = b,
u.Entity.registerClass(HSConstants.ModelClass.MixSketch2d, b)
}
