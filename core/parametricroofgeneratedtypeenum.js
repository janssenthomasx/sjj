/**
 * Module: ParametricRoofGeneratedTypeEnum
 * Original ID: 1966
 * Exports: IPropertyPanelData, IInputData, EN_PROPERTY_PANEL_ITEM_TYPE, NCustomizedParametricRoof, NCustomizedParametricRoof_IO, ParametricRoofGeneratedTypeEnum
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
t.IPropertyPanelData = t.IInputData = t.EN_PROPERTY_PANEL_ITEM_TYPE = t.NCustomizedParametricRoof = t.NCustomizedParametricRoof_IO = t.ParametricRoofGeneratedTypeEnum = void 0;
const r = o(24567),
a = o(28394);
Object.defineProperty(t, "EN_PROPERTY_PANEL_ITEM_TYPE", {

    enumerable: !0,
    get: function () {

        return a.EN_PROPERTY_PANEL_ITEM_TYPE
    }
}),
Object.defineProperty(t, "IInputData", {

    enumerable: !0,
    get: function () {

        return a.IInputData
    }
}),
Object.defineProperty(t, "IPropertyPanelData", {

    enumerable: !0,
    get: function () {

        return a.IPropertyPanelData
    }
});
const s = o(55256),
l = o(78283),
c = o(41861),
d = o(55483),
h = o(97842),
u = o(93611),
g = o(55995),
p = o(62781),
f = o(46559);
var m;
! function (e) {

    e[e.AUTO = 0] = "AUTO",
    e[e.DRAW = 1] = "DRAW"
}(m = t.ParametricRoofGeneratedTypeEnum  ||  (t.ParametricRoofGeneratedTypeEnum = {
}));
class y extends l.NCustomizedParametricModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    const r = super.dump(e, void 0, o, i),
    a = r[0];
    return t  &&  t(r, e),
    a.parameters = {

        uuid: e.parameters.uuid,
        propertymp: e.properties,
        roomLoop: null   == =  (n = e.parameters.roomLoop)  ||  void 0   == =  n ? void 0 : n.toString(),
        roomHeight: e.parameters.roomHeight,
        linkWallIds: e.parameters.linkWallIds,
        roofType: e.parameters.roofType
    },
a.gt = e.generatedType,
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

if (super.load(e, t, o), t.parameters  &&  t.parameters.roomLoop) {

    const o = s.Loader.reflect(t.parameters.roomLoop);
    let i = s.Loop.createByRectangle(new s.Vector2(0, 0), new s.Vector2(t.XLength, t.YLength)).scale(1e3);
    o  &&  1   == =  o.length  &&  (i = o[0]),
    e.parameters = {

        uuid: t.parameters.uuid,
        roomLoop: i,
        roomHeight: t.parameters.roomHeight,
        linkWallIds: t.parameters.linkWallIds,
        roofType: t.parameters.roofType
    },
e.parameters.propertytree = e.generatePropertyPanelDatas(t.parameters.propertymp)
}
e.__generatedType = void 0  ! ==   t.gt ? t.gt : m.AUTO;
const i = e.parameters.roomLoop;
e.initRoofDocument(i, !1, !0)
}
}
t.NCustomizedParametricRoof_IO = y;
class C extends l.NCustomizedParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.__generatedType = m.AUTO,
        this.parameters = {
        },
    this._dirtyClip = !1,
    this._signalHook = new g.SignalHook(this),
    this._signalHook.listen(this.signalClipDirty, (() => {

        this._dirtyClip = !0
    }))
}
destroy() {

    var e;
    null   == =  (e = this._clipTask)  ||  void 0   == =  e  ||  e.delete(),
    this._signalHook.unlistenAll(),
    super.destroy()
}
initByMeta(e, t = void 0, o = !1, i = !1, n) {

    super.initByMeta(e, t, o),
    e.userFreeData.parametricMeta  ||  (e.userFreeData.parametricMeta = JSON.stringify(e.userFreeData));
    const r = e.userFreeData.parametricMeta;
    this.metadata.parametricMeta = r;
    const a = JSON.parse(r);
    this.parameters.roofType = a.roofType,
    this.parameters.roomHeight = (null  ==  n ? void 0 : n.roomHeight)  ||  this.doc.scene.activeLayer.height,
    this.parameters.linkWallIds = (null  ==  n ? void 0 : n.linkWallIds)  ||  [],
    o  &&  this.initRoof(void 0, o)
}
generatePropertyPanelDatas(e) {

    const t = this.map2record(e),
    o = a.RoofSDK.getRoofData(this.parameters.uuid, this.id, t);
    return null  ==  o ? void 0 : o.propertyPanelData
}
getModelData(e) {

    return a.RoofSDK.getRoofData(this.parameters.uuid, this.id, e)
}
initRoof(e, t, o) {

    void 0  ! ==   (null  ==  o ? void 0 : o.roomHeight)  &&  (this.parameters.roomHeight = o.roomHeight),
    (null  ==  o ? void 0 : o.linkWallIds)  &&  (this.parameters.linkWallIds = o.linkWallIds);
    const i = e ? d.RoofUtil.calcLoop(e) : s.Loop.createByRectangle(new s.Vector2(0, 0), new s.Vector2(this.metadata.XLength, this.metadata.YLength)).scale(1e3);
    i.isValid() ? this.initRoofDocument(i, t) : c.Logger.console.assert(!1, "room loop is not valid!")
}
_enableClip() {

    return !!this._dirtyClip  &&  !(this.isFlagOn(r.EntityFlagEnum.hidden)  ||  this.getParentsInPath().some((e => e.isFlagOn(r.EntityFlagEnum.hidden))))
}
_clipGeom(e) {

    const t = d.RoofUtil.getRoofObstacleInfos(this);
    if (!t  ||  0   == =  t.size) return e;
    const o = (t, o) => {

        const i = this.getMeshKeyByFaceTag(t),
        n = o[0].baseCoord;
        let r = {

            faces: new Map,
            edges: new Map
        };
    e.faces.has(i)  &&  r.faces.set(i, e.faces.get(i)),
    e.edges.has(i)  &&  r.edges.set(i, e.edges.get(i));
    const a = d.RoofUtil.getAnotherFaceInPair(this, t);
    if (a) {

        const t = this.getMeshKeyByFaceTag(a.tag);
        e.faces.has(t)  &&  r.faces.set(t, e.faces.get(t)),
        e.edges.has(t)  &&  r.edges.set(t, e.edges.get(t))
    }
r = p.GraphicsCutter.getInstance().clipGeomByObstacles(r, o, n);
for (const [t, o] of r.faces) e.faces.set(t, o);
for (const [t, o] of r.edges) e.edges.set(t, o)
};
for (const [e, i] of t) 0  ! ==   i.length  &&  this.getFaceByTag(e)  &&  o(e, i);
return e
}
dirtyClipGeometry(e) {

    super.dirtyClipGeometry(),
    this._clipTask = f.NCPClipTaskManager.addClipTask(this.id, this._clipGeom.bind(this), this)
}
getUnClippedGraphicsData(e) {

    return this._loadGraphicsData(!0, !0, e)
}
getGraphicsData(e) {

    var t;
    if (!this._graphicsData) {

        let o = super.getGraphicsData(e);
        this._enableClip() ? (o = this.getUnClippedGraphicsData(e), o = this._clipTask ? this._clipTask.run(o) : this._clipGeom(o)) : null   == =  (t = this._clipTask)  ||  void 0   == =  t  ||  t.delete(),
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
return n(this, void 0, void 0, (function* () {

    return new Promise((t => n(this, void 0, void 0, (function* () {

        var o;
        if (!this._graphicsData) {

            let t = e.getGraphicsData.call(this);
            this._enableClip() ? (t = this.getUnClippedGraphicsData(), t = this._clipTask ? this._clipTask.run(t) : this._clipGeom(t)) : null   == =  (o = this._clipTask)  ||  void 0   == =  o  ||  o.delete(), this._graphicsData = t
        }
    this._dirtyClip = !1, t(this._graphicsData)
}))))
}))
}
filterFacesForFill(e) {

    var t;
    const o = {

        faces: new Map,
        edges: new Map
    },
i = Array.from(e.faces.keys()),
n = new Map;
for (const e of i) {

    const o = this.getFaceTagByMeshKey(e).split(">");
    if (o.length > 2) {

        const i = o[0] + ">" + o[1];
        n.has(i)  ||  n.set(i, []),
        null   == =  (t = n.get(i))  ||  void 0   == =  t  ||  t.push(e)
    }
}
if (0   == =  n.size) return e;
const r = e => {

    const t = this.getFaceTagByMeshKey(e).split(">");
    if (t.length > 2) return !0;
    const o = t[0] + ">" + t[1];
    return !n.has(o)
};
return e.faces.forEach(((e, t) => {

    r(t)  &&  o.faces.set(t, e)
})),
e.edges.forEach(((e, t) => {

    r(t)  &&  o.edges.set(t, e)
})),
e.updatedEdges  &&  (o.updatedEdges = new Map, e.updatedEdges.forEach(((e, t) => {

    r(t)  &&  o.updatedEdges.set(t, e)
}))),
e.updatedFaces  &&  (o.updatedFaces = new Map, e.updatedFaces.forEach(((e, t) => {

    r(t)  &&  o.updatedFaces.set(t, e)
}))),
o.contents = e.contents,
o.removedGroupDocIds = e.removedGroupDocIds,
o
}
_listenToOpeningChanges() {

    const e = this.getUniqueParent();
    e instanceof u.Layer  &&  (Object.values(e.openings).forEach((e => {

        var t;
        (null   == =  (t = e.host)  ||  void 0   == =  t ? void 0 : t.id)   == =  this.id  &&  this._signalHook.listen(e.signalDirty, (e => {

            "geometry"   == =  e.data.type  &&  (this.dirtyClipGeometry(), this.dirty())
        }))
})), Object.values(e.parametricOpenings).forEach((e => {

var t;
(null   == =  (t = e.host)  ||  void 0   == =  t ? void 0 : t.id)   == =  this.id  &&  this._signalHook.listen(e.signalDirty, (e => {

    "geometry"   == =  e.data.type  &&  (this.dirtyClipGeometry(), this.dirty())
}))
})))
}
isBottomFace(e) {

    if (e.getSurface().isPlane()) {

        const t = e.getCenterNorm(),
        o = s.Vector3.Z().reverse();
        if (t.dot(o) > 1e-6) return !0
    }
return !1
}
getBottomFaces() {

    const e = [];
    return this.breps.forEach((t => {

        const o = _.chunk(this.getLocalToWorldMatrix().toArray(), 4);
        t.clone().transform(o).getFaces().forEach((t => {

            this.isBottomFace(t)  &&  e.push(t)
        }))
})),
e
}
getPartFaces() {

    const e = {

        top: [],
        side: [],
        bottom: []
    },
t = _.chunk(this.getLocalToWorldMatrix().toArray(), 4),
o = s.Vector3.Z();
return this.breps.forEach((i => {

    i.clone().transform(t).getFaces().forEach((t => {

        if (t.getSurface().isPlane()) {

            const i = t.getCenterNorm().dot(o);
            i > 1e-6 ? e.top.push(t) : i < -1e-6 ? e.bottom.push(t) : e.side.push(t)
        }
}))
})),
e
}
getPartFaceIds() {

    const e = {

        top: [],
        side: [],
        bottom: []
    },
t = _.chunk(this.getLocalToWorldMatrix().toArray(), 4),
o = s.Vector3.Z();
return this.breps.forEach((i => {

    i.clone().transform(t).getFaces().forEach((t => {

        if (t.getSurface().isPlane()) {

            const i = t.getCenterNorm().dot(o);
            i > 1e-6 ? e.top.push(this.getMeshKeyByFaceTag(t.tag)) : i < -1e-6 ? e.bottom.push(this.getMeshKeyByFaceTag(t.tag)) : e.side.push(this.getMeshKeyByFaceTag(t.tag))
        }
}))
})),
e
}
setParamsToRoof(e) {

    const t = new Map(this.defaultmaterialmap);
    this.constructBrep(e),
    this.defaultmaterialmap = t,
    this.refreshFaceMaterial(),
    this._updateOpenings(),
    this._dirty()
}
refreshFaceMaterial(e, t = {
}) {

super.refreshFaceMaterial(e, t)
}
getThickness(e) {

    const t = d.RoofUtil.getRoofParamNodes(this).find((e => e.name.startsWith("thickness"))),
    o = t  &&  t.value;
    if (this.isPyramidRoof()) {

        if (!e) return o;
        const t = this.getFaceByTag(e);
        if (!t) return o;
        const i = d.RoofUtil.getPyramidalCorrespondingFaceByFaceTag(this, e);
        if (!i) return o;
        const n = t.getCentroidPoint();
        return 1e3 * s.MathAlg.CalculateDistance.pointToSurface(n, i.getSurface())
    }
return o
}
_updateOpenings() {

    this.openings.forEach((e => {

        const t = this.getThickness(e.getHostRoofFaceId());
        void 0  ! ==   t  &&  (e.thickness = t / 1e3);
        const o = e.getHostRoofFaceId();
        o  &&  e.updateRotationAndPosOnRoof(this, o, {

            x: e.x,
            y: e.y,
            z: e.z
        })
})),
this.parametricOpenings.forEach((e => {

    void 0  ! ==   this.getThickness(e.getHostRoofFaceId())  &&  e.refreshParamByRoofHost();
    const t = e.getHostRoofFaceId();
    t  &&  e.updateRotationAndPosOnRoof(this, t, {

        x: e.x,
        y: e.y,
        z: e.z
    })
})),
this.dirtyClipGeometry()
}
updateDirection(e, t = 0) {

    if (this.metadata.parametricMeta  &&  this.parameters.uuid) {

        const o = new s.Loop(e),
        i = o.getBoundingBox().getCenter(),
        n = o.clone().translate(i.reversed()).getAllCurves(),
        r = a.RoofSDK.updateLoop(this.parameters.uuid, this.id, n, n[t]);
        if (!r  ||  !r.dataModel.brepShells) return;
        this.parameters.modelData = r,
        this.parameters.roomLoop = o,
        this.breps = r.dataModel.brepShells.map((e => e.shells)).flat()  ||  [],
        this.refreshFaceMaterial()
    }
}
initRoofDocument(e, t, o) {

    const i = this.parameters.roomHeight,
    n = a.RoofSDK.openDocument(JSON.stringify(JSON.parse(this.metadata.parametricMeta)), this.id, {

        loop: e,
        height: i,
        unitScale: .001
    });
n ? (this.parameters.uuid = n, this.parameters.roomLoop = e, this.parameters.roomHeight = i, this.constructBrep(void 0, t, o), o  &&  this.refreshFaceMaterial(), this._dirty(), this._listenToOpeningChanges()) : c.Logger.console.assert(!1, "RoofSDK.openDocument failed!")
}
_dirty() {

    this.dirtyChildModels(!0),
    this.dirty(),
    this.dirtyClipGeometry()
}
getIO() {

    return y.instance()
}
getGraphicsOption(e, t = !0, o = !1) {

    const i = super.getGraphicsOption(e, t, o);
    return i.isRoof = !0,
    i
}
getFaceProjectionPlane(e, t) {

    if (e.includes("/")) {

        if (!t) {

            const o = this.getGraphicsData().faces.get(e);
            if (!o) return;
            t = o
        }
    if (t.surface.isPlane()  &&  t.surface  &&  t.facePaths[0]  &&  t.facePaths[0][0]) {

        const e = t.surface.getOrigin(),
        o = new THREE.Plane,
        i = t.surface.getCoord(),
        n = i.getDz(),
        r = i.getDx();
        return o.setFromNormalAndCoplanarPoint(new THREE.Vector3(n.x, n.y, n.z), new THREE.Vector3(e.x, e.y, e.z)),
        o.xRay = new THREE.Vector3(r.x, r.y, r.z),
        o
    }
} else c.Logger.console.assert("dotMesh"   == =  e, "please input meshKey for getFaceProjection")
}
getLoopInWorld() {

    var e,
    t;
    return null   == =  (t = null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.roomLoop)  ||  void 0   == =  t ? void 0 : t.clone().scale(.001)
}
get openings() {

    const e = [],
    t = this.getUniqueParent();
    return t instanceof u.Layer ? (Object.values(t.openings).forEach((t => {

        var o;
        (null   == =  (o = t.host)  ||  void 0   == =  o ? void 0 : o.id)   == =  this.id  &&  e.push(t)
    })), e) : e
}
get parametricOpenings() {

    const e = [],
    t = this.getUniqueParent();
    return t instanceof u.Layer ? (Object.values(t.parametricOpenings).forEach((t => {

        var o;
        (null   == =  (o = t.host)  ||  void 0   == =  o ? void 0 : o.id)   == =  this.id  &&  e.push(t)
    })), e) : e
}
getNCPLocalToWorldMatrix() {

    return (new s.Matrix4).fromArray(this.getLocalToWorldMatrix().toArray())
}
isPyramidRoof() {

    return "Pyramid"   == =  this.parameters.roofType
}
getPatchedFaceMeshKey(e) {

    const t = this.getFaceTagByMeshKey(e),
    o = this.faceIds,
    i = t.split(">"),
    n = o.filter((e => {

        const t = this.getFaceTagByMeshKey(e).split(">");
        return t.length > i.length  &&  i.every(((e, o) => e   == =  t[o]))
    }));
return n.length > 0 ? n : []
}
}
i([(0, h.EntityField)()], C.prototype, "generatedType", void 0),
t.NCustomizedParametricRoof = C,
r.Entity.registerClass(HSConstants.ModelClass.NCustomizedParametricRoof, C)
}
