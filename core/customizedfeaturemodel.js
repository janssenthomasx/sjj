/**
 * Module: CustomizedFeatureModel
 * Original ID: 10653
 * Exports: CustomizedFeatureModel_IO, CustomizedFeatureModel
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedFeatureModel_IO = t.CustomizedFeatureModel = void 0;
const i = o(43113),
n = o(84202),
r = o(24567),
a = o(30522),
s = o(55995),
l = o(40747),
c = o(32441);
class d extends i.CustomizedModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = e;
    return n[0].sketch = r._sketch.id,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e,
n = t.sketch  ||  t._sketch;
i._sketch = r.Entity.loadFromDumpById(n, o),
e.addChild(i._sketch, !1),
e.bindSketchSignal(),
o.duringRestore  ||  e.rebuildAfterLoad(),
i._webCADDocument  &&  HSCore.Util.Version.isEarlierThan(o.version, "0.13")  &&  e.migrateMixPaintBackground(),
i._webCADDocument  &&  HSCore.Util.Version.isEarlierThan(o.version, "0.14")  &&  e.migrateMixpaintRCP()
}
}
t.CustomizedFeatureModel_IO = d;
class h extends i.CustomizedModel {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.signalSketchDirty = new s.Signal(this),
        this._sketchSignalHook = new s.SignalHook(this)
    }
get sketch() {

    return this._sketch  ||  (this._sketch = new n.DecorateSketch2d, this.addChild(this._sketch), this.bindSketchSignal()),
    this._sketch
}
_setHost(e) {

    if (!e  &&  this.isFlagOff(HSCore.Model.EntityFlagEnum.removed)) {

        const e = "failed to set CustomizedFeatureModel host: invalid input host!",
        t = {

            errorStack: new Error(e),
            description: e,
            errorInfo: {

                modelId: this.id,
                function: "setCustomizedFeatureModelHost"
            }
    };
log.error(e, "HSCore.CustomizedFeatureModelHost", !0, t)
}
super._setHost(e)
}
rebuildAfterLoad() {

    const e = this._generateWebDoc(!0);
    this._webCADDocument = e ? e.webCADDocument : void 0,
    this.getLightSlotEntities().forEach((e => {

        e.applyToCustomizedModel(this)  ||  delete this._children[e.id]
    })),
this.getMoldingEntities().forEach((e => {

    e.applyToCustomizedModel(this)  ||  delete this._children[e.id]
})),
this.getLightBandEntities().forEach((e => {

    e.applyToCustomizedModel(this)  ||  delete this._children[e.id]
}));
const t = new Map;
for (const [e, o] of this._matMap) o instanceof HSCore.Material.MaterialData ? t.set(e, o.toJson()) : t.set(e, o);
this._webCADDocument = WebCADModelAPI.setFPMaterialData(this._webCADDocument, t, void 0)
}
_onCopyFace2d(e) {

    if (e  &&  e.data  &&  e.data.sourceId  &&  e.data.copyId) {

        const t = e.data.sourceAffectedFaceInfo,
        o = e.data.copiedAffectedFaceInfo;
        this.webCADDocument = WebCADModelAPI.cloneGroupChildren(this.webCADDocument, e.data.sourceId, e.data.copyId, {

            sourceAffectedId: t ? t.outerFaceId : "",
            sourceAffecteHoleIdx: t ? t.innerWireIndex : 0,
            copiedAffectedId: o ? o.outerFaceId : "",
            copiedAffectedHoleIdx: o ? o.innerWireIndex : 0
        }),
    HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(this)
}
}
onChildDirty(e, t) {

    t  &&  t.type   == =  a.EntityEventType.Geometry  &&  this.dirty(),
    super.onChildDirty(e, t)
}
_onAddFace2d(e) {

    this.forEachChild((e => {

        (e instanceof HSCore.Model.CustomizedModelLightSlot  ||  e instanceof HSCore.Model.CustomizedModelMolding)  &&  (e.applyToCustomizedModel(this), e.dirtyGeometry())
    }));
const t = new Map;
for (const [e, o] of this._matMap) t.set(e, o.toJson());
this._webCADDocument = WebCADModelAPI.setFPMaterialData(this._webCADDocument, t, void 0)
}
bindSketchSignal() {

    this._sketchSignalHook.unlistenAll(),
    this._sketch  &&  (this._sketchSignalHook.listen(this._sketch.signalDirty, this.onSketchDirty), this._sketchSignalHook.listen(this._sketch.face2dCopied, this._onCopyFace2d), this._sketchSignalHook.listen(this._sketch.face2dAdded, this._onAddFace2d), this._sketchSignalHook.listen(this._sketch.signalBuildComplete, this.rebuildDoc))
}
onSketchDirty(e) {

    e  &&  e.data  &&  ![a.EntityEventType.Geometry].includes(e.data.type)  ||  this.rebuildDoc(e)
}
rebuildDoc(e) {

    this._matMap = this.getMaterialData();
    const t = this.webCADDocument,
    o = this._generateWebDoc();
    if (this.webCADDocument = o ? o.webCADDocument : void 0, o  &&  this.webCADDocument) {

        const i = e  &&  e.data  &&  e.data.copyFacePropsPairs;
        this._updateNewFaceMaterials(this._matMap, i),
        this.signalWebCADDocChanged.dispatch(),
        this.setMaterialData(this._matMap, !1, !1),
        WebCADModelAPI.tagUpdatedSketchGroupIds(this.webCADDocument, t, o.updatedSketchFaceIds)
    }
this.refreshFaceMaterial()
}
_updateNewFaceMaterials(e, t) {

    const o = this.faceIds,
    i = (e, t) => t.indexOf(`${
        e
    }<bottomFace>`)  >=  0;
t  &&  t.forEach((t => {

    const n = o.find((e => i(t.srcId, e))),
    r = o.find((e => i(t.destId, e)));
    if (!n  ||  !r) return;
    const a = e.get(n);
    if (a) e.set(r, this.cloneMaterial(a));
    else {

        const e = this.getFaceMaterial(n);
        e  &&  this.setFaceMaterial(r, this.cloneMaterial(e))
    }
}), this)
}
_to3dPointArray(e, t) {

    return e.map((e => this._to3dPoint(e, t)))
}
_to3dPoint(e, t) {

    if (!this._sketch) return;
    let o = new THREE.Vector3(e.x, e.y, 0);
    return o = o.applyMatrix4(this._sketch.convert3dMatrix),
    new THREE.Vector3(o.x - t.x, o.y - t.y, o.z - t.z)
}
_getExtrudePlane(e) {

    if (!this._sketch) return;
    const t = this._sketch.getBackgroundOuter();
    if (!t) return;
    const o = this._to3dPointArray(t, e);
    return GeLib.PolygonUtils.getPlaneFromPolygon(o)
}
_connectArcPoints(e, t) {

    const o = (() => {

        const e = [t.outerLoop];
        e.xPushCollection(t.innerLoops);
        const o = [];
        return e.forEach((e => {

            e.curves.forEach((e => {

                e instanceof HSCore.Model.CircleArc2d  &&  o.push(e)
            }))
    })), o
})();
if (e.length  >=  2) {

    const t = e[0],
    i = e[e.length - 1];
    o.some((e => HSCore.Util.Math.isSamePoint(t, e.start)  &&  HSCore.Util.Math.isSamePoint(i, e.end)  ||  HSCore.Util.Math.isSamePoint(i, e.start)  &&  HSCore.Util.Math.isSamePoint(t, e.end)))  &&  e.push(t)
}
}
_splitPoints(e) {

    const t = new Map;
    e.forEach(((e, o) => {

        e.id  &&  (t.has(e.id) ? t.get(e.id).push(o) : t.set(e.id, [o]))
    }));
const o = Array.from(t.values());
let i;
if (o.length > 1  &&  (i = o.reduce(((e, t) => (t.length > 1  &&  (e = e.concat(t)), e)), [])), i  &&  i.length > 1) {

    const t = [];
    i.sort(((e, t) => e - t)),
    i = [...i,
        i[0]];
    for (let o = 0; o < i.length - 1; o++) {

        const n = i[o],
        r = i[o + 1];
        let a;
        a = n < r ? e.slice(n, r + 1) : e.slice(n).concat(e.slice(0, r + 1)),
        t.push(a)
    }
return t
}
return [e]
}
_getExtrudePaths(e, t) {

    const o = [e.outerLoop];
    o.xPushCollection(e.innerLoops);
    const i = [];
    return o.forEach((o => {

        let n = [];
        if (1   == =  o.curves.length  &&  o.curves[0] instanceof HSCore.Model.Circle2d) {

            const e = o.curves[0];
            n.push(e.topPoint, e.topPoint)
        } else n = o.points;
    let r = this._splitPoints(n);
    r.length > 1  &&  (r = r.sort(((e, t) => Math.abs(HSCore.Util.Math.AreaOfPolygon(t)) - Math.abs(HSCore.Util.Math.AreaOfPolygon(e)))));
    for (const o of r) {

        this._connectArcPoints(o, e);
        const n = this._to3dPointArray(o, t);
        i.push(n)
    }
})),
i
}
_getUpdatedClockWise(e) {

    return e.clockwise
}
_getArcInfo(e, t, o) {

    const i = [e.outerLoop];
    i.xPushCollection(e.innerLoops);
    const n = [];
    return i.forEach((e => {

        e.curves.forEach((e => {

            let o, i;
            if (e instanceof HSCore.Model.Circle2d) o = e.topPoint, i = e.topPoint;
            else if (e instanceof HSCore.Model.CircleArc2d) {

                const t = this._getUpdatedClockWise(e);
                o = t ? e.start : e.end, i = t ? e.end : e.start
            }
        if (o  &&  i) {

            const r = this._to3dPoint(o, t),
            a = this._to3dPoint(i, t);
            let s = 40;
            if (!GeLib.VectorUtils.isPointEqual(r, a)) {

                const t = new THREE.Vector3(e.start.x - e.center.x, e.start.y - e.center.y, 0).normalize(),
                o = new THREE.Vector3(e.end.x - e.center.x, e.end.y - e.center.y, 0).normalize();
                s = GeLib.VectorUtils.angleToIn2PI(t, o, e.clockwise ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 0, 1)) / Math.PI * 20, s = Math.round(Math.round(10 * s) / 10), s = Math.max(s, 6)
            }
        n.push({

            start: r,
            end: a,
            id: e.id,
            center: this._to3dPoint(e.center, t),
            radius: e.radius,
            segments: s
        })
}
}))
})),
n
}
_getExtrudeDirection() {

    return 1
}
_getZOffsetScale() {

    return 1
}
_getSketchFacesBoundInfo() {

    if (!this._sketch) return;
    const e = [];
    let t = Number.MIN_VALUE;
    return this._sketch.faces.forEach((o => {

        const i = o.outerLoop.bound;
        if (!i.isValid()) return;
        e.push({

            x: i.left,
            y: i.top
        }, {

        x: i.left,
        y: i.top + i.height
    }, {

    x: i.left + i.width,
    y: i.top
}, {

x: i.left + i.width,
y: i.top + i.height
});
const n = this.sketch.getExtrusionValue(o.id);
n > t  &&  (t = n)
})),
{

    sketchBound: HSCore.Util.Math.getBounds(e),
    maxValue: t
}
}
_initModelParameters() {

    if (!this._sketch) return;
    let e = new THREE.Vector3(0, 0, 0),
    t = new THREE.Vector3(0, 0, 0);
    const o = this._getSketchFacesBoundInfo();
    if (!o) return;
    const i = o.sketchBound;
    if (i) {

        let n = new THREE.Vector3(i[0], i[1], 0);
        n = n.applyMatrix4(this._sketch.convert3dMatrix);
        const r = o.maxValue;
        let a = new THREE.Vector3(i[0] + i[2], i[1] + i[3], r);
        a = a.applyMatrix4(this._sketch.convert3dMatrix);
        const s = r * this._getZOffsetScale() * this._getExtrudeDirection();
        e = new THREE.Vector3(i[0] + i[2] / 2, i[1] + i[3] / 2, s),
        e = e.applyMatrix4(this._sketch.convert3dMatrix),
        t = new THREE.Vector3(i[0] + i[2] / 2, i[1] + i[3] / 2, 0),
        t = t.applyMatrix4(this._sketch.convert3dMatrix),
        this.x = e.x,
        this.y = e.y,
        this.z = e.z,
        this.XLength = Math.abs(a.x - n.x),
        this.YLength = Math.abs(a.y - n.y),
        this.ZLength = Math.abs(a.z - n.z)
    }
return {

    center: e,
    relativeCenter: t
}
}
getFrontProjectionPlane() {

    if (!this._sketch) return;
    const e = (new THREE.Matrix4).getInverse(this.getLocalToWorldMatrix());
    let t = this._sketch.convert3dMatrix.clone();
    t = t.premultiply(e);
    let o = [new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(1, -1, 0)];
    o = o.map((e => e.applyMatrix4(t)));
    const i = (new THREE.Plane).setFromCoplanarPoints(o[0], o[1], o[2]);
    let n = new THREE.Vector3(1, 0, 0);
    return n.applyMatrix4(t),
    n = n.sub(o[0]),
    i.xRay = n,
    i
}
_generateWebDoc(e) {

    const t = {

        webCADDocument: void 0,
        updatedSketchFaceIds: []
    };
if (!this._sketch) return;
if (!this._sketch.convert3dMatrix) return t;
let o = {

    docId: "customizedfeaturemodel_1",
    apiVersion: this._apiVersion,
    contentType: this.contentType.getTypeString()
};
const i = this._initModelParameters();
if (!i) return t;
const n = i.center,
r = (new THREE.Vector3).subVectors(i.relativeCenter, n),
a = this._getExtrudePlane(n);
if (!a) return t;
if (this._sketch.faces.some((e => 0   == =  Object.keys(e.children).length))) return t;
const s = [];
this._sketch.faces.forEach(((e, t) => {

    const i = this._getArcInfo(e, n, a.normal),
    l = {

        paths: this._getExtrudePaths(e, n),
        arcInfo: i,
        plane: a,
        deltaVector: r,
        xRay: a.xRay,
        targetNormal: a.normal,
        customData: {

            userDefinedId: `customized_feature_model_${
                e.id
            }`,
        needNotClipper: !0
    }
},
c = this.sketch.getExtrusionValue(e.id),
d = WebCADModelAPI.extrudePathAsGroupBody(o, l, c, e.id, this._webCADDocument, this._matMap);
o = d.webCADDocument, d.isUpdated  &&  s.push(e.id)
}));
const l = WebCADModelAPI.tagUpdatedSketchGroupIds(o, this._webCADDocument, s);
if (!e  &&  l  &&  l.removedAffectedIds  &&  Object.values(this.children).forEach((e => {

    (e instanceof HSCore.Model.CustomizedModelMolding  &&  l.removedAffectedIds.includes(e.moldingId)  ||  e instanceof HSCore.Model.CustomizedModelLightSlot  &&  l.removedAffectedIds.includes(e.lightSlotId)  ||  e instanceof HSCore.Model.CustomizedModelLightBand  &&  l.removedAffectedIds.includes(e.lightBandId))  &&  this.removeChild(e)
})), this._webCADDocument) {

const e = WebCADModelAPI.reconstructOriginChildren(o, this.webCADDocument);
e  &&  e.webCADDocument  &&  (o = e.webCADDocument, (e.reconstructedIds  ||  []).forEach((e => {

    const t = this.getChildByWebDocId(e);
    if (t  &&  (t.dirtyGeometry(), t instanceof HSCore.Model.CustomizedModelMolding  ||  t instanceof HSCore.Model.CustomizedModelLightSlot  ||  t instanceof HSCore.Model.CustomizedModelLightBand)) {

        const e = t.getParameters();
        e  &&  -1   == =  e.error  &&  (t.parameters.options = Object.assign(t.parameters.options, e.options))
    }
})), (e.reconstrucFailedIds  ||  []).forEach((e => {

const t = this.getChildByWebDocId(e);
t  &&  this.removeChild(t)
})))
}
return t.webCADDocument = o,
t.updatedSketchFaceIds = s,
t
}
onFaceMaterialChanged(e) {

    this.sketch.dirtyMaterial({

        faceIds: e
    })
}
cloneMaterial(e) {

    var t;
    if (e instanceof l.Material) {

        const o = e.clone();
        return null   == =  (t = o.mixpaint)  ||  void 0   == =  t  ||  t.clearFaceGroup(),
        o
    }
return e.clone()
}
getBottomFaceId(e = "") {

    const t = this.getGraphicsData()  &&  this.getGraphicsData().faces;
    if (!t) return null;
    let o = "customizedfeaturemodel_1/";
    e  &&  (o  +=  `${
        e
    }/`);
for (const [e, i] of t)
if (e.startsWith(o)  &&  e.endsWith("<bottomFace>")) return e;
return null
}
setBottomFaceMaterial(e) {

    const t = this.getBottomFaceId();
    if (t)
    if (e instanceof HSCore.Material.Material)
    if (e.mixpaint) {

        const o = c.BackgroundPathUtil.getCurvePath(this, t);
        e.mixpaint.updateBackgroundPolygon(o);
        const i = e.clone();
        i.mixpaint.faceGroup.faceGroupId  &&  i.mixpaint.faceGroup.clear(),
        i.mixpaint.faceId = t,
        this.setFaceMaterial(t, i)
    } else this.setFaceMaterialData(t, e.getMaterialData());
else this.setFaceMaterialData(t, e.clone())
}
getBottomFaceMaterial() {

    const e = this.getBottomFaceId();
    return e  &&  (this.getFaceMaterial(e)  ||  this.getFaceMaterialData(e))
}
getIO() {

    return d.instance()
}
getMetadataFilterKeys() {

    return null
}
onChildAdded(e) {

    super.onChildRemoved(e),
    e instanceof HSCore.Model.DecorateSketch2d  &&  (this._sketch = e, this.bindSketchSignal())
}
}
t.CustomizedFeatureModel = h,
r.Entity.registerClass(HSConstants.ModelClass.CustomizedFeatureModel, h)
}
