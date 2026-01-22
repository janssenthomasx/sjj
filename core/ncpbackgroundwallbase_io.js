/**
 * Module: NCPBackgroundWallBase_IO
 * Original ID: 46973
 * Exports: NCPBackgroundWallBase, NCPBackgroundWallBase_IO, D
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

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
t.NCPBackgroundWallBase = t.NCPBackgroundWallBase_IO = void 0;
const n = o(24567),
r = o(78283),
a = o(67171),
s = o(28394),
l = o(55256),
c = o(82625),
d = o(98307),
h = o(86998),
u = o(61439),
g = o(93596),
p = o(55391),
f = o(72517),
m = o(47264),
y = o(14269),
C = o(62781),
S = o(46559),
P = o(53697),
E = o(11577),
M = o(41861);
s.PmWallSDK.onParamsChangedCallback = (e, t, o, i) => {

    const n = HSCore.Doc.getDocManager().activeDocument.entityList[t];
    return !!n  &&  ((null  ==  i ? void 0 : i.resetMoldingIds)  &&  n.clearSweeperCachesByEids(null  ==  i ? void 0 : i.resetMoldingIds), n.constructBrep(o), !0)
};
class v extends r.NCustomizedParametricModel_IO {

    dump(e, t, o, i) {

        const n = super.dump(e, void 0, o, i);
        return n[0].useMinMax = e.useMinMax,
        n
    }
load(e, t, o = {
}) {

t.parameters  &&  t.parameters.propertymp  &&  (e.propertyRecord = e.map2record(t.parameters.propertymp)),
void 0  ! ==   t.useMinMax  &&  (e.useMinMax = t.useMinMax),
super.load(e, t, o)
}
}
t.NCPBackgroundWallBase_IO = v;
class b extends r.NCustomizedParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.dependentSeekIds = [],
        this.propertyRecord = void 0,
        this._dirtyClip = !1,
        this._signalHook = new HSCore.Util.SignalHook(this),
        this._signalHook.listen(this.signalClipDirty, (() => {

            this._dirtyClip = !0
        }))
}
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o);
    const i = e.userFreeData;
    this.metadata.parametricMeta = i
}
initBySize() {

    const e = this.getTargetFaceInfoBySize(this.parameters.targetFaceInfo);
    this.parameters.targetFaceInfo = e,
    this.constructBrep(void 0, !1, !1)
}
initBackgroundWall(e, t, o) {

    this.parameters.targetFaceInfo = e,
    this.constructBrep(o ? this.propertyRecord : void 0, t, o)
}
initModelDocument(e, t, o) {

    const i = e.targetFaceInfo;
    this.initBackgroundWallDocument(i, t, o)
}
initBackgroundWallDocument(e, t, o) {

    this.openDocument(e, o),
    this.parameters.targetFaceInfo = e,
    this.constructBrep(o ? this.propertyRecord : void 0, t, o)
}
openDocument(e, t = !1) {

    const o = this.getParentRoom();
    let i = 0;
    o ? i = 1e3 * o.ceilingHeight3d : this.parameters.roomHeight  &&  (i = this.parameters.roomHeight);
    const n = this.getDocFile();
    if (!n) return;
    const r = this.getOpenDocumentExtra(e, t),
    a = this.metadata.seekId,
    c = s.PmWallSDK.openDocument(a, n, this.id, r);
    if (!c) return void M.Logger.console.assert(!1, "PmWallSDK.openDocument failed!");
    const d = l.Loop.createByRectangle(new l.Vector2(0, 0), new l.Vector2(this.metadata.XLength, this.metadata.YLength)).scale(1e3);
    this.parameters.uuid = c,
    this.parameters.roomLoop = d,
    this.parameters.roomHeight = i
}
getDocFile() {

    return this.metadata.parametricMeta
}
generateChildren(e, t) {

    super.generateChildren(e, t),
    this.generateSubpart(e, t),
    this.generateContent(e),
    this.generateArray(e)
}
generateSubpart(e, t) {

    const o = e.dataModel.instances;
    o  &&  o.forEach((o => {

        let i = this.getChildrenByType(HSCore.Model.NCPBackgroundWallSubpart).find((e => e.eId   == =  o.eId));
        const r = t => {

            const i = this instanceof HSCore.Model.NCPBackgroundWallSubpart ? this.hideFaces : e.hideFaces;
            t.updateSubpartMeta(o, i)
        };
    try {

        const e = a.Manager.instance().getProductBySeekIdSync(o.seekId, {

            data: {
            }
    });
if (!e) return;
i ? t ? (r(i), i.openDocument(void 0, t)) : r(i) : (e.contentType  &&  e.contentType.getTypeString()  ||  (e.contentType = new a.ContentType("param background wall/styling")), i = new HSCore.Model.NCPBackgroundWallSubpart, i.initByMeta(e), this.addChild(i), r(i), i.openDocument(void 0, t)), o.visible ? i.setFlagOff(n.EntityFlagEnum.hidden) : i.setFlagOn(n.EntityFlagEnum.hidden), i.initBackgroundWall(void 0, !1, t), i.updateSubpart()
} catch (e) {

M.Logger.console.error(e)
}
}))
}
onFieldChanged(e, t, o) {

    if (["XScale", "YScale", "ZScale"].includes(e)) return "ZScale"   == =  e  &&  this.moveAttachedContents("z", (t - o) * this.ZLength + this.z),
    void this.verifyFaceMoldingAffect();
    super.onFieldChanged(e, t, o)
}
generateContent(e) {

    const t = e.dataModel.contents;
    t  &&  t.forEach((e => {

        let t = this.getChildrenByType(HSCore.Model.NCPBackgroundWallContent).find((t => t.eId   == =  e.eId));
        try {

            const o = a.Manager.instance().getProductBySeekIdSync(e.seekId, {

                data: {
                }
        });
    t  ||  (t = new p.NCPBackgroundWallContent, t.initByMeta(o), t.isSourceModel = !0, this.addChild(t)), e.visible ? t.setFlagOff(n.EntityFlagEnum.hidden) : t.setFlagOn(n.EntityFlagEnum.hidden), t.initContent(e)
} catch (e) {

M.Logger.console.error(e)
}
}))
}
generateArray(e) {

    const t = e.dataModel.array;
    t  &&  this.generateContentArray(t).forEach((e => {

        let t = this.getChildrenByType(HSCore.Model.NCPBackgroundWallArray).find((t => t.eId   == =  e.eId));
        try {

            t  ||  (t = new HSCore.Model.NCPBackgroundWallArray, this.addChild(t)), e.visible ? t.setFlagOff(n.EntityFlagEnum.hidden) : t.setFlagOn(n.EntityFlagEnum.hidden), t.initArray(e)
        } catch (e) {

        M.Logger.console.error(e)
    }
}))
}
generateContentArray(e) {

    const t = this.getChildrenByType(HSCore.Model.NCPBackgroundWallContent).filter((e => !e.isSourceModel  &&  !e.isSubpartArrayModel)),
    o = [];
    return e.forEach((e => {

        const {

            srcId: i,
            eId: r,
            matrix: s,
            last: c,
            visible: d
        } = e, h = this.getChildrenByType(HSCore.Model.NCPBackgroundWallContent).filter((e => e.eId   == =  i  &&  !t.includes(e)));
    if (h.length > 0)
    for (let e = 0; e < h.length; e++) {

        const o = h[e],
        u = s.map((e => ({

            matrix: e,
            plane: void 0
        })));
    c  &&  u.push(c);
    for (let e = 0; e < u.length; e++) {

        const s = `${
            o.uId
        }_${
        r
    }_${
    e
}`;
let c = t.find((e => e.uId   == =  s));
const {

    matrix: h,
    plane: g
} = u[e];
if (c) t.xRemove(c), c.copyFrom(o), c.srcModel = o, c.dirtyMaterial(), c.dirtyClipGeometry();
else {

    c = new p.NCPBackgroundWallContent;
    const e = a.Manager.instance().getProductBySeekIdSync(o.seekId, void 0);
    c.initByMeta(e), c.copyFrom(o), c.uId = s, c.eId = r, c.srcId = i, c.srcModel = o, this.addChild(c)
}
d ? c.setFlagOff(n.EntityFlagEnum.hidden) : c.setFlagOn(n.EntityFlagEnum.hidden);
const f = null  ==  g ? void 0 : g.clone().transform(h);
c.splitPlanes = o.splitPlanes.concat(f  ||  []);
const m = new l.Vector3(o).transform(h);
c.updatePosition(m)
}
if (c  &&  c.matrix  &&  c.matrix.isIdentity()) {

    const e = (t, o) => {

        const i = null  ==  o ? void 0 : o.clone().transform(c.matrix);
        t.splitPlanes = t.splitPlanes.concat(i  ||  []), !t.isSourceModel  &&  t.srcId  &&  this.getChildrenByType(HSCore.Model.NCPBackgroundWallContent).filter((e => e.eId   == =  t.srcId)).forEach((t => {

            e(t, o)
        }))
};
e(o, c.plane)
}
} else o.push(e)
})),
f.NCustomizedFeatureModelUtil.ncpBgWallTraverse((e => {

    e.dirtyPosition()
}), this),
t.forEach((e => this.removeChild(e))),
o
}
_clipGeom(e) {

    const t = f.NCustomizedFeatureModelUtil.getObstacleInfos(this);
    if (t  &&  t.length) {

        const o = t[0].baseCoord;
        return C.GraphicsCutter.getInstance().clipGeomByObstacles(e, t, o)
    }
return e
}
getUnClippedGraphicsData(e) {

    return this._loadGraphicsData(!0, !0, e)
}
_enableClip() {

    return !(!this._dirtyClip  ||  !HSConstants.Config.ClipBackgroundWallEnable  ||  this.isFlagOn(n.EntityFlagEnum.hidden)  ||  this.getParentsInPath().some((e => e.isFlagOn(n.EntityFlagEnum.hidden))))
}
_loadGraphicsData(e, t = !0, o = !0) {

    return super._loadGraphicsData(e, t, o, !0)
}
getGraphicsData(e) {

    var t;
    if (!this._graphicsData) {

        let o = super.getGraphicsData(e);
        this._enableClip() ? o = this._clipTask ? this._clipTask.run(o) : this._clipGeom(o) : null   == =  (t = this._clipTask)  ||  void 0   == =  t  ||  t.delete(),
        this._graphicsData = o
    }
return this._dirtyClip = !1,
this._graphicsData
}
getGraphicsDataAsync() {

    const e = Object.create(null, {

        getGraphicsData: {

            get: () => super.getGraphicsData
        }
});
return i(this, void 0, void 0, (function* () {

    return new Promise((t => i(this, void 0, void 0, (function* () {

        var o;
        if (!this._graphicsData) {

            let t = e.getGraphicsData.call(this);
            this._enableClip() ? t = this._clipTask ? this._clipTask.run(t) : this._clipGeom(t) : null   == =  (o = this._clipTask)  ||  void 0   == =  o  ||  o.delete(), this._graphicsData = t
        }
    this._dirtyClip = !1, t(this._graphicsData)
}))))
}))
}
getChildByEId(e) {

    if (!e) return;
    const t = this.getChildrenByType(HSCore.Model.NCPBackgroundWallSubpart),
    o = this.getChildrenByType(HSCore.Model.NCPBackgroundWallArray);
    for (const i of [...t, ...o])
    if (i.eId   == =  e) return i
}
getTopProjectionByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) {

        const e = [],
        o = this.getTopProjectionPlane(),
        i = h.ProjectionHelper.getInstance().exportSimple2DProjection([t], o, {

            entityTag: this.tag
        });
    return i  &&  (e.push(...i.projections), this.transformTopDistance(e), e.unioned = i.unioned, e.contours = h.ProjectionHelper.getInstance().calcProjectionContours(i.projections, i.unioned)),
    e
}
}
getFrontProjectionByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) {

        const e = [],
        o = this.getFrontProjectionPlane(),
        i = h.ProjectionHelper.getInstance().exportSimple2DProjection([t], o, {

            entityTag: this.tag
        });
    return i  &&  (e.push(...i.projections), this.transformFrontDistance(e), e.unioned = i.unioned, e.contours = h.ProjectionHelper.getInstance().calcProjectionContours(i.projections, i.unioned)),
    e
}
}
getBrepGraphicsDataByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) return this._loadBrepGraphicsData(t, !0, !0)
}
getBrepPartByEId(e) {

    return this.breps.find((t => {

        const o = t.tag.toString();
        return o.slice(o.lastIndexOf("|") + 1)   == =  e.toString()
    }))
}
_loadBrepGraphicsData(e, t, o = !0) {

    const i = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
if (0   == =  this.breps.length) return i;
const n = this.getGraphicsOption(t, o),
r = d.ModelGraphicsHelper.getInstance().getGraphicsData(e, n);
return i.faces = r.faces,
i.edges = r.edges,
this.combineMaterialGraphics(i),
i
}
getOpenDocumentExtra(e, t) {

    const o = this.getInfoByTargetFace(e);
    return {

        wdh: o.wdh,
        unitScale: .001,
        wallLine: o.wallLine,
        dontCalcPosition: !0
    }
}
getInfoByTargetFace(e) {

    var t,
    o,
    i;
    if (!e) return {
    };
const n = (null  ==  e ? void 0 : e.newOuter) ? null   == =  (t = null  ==  e ? void 0 : e.newOuter)  ||  void 0   == =  t ? void 0 : t.slice(0) : null   == =  (o = null  ==  e ? void 0 : e.outer)  ||  void 0   == =  o ? void 0 : o.slice(0);
return null  ! ==   (i = this.getInfoByOuter(n, e.D))  &&  void 0  ! ==   i ? i : {
}
}
getInfoByOuter(e, t) {

    if (!e  ||  !e.length) return;
    const o = e.slice(0).sort(((e, t) => e.z - t.z)),
    i = o[0].z,
    n = o.filter((e => HSCore.Util.Math.nearlyEquals(e.z, i))),
    r = o.filter((e => HSCore.Util.Math.nearlyEquals(e.z, o[o.length - 1].z)));
    let a = n[0],
    s = n[1];
    const c = g.TransUtil.toXYPlanMatrixUpEx(e, new THREE.Vector3),
    d = (new l.Matrix4).fromArray(c.toArray());
    let h,
    u;
    for (const e of o) {

        const t = new l.Vector3(e.x, e.y, e.z);
        t.transform(d),
        h  ||  (h = t.x),
        u  ||  (u = t.x),
        t.x  <=  h  &&  (h = t.x, a = {

            x: e.x,
            y: e.y,
            z: i
        }),
    t.x  >=  u  &&  (u = t.x, s = {

        x: e.x,
        y: e.y,
        z: i
    })
}
if (!a  ||  !s) return;
const p = new l.Line3d(a, s),
f = 1e3 * (r[0].z - n[0].z),
m = 1e3 * p.getLength();
return t ? {

    wdh: {

        W: m,
        H: f,
        D: 1e3 * t
    },
wallLine: p
} : {

wdh: {

    W: m,
    H: f
},
wallLine: p
}
}
getModelData(e, t = !1) {

    const o = this.getWallData(this.seekId, this.id, e, t);
    return this.dirtyGeometry(),
    this.dirty(),
    o
}
getWallData(e, t, o, i = !1) {

    const n = this.getOpenDocumentExtra(this.parameters.targetFaceInfo, i);
    n.wdh  &&  Object.assign(o, n.wdh);
    const r = {

        newParams: o,
        patchValidRegion: !0
    },
a = {

    wallLine: n.wallLine,
    useMinMax: n.useMinMax
};
return s.PmWallSDK.getWallData(e, t, r, a)
}
getTargetFaceInfoBySize(e) {

    let t = _.cloneDeep(e);
    t  ||  (t = {

        outer: [],
        holes: []
    });
const o = [{

        x: -this.XSize / 2,
        y: this.YSize / 2,
        z: 0
    },
{

    x: this.XSize / 2,
    y: this.YSize / 2,
    z: 0
},
{

    x: this.XSize / 2,
    y: this.YSize / 2,
    z: this.ZSize
},
{

    x: -this.XSize / 2,
    y: this.YSize / 2,
    z: this.ZSize
}],
i = new l.Vector3(this.x, this.y, this.z),
n = l.Matrix4.makeRotateZ(-l.MathUtil.degreeToRadius(this.rotation)).applyTranslate(i),
r = [];
return o.forEach((e => {

    const t = new l.Vector3(e).transform(n);
    r.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
})),
t.newOuter = r,
t.D = this.YSize,
t
}
updatePositionFromMeta(e, t = !1) {

    t  ||  (this.x = e.position.x, this.y = e.position.y, this.z = e.position.z, this.XScale = 1, this.ZScale = 1, this.YScale = 1)
}
updateSizeFromMeta(e) {

    if (this.parameters.targetFaceInfo) {

        const t = this.getInfoByTargetFace(this.parameters.targetFaceInfo);
        t.wdh ? (this.XLength = t.wdh.W / 1e3, this.ZLength = t.wdh.H / 1e3, this.YLength = t.wdh.D ? t.wdh.D / 1e3 : e.yLength) : (this.XLength = e.xLength, this.ZLength = e.zLength, this.YLength = e.yLength)
    } else this.XLength = e.xLength,
this.ZLength = e.zLength,
this.YLength = e.yLength
}
generatePropertyPanelDatas(e) {

    const t = this.map2record(e),
    o = this.getWallData(this.parameters.uuid, this.id, t);
    return null  ==  o ? void 0 : o.propertyPanelData
}
refreshBoundInternal() {

    const e = this.getEntireBoundVertexes(),
    t = this.boundInternal;
    t.reset();
    const o = new l.Vector2,
    i = new l.Vector2(this.x, this.y),
    n = THREE.Math.degToRad(this.rotation  ||  0),
    r = e.map((e => {

        const r = new l.Vector2(e.x * this.XScale, e.y * this.YScale);
        return r.rotate(o, -n), r.add(i), t.appendPoint(r), r
    }));
this.outline = r
}
getEntireBoundVertexes() {

    const e = this.XLength / 2,
    t = this.YLength / 2;
    return [new l.Vector2(-e, -t),
        new l.Vector2(e, -t),
        new l.Vector2(e, t),
        new l.Vector2(-e, t)]
}
getTopProjection(e, t) {

    if (t  &&  t.useCacheProjection  &&  this.topProjection) return this.topProjection;
    if (!this.topProjection) {

        const e = [],
        t = this.getTopProjectionPlane(),
        o = h.ProjectionHelper.getInstance().exportSimple2DProjection(this.breps, t, {

            entityTag: this.tag
        });
    o  &&  (e.push(...o.projections), this.transformTopDistance(e), e.unioned = o.unioned, e.contours = h.ProjectionHelper.getInstance().calcProjectionContours(o.projections, o.unioned)),
    this.topProjection = e
}
return this.updateProjectionTypesFlag(this.topProjection),
this.topProjection
}
getFrontProjectionPlane() {

    const e = -this.YSize;
    return l.Plane.makePlaneByPointNormal(new l.Vector3(0, e, 0), new l.Vector3(0, -1, 0), new l.Vector3(1, 0, 0))
}
getFrontProjection(e, t = !1) {

    const o = void 0   == =  e  ||  e,
    i = [];
    if (!this.frontProjection) {

        const e = this.getFrontProjectionPlane(),
        t = h.ProjectionHelper.getInstance().exportSimple2DProjection(this.breps, e, {

            entityTag: this.tag
        });
    t  &&  (i.push(...t.projections), this.transformFrontDistance(i), i.unioned = t.unioned, i.contours = h.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned)),
    this.frontProjection = i
}
if (this.updateProjectionTypesFlag(this.frontProjection), o  &&  this._updateProjectionMaterialData(this.frontProjection), t) {

    const e = this.getLightSlotEntities();
    for (const t of e) {

        const e = t.getFrontProjection();
        for (const t of e) this.frontProjection.push(t)
    }
}
return this.frontProjection
}
transformTopDistance(e) {

    const t = f.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall]);
    if (!t) return;
    const o = new l.Matrix4;
    this.getNCPTopMatrix(this, o);
    const i = this.getTopProjectionPlane(),
    n = null  ==  t ? void 0 : t.getTopProjectionPlane();
    if (i  &&  n) {

        const t = i.getOrigin().z,
        r = n.getOrigin().z;
        e.forEach((e => {

            if (void 0  ! ==   e.distanceWithDirection) {

                const i = new l.Vector3(0, 0, e.distanceWithDirection);
                i.transform(o), e.distanceWithDirection = i.z - t + r, e.distance = Math.abs(e.distanceWithDirection)
            }
    }))
}
}
transformFrontDistance(e) {

    const t = f.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall]);
    if (!t) return;
    const o = new l.Matrix4;
    this.getNCPTopMatrix(this, o);
    const i = this.getFrontProjectionPlane(),
    n = null  ==  t ? void 0 : t.getFrontProjectionPlane();
    if (i  &&  n) {

        const t = i.getOrigin().y,
        r = n.getOrigin().y;
        e.forEach((e => {

            if (void 0  ! ==   e.distanceWithDirection) {

                const i = new l.Vector3(0, -e.distanceWithDirection, 0);
                i.transform(o), e.distanceWithDirection = -i.y - t + r, e.distance = Math.abs(e.distanceWithDirection)
            }
    }))
}
}
getNCPTopMatrix(e, t) {

    const o = e.parent;
    o instanceof HSCore.Model.NCPBackgroundWallBase  &&  (t = t.multiply((new l.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray())), this.getNCPTopMatrix(o, t))
}
getFacePlaneProject(e, t) {

    const o = this.getFaceProjectionMathPlane(e, t);
    if (!o) return;
    const i = h.ProjectionHelper.getInstance().export2DProjection(this.breps, o, {

        entityTag: this.tag
    });
let n = 1e4,
r = 1e4,
a = -1e4,
s = -1e4;
const c = l.Vector3.Z().isParallel(o.getNorm());
i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (c  &&  (e.x = -e.x, e.y = -e.y), n > e.x  &&  (n = e.x), a < e.x  &&  (a = e.x), r > e.y  &&  (r = e.y), s < e.y  &&  (s = e.y), e)))))
    }))
}));
const d = new l.Vector2({

    x: (a + n) / 2,
    y: c ? (r + s) / 2 : r
});
return i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (e.x  -=  d.x, e.y  -=  d.y, e)))))
    }))
})),
i.unioned = i.unioned.map((e => e.map((e => e.map((e => (e.x  -=  d.x, e.y  -=  d.y, e))))))),
i
}
dirtyClipGeometry(e) {

    super.dirtyClipGeometry(),
    this._clipTask = S.NCPClipTaskManager.addClipTask(this.id, this._clipGeom.bind(this), this)
}
dirtyChildModels(e = !1, t = !1, o = !1) {

    Object.values(this.children).forEach((i => {

        (i instanceof HSCore.Model.NCustomizedModelMolding  ||  i instanceof HSCore.Model.NCustomizedModelLightSlot  ||  i instanceof HSCore.Model.NCustomizedModelLightBand  ||  i instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  i instanceof HSCore.Model.NCPBackgroundWallContent  ||  i instanceof HSCore.Model.NCPBackgroundWallArray)  &&  (e ? (o ? i.dirtyClipGeometry() : i.dirtyGeometry(), i instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  i.dirtyChildModels(e, t, o)) : (i.dirty(), i instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  i.dirtyChildModels(e, t, o)), t  &&  i.dirtyMaterial())
    }))
}
getDeepMoldingEntities() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  e.push(...t.getDeepMoldingEntities())
    })),
e.push(...this.getMoldingEntities()),
e
}
getDeepLightBandEntities() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  e.push(...t.getDeepLightBandEntities())
    })),
e.push(...this.getLightBandEntities()),
e
}
getLightBandBottomProjection() {

    const e = [],
    t = this.getDeepLightBandEntities();
    for (const o of t) {

        const t = o.getBottomProjection();
        t.contours = o.getBottomProjectionContours(),
        e.push(t)
    }
return e
}
getDeepLightSlotEntities() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  e.push(...t.getDeepLightSlotEntities())
    })),
e.push(...this.getLightSlotEntities()),
e
}
getDeepContents() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  e.push(...t.getDeepContents())
    })),
e.push(...this.getChildrenByClass(P.ParametricModelContent)),
e
}
getSnappedInfo() {

    return this.parameters.snappedInfo
}
setSnappedInfo(e) {

    e  &&  (this.parameters.snappedInfo = e)
}
isCollision() {

    let e = !1;
    const t = this.getLoopOnWallFace();
    if (!t) return !1;
    const o = HSCore.Util.Content.getHostedFace(this);
    if (o  &&  o instanceof c.Face  &&  !(o instanceof y.Ceiling  ||  o instanceof m.Floor))
    for (const i of Object.values(o.contents))
    if (i instanceof b  &&  i  ! ==   this) {

        const o = i.getLoopOnWallFace();
        if (!o) continue;
        const n = l.MathAlg.BoolOperate2d.intersect([t, o]);
        if (!l.MathUtil.isNearlyZero(n.calcArea(), .0025)) {

            e = !0;
            break
        }
}
return e
}
isSizeInRangeByTargetFaceInfo(e) {

    var t,
    o;
    const i = e.outer.slice(0),
    n = this.getInfoByOuter(i, void 0),
    r = {

        W: null   == =  (t = null  ==  n ? void 0 : n.wdh)  ||  void 0   == =  t ? void 0 : t.W,
        H: null   == =  (o = null  ==  n ? void 0 : n.wdh)  ||  void 0   == =  o ? void 0 : o.H,
        D: (null  ==  e ? void 0 : e.D) ? 1e3 * e.D : void 0
    };
return this.isSizeInRange(r)
}
mirror(e) {

    const t = s.PmWallSDK._keyToDoc.get(`${
        this.parameters.uuid
    }^${
    this.id
}`).wallLine;
null  ==  t  ||  t.transform(e.matrix4),
e.type   == =  u.MirrorType.Vertical ? (t.reverse(), this.ZRotation = 180 - this.ZRotation) : this.ZRotation = -this.ZRotation,
super.mirror(e)
}
getLoopOnWallFace() {

    const e = [{

            x: -this.XSize / 2,
            y: this.YSize / 2,
            z: 0
        },
    {

        x: this.XSize / 2,
        y: this.YSize / 2,
        z: 0
    },
{

    x: this.XSize / 2,
    y: this.YSize / 2,
    z: this.ZSize
},
{

    x: -this.XSize / 2,
    y: this.YSize / 2,
    z: this.ZSize
}],
t = new l.Vector3(this.x, this.y, this.z),
o = l.Matrix4.makeRotateZ(-l.MathUtil.degreeToRadius(this.rotation)).applyTranslate(t),
i = [];
e.forEach((e => {

    const t = new l.Vector3(e).transform(o);
    i.push({

        x: t.x,
        y: t.y,
        z: t.z
    })
}));
const n = this.host;
if (!(n  &&  n instanceof HSCore.Model.Face)  ||  n instanceof HSCore.Model.Ceiling  ||  n instanceof HSCore.Model.Floor) return;
const r = (new l.Matrix4).fromArray(n.surfaceObj.localToWorld.toArray()).inverse();
if (!r) return;
const a = [];
return i.forEach((e => {

    const t = new l.Vector3(e).transform(r);
    a.push({

        x: t.x,
        y: t.y
    })
})),
new l.Loop(a)
}
isContentInRoom(e, t = !1) {

    return E.NCPBackgroundWallBaseUtil.isContentInRoom(this, e, t)
}
getIO() {

    return r.NCustomizedParametricModel_IO.instance()
}
}
t.NCPBackgroundWallBase = b,
n.Entity.registerClass(HSConstants.ModelClass.NCPBackgroundWallBase, b)
}
