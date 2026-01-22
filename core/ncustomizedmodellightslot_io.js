/**
 * Module: NCustomizedModelLightSlot_IO
 * Original ID: 84333
 * Exports: NCustomizedModelLightSlot, NCustomizedModelLightSlot_IO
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
t.NCustomizedModelLightSlot = t.NCustomizedModelLightSlot_IO = void 0;
const r = o(24567),
a = o(55256),
s = o(81711),
l = o(55995),
c = o(98307),
d = o(71009),
h = o(64758),
u = o(97842),
g = o(30522),
p = o(52881),
f = o(52614),
m = o(39989),
y = o(45950),
C = o(86998),
S = o(73592),
P = o(62786),
E = o(39078),
M = o(20198),
v = o(62266),
b = o(24422),
T = o(62781),
x = o(41861);
class I extends r.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    let r = super.dump(e, void 0, o, i);
    const a = r[0];
    a.parameters = e.parameters,
    (null   == =  (n = e.parameters)  ||  void 0   == =  n ? void 0 : n.coord)  &&  (a.coord = e.parameters.coord.dump()),
    a.facematerialmap = new Map;
    for (const [n, s] of e.facematerialmap) a.facematerialmap.set(n, {

        id: s.material.id,
        name: s.name,
        sketchComId: s.sketchComId,
        tag: s.tag
    }),
r = r.concat(s.material.dump(t, o, i));
a.defaultmaterialmap = new Map;
for (const [t, o] of e.defaultmaterialmap) HSCore.Material.MaterialData.dumpMaterialData(o.material, i),
a.defaultmaterialmap.set(t, {

    id: o.material.id,
    name: o.name,
    sketchComId: o.sketchComId,
    tag: o.tag
});
return a.lightSlotId = e.lightSlotId,
a.hasSelfHostLightBand = void 0   == =  e.hasSelfHostLightBand  ||  e.hasSelfHostLightBand,
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

if (super.load(e, t, o), e.parameters = t.parameters, t.coord  &&  e.parameters  &&  (e.parameters.coord = (new a.Coordinate3).load(t.coord)), t.facematerialmap) {

    for (const [i, n] of t.facematerialmap) {

        const t = r.Entity.loadFromDumpById(n.id, o);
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
e.lightSlotId = t.lightSlotId,
e.hasSelfHostLightBand = void 0   == =  t.hasSelfHostLightBand  ||  t.hasSelfHostLightBand,
this._migrate(e)
}
_migrate(e) {

    e.lightSlotId.includes("parametricCeilingAddSlot-")  ||  e.parameters  &&  (e.lightSlotId.includes(e.parameters.relyerId)  ||  (e.lightSlotId  +=  "-" + e.parameters.relyerId))
}
}
t.NCustomizedModelLightSlot_IO = I;
class w extends r.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.signalMaterialChanged = new l.Signal(this),
        this.defaultmaterialmap = new Map,
        this.facematerialmap = new Map,
        this._initedLightBand = !1,
        this.lightSlotId = "manualAddSlot-" + this.id,
        this.topProjection = void 0,
        this.bottomProjection = void 0,
        this.frontProjection = void 0,
        this._graphicsData = void 0,
        this.hasSelfHostLightBand = !0,
        this.signalClipDirty = new l.Signal(this)
    }
get breps() {

    return this._brepcache ? [this._brepcache] : []
}
set previewMode(e) {

    this._previewMode = e
}
get previewMode() {

    return this._previewMode  ||  !1
}
set lightBandInitialized(e) {

    this._initedLightBand = e
}
get relyer() {

    if (this.parameters) return this.getRelyerById(this.parameters.relyerId)
}
get profileWidth() {

    return this.parameters ? this.parameters.aLength : 0
}
get profileHeight() {

    return this.parameters ? this.parameters.bLength : 0
}
dirty(e, t = {
}) {

this.updateExistence()  &&  ((null  ==  e ? void 0 : e.type)   == =  g.EntityEventType.Geometry  &&  (this._brepcache = void 0, this._graphicsData = void 0, this.topProjection = void 0, this.frontProjection = void 0, this.bottomProjection = void 0), (e = e  ||  {

    type: g.EntityEventType.Display
}).options = t, this.signalDirty.dispatch(e), this.onDirty(e))
}
init(e) {

    this.parameters = e
}
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
getFaceTagByMeshKey(e) {

    return e.slice(e.lastIndexOf("/") + 1)
}
getGraphicsData() {

    if (this._graphicsData) return this._graphicsData;
    let e = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
const t = this.getBrep();
if (!t) return e;
const o = {

    isCeiling: !1,
    entityTag: this.tag,
    getEdge: !0,
    useHighResolution: !0,
    useDynamicResolution: !1,
    isLightSlot: !0,
    isLightband: !1,
    isMolding: !1,
    sketchModelType: "LIGHTSLOT",
    documentId: this.lightSlotId
};
return e = c.ModelGraphicsHelper.getInstance().getGraphicsData(t, o),
this.combineMaterialGraphics(e),
this.getUniqueParent()  &&  this.getUniqueParent() instanceof HSCore.Model.NCPBackgroundWallBase  &&  HSConstants.Config.ClipBackgroundWallEnable ? this._graphicsData = T.GraphicsCutter.getInstance().clipSweepGeomByObstacles(e, this) : this._graphicsData = e,
this._graphicsData
}
getGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        return new Promise((e => {

            e(this.getGraphicsData())
        }))
}))
}
clone() {

    const e = new w;
    return e.copyFrom(this),
    e
}
copyFrom(e) {

    this.parameters = _.cloneDeep(e.parameters),
    this.facematerialmap = _.cloneDeep(e.facematerialmap),
    this.defaultmaterialmap = _.cloneDeep(e.defaultmaterialmap),
    super.copyFrom(e)
}
getTopProjection(e, t) {

    const o = void 0   == =  e  ||  e;
    if (t  &&  t.useCacheProjection  &&  this.topProjection) return o  &&  this._updateProjectionMaterialData(this.topProjection),
    this.topProjection;
    const i = [];
    if (!this.topProjection  ||  0   == =  this.topProjection.length) {

        const e = this.parent.getTopProjectionPlane(),
        t = C.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

            entityTag: this.tag
        });
    i.push(...t.projections),
    i.unioned = t.unioned,
    t  &&  (i.surfaceArea = C.ProjectionHelper.getInstance().getSurffaceArea(this.breps, [e]), i.contours = C.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
    this.topProjection = i
}
return this.updateProjectionTypesFlag(this.topProjection),
o  &&  this._updateProjectionMaterialData(this.topProjection),
this.topProjection
}
getBottomProjection(e) {

    const t = void 0   == =  e  ||  e,
    o = [];
    if (!this.bottomProjection  ||  0   == =  this.bottomProjection.length) {

        const e = this.parent.getBottomProjectionPlane(),
        t = C.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

            entityTag: this.tag
        });
    o.push(...t.projections),
    o.unioned = t.unioned,
    t  &&  (o.surfaceArea = C.ProjectionHelper.getInstance().getSurffaceArea(this.breps, [e]), o.contours = C.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
    this.bottomProjection = o
}
return this.updateProjectionTypesFlag(this.bottomProjection),
t  &&  this._updateProjectionMaterialData(this.bottomProjection),
this.bottomProjection
}
getFrontProjection(e) {

    const t = void 0   == =  e  ||  e,
    o = [];
    if (!this.frontProjection  ||  !this.topProjection  ||  0   == =  this.frontProjection.length) {

        const e = this.parent.getFrontProjectionPlane(),
        t = C.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

            entityTag: this.tag
        });
    o.push(...t.projections),
    o.unioned = t.unioned,
    t  &&  (o.surfaceArea = C.ProjectionHelper.getInstance().getSurffaceArea(this.breps, [e]), o.contours = C.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
    this.frontProjection = o
}
return this.updateProjectionTypesFlag(this.frontProjection),
t  &&  this._updateProjectionMaterialData(this.frontProjection),
this.frontProjection
}
updateProjectionTypesFlag(e) {

    for (let t = 0; t < e.length; t++) e[t].isLightBand = !1,
    e[t].isLightSlot = !0,
    e[t].isMolding = !1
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
getFaceProjectionPlane(e, t) {

    if (e.includes("/")) {

        if ((t = t  ||  this._getFaceGraphicData(e))  &&  t.surface.isPlane()  &&  t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0]) {

            const o = t.surface.getOrigin(),
            i = new THREE.Plane,
            n = t.surface.getCoord().getDz(),
            r = new b.UVCoordHelper(new a.Coordinate3),
            s = t.facePaths[0].map((e => new a.Vector3(e))),
            l = r.getReasonableXRay(new a.Vector3(n), s);
            return E.MaterialUtil.isRCP(this, e)  &&  l.reverse(),
            i.setFromNormalAndCoplanarPoint(new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(o.x, o.y, o.z)),
            i.xRay = new THREE.Vector3(l.x, l.y, l.z),
            i
        }
} else x.Logger.console.assert(!1, "please input meshKey for getFaceProjection")
}
getFaceProjectionMathPlane(e, t) {

    if (e.includes("/")) {

        if ((t = t  ||  this._getFaceGraphicData(e))  &&  t.surface.isPlane()) return t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0] ? t.surface : void 0
    } else x.Logger.console.assert(!1, "please input meshKey for getFaceProjection")
}
get path() {

    if (!this.parameters) return [];
    const e = this.relyer.breps;
    return h.LightSlotSweepHelper.getInstance().getPathCoedge3ds(this.parameters.pathCoedge3dsTags, e, this.parameters.faceTag)
}
getSweepPath3D() {

    if (!this.parameters) return [];
    if (!this.relyer) return [];
    const e = this.relyer.breps,
    t = this.relyer instanceof HSCore.Model.NCustomizedParametricBackgroundWall ? void 0 : this.parameters.faceTag;
    return h.LightSlotSweepHelper.getInstance().getSweepPath3D(this.parameters.pathCoedge3dsTags, e, t)
}
getSweepProfile() {

    const e = this.getOriginSweepProfile();
    return this.parameters.flipVertical  &&  e.transform(a.Matrix3.makeMirror(a.Vector2.O(), a.Vector2.X())),
    !this.parameters.flipVertical  &&  this.parameters.flip ? e.transform(a.Matrix3.makeMirror(a.Vector2.O(), a.Vector2.Y()).preMultiply(a.Matrix3.makeRotate(a.Vector2.O(), a.CONST.PI_2))) : this.parameters.flipVertical  &&  this.parameters.flip  &&  e.transform(a.Matrix3.makeMirror(a.Vector2.O(), a.Vector2.X()).preMultiply(a.Matrix3.makeRotate(a.Vector2.O(), a.CONST.PI_2))),
    e
}
getOriginSweepProfile() {

    const e = .02,
    t = this.parameters.aLength - e ? this.parameters.aLength : .0201,
    o = a.Vector2.O();
    o.userData = {

        id: 7
    };
const i = new a.Vector2(this.parameters.bLength, 0);
i.userData = {

    id: 1
};
const n = new a.Vector2(this.parameters.bLength, t);
n.userData = {

    id: 2
};
const r = new a.Vector2(this.parameters.bLength, t);
r.userData = {

    id: 3
};
const s = new a.Vector2(this.parameters.bLength - .02, t);
s.userData = {

    id: 4
};
const l = new a.Vector2(this.parameters.bLength - .02, e);
l.userData = {

    id: 5
};
const c = new a.Vector2(0, e);
c.userData = {

    id: 6
};
const d = new a.Vector2(this.parameters.bLength, 0);
d.userData = {

    id: 1
};
const h = new a.Line2d(i, n);
h.userData = {

    id: 1,
    startPointId: 1,
    endPointId: 2
};
const u = new a.Line2d(n, r);
u.userData = {

    id: 2,
    startPointId: 2,
    endPointId: 3
};
const g = new a.Line2d(r, s);
g.userData = {

    id: 3,
    startPointId: 3,
    endPointId: 4
};
const p = new a.Line2d(s, l);
p.userData = {

    id: 4,
    startPointId: 4,
    endPointId: 5
};
const f = new a.Line2d(l, c);
f.userData = {

    id: 5,
    startPointId: 5,
    endPointId: 6
};
const m = new a.Line2d(c, o);
m.userData = {

    id: 6,
    startPointId: 6,
    endPointId: 7
};
const y = new a.Line2d(o, d);
y.userData = {

    id: 7,
    startPointId: 7,
    endPointId: 1
};
const _ = [h,
    u,
    g,
    p,
    f,
    m,
    y];
return new a.Loop(_)
}
getLocalCoordinate() {

    const e = this.sweepStartPoint;
    if (e) return this.parameters  &&  this.parameters.coord ? this.parameters.coord.clone() : h.LightSlotSweepHelper.getInstance().getLocalCoordinateBySweepPath(this.getSweepPath3D(), e, this.path[0].getFace())
}
get sweepStartPoint() {

    const e = this.getSweepPath3D();
    if (0  ! ==   e.length) return e[0].getStartPt()
}
getBrep() {

    if (!this._brepcache) try {

        const e = this.getLocalCoordinate();
        if (!e) return;
        const t = e,
        o = this.getSweepProfile();
        if (!o) return;
        const i = new a.Polygon(o),
        n = this.getSweepPath3D(),
        r = new Map;
        this._brepcache = s.alg.BodyBuilder.sweepByCurve2ds(n, [i.getAllCurves()], t, s.alg.PreviewType.TryGenerate, r, void 0, void 0, !0),
        d.LightSlotBrepnameHelper.getInstance().reconstructBrepNames(this, r),
        this._initedLightBand  ||  this.previewMode  ||  !this.hasSelfHostLightBand  ||  (this.generateSelfHostLightBand(), this._initedLightBand = !0)
    } catch (e) {

    x.Logger.console.assert(!1, "灯槽几何构建失败！")
}
return this._brepcache
}
combineMaterialGraphics(e) {

    for (const t of e.faces.values()) {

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
getMeshKeyByFaceTag(e) {

    const t = this.getFaceByTag(e);
    return t ? this.tag + "/" + t.getShell().tag + "/" + t.tag : (x.Logger.console.assert(!1, "get face failed!"), "")
}
dirtyFaceMaterial(e, t = !0) {

    var o;
    const i = e  &&  e.slice();
    this.dirtyMaterial({

        faceTags: i,
        keepData: t
    }),
this.signalMaterialChanged.dispatch({

    faceIds: i
}),
null   == =  (o = this.parent)  ||  void 0   == =  o  ||  o.dirtyMaterial()
}
getAllMoldings() {

    return this.parent ? this.parent.getMoldingsByRef(this.id) : []
}
getAllLightBands() {

    return this.parent ? this.parent.getLightBandsByRef(this.id) : []
}
getSelfHostLightBand() {

    const e = this.parent.getLightBandsByRef(this.id);
    return e.length > 1  &&  x.Logger.console.assert(!1, "the lightbands of light slot if more than one, please check!"),
    e.filter((e => !e.lightBandId.includes("manualAddLightBand")))
}
generateSelfHostLightBand() {

    var e;
    const t = this.getSelfHostLightBand();
    let o;
    if (t.length > 0 ? o = t[0] : (o = new f.NCustomizedModelLightBand, o.lightBandId = THREE.Math.generateUUID(), null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.addChild(o)), !o) return !1;
    const i = this.calcInnerLightBandSweepPath();
    if (!i) return x.Logger.console.assert(!1, "calc lightband coedge failed, please check!"),
    !1;
    if (0   == =  i.pathCoedge3dsTags.length) return !1;
    const n = {

        flipVertical: !h.LightSlotSweepHelper.getInstance().isSweepPathReversed(i.pathCoedge3dsTags, this.breps, i.faceTag),
        flip: !1,
        pathCoedge3dsTags: i.pathCoedge3dsTags,
        faceTag: i.faceTag,
        relyerId: this.id
    };
return o.init(n),
this.hasSelfHostLightBand = !0,
!0
}
deleteSelfHostLightBand() {

    const e = this.getSelfHostLightBand();
    return 1   == =  e.length  &&  (this.parent.deleteLightBandsById(e[0].id), this.hasSelfHostLightBand = !1),
    !1
}
calcParametricLightSlotHostMoldingSweepPath() {

    var e;
    if (!this.lightSlotId.includes("parametricCeilingAddSlot-")) return;
    if (!this.getBrep()) return;
    const t = null   == =  (e = this._brepcache)  ||  void 0   == =  e ? void 0 : e.getEdges().filter((e => e.userData  &&  e.userData.edge2Curve)).map((e => {

        const t = e.getCoedge3ds();
        for (const e of t)
        if (e.tag.startsWith("7-")) return e
    })).filter((e => !!e)).map((e => e));
if (!t  ||  !t.length) return;
const o = [t[0]];
if (1   == =  t.length) return {

    pathCoedge3dsTags: o.map((e => e.tag)),
    faceTag: void 0
};
let i = t.filter(((e, t) => 0  ! ==   t));
const n = e => {

    const t = e.getCurve().getEndPt();
    for (const e of i) {

        const o = e.getCurve().getStartPt();
        if (t.equals(o)) return i = i.filter((t => t  ! ==   e)),
        e
    }
},
r = i.length;
for (let e = 0; e < r; e++) {

    const e = n(o[o.length - 1]);
    e ? o.push(e) : x.Logger.console.assert(!1, "查找灯槽上的自带线条位置失败！")
}
return {

    pathCoedge3dsTags: o.map((e => e.tag)),
    faceTag: void 0
}
}
calcInnerLightBandSweepPath() {

    if (!this._brepcache) return;
    const e = [],
    t = this._brepcache.getEdges();
    let o = [];
    const i = [];
    for (const e of t) e.userData  &&  e.userData.lightslotpath  &&  o.push(e);
    const n = d.LightSlotBrepnameHelper.getInstance().get5PtIn3D(this);
    if (!n) return;
    for (const e of o)
    if (e.getStartVertex().getPoint().equals(n)) {

        i.push(e),
        o = o.filter((t => t  ! ==   e));
        break
    }
if (0   == =  i.length) return x.Logger.console.assert(!1, "灯槽上灯带的扫掠路径计算失败!"),
{

    pathCoedge3dsTags: e,
    faceTag: void 0
};
for (let e = 0; e < o.length; e++) {

    const e = i[i.length - 1].getEndVertex().getPoint();
    for (const t of o) {

        const o = t.getStartVertex().getPoint();
        e.equals(o)  &&  i.push(t)
    }
}
let r = !1;
for (const t of i) {

    const o = t.getCoedge3ds();
    for (const t of o) t.userData  &&  t.userData.lightslotpath  &&  (e.push(t.tag), t.getSameDirWithEdge()  ||  (r = !0))
}
return 0   == =  e.length  &&  x.Logger.console.assert(!1, "灯槽上灯带的扫掠路径计算失败!"),
r  &&  e.reverse(),
{

    pathCoedge3dsTags: e,
    faceTag: void 0
}
}
calcEdgePath() {

    if (!this._brepcache) return [];
    const e = [],
    t = this._brepcache.getEdges();
    for (const o of t) o.userData  &&  o.userData.edge2Curve  &&  e.push(o);
    e.sort(((e, t) => e.userData.faceIndex - t.userData.faceIndex));
    let o = e.map((e => e.getStartVertex().getPoint()));
    return o = o.concat(e[e.length - 1].getEndVertex().getPoint()),
    o
}
isPathClose() {

    const e = this.getSweepPath3D();
    if (0   == =  e.length) return !1;
    const t = e[0].getStartPt(),
    o = e[e.length - 1].getEndPt();
    return t.equals(o)
}
getHost() {

    return null
}
getIO() {

    return I.instance()
}
updateExistence() {

    var e,
    t;
    return !(!this.parent  ||  (!this.parent.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  ||  this.parent.sketch.id   == =  Object.values(this.parent.children)[0].id)  &&  (this.relyer  ||  this.parent instanceof HSCore.Model.NCustomizedParametricBackgroundWall ? (0   == =  this.getSweepPath3D().length  &&  this.parent.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  &&  (0  ! ==   this.parent.breps.length  &&  this.parent.dirtyGeometry(), this.parent.generateBrep(!0)), 0   == =  this.getSweepPath3D().length  &&  (null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(this.id), 1)) : (null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.removeChild(this.id), 1)))
}
findRelatedMoldings(e) {

    return S.SweeperConnectHelper.getInstance().findRelatedMoldings(e, this.breps, this.getAllMoldings())
}
findRelatedLightBands(e) {

    return S.SweeperConnectHelper.getInstance().findRelatedLightBands(e, this.breps, this.getAllLightBands())
}
dirtyGeometry(e) {

    if (super.dirtyGeometry(e), this._brepcache = void 0, this.getBrep(), e  &&  e.selfonly) return;
    const t = this.getAllMoldings();
    if (t  &&  t.length > 0)
    for (const e of t) e.dirtyGeometry();
    const o = this.getAllLightBands();
    if (o  &&  o.length > 0)
    for (const e of o) {

        const t = this.calcInnerLightBandSweepPath();
        if (!t) return void x.Logger.console.assert(!1, "calc lightband coedge failed, please check!");
        e.resetSweepPath(t.pathCoedge3dsTags, t.faceTag),
        e.dirtyGeometry()
    }
this.refreshFaceMaterial()
}
dirtyClipGeometry(e) {

    this.signalClipDirty.dispatch({

        type: g.EntityEventType.Clip
    }),
this.dirty({

    type: g.EntityEventType.Geometry
}, e),
this._boundDirty = !0,
this._brepcache = void 0,
this._graphicsData = void 0
}
copy(e, t, o) {

    if (!t  &&  !o) return;
    const i = new w;
    0   == =  this.getSelfHostLightBand().length  &&  (i.lightBandInitialized = !0);
    const n = {

        aLength: this.parameters.aLength,
        bLength: this.parameters.bLength,
        flipVertical: this.parameters.flipVertical,
        flip: this.parameters.flip,
        pathCoedge3dsTags: t,
        faceTag: o,
        relyerId: e
    };
i.init(n);
const r = this.getRelyerById(e);
if (!r) return;
r.addChild(i);
const a = i.getBrep(),
s = this.getAllMoldings();
for (const e of s) {

    const t = e.parameters,
    o = t.pathCoedge3dsTags,
    n = t.faceTag,
    s = y.CopyHelper.getInstance().calcMatchingCoedgePath(this.breps[0], o, a);
    let l;
    n  &&  (l = y.CopyHelper.getInstance().calcMatchingFace(this.breps[0], n, a));
    const c = {

        seekId: t.seekId,
        profile: t.profile,
        previewProfile: t.previewProfile,
        relyerId: i.id,
        profileHeight: t.profileHeight,
        profileWidth: t.profileWidth,
        flipHorizontal: t.flipHorizontal,
        flipVertical: t.flipVertical,
        flip: t.flip,
        offsetX: t.offsetX,
        offsetY: t.offsetY,
        pathCoedge3dsTags: s,
        faceTag: l,
        materialData: t.materialData,
        normalTexture: t.normalTexture,
        normalTextureHigh: t.normalTextureHigh,
        iconSmall: t.iconSmall,
        contentType: e.metadata.contentType.getTypeString()
    },
d = new m.NCustomizedModelMolding;
d.init({

    profile: c.profile,
    profileSizeX: c.profileWidth,
    profileSizeY: c.profileHeight,
    contentTypeStr: c.contentType
}, c),
r.addChild(d),
d.dirtyGeometry()
}
const l = this.getAllLightBands();
for (const e of l)
if (e.lightBandId.includes("manualAddLightBand")) {

    const t = e.parameters,
    o = t.pathCoedge3dsTags,
    n = t.faceTag,
    s = y.CopyHelper.getInstance().calcMatchingCoedgePath(this.breps[0], o, a);
    let l;
    n  &&  (l = y.CopyHelper.getInstance().calcMatchingFace(this.breps[0], n, a));
    const c = {

        flipVertical: t.flipVertical,
        flip: t.flip,
        pathCoedge3dsTags: s,
        faceTag: l,
        relyerId: i.id
    },
d = new f.NCustomizedModelLightBand;
d.init(c),
r.addChild(d),
d.dirtyGeometry()
}
}
getRelyerById(e) {

    let t;
    if (this.parent  &&  this.parent.id   == =  e) t = this.parent;
    else if (this.parent) {

        const o = Object.values(this.parent.children).filter((t => t.id   == =  e));
        o.length > 0  &&  (t = o[0])
    }
if (t) {

    if (t instanceof p.NCustomizedFeatureModel) return t;
    x.Logger.console.assert(!1, "molding relyer is not NCustomizedFeatureModel, please check!")
}
if (t = this._floorplan.entityList[e], t) return t instanceof p.NCustomizedFeatureModel ? t : void 0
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
_getFaceGraphicData(e) {

    const t = this.getGraphicsData().faces;
    if (t)
    for (const [o, i] of t)
    if (o   == =  e) return i
}
getFacePaths(e, t) {

    return (t = t  ||  this._getFaceGraphicData(e))  &&  t.facePaths ? t.facePaths : []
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

const o = [],
i = this.breps.reduce(((e, t) => e.concat(t.getFaces().map((e => e.tag)))), []);
Array.from(this.facematerialmap.keys()).forEach((e => {

    i.includes(e)  ||  (this._removeFaceMaterialListener(e), this.facematerialmap.delete(e), o.push(e))
}));
const n = e  ||  i;
Array.from(this.facematerialmap.keys()).forEach((e => {

    if (n.includes(e)) {

        const i = this.getMeshKeyByFaceTag(e);
        i  &&  (P.PaintsUtil.updateEntityFacePaint(this, i, t), o.push(e))
    }
}));
const r = o.map((e => this.getMeshKeyByFaceTag(e)));
this.dirtyFaceMaterial(r)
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
    if (-1   == =  e.indexOf("/")) return void x.Logger.console.assert(!1, "please input meshKey");
    const o = this.getFaceTagByMeshKey(e);
    return null   == =  (t = this.facematerialmap.get(o))  ||  void 0   == =  t ? void 0 : t.material
}
getFaceMaterialByFaceTag(e) {

    var t;
    return null   == =  (t = this.facematerialmap.get(e))  ||  void 0   == =  t ? void 0 : t.material
}
removeFaceMaterial(e) {

    const t = this.getFaceTagByMeshKey(e);
    this.hasFaceMaterial(t)  &&  (this._removeFaceMaterialListener(t), this.facematerialmap.delete(t), this.dirtyFaceMaterial([e]))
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
    if (this.hasFaceMaterial(e)) return void x.Logger.console.assert(!1, "faceId with material cannot be used");
    const o = this._getFaceGraphicData(e);
    let i = null   == =  (t = this.defaultmaterialmap.get(e))  ||  void 0   == =  t ? void 0 : t.material;
    if (i) return i;
    if (i = (e => {

        if (e  &&  e.customData  &&  e.customData.fpMaterialData  &&  e.customData.fpMaterialData.seekId  ! ==   HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId) return HSCore.Material.MaterialData.create(e.customData.fpMaterialData)
    })(o), i) {

    const t = this.getFaceTagByMeshKey(e);
    return this.setDefaultMaterialDataInternal(t, {

        material: i,
        tag: t
    }),
i
}
return this.getDefaultMaterialData()
}
getDefaultMaterialData() {

    return HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL)
}
createFaceMaterial(e) {

    return this.createDefaultFaceMaterialByMeshKey(e)
}
createDefaultFaceMaterial(e) {

    const t = this.getDefaultMaterialData(),
    o = HSCore.Material.Material.create(t);
    return this.setFaceMaterialPolygon(o, e),
    o
}
createDefaultFaceMaterialByMeshKey(e) {

    if (-1   == =  e.indexOf("/")) return void x.Logger.console.assert(!1, "meshKey is invalid");
    const t = this.getFaceTagByMeshKey(e);
    return this.createDefaultFaceMaterial(t)
}
setFaceMaterial(e, t) {

    const o = this.getFaceTagByMeshKey(e);
    this.setFaceMaterialByTag(o, t)
}
setFaceMaterialByTag(e, t, o) {

    E.MaterialUtil.isMixPaintMaterial(t) ? (this._removeFaceMaterialListener(e), this.setFaceMaterialInternal(e, {

        material: t,
        tag: e,
        sketchComId: o
    }), t.dirtyGussetSurface(), this._addFaceMaterialListener(e), this.dirtyFaceMaterial([this.getMeshKeyByFaceTag(e)])) : x.Logger.console.warn("缺失mixpaint, 错误调用")
}
getFaceByTag(e) {

    let t;
    const o = this.breps;
    if (o.length > 0)
    for (const i of o) {

        const o = i.getFaceByTag(e);
        o  &&  (t = o)
    }
return t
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
r = this.getMeshKeyByFaceTag(n),
s = null   == =  (t = this.getGraphicsData().faces.get(r))  ||  void 0   == =  t ? void 0 : t.surface;
if (!s  ||  !s.isPlane()) return o;
const l = e => {

    const t = e.getEdge(),
    o = null  ==  t ? void 0 : t.discrete(a.DiscreteParameter.HIGH);
    return e.getSameDirWithEdge()  ||  null  ==  o  ||  o.reverse(),
    o ? o.map((e => s.getUVAt(e))) : []
},
c = e => {

    const t = [];
    if (e.length < 3) return t;
    for (let o = 1; o < e.length; o++) {

        const i = e[o - 1],
        n = e[o],
        r = new a.Line2d(i, n);
        t.push(r)
    }
return e[0].equals(e[e.length - 1])  ||  t.push(new a.Line2d(e[e.length - 1], e[0])),
t
},
d = i[0].getCoedge3ds().map((e => l(e))).flat(),
h = c(d),
u = [];
if (i.length > 1)
for (let e = 1; e < i.length; e++) {

    const t = i[e].getCoedge3ds().map((e => l(e))).flat();
    u.push(c(t))
}
if (E.MaterialUtil.isRCP(this, r)) {

    const e = new a.Box2(d).getCenter(),
    t = a.Matrix3.makeTranslate({

        x: -e.x,
        y: -e.y
    }),
o = a.Matrix3.makeMirror(a.Vector2.O(), new a.Vector2(0, 1));
h.forEach((e => e.transform(t).transform(o)));
for (const e of u) e.forEach((e => {

    e.transform(t).transform(o)
}))
}
const g = new a.Box2;
h.forEach((e => {

    g.expandByPoint(e.getStartPt()), g.expandByPoint(e.getEndPt())
}));
const p = a.Matrix3.makeTranslate({

    x: -g.min.x,
    y: -g.min.y
});
h.forEach((e => e.transform(p)));
for (const e of u) e.forEach((e => {

    e.transform(p)
}));
return o.outer = h,
o.holes = u,
o
}
setFaceMaterialPolygon(e, t) {

    const o = this.getFaceByTag(t);
    if (!o) return !1;
    const i = this.getBackgroundPaintPath(o);
    if (i.outer.length < 3) return !1;
    if (E.MaterialUtil.isMixPaintMaterial(e)) e.mixpaint.updateBackgroundPolygon(i);
    else {

        const o = new v.MixPaint,
        n = o.mixPave,
        r = new M.MixPaveApi,
        a = n.backgroundMaterial.seekId;
        r.addRegion(n, i, void 0, a),
        o.faceEntity = this,
        o.faceId = this.getMeshKeyByFaceTag(t),
        e.mixpaint = o
    }
return !0
}
setMaterialData(e, t, o) {

    const i = this.defaultmaterialmap.get(e);
    i ? (i.material = t, i.sketchComId = o) : this.setDefaultMaterialDataInternal(e, {

        sketchComId: o,
        tag: e,
        material: t
    }),
this.dirtyFaceMaterial([this.getMeshKeyByFaceTag(e)])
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
updateMaterialByFlip() {

    const e = new Map,
    t = new Map,
    o = e => {

        var t,
        o;
        if (!e.startsWith("1")  &&  !e.startsWith("2")) return;
        const i = e.split("-"),
        n = i[0],
        r = i[1],
        a = "1"   == =  n ? "2" : "1";
        if (!(this.parent  &&  this.parent instanceof p.NCustomizedFeatureModel  &&  this.parent.getCoedgeByTag(r))) return;
        const s = null   == =  (t = this.parent.getCoedgeByTag(r))  ||  void 0   == =  t ? void 0 : t.getEdge();
        if (!s) return;
        const l = s.getCoedge3ds().filter((e => e.tag  ! ==   r));
        if (1  ! ==   l.length) return;
        const c = l[0].tag;
        let d = a + "-" + c;
        if (!this.getFaceByTag(d)) {

            const e = null   == =  (o = this._brepcache)  ||  void 0   == =  o ? void 0 : o.getFaces().map((e => e.tag));
            if (!e) return;
            const t = e.filter((e => e.startsWith(a)));
            if (0   == =  t.length) return;
            d = t[0]
        }
    return d
};
for (const [e, i] of this.defaultmaterialmap) {

    const n = o(e);
    n  &&  t.set(n, {

        material: i.material,
        tag: n
    })
}
for (const [t, i] of this.facematerialmap) {

    const n = o(t);
    if (!n) continue;
    const r = i.material;
    this.setFaceMaterialPolygon(r, n),
    e.set(n, {

        material: r,
        tag: n
    })
}
this.defaultmaterialmap = t,
this.facematerialmap = e
}
getAllFaceTags() {

    if (0   == =  this.breps.length) return [];
    let e = [];
    for (const t of this.breps) e = e.concat(...t.getFaces().map((e => e.tag)));
    return e
}
getFacePlaneProject(e, t) {

    const o = this.getFaceProjectionMathPlane(e, t);
    if (!o) return;
    const i = C.ProjectionHelper.getInstance().export2DProjection(this.breps, o, {

        entityTag: this.tag
    }),
n = this.parent;
if (n  &&  n instanceof HSCore.Model.NCustomizedFeatureModel) {

    const e = C.ProjectionHelper.getInstance().export2DProjection(n.breps, o, {

        entityTag: n.tag
    });
i.projections = i.projections.concat(e.projections)
}
const r = E.MaterialUtil.isRCP(this, e);
let s = 1e4,
l = 1e4,
c = -1e4,
d = -1e4;
i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (r  &&  (e.x = -e.x, e.y = -e.y), s > e.x  &&  (s = e.x), c < e.x  &&  (c = e.x), l > e.y  &&  (l = e.y), d < e.y  &&  (d = e.y), e)))))
    }))
}));
const h = new a.Vector2({

    x: (c + s) / 2,
    y: (d + l) / 2
});
return i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (e.x  -=  h.x, e.y  -=  h.y, e)))))
    }))
})),
i.unioned = i.unioned.map((e => e.map((e => e.map((e => (e.x  -=  h.x, e.y  -=  h.y, e))))))),
i
}
isValid() {

    return !!this.getUniqueParent()
}
}
i([(0, u.EntityField)({

        binaryEqual: () => !1
    })], w.prototype, "defaultmaterialmap", void 0),
i([(0, u.EntityField)({

        binaryEqual: () => !1
    })], w.prototype, "facematerialmap", void 0),
i([(0, u.EntityField)({

        partialSet(e) {

            this.__parameters = e
        },
    binaryEqual: () => !1
})], w.prototype, "parameters", void 0),
t.NCustomizedModelLightSlot = w,
r.Entity.registerClass(HSConstants.ModelClass.NCustomizedModelLightSlot, w)
}
