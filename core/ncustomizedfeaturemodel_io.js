/**
 * Module: NCustomizedFeatureModel_IO
 * Original ID: 52881
 * Exports: NCustomizedFeatureModel, NCustomizedFeatureModel_IO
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
    },
n = this  &&  this.__awaiter  ||  function (e, t, o, i) {

    return new (o  ||  (o = Promise))((function (n, r) {

        function a(e) {

            try {

                l(i.next(e))
            } catch (e) {

            r(e)
        }
}

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.NCustomizedFeatureModel = t.NCustomizedFeatureModel_IO = void 0;
const r = o(55256),
a = o(20551),
s = o(62786),
l = o(39078),
c = o(86998),
d = o(8013),
h = o(98307),
u = o(39989),
g = o(52614),
p = o(84333),
f = o(30522),
m = o(24567),
y = o(55995),
C = o(73592),
S = o(97842),
P = o(82625),
E = o(31192),
M = o(20198),
v = o(33167),
b = o(14269),
T = o(24422),
x = o(41861);
class I extends a.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0];
    r.draggable = e.draggable,
    r.facematerialmap = new Map;
    for (const [a, s] of e.facematerialmap) r.facematerialmap.set(a, {

        id: s.material.id,
        name: s.name,
        sketchComId: s.sketchComId,
        tag: s.tag
    }),
n = n.concat(s.material.dump(t, o, i));
r.defaultmaterialmap = new Map;
for (const [t, o] of e.defaultmaterialmap) HSCore.Material.MaterialData.dumpMaterialData(o.material, i),
r.defaultmaterialmap.set(t, {

    id: o.material.id,
    name: o.name,
    sketchComId: o.sketchComId,
    tag: o.tag
});
return t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

if (super.load(e, t, o), void 0  ! ==   t.draggable  &&  (e.draggable = t.draggable), t.facematerialmap) {

    for (const [i, n] of t.facematerialmap) {

        const t = m.Entity.loadFromDumpById(n.id, o);
        t  &&  e.facematerialmap.set(i, {

            material: t,
            tag: n.tag,
            sketchComId: n.sketchComId,
            name: n.name
        })
}
Array.from(e.facematerialmap.keys()).forEach((t => e._addFaceMaterialListener(t)))
}
if (t.defaultmaterialmap)
for (const [i, n] of t.defaultmaterialmap) {

    const t = HSCore.Material.MaterialData.loadFromDumpById(n.id, o);
    x.Logger.console.assert(t, `failed to load MaterialData for key ${
        i
    }.`),
t  &&  e.defaultmaterialmap.set(i, {

    material: t,
    name: n.name,
    tag: n.tag,
    sketchComId: n.sketchComId
})
}
}
}
t.NCustomizedFeatureModel_IO = I;
class w extends a.Content {

    constructor(e = "", t) {

        super(e, t),
        this.defaultmaterialmap = new Map,
        this.facematerialmap = new Map,
        this._breps = [],
        this.draggable = !1,
        this.topOffset = 0,
        this._graphicsData = void 0,
        this._graphicsDataPromise = void 0,
        this.topProjection = void 0,
        this.bottomProjection = void 0,
        this.frontProjection = void 0,
        this.lightSlotTopProjection = [],
        this.lightSlotBottomProjection = [],
        this.lightSlotFrontProjection = [],
        this.signalBrepChanged = new y.Signal(this)
    }
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o),
    this.metadata = e,
    this.metadata.contentType  &&  this.metadata.contentType.getTypeString  &&  this.metadata.contentType.getTypeString().includes("unknown")  &&  (this.metadata.contentType = new HSCatalog.ContentType(`${
        HSCatalog.ContentTypeEnum.CustomizedContent
    }/${
    HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel
}`)),
void 0  ! ==   e.draggable  &&  (this.draggable = e.draggable),
o  ||  this.refreshFaceMaterial()
}
get breps() {

    return this._breps
}
set breps(e) {

    this._breps = e,
    this.clearProjections(),
    this.dirtyGeometry(),
    this.signalBrepChanged.dispatch()
}
assignTo(e) {

    if (HSCore.Util.Content.isCeiling(this)  &&  !(e  &&  e instanceof b.Ceiling)) {

        const t = this.getUniqueParent(),
        o = HSCore.Util.Content.getCeilingContentIn(this, t);
        o  &&  (e = o)
    }
super.assignTo(e)
}
flipSelf() {

    super.flipSelf(),
    this._flipModel()
}
_flipModel() {

    this._createNewMetadataForWebDocumentChange();
    const e = r.Matrix4.makeScale(new r.Vector3, {

        x: -1,
        y: 1,
        z: 1
    });
this.breps.forEach((t => t.transform(e))),
this.dirtyGeometry(),
this._graphicsData = void 0,
this._graphicsDataPromise = void 0,
this.signalBrepChanged.dispatch(),
this.dirtyChildModels(!0)
}
onFieldChanged(e, t, o) {

    if ("z"  ! ==   e  ||  HSCore.Util.Math.nearlyEquals(t, o)) "topView"   == =  e  ||  "modelTexture"   == =  e ? assert.error("should not change the '" + e + "' in the instance of " + this.Class, "HSCore.Verify.Error") : "flip"   == =  e ? t  ! ==   o  &&  this._flipModel() : "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  ||  this.dirtyGussetSurface();
    else {

        this.clearProjections();
        const e = this.getHost();
        e instanceof HSCore.Model.Ceiling  &&  HSCore.Util.Room.autoFitCornicesInRoom(e)
    }
"metadata"  ! ==   e  &&  "defaultmaterialmap"  ! ==   e  &&  "facematerialmap"  ! ==   e  &&  this.dirtyChildModels(!1),
super.onFieldChanged(e, t, o)
}
findRelatedMoldings(e) {

    return C.SweeperConnectHelper.getInstance().findRelatedMoldings(e, this.breps, this.getMoldingEntities())
}
findRelatedLightSlots(e) {

    return C.SweeperConnectHelper.getInstance().findRelatedLightSlots(e, this.breps, this.getLightSlotEntities())
}
findRelatedLightBands(e) {

    return C.SweeperConnectHelper.getInstance().findRelatedLightBands(e, this.breps, this.getLightBandEntities())
}
dirtyGussetSurface(e = void 0) {

    if (e) {

        const t = this.facematerialmap.get(e);
        t  &&  t.material.dirtyGussetSurface()
    } else this.facematerialmap.forEach((e => {

    e  &&  e.material.dirtyGussetSurface()
}))
}
dirty(e, t = {
}) {

this._disposed ? x.Logger.console.assert(!1, `${
    this.tag
} is already disposed!`) : ((e = e  ||  {

type: f.EntityEventType.Display
}).options = t, this.signalDirty.dispatch(e), this.onDirty(e))
}
get faceIds() {

    const e = this.getGraphicsData();
    return e  &&  e.faces  &&  e.faces.size ? Array.from(e.faces.keys()) : []
}
get faceMaterials() {

    const e = new Map;
    return this.facematerialmap.forEach((t => {

        e.set(t.tag, t.material)
    })),
e
}
resortCurves(e) {

    if (e.length < 2) return e;
    const t = [];
    t.push(e[0].clone());
    for (let o = 1; o < e.length; o++) {

        let o;
        const i = t[t.length - 1];
        for (let t = 0; t < e.length; t++)(e[t] instanceof r.Line2d  &&  i.getEndPt().equals(e[t].getStartPt())  &&  !i.getStartPt().equals(e[t].getEndPt())  ||  e[t] instanceof r.Arc2d  &&  i.getEndPt().equals(e[t].getStartPt()))  &&  (o = e[t].clone());
        if (void 0   == =  o)
        for (let t = 0; t < e.length; t++)(e[t] instanceof r.Line2d  &&  i.getEndPt().equals(e[t].getEndPt())  &&  !i.getStartPt().equals(e[t].getStartPt())  ||  e[t] instanceof r.Arc2d  &&  i.getEndPt().equals(e[t].getEndPt()))  &&  (o = e[t].clone().reverse());
        void 0   == =  o  &&  x.Logger.console.assert(!1, "maybe should not be undefined"),
        t.push(o)
    }
return t
}
judgeClockWise(e) {

    const t = e.map((e => e.getStartPt().clone())).sort(((e, t) => t.x - e.x));
    let o,
    i;
    for (const n of e) n.getStartPt().equals(t[0])  &&  (i = n.clone()),
    n.getEndPt().equals(t[0])  &&  (o = n.clone());
    o  &&  i  ||  x.Logger.console.assert(!1, "undefined endpline and startpline!");
    const n = new r.Vector2(o.getEndPt().clone().subtract(o.getStartPt().clone())),
    a = new r.Vector2(i.getEndPt().clone().subtract(i.getStartPt().clone()));
    return !(n.cross(a) > 0)
}
getGraphicsData(e) {

    return this._graphicsData  ||  (this._graphicsData = this._loadGraphicsData(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStep), !0, e)),
    this._graphicsData
}
getGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        if (this._graphicsData) return this._graphicsData;
        this._graphicsDataPromise  ||  (this._graphicsDataPromise = this._loadGraphicsDataAsync(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStep)));
        const e = this._graphicsDataPromise,
        t = yield e;
        return this._graphicsDataPromise   == =  e  &&  (this._graphicsData = t, this._graphicsDataPromise = void 0), this._graphicsData ? this._graphicsData : t
    }))
}
getHighResolutionGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        return this._loadGraphicsDataAsync(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs)  &&  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStep), !0)
    }))
}
getTopProjectionAsync(e, t) {

    return n(this, void 0, void 0, (function* () {

        return this.getTopProjection(e, t)
    }))
}
getBrepsForTopProjection() {

    return this.breps
}
getTopProjectOption() {

    return {

        entityTag: this.tag
    }
}
getTopProjection(e, t) {

    const o = void 0   == =  e  ||  e;
    if (t  &&  t.useCacheProjection  &&  this.topProjection) return o  &&  this._updateProjectionMaterialData(this.topProjection),
    this.topProjection;
    const i = [];
    if (this.topProjection) {

        const e = this.topProjection.filter((e => !e.isLightSlot));
        e.unioned = this.topProjection.unioned,
        e.surfaceArea = this.topProjection.surfaceArea,
        e.contours = this.topProjection.contours,
        this.topProjection = e
    } else {

    const e = this.getTopProjectionPlane(),
    t = c.ProjectionHelper.getInstance().export2DProjection(this.getBrepsForTopProjection(), e, this.getTopProjectOption());
    i.push(...t.projections),
    i.unioned = t.unioned,
    t  &&  (i.surfaceArea = c.ProjectionHelper.getInstance().getSurffaceArea(this.getBrepsForTopProjection(), [e]), i.contours = c.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
    this.topProjection = i
}
this.updateProjectionTypesFlag(this.topProjection),
o  &&  this._updateProjectionMaterialData(this.topProjection);
const n = this.getLightSlotEntities();
for (const e of n) {

    const t = e.getTopProjection();
    for (const e of t) this.topProjection.push(e)
}
return this.topProjection
}
getBottomProjection(e) {

    const t = void 0   == =  e  ||  e,
    o = [];
    if (this.bottomProjection) {

        const e = this.bottomProjection.filter((e => !e.isLightSlot));
        e.unioned = this.bottomProjection.unioned,
        e.surfaceArea = this.bottomProjection.surfaceArea,
        e.contours = this.bottomProjection.contours,
        this.bottomProjection = e
    } else {

    const e = this.getBottomProjectionPlane(),
    t = c.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

        entityTag: this.tag
    });
o.push(...t.projections),
o.unioned = t.unioned,
t  &&  (o.surfaceArea = c.ProjectionHelper.getInstance().getSurffaceArea(this.breps, [e]), o.contours = c.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
this.bottomProjection = o
}
this.updateProjectionTypesFlag(this.bottomProjection),
t  &&  this._updateProjectionMaterialData(this.bottomProjection);
const i = this.getLightSlotEntities();
for (const e of i) {

    const t = e.getBottomProjection();
    for (const e of t) this.bottomProjection.push(e)
}
return this.bottomProjection
}
getFrontProjection(e) {

    const t = void 0   == =  e  ||  e,
    o = [];
    if (this.frontProjection) {

        const e = this.frontProjection.filter((e => !e.isLightSlot));
        e.unioned = this.frontProjection.unioned,
        e.surfaceArea = this.frontProjection.surfaceArea,
        e.contours = this.frontProjection.contours,
        this.frontProjection = e
    } else {

    const e = this.getFrontProjectionPlane(),
    t = c.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

        entityTag: this.tag
    });
o.push(...t.projections),
o.unioned = t.unioned,
t  &&  (o.surfaceArea = c.ProjectionHelper.getInstance().getSurffaceArea(this.breps, [e]), o.contours = c.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
this.frontProjection = o
}
if (this.updateProjectionTypesFlag(this.frontProjection), t  &&  this._updateProjectionMaterialData(this.frontProjection), this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return this.clipFrontProjection(this.frontProjection);
const i = this.getLightSlotEntities();
for (const e of i) {

    const t = e.getFrontProjection();
    for (const e of t) this.frontProjection.push(e)
}
return this.frontProjection
}
updateProjectionTypesFlag(e) {

    for (let t = 0; t < e.length; t++) e[t].isLightBand = !1,
    e[t].isLightSlot = !1,
    e[t].isMolding = !1
}
getFacePaths(e, t) {

    return (t = t  ||  this._getFaceGraphicData(e))  &&  t.facePaths ? t.facePaths : []
}
refreshBoundInternalAsync() {

    return this.getTopProjectionAsync().then((e => {

        const t = e.contours;
        if (t  &&  t.length > 0) {

            const e = t[0],
            o = this.boundInternal;
            o.reset();
            const i = new THREE.Vector2,
            n = new THREE.Vector2(this.x, this.y),
            r = THREE.Math.degToRad(this.rotation  ||  0);
            this.outline = e.map((e => {

                const t = new THREE.Vector2(e.x, e.y);
                return t.rotateAround(i, r), t.add(n), o.appendPoint(t), t
            }))
    }
}))
}
refreshBoundInternal() {

    const e = this.getTopProjection(),
    t = e  &&  e.contours;
    if (t  &&  t.length > 0) {

        const e = t[0],
        o = this.boundInternal;
        o.reset();
        const i = new THREE.Vector2,
        n = new THREE.Vector2(this.x, this.y),
        r = THREE.Math.degToRad(this.rotation  ||  0);
        this.outline = e.map((e => {

            const t = new THREE.Vector2(e.x, e.y);
            return t.rotateAround(i, r), t.add(n), o.appendPoint(t), t
        }))
} else this.outline = []
}
getTopProjectionPlane() {

    return r.Plane.makePlaneByPointNormal(new r.Vector3(0, 0, 0), r.Vector3.Z(), new r.Vector3(1, 0, 0))
}
getBottomProjectionPlane() {

    const e = this.getParentRoom(),
    t = e ? HSCore.Util.Layer.getLayerHeight(e) - this.z : this.ZSize;
    return r.Plane.makePlaneByPointNormal(new r.Vector3(0, 0, t), new r.Vector3(0, 0, -1), new r.Vector3(1, 0, 0))
}
getFrontProjectionPlane() {

    const e = .5 * this.YSize;
    return r.Plane.makePlaneByPointNormal(new r.Vector3(0, e, 0), new r.Vector3(0, 1, 0), new r.Vector3(-1, 0, 0))
}
_updateProjectionMaterialData(e) {

    if (!e) return;
    const t = this.getGraphicsData().faces;
    e.forEach((e => {

        e.paths.forEach((function (e) {

            const o = e.graphicsPath,
            i = t.get(o);
            i  &&  i.customData  &&  i.customData.fpMaterialData  &&  (e.materialData = i.customData.fpMaterialData)
        }))
}))
}
getPathsCoplanarWithFace(e) {

    const t = e.getOuterLoopPolygon();
    if (!t) return [];
    const o = HSCore.Util.Layer.getEntityLayer(e);
    if (!e.parent  ||  !o) return [];
    const i = o.height;
    if (e instanceof HSCore.Model.Ceiling)
    for (let e = 0; e < t.length; e++) t[e].z  +=  i;
    let n = GeLib.VectorUtils.toTHREEVector3(t[0]);
    const a = GeLib.VectorUtils.toTHREEVector3(t[1]),
    s = new THREE.Line3(n, a),
    l = t.find((e => !GeLib.LineUtils.isPointOnLine(new THREE.Vector3(e.x, e.y, e.z), s)));
    if (!l) return [];
    let c = GeLib.VectorUtils.toTHREEVector3(l);
    HSCore.Util.Math.isClockwise(t)  ! ==   HSCore.Util.Math.isClockwise([n, a, c, n])  &&  ([n, c] = [c, n]);
    const d = (new THREE.Plane).setFromCoplanarPoints(n, a, c),
    h = new r.Vector3(d.normal.x, d.normal.y, d.normal.z).multiply(-d.constant);
    let u = new r.Plane((new r.Vector3).translate(h), d.normal);
    if (e instanceof HSCore.Model.Floor) {

        const t = HSCore.Util.Floor.getFaceLayer(e);
        if (t) {

            const e = HSCore.Util.Layer.getAltitude(t);
            u = new r.Plane({

                x: u.getOrigin().x,
                y: u.getOrigin().y,
                z: e
            }, d.normal)
    }
}
const g = this.getLocalToWorldMatrix(),
p = (new r.Matrix4).fromArray(g.toArray());
return this.getPathsOnPlane(u, p, .051)
}
getPathsOnPlane(e, t, o) {

    const i = [],
    n = this.breps.map((e => e.clone().transform(t)));
    return 0   == =  n.length  ||  n.forEach((t => {

        t.getFaces().forEach((t => {

            t.getSurface().isPlane()  &&  e.getNorm().isParallel(t.getSurface().getNorm(), o)  &&  e.containsPoint(t.getSurface().getOrigin(), o)  &&  t.getWires().forEach((e => {

                const t = [];
                e.toPath().forEach(((o, i) => {

                    const n = o.discrete();
                    i  ! ==   e.getCoedge3ds().length - 1  &&  n.pop(), t.push(...n)
                })), i.push(t)
        }))
}))
})),
[i]
}
getLocalToWorldTransform(e) {

    const t = this.rotation / 180 * Math.PI,
    o = new THREE.Quaternion;
    o.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -t);
    const i = new THREE.Vector3(this.x, this.y, this.z);
    i.multiplyScalar(e);
    const n = new THREE.Vector3(e, e, e),
    r = new THREE.Matrix4;
    return r.compose(i, o, n),
    r
}
_loadGraphicsDataAsync(e, t, o = !1) {

    return n(this, void 0, void 0, (function* () {

        return this._loadGraphicsData(e, t, o)
    }))
}
_loadGraphicsData(e, t = !0, o = !0, i = !1) {

    const n = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
if (0   == =  this.breps.length) return n;
const r = this.getGraphicsOption(e, t, i);
if (this._breps.forEach((e => {

    const t = h.ModelGraphicsHelper.getInstance().getGraphicsData(e, r);
    for (const [e, o] of t.faces) n.faces.set(e, o);
    for (const [e, o] of t.edges) n.edges.set(e, o)
})), this.combineMaterialGraphics(n), o)
for (const e of Object.values(this.children))
if (e instanceof u.NCustomizedModelMolding) {

    const t = e.getGraphicsData();
    for (const [e, o] of t.faces) n.faces.set(e, o)
}
return n
}
getGraphicsOption(e, t = !0, o = !1) {

    return {

        isCeiling: this.contentType  &&  this.contentType.getTypeString().includes("ceiling"),
        entityTag: this.tag,
        getEdge: e,
        useHighResolution: t,
        useDynamicResolution: o,
        isLightSlot: !1,
        isLightband: !1,
        isMolding: !1,
        sketchModelType: "GROUPFACE",
        documentId: this.tag
    }
}
getLightBandData() {

    const e = Object.values(this.children).filter((e => e instanceof g.NCustomizedModelLightBand));
    if (!e) return [];
    const t = [];
    return e.forEach((e => {

        const o = e.getBrep();
        if (o) {

            const i = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this),
            n = new THREE.Vector3,
            a = new THREE.Quaternion,
            s = new THREE.Vector3;
            i.decompose(n, a, s);
            const l = new THREE.Euler;
            l.setFromQuaternion(a);
            const c = o.clone().transform(r.Matrix4.makeRotateX(-r.CONST.PI_2)),
            d = e.lightBandId,
            h = E.OBJConverter.getInstance().brep2obj(c),
            u = e.getGraphicsData();
            t.push({

                docId: d,
                x: n.x,
                y: n.z,
                z: -n.y,
                rotation: THREE.Math.degToRad(l.z / Math.PI * 180),
                XScale: s.x,
                YScale: s.z,
                ZScale: s.y,
                obj: h,
                graphicsData: u
            })
    }
})),
t
}
getLightBandTopProjection() {

    const e = [],
    t = this.getLightBandEntities();
    for (const o of t) e.push(o.getTopProjection());
    return e
}
getLightBandBottomProjection() {

    const e = [],
    t = this.getLightBandEntities();
    for (const o of t) {

        const t = o.getBottomProjection();
        t.contours = o.getBottomProjectionContours(),
        e.push(t)
    }
return e
}
getLightBandFrontProjection() {

    const e = [],
    t = this.getLightBandEntities();
    for (const o of t) e.push(o.getFrontProjection());
    return e
}
getLightSlotTopProjection() {

    if (0   == =  this.lightSlotTopProjection.length) {

        const e = this.getLightSlotEntities();
        for (const t of e) this.lightSlotTopProjection.push(t.getTopProjection())
    }
return this.lightSlotTopProjection
}
getLightSlotBottomProjection() {

    if (0   == =  this.lightSlotBottomProjection.length) {

        const e = this.getLightSlotEntities();
        for (const t of e) this.lightSlotBottomProjection.push(t.getBottomProjection())
    }
return this.lightSlotBottomProjection
}
getLightSlotFrontProjection() {

    if (0   == =  this.lightSlotBottomProjection.length) {

        const e = this.getLightSlotEntities();
        for (const t of e) this.lightSlotFrontProjection.push(t.getFrontProjection())
    }
return this.lightSlotFrontProjection
}
getMoldingsByRef(e) {

    return Object.values(this.children).filter((t => {

        var o;
        return t instanceof u.NCustomizedModelMolding  &&  (null   == =  (o = t.parameters)  ||  void 0   == =  o ? void 0 : o.relyerId)   == =  e
    }))
}
getLightBandsByRef(e) {

    return Object.values(this.children).filter((t => {

        var o;
        return t instanceof g.NCustomizedModelLightBand  &&  (null   == =  (o = t.parameters)  ||  void 0   == =  o ? void 0 : o.relyerId)   == =  e
    }))
}
deleteLightBandsById(e) {

    this.removeChild(e)
}
moveAttachedContents(e, t) {

    const o = this[e] - t;
    if (HSCore.Util.Math.isZero(o)) return;
    const i = HSCore.Doc.getDocManager().activeDocument,
    n = i.scene.activeLayer ? i.scene.activeLayer.height : i.global_wall_height3d;
    this.forEachContent((t => {

        const i = t[e];
        i instanceof HSCore.State.State ? i.value  +=  o : t[e]  +=  o, t.contentType  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  "z"   == =  e  &&  t[e]  >=  n  &&  (t[e] = n - .001), t.dirtyPosition()
    }))
}
dirtyChildModels(e = !1) {

    Object.values(this.children).forEach((t => {

        (t instanceof u.NCustomizedModelMolding  ||  t instanceof p.NCustomizedModelLightSlot  ||  t instanceof g.NCustomizedModelLightBand)  &&  (e ? t.dirtyGeometry() : t.dirty())
    }))
}
getLightSlotEntities() {

    return Object.values(this.children).filter((e => e instanceof p.NCustomizedModelLightSlot))
}
getChildrenByClass(e) {

    return Object.values(this.children).filter((t => t instanceof e))
}
getMoldingEntityById(e) {

    const t = this.getChildrenByClass(u.NCustomizedModelMolding).filter((t => t.id   == =  e));
    return t.length > 0 ? t[0] : void 0
}
getMoldingEntities() {

    const e = [];
    return Object.values(this.children).filter((t => {

        t instanceof u.NCustomizedModelMolding  &&  e.push(t)
    })),
e
}
getMoldingsInfo() {

    const e = this.getMoldingEntities(),
    t = [];
    return e  &&  e.forEach((e => {

        if (!e.parameters) return;
        const o = this.getTopProjectionPlane(),
        i = this.getFrontProjectionPlane(),
        n = e.getMoldingInfo(o, i);
        n  &&  t.push(n)
    })),
t
}
removeMoldingEntity(e) {

    e  &&  this.getMoldingEntityById(e.id)  &&  (this.removeChild(e), this.clearProjections())
}
getLightBandEntities() {

    return Object.values(this.children).filter((e => e instanceof g.NCustomizedModelLightBand))
}
_getFaceGraphicData(e) {

    const t = this.getGraphicsData().faces;
    if (t)
    for (const [o, i] of t)
    if (o   == =  e) return i
}
getFaceProjectionPlane(e, t) {

    if (e.includes("/")) {

        if ((t = t  ||  this._getFaceGraphicData(e))  &&  t.surface.isPlane()  &&  t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0]) {

            const e = t.surface.getOrigin(),
            o = new THREE.Plane,
            i = t.surface.getCoord(),
            n = i.getDz(),
            r = i.getDx();
            return o.setFromNormalAndCoplanarPoint(new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(e.x, e.y, e.z)),
            o.xRay = new THREE.Vector3(r.x, r.y, r.z),
            o
        }
} else x.Logger.console.assert("dotMesh"   == =  e, "please input meshKey for getFaceProjection")
}
getFaceProjectionMathPlane(e, t) {

    if (e.includes("/")) {

        if ((t = t  ||  this._getFaceGraphicData(e))  &&  t.surface.isPlane()) return t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0] ? t.surface : void 0
    } else x.Logger.console.assert(!1, "please input meshKey for getFaceProjection")
}
getFacePlaneProject(e, t) {

    const o = this.getFaceProjectionMathPlane(e, t);
    if (!o) return;
    const i = c.ProjectionHelper.getInstance().export2DProjection(this.breps, o, {

        entityTag: this.tag
    });
let n = 1e4,
a = 1e4,
s = -1e4,
d = -1e4;
const h = l.MaterialUtil.isRCP(this, e);
i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (h  &&  (e.x = -e.x, e.y = -e.y), n > e.x  &&  (n = e.x), s < e.x  &&  (s = e.x), a > e.y  &&  (a = e.y), d < e.y  &&  (d = e.y), e)))))
    }))
}));
const u = new r.Vector2({

    x: (s + n) / 2,
    y: (d + a) / 2
});
return i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (e.x  -=  u.x, e.y  -=  u.y, e)))))
    }))
})),
i.unioned = i.unioned.map((e => e.map((e => e.map((e => (e.x  -=  u.x, e.y  -=  u.y, e))))))),
i
}
isContentInRoom(e) {

    if (this.host  &&  this.host instanceof P.Face  &&  this.host.roomInfos) return this.host.roomInfos.some((t => t.floors.includes(e)));
    if (HSCore.Util.Layer.getEntityLayer(this)  ! ==   HSCore.Util.Layer.getEntityLayer(e)) return !1;
    const t = e.getOuterLoopPolygon();
    if (!t  ||  !t.length) return x.Logger.console.assert(!1, "invalid room!"),
    !1;
    const o = new r.Loop(t);
    o.isAnticlockwise()  ||  o.reverse();
    const i = this.getTopProjection(void 0, {

        useCacheProjection: !0
    }),
n = i.contours;
if (!i.length  ||  !n) return !1;
const a = this.getLocalToWorldMatrix().toArray(),
s = (new r.Matrix3).fromArray([a[0], a[1], 0, a[4], a[5], 0, a[12], a[13], 1]),
l = new r.Loop(n[0]).transform(s),
c = r.MathAlg.PositionJudge.loopToLoop(o, l);
return c   == =  r.MathAlg.LoopLoopPositonType.CONTAIN  ||  c   == =  r.MathAlg.LoopLoopPositonType.EQUAL
}
addDefaultMaterial(e, t) {

    this.setDefaultMaterialDataInternal(e, t)
}
addFaceMaterial(e, t) {

    this.setFaceMaterialInternal(e, t)
}
get contentType() {

    return this.metadata ? this.metadata.contentType  ||  x.Logger.console.assert(!1, `${
        this.tag
    }: undefined contentType!`) : x.Logger.console.assert(!1, `${
    this.tag
}: undefined metadata!`),
this.metadata  &&  this.metadata.contentType  ||  new HSCatalog.ContentType("")
}
set contentType(e) {

    this._createNewMetadata(),
    this.metadata.contentType = e
}
dirtyGeometry(e) {

    this.clearProjections(),
    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    super.dirtyGeometry(e),
    this.signalBrepChanged.dispatch()
}
clearProjections() {

    this.topProjection = void 0,
    this.bottomProjection = void 0,
    this.frontProjection = void 0,
    this.lightSlotTopProjection = [],
    this.lightSlotBottomProjection = [],
    this.lightSlotFrontProjection = []
}
dirtyMaterial(e) {

    super.dirtyMaterial(e),
    e  &&  e.keepData  ||  (this._graphicsData = void 0, this._graphicsDataPromise = void 0)
}
_getChildLightSlotEntity(e) {

    return this.getLightSlotEntities().find((t => t.faceIds.includes(e)))
}
getEntityByMeshName(e) {

    return this._getChildLightSlotEntity(e)  ||  (this.faceIds.includes(e) ? this : void 0)
}
getContinousFaceByLightSlot(e, t) {

    var o;
    const i = [],
    n = this.getLightSlotEntities().find((t => t.id   == =  e));
    if (!n) return i;
    const r = n.getFaceByTag(t);
    if (!r) return i;
    const a = [],
    s = n.path;
    if (0   == =  s.length) return i;
    for (const e of s) ((null   == =  (o = e.getEdge())  ||  void 0   == =  o ? void 0 : o.getFaces())  ||  []).forEach((e => {

        a.some((t => t.tag   == =  e.tag))  ||  a.push(e)
    }));
if (0   == =  a.length) return i;
for (const e of a) e.getSurface().isPlane()  &&  this.judgeParallelAndAdjacent(e, r)  &&  i.push(this.getMeshKeyByFaceTag(e.tag));
return i
}
getLightSlotContinousFaceBySketch(e) {

    const t = [];
    if (0   == =  e.length) return t;
    const o = this.getLightSlotEntities();
    if (0   == =  o.length) return t;
    const i = e => o.filter((t => t.path.some((t => {

        var o, i;
        return null   == =  (i = null   == =  (o = t.getEdge())  ||  void 0   == =  o ? void 0 : o.getFaces())  ||  void 0   == =  i ? void 0 : i.some((t => t.tag   == =  e))
    }))));
for (const o of e) {

    const e = this.getFaceByTag(o);
    if (!e) continue;
    const n = i(o);
    if (0  ! ==   n.length)
    for (const o of n) {

        const i = o.getBrep();
        if (!i) continue;
        const n = i.getFaces();
        for (const i of n) this.judgeParallelAndAdjacent(e, i)  &&  t.push({

            lightSlot: o,
            faceMeshKey: o.getMeshKeyByFaceTag(i.tag)
        })
}
}
return t
}
judgeParallelAndAdjacent(e, t) {

    const o = e.getSurface(),
    i = t.getSurface();
    if (!o.isPlane()  ||  !i.isPlane()) return !1;
    if (!e.getSurface().isParellel(t.getSurface())) return !1;
    if (r.MathAlg.CalculateDistance.pointToSurface(o.getOrigin(), i) > 1e-6) return !1;
    const n = e.getSurface(),
    a = new r.Loop(t.getWires()[0].getCoedge3ds().map((e => n.getCurve2d(e.getCurve())))),
    s = new r.Loop(e.getWires()[0].getCoedge3ds().map((e => n.getCurve2d(e.getCurve()))));
    return r.MathAlg.PositionJudge.loopToLoop(s, a, void 0, !0)  ! ==   r.MathAlg.LoopLoopPositonType.OUT
}
getLightSlotMeshKeysSameLineConnectedWithMesh(e, t) {

    const o = t.faceIds,
    i = this.getFaceByTag(this.getFaceTagByMeshKey(e));
    return o.filter((e => {

        const o = t.getFaceByTag(this.getFaceTagByMeshKey(e));
        return !(!o  ||  !i)  &&  this.judgeParallelAndAdjacent(o, i)
    }))
}
getMeshKeyByFaceTag(e) {

    let t = e;
    e.split(">").length > 2  &&  (t = e.slice(0, e.lastIndexOf(">")));
    const o = this.getFaceByTag(t);
    return o ? this.tag + "/" + o.getShell().tag + "/" + o.tag : (x.Logger.console.assert(!1, "get face failed!"), "")
}
getFaceTagByMeshKey(e) {

    return e.slice(e.lastIndexOf("/") + 1)
}
dirtyFaceMaterials() {

    const e = Array.from(this.facematerialmap.keys()).map((e => this.getMeshKeyByFaceTag(e)));
    this.dirtyFaceMaterial(e)
}
dirtyFaceMaterial(e, t = !0) {

    0   == =  e.length  &&  (e = Array.from(this.facematerialmap.keys()).map((e => this.getMeshKeyByFaceTag(e))));
    const o = e  &&  e.slice();
    this.dirtyMaterial({

        faceTags: o,
        keepData: t
    }),
this.signalMaterialChanged.dispatch({

    faceIds: o
})
}
isFaceSupportPaintMaterial(e) {

    const t = this.getFaceByTag(e);
    return !!t  &&  !!t.getSurface().isPlane()
}
isFaceSupportPaintMaterialByMeshKey(e) {

    if (!e.includes("/")) return x.Logger.console.assert(!1, "wrong meshkey format!"),
    !1;
    const t = this.getFaceTagByMeshKey(e);
    return this.isFaceSupportPaintMaterial(t)
}
_createNewMetadata() {

    const e = this.metadata.clone ? this.metadata.clone() : _.cloneDeep(this.metadata);
    e.id = HSCore.Util.String.randomGUID(),
    void 0  ! ==   e.seekId  &&  (e.seekId = e.id),
    this.metadata = e
}
_createNewMetadataForWebDocumentChange() {

    this._createNewMetadata(),
    this.metadata.customizedProductUrl  &&  (this.metadata.customizedProductUrl = void 0)
}
_combineMaterialDataSingleGraphicsFace(e, t) {

    let o;
    if (e.smoothFaceKeys) e.smoothFaceKeys.forEach((e => {

        const t = this.defaultmaterialmap.get(e);
        t  &&  (o = t)
    }));
else {

    t  ||  (t = this.getFaceTagByMeshKey(e.meshKey));
    const i = this.defaultmaterialmap.get(t);
    i  &&  (o = i)
}
o  &&  o.material  &&  (e.customData.fpMaterialData = o.material.toJson())
}
combineMaterialGraphics(e) {

    for (const t of e.faces.values()) this._combineMaterialDataSingleGraphicsFace(t);
    for (const t of e.edges.values()) {

        let e;
        if (t.smoothFaceKeys) t.smoothFaceKeys.forEach((t => {

            const o = this.defaultmaterialmap.get(t);
            o  &&  (e = o)
        }));
    else {

        const o = this.getFaceTagByMeshKey(t.meshKey),
        i = this.defaultmaterialmap.get(o);
        i  &&  (e = i)
    }
e  &&  e.material  &&  (t.customData.fpMaterialData = e.material.toJson())
}
}
clipFrontProjection(e) {

    if (!this.isClipped) return e;
    e = JSON.parse(JSON.stringify(e));
    const {

        obstacles: t,
        wallInfo: o
    } = HSCore.Doc.getDocManager().geometryManager.getContentClipper(this).getClipInfo(this)  ||  {
},
i = d.GeometryUtil.getContentBaseWallScope(this, o),
n = d.GeometryUtil.getContentBaseObstacleLoops(this, t, o),
r = [];
return e.forEach((e => {

    const t = [];
    e.paths.forEach((e => {

        let o = e.paths.map((e => e.map((e => ({

            x: e.X,
            y: e.Y
        })))));
    i  &&  (o = HSCore.Util.Collision.ClipPolygon(o, [i], {

        operation: HSCore.Util.Collision.ClipType.inter
    })), n  &&  n.length > 0  &&  o.length > 0  &&  (o = HSCore.Util.Collision.ClipPolygon(o, n, {

    operation: HSCore.Util.Collision.ClipType.diff
})), o.length > 0  &&  (e.paths = function (e) {

return e.map((e => e.map((e => new c.BigXY(e.x, e.y)))))
}(o), t.push(e))
})), t.length > 0  &&  (e.paths = t, r.push(e))
})),
r
}
setDefaultMaterialDataInternal(e, t) {

    const o = new Map(this.defaultmaterialmap),
    i = {

        material: t.material,
        name: t.name,
        sketchComId: t.sketchComId,
        tag: t.tag
    };
o.set(e, i),
this.defaultmaterialmap = o
}
setFaceMaterialInternal(e, t) {

    const o = new Map(this.facematerialmap),
    i = {

        material: t.material,
        name: t.name,
        sketchComId: t.sketchComId,
        tag: t.tag
    };
o.set(e, i),
this.facematerialmap = o
}
refreshFaceMaterial(e, t = {
}) {

var o;
const i = [],
n = this.breps.reduce(((e, t) => e.concat(t.getFaces().map((e => e.tag)))), []);
Array.from(this.facematerialmap.keys()).forEach((e => {

    n.includes(e)  ||  (this._removeFaceMaterialListener(e), this.facematerialmap.delete(e), i.push(e))
}));
const r = e  ||  n;
for (const [e, n] of this.facematerialmap) {

    if (!r.includes(e)) continue;
    const a = n.material;
    if (1   == =  (null   == =  (o = a.mixpaint)  ||  void 0   == =  o ? void 0 : o.mixPave.regions.length))
    if (a.mixpaint.faceGroupId) {

        const t = this.getMeshKeyByFaceTag(e);
        t  &&  (s.PaintsUtil.updateMixPaintMaterial(this, t, void 0), i.push(e))
    } else this.setFaceMaterialPolygon(a, e);
else {

    const o = this.getMeshKeyByFaceTag(e);
    o  &&  (s.PaintsUtil.updateEntityFacePaint(this, o, t), i.push(e))
}
}
const a = i.map((e => this.getMeshKeyByFaceTag(e)));
this.dirtyFaceMaterial(a)
}
_onFaceMaterialDirty(e) {

    const t = [];
    this.facematerialmap.forEach(((o, i) => {

        if (e.target   == =  o.material) {

            const e = this.getMeshKeyByFaceTag(i);
            e  &&  t.push(e)
        }
})),
t.length  &&  this.dirtyFaceMaterial(t)
}
hasFaceMaterial(e) {

    if (!e) return x.Logger.console.assert(!1, "please input meshKey"),
    !1;
    if (-1   == =  e.indexOf("/")) return x.Logger.console.assert("dotMesh"   == =  e, "meshKey is not valid"),
    !1;
    const t = this.getFaceTagByMeshKey(e);
    return this.facematerialmap.has(t)
}
hasFaceMaterialByFaceTag(e) {

    return this.facematerialmap.has(e)
}
_addFaceMaterialListener(e) {

    var t;
    const o = this.getFaceTagByMeshKey(e),
    i = null   == =  (t = this.facematerialmap.get(o))  ||  void 0   == =  t ? void 0 : t.material;
    i  &&  i.signalDirty.listen(this._onFaceMaterialDirty, this)
}
_removeFaceMaterialListener(e) {

    const t = this.getFaceTagByMeshKey(e),
    o = this.facematerialmap.get(t);
    o  &&  o.material  &&  o.material.signalDirty.unlisten(this._onFaceMaterialDirty, this)
}
setFaceMaterialDataByTag(e, t, o) {

    const i = this.facematerialmap.get(e);
    if (i) return i.material.set(t),
    i.sketchComId = o,
    void this.dirtyFaceMaterial([this.getMeshKeyByFaceTag(e)]);
    this.setMaterialData(e, t, o)
}
getFaceMaterial(e) {

    var t;
    if (!e  ||  -1   == =  e.indexOf("/")) return void x.Logger.console.assert(!1, "please input meshKey");
    const o = this.getFaceTagByMeshKey(e);
    return null   == =  (t = this.facematerialmap.get(o))  ||  void 0   == =  t ? void 0 : t.material
}
getFaceMaterialByFaceTag(e) {

    var t;
    return null   == =  (t = this.facematerialmap.get(e))  ||  void 0   == =  t ? void 0 : t.material
}
removeFaceMaterial(e) {

    const t = this.getFaceTagByMeshKey(e);
    this.hasFaceMaterialByFaceTag(t)  &&  (this._removeFaceMaterialListener(t), this.facematerialmap.delete(t), this.dirtyFaceMaterial([e]))
}
getFaceMaterialData(e) {

    var t;
    const o = null   == =  (t = this.facematerialmap.get(e))  ||  void 0   == =  t ? void 0 : t.material;
    return o ? o.getMaterialDataForFGI() : this.getNormalFaceMaterialData(e)
}
getMaterialData() {

    const e = new Map;
    return this.faceIds.forEach((t => {

        this.hasFaceMaterial(t)  ||  e.set(t, this.getNormalFaceMaterialData(t))
    })),
e
}
getNormalFaceMaterialData(e) {

    var t;
    if (this.hasFaceMaterial(e)) return void x.Logger.console.assert("dotMesh"   == =  e, "faceId with material cannot be used");
    const o = this.getFaceTagByMeshKey(e);
    let i = null   == =  (t = this.defaultmaterialmap.get(o))  ||  void 0   == =  t ? void 0 : t.material;
    return i  ||  (i = this.getFaceDefaultMaterialData(e), this.setDefaultMaterialDataInternal(o, {

        material: i,
        tag: o
    }), i)
}
getFaceDefaultMaterialData(e) {

    let t = (e => {

        if (e  &&  e.customData  &&  e.customData.fpMaterialData  &&  e.customData.fpMaterialData.seekId  ! ==   HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId) return HSCore.Material.MaterialData.create(e.customData.fpMaterialData)
    })(this._getFaceGraphicData(e));
return t  ||  (t = this.getDefaultMaterialData()),
t
}
getDefaultMaterialData() {

    return HSCore.Util.Content.isWainscot(this) ? HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT) : HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL)
}
createFaceMaterial(e) {

    return this.createDefaultFaceMaterialByMeshKey(e)
}
createDefaultFaceMaterial(e) {

    const t = this.defaultmaterialmap.get(e),
    o = t ? t.material : this.getDefaultMaterialData(),
    i = HSCore.Material.Material.create(o);
    return this.setFaceMaterialPolygon(i, e, i.seekId),
    i
}
createDefaultFaceMaterialByMeshKey(e) {

    if (-1   == =  e.indexOf("/")) return void x.Logger.console.assert("dotMesh"   == =  e, "meshKey is not invalid");
    const t = this.getFaceTagByMeshKey(e);
    return this.createDefaultFaceMaterial(t)
}
setFaceMaterial(e, t) {

    const o = this.getFaceTagByMeshKey(e);
    this.setFaceMaterialByTag(o, t)
}
setFaceMaterialByTag(e, t, o) {

    l.MaterialUtil.isMixPaintMaterial(t) ? (this._removeFaceMaterialListener(e), this.setFaceMaterialInternal(e, {

        material: t,
        tag: e,
        sketchComId: o
    }), t.dirtyGussetSurface(), this._addFaceMaterialListener(e), this.dirtyFaceMaterial([this.getMeshKeyByFaceTag(e)])) : x.Logger.console.warn("缺失mixpaint, 错误调用")
}
getFaceByTag(e) {

    let t;
    for (const o of this.breps) {

        const i = o.getFaceByTag(e);
        i  &&  (t = i)
    }
return t
}
getFaceByMeshKey(e) {

    const t = this.getFaceTagByMeshKey(e);
    return this.getFaceByTag(t)
}
getCoedgeByTag(e) {

    let t;
    for (const o of this.breps) {

        const i = o.getFaces();
        for (const o of i) {

            const i = o.getCoedge3ds().filter((t => t.tag   == =  e));
            0  ! ==   i.length  &&  (t = i[0])
        }
}
return t
}
getBackgroundPaintPath(e) {

    var t;
    const o = {

        outer: [],
        holes: []
    },
i = e.getWires(),
n = e.tag,
a = this.getMeshKeyByFaceTag(n),
s = null   == =  (t = this.getGraphicsData(!1).faces.get(a))  ||  void 0   == =  t ? void 0 : t.surface;
if (!s  ||  !s.isPlane()) return o;
const c = e => {

    const t = e.getEdge(),
    o = null  ==  t ? void 0 : t.discrete(r.DiscreteParameter.HIGH);
    return e.getSameDirWithEdge()  ||  null  ==  o  ||  o.reverse(),
    o ? o.map((e => s.getUVAt(e))) : []
},
d = e => {

    const t = [];
    if (e.length < 3) return t;
    for (let o = 1; o < e.length; o++) {

        const i = e[o - 1],
        n = e[o];
        if (i.distanceTo(n) < 1e-6) continue;
        const a = new r.Line2d(i, n);
        t.push(a)
    }
return e[0].equals(e[e.length - 1])  ||  t.push(new r.Line2d(e[e.length - 1], e[0])),
t
},
h = i[0].getCoedge3ds().map((e => c(e))).flat();
let u = d(h);
const g = [];
if (i.length > 1)
for (let e = 1; e < i.length; e++) {

    const t = i[e].getCoedge3ds().map((e => c(e))).flat();
    g.push(d(t))
}
if (l.MaterialUtil.isRCP(this, a)) {

    const e = new r.Box2(h).getCenter(),
    t = r.Matrix3.makeTranslate({

        x: -e.x,
        y: -e.y
    }),
o = r.Matrix3.makeMirror(r.Vector2.O(), new r.Vector2(0, 1));
u.forEach((e => e.transform(t).transform(o)));
for (const e of g) e.forEach((e => {

    e.transform(t).transform(o)
}))
}
const p = new r.Box2;
u.forEach((e => {

    p.expandByPoint(e.getStartPt()), p.expandByPoint(e.getEndPt())
}));
const f = r.Matrix3.makeTranslate({

    x: -p.min.x,
    y: -p.min.y
});
u.forEach((e => e.transform(f)));
for (const e of g) e.forEach((e => {

    e.transform(f)
}));
const m = new r.Loop(u);
m.isAnticlockwise()  ||  (m.reverse(), u = m.getAllCurves());
for (let e = 0; e < g.length; e++) {

    const t = new r.Loop(g[e]);
    t.isAnticlockwise()  &&  (t.reverse(), g[e] = t.getAllCurves())
}
return o.outer = u,
o.holes = g,
o
}
faceMixPaintMatrix(e) {

    const t = this.getFaceTagByMeshKey(e),
    o = this.getFaceByTag(t);
    if (!o) return new r.Matrix4;
    if (!o.getSurface().isPlane()) return new r.Matrix4;
    const i = o.getSurface(),
    n = new T.UVCoordHelper(new r.Coordinate3),
    a = (e => {

        const t = e.getWires(),
        o = [];
        for (const e of t) {

            const t = [],
            i = e.getCoedge3ds();
            for (const e of i) {

                const o = e.getCurve().discrete(r.DiscreteParameter.HIGH);
                for (let e = 0; e < o.length - 1; e++) t.push(o[e].toXYZ())
            }
        t.push(t[0]), o.push(t)
    }
return o
})(o)[0].map((e => new r.Vector3(e))),
s = i.getNorm(),
l = n.getReasonableXRay(s, a).normalize(),
c = s.clone().cross(l).normalize(),
d = new r.Coordinate3(i.getOrigin(), l, c),
h = new r.Plane(d),
u = h.getCoord().getLocalToWorldMatrix(),
g = a.map((e => h.getUVAt(e))).map((e => new r.Vector3({

    x: e.x,
    y: e.y,
    z: 0
}))),
p = new r.Box3(g).min,
f = r.Matrix4.makeTranslate({

    x: -p.x,
    y: -p.y,
    z: -p.z
}),
m = u.inverse();
return m ? f.multiply(m) : f
}
setFaceMaterialPolygon(e, t, o) {

    const i = this.getFaceByTag(t);
    if (!i) return !1;
    const n = this.getBackgroundPaintPath(i);
    if (n.outer.length < 3) return !1;
    if (l.MaterialUtil.isMixPaintMaterial(e)) e.mixpaint.updateBackgroundPolygon(n);
    else {

        const i = new v.MixPaint,
        r = i.mixPave;
        o = o  ||  r.backgroundMaterial.seekId,
        (new M.MixPaveApi).addRegion(r, n, void 0, o),
        i.faceEntity = this,
        i.faceId = this.getMeshKeyByFaceTag(t),
        e.mixpaint = i
    }
return !0
}
setMaterialData(e, t, o) {

    this.setDefaultMaterialDataInternal(e, {

        sketchComId: o,
        tag: e,
        material: t
    }),
this.dirtyFaceMaterial([this.getMeshKeyByFaceTag(e)])
}
getAllFaceMeshKeys() {

    if (0   == =  this.breps.length) return [];
    let e = [];
    for (const t of this.breps) e = e.concat(...t.getFaces().map((e => this.getMeshKeyByFaceTag(e.tag))));
    return e
}
getMaterialsArea() {

    const e = new Map,
    t = this.getGraphicsData().faces;
    return t ? (t.forEach(((t, o) => {

        if (this.isMoldingData(t)) return;
        let i;
        t.customData  &&  (i = t.customData.fpMaterialData), i  &&  e.set(o, {

            material: i,
            area: t.sketchModelData.area
        })
}), this), e) : e
}
isMoldingData(e) {

    return "MOLDING"   == =  e.sketchModelData.type
}
canAddContent(e) {

    return e instanceof a.Content
}
getIO() {

    return I.instance()
}
refreshAllMitres() {

    const e = this.parent;
    e  &&  Object.values(e.children).filter((e => e instanceof HSCore.Model.Mitre)).forEach((e => e.dirtyGeometry()))
}
}
i([(0, S.EntityField)({

        binaryEqual: (e, t) => !1
    })], w.prototype, "defaultmaterialmap", void 0),
i([(0, S.EntityField)({

        binaryEqual: (e, t) => !1
    })], w.prototype, "facematerialmap", void 0),
t.NCustomizedFeatureModel = w,
m.Entity.registerClass(HSConstants.ModelClass.NCustomizedFeatureModel, w)
}
