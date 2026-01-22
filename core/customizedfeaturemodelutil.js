/**
 * Module: CustomizedFeatureModelUtil
 * Original ID: 41607
 * Exports: CustomizedFeatureModelUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedFeatureModelUtil = void 0;
const i = o(15150),
n = o(39078),
r = o(62266),
a = o(32441);
t.CustomizedFeatureModelUtil = class {

    static copyFrom(e) {

        let t;
        if (e instanceof HSCore.Model.CustomizedBackgroundWall ? t = new HSCore.Model.CustomizedBackgroundWall : e instanceof HSCore.Model.CustomizedCeilingModel ? t = new HSCore.Model.CustomizedCeilingModel : e instanceof HSCore.Model.CustomizedPlatform ? t = new HSCore.Model.CustomizedPlatform : e instanceof HSCore.Model.NCustomizedBackgroundWall ? t = new HSCore.Model.NCustomizedBackgroundWall : e instanceof HSCore.Model.NCustomizedCeilingModel ? t = new HSCore.Model.NCustomizedCeilingModel : e instanceof HSCore.Model.NCustomizedPlatform  &&  (t = new HSCore.Model.NCustomizedPlatform), !t) return;
        const o = this.getClonedDumpData(e);
        return e instanceof HSCore.Model.CustomizedBackgroundWall ? this.cloneFromJSON(o.dumps, o.context, t) : e instanceof HSCore.Model.NCustomizedBackgroundWall  &&  this.cloneFromNJSON(o.dumps, o.context, t),
        t
    }
static cloneFromJSON(e, t, o) {

    o.load(e[0], t);
    const i = t.idMap,
    n = this.updateLightSlotParameters(o, i);
    this.updateLightBandParameters(o, i),
    this.updateMoldingParameters(o, i, n),
    o.rebuildAfterLoad(),
    this.updateFaceMaterial(o, i, n),
    HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(o)
}
static cloneFromNJSON(e, t, o) {

    e[0].ignoreGenerateBrep = !0,
    o.load(e[0], t),
    this.updateNCustomizedModelMaterial(o, t),
    o.generateBrep(),
    this.updateNCustomizedFeatureModelChildren(o, t)
}
static pasteTo(e, t, o) {

    HSCore.Util.Content.addContent(e);
    const i = e.content;
    i.sketch.convert3dMatrix = o,
    this.updateBackgroundNormal(i),
    this.autoFitBackground(i, t, o)  ||  i.sketch.dirtyGeometry(),
    e.content instanceof HSCore.Model.CustomizedBackgroundWall  &&  (HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(i), Array.from(i.faceMaterials.values()).forEach((e => {

        e.mixpaint
    })), i.dirtyFaceMaterial(Array.from(i.faceMaterials.keys())))
}
static autoFitBackground(e, t, o, i = {
}) {

const n = e.sketch,
r = !this.isSameMatrix(n.convert3dMatrix, o, 1e-4);
r  &&  (n.convert3dMatrix = o);
const a = n.background.getFirstPolygonOuter(),
s = a  &&  HSCore.Util.Math.getBounds(a),
l = HSCore.Util.Math.getBounds(t.outer);
s  &&  l  &&  this.autoAdjustSketch(n, s, l);
let c = !1;
return n.isSameBackground(t) ? r  &&  (n.dirtyGeometry(), c = !0) : (i.keepBackgroundCurve = !1, n.changeBackground(t, i), c = !0),
c
}
static collectSketchModelsByHost(e) {

    const t = [],
    o = [],
    i = [];
    return e.forEach((e => {

        if (e)
        if (e instanceof HSCore.Model.Ceiling) !o.includes(e)  &&  o.push(e);
        else {

            if (e instanceof HSCore.Model.Floor) return;
            if (e instanceof HSCore.Model.Wall) !t.includes(e)  &&  t.push(e);
            else {

                const o = e.getUniqueParent();
                o instanceof HSCore.Model.Wall  &&  !t.includes(o)  &&  t.push(o)
            }
    }
})),
t.forEach((e => {

    e.forEachContent((e => {

        (e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedSketchModel)  &&  i.push(e)
    }))
})),
o.forEach((e => {

    e.forEachContent((e => {

        (e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedSketchModel)  &&  i.push(e)
    }))
})),
i
}
static autoFitSketchModels(e) {

    e.forEach((e => {

        if (!(e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.NCustomizedSketchModel)) return;
        e.sketch.transact();
        const t = e.getHost();
        if (!(null  ==  t ? void 0 : t.getUniqueParent())) return;
        let o = {

            outer: [],
            holes: []
        },
    i = new THREE.Matrix4;
    const n = {
    };
if (t instanceof HSCore.Model.Ceiling) {

    const e = HSCore.Util.Face.getCeilingBound(t);
    o = {

        outer: e.outer,
        holes: e.holes
    }, i = e.convert3dMatrix
} else if (t instanceof HSCore.Model.Face) {

let e = [];
t instanceof HSCore.Model.Floor ? n.hasBackground = !1 : e = HSCore.Util.SameLineFace.getSameLineConnectedFaces(t);
const r = HSCore.Util.SameLineFace.getSameLineFacesBound(t, e)  ||  {

    outer: [],
    holes: [],
    convert3dMatrix: i
};
o = {

    outer: r.outer,
    holes: r.holes
}, i = r.convert3dMatrix
}
o.outer.length > 0  &&  HSCore.Util.CustomizedFeatureModel.autoFitBackground(e, o, i, n)
}))
}
static updateSketchModel(e) {

    const t = e.getHost();
    t  &&  Object.values(t.contents).filter((e => e instanceof HSCore.Model.NCustomizedSketchModel)).length > 1 ? HSCore.Util.Content.removeCustomizedModel(e) : !e.parent  ||  e.parent.roomBuilder.mirrorBuilding  ||  e instanceof HSCore.Model.CustomizedPlatform  ||  e instanceof HSCore.Model.NCustomizedPlatform  ||  HSCore.Util.CustomizedFeatureModel.autoFitSketchModels([e])
}
static getClonedDumpData(e) {

    const t = new Map,
    o = new Map,
    n = e.dump(void 0, !0, {

        materialsData: o,
        productsMap: t
    }),
r = {
},
a = new Map,
s = function (e) {

    i.EntityUtil.saveMetadata(e, t)
};
for (const [, t] of e.faceMaterials) t.patterns  &&  Object.values(t.patterns).forEach((e => {

    HSCore.Util.State.collectStates(e, (e => {

        const t = e.dump();
        t.length > 0  &&  (r[e.id] = t[0])
    }), this), HSCore.Util.Constraint.collectConstraints(e, (e => {

    const t = e.dump();
    t.length > 0  &&  a.set(e.id, t[0])
}), this), s(e), e.forEachChild((e => s(e)))
}));
const l = new Map,
c = new Map,
d = new Map,
h = new Map,
u = {

    data: {
    },
materialsData: o,
statesData: r,
constraintsData: a,
states: {
},
entities: {
},
materials: new Map,
constraints: {
},
productsMap: t,
idGenerator: i.EntityUtil.createIDGeneratorForClone(l, HSCore.Util.IDGeneratorType.Entity),
materialIdGenerator: HSCore.Util.Entity.createIDGeneratorForClone(d, HSCore.Util.IDGeneratorType.Material),
stateIdGenerator: HSCore.Util.Entity.createIDGeneratorForClone(c, HSCore.Util.IDGeneratorType.State),
constraintIdGenerator: HSCore.Util.Entity.createIDGeneratorForClone(h, HSCore.Util.IDGeneratorType.Constraint),
idMap: l,
duringRestore: !0
};
return u.productsMap.set(e.metadata.id, e.metadata),
e.getMoldingEntities().forEach((e => {

    u.productsMap.set(e.metadata.id, e.metadata)
})),
n.forEach((e => {

    u.data[e.id] = e
})),
{

    dumps: n,
    context: u
}
}
static replaceWithNewFaceId(e, t, o = void 0) {

    if (!e) return;
    const i = (e, t) => {

        if (!t) return e;
        for (const o of t)
        if (e.includes(o[0])) {

            e = e.replace(new RegExp(o[0], "g"), o[1]);
            break
        }
    return e
},
n = /customizedfeaturemodel_1\/(\d+)\//i.exec(e)  ||  /customized_feature_model_(\d+)</i.exec(e);
if (n  &&  n.length  >=  2) {

    const r = t.get(n[1]);
    if (!r) return i(e, o);
    let a = e.replace(`/${
        n[1]
    }/`, `/${
    r
}/`);
return a = a.replace(`model_${
    n[1]
}`, `model_${
r
}`),
i(a, o)
}
return i(e, o)
}
static updateLightSlotParameters(e, t) {

    const o = new Map;
    return e.getLightSlotEntities().forEach((e => {

        e.parameters.path = void 0;
        const i = e.parameters.options;
        i.faceMeshName  &&  (i.faceMeshName = this.replaceWithNewFaceId(i.faceMeshName, t)), i.faceMeshNames  &&  (i.faceMeshNames = i.faceMeshNames.map((e => this.replaceWithNewFaceId(e, t)))), i.relativeIndices  &&  (i.relativeIndices = i.relativeIndices.map((e => this.replaceWithNewFaceId(e, t))));
        const n = `manualAddLightSlot_${
            HSCore.Util.String.randomGUID()
        }`;
    o.set(i.lightSlotId, n), i.lightSlotId = n, i.validateNormal = void 0, i.validateNormals = void 0
})),
o
}
static updateLightBandParameters(e, t) {

    e.getLightBandEntities().forEach((o => {

        const i = o.parameters.options;
        i  &&  i.lightBandId.startsWith("manualAddLightBand") ? (o.parameters.path = void 0, i.faceMeshName  &&  (i.faceMeshName = this.replaceWithNewFaceId(i.faceMeshName, t)), i.faceMeshNames  &&  (i.faceMeshNames = i.faceMeshNames.map((e => this.replaceWithNewFaceId(e, t)))), i.relativeIndices  &&  (i.relativeIndices = i.relativeIndices.map((e => this.replaceWithNewFaceId(e, t)))), i.lightBandId = HSCore.Util.String.randomGUID(), i.validateNormal = void 0, i.validateNormals = void 0) : e.removeLightBandEntity(o)
    }))
}
static updateMoldingParameters(e, t, o) {

    e.getMoldingEntities().forEach((e => {

        e.parameters.path = void 0, e.parameters.wholePath = void 0;
        const i = e.parameters.options;
        i.faceMeshName  &&  (i.faceMeshName = this.replaceWithNewFaceId(i.faceMeshName, t, o)), i.faceMeshNames  &&  (i.faceMeshNames = i.faceMeshNames.map((e => this.replaceWithNewFaceId(e, t, o)))), i.relativeIndices  &&  (i.relativeIndices = i.relativeIndices.map((e => this.replaceWithNewFaceId(e, t, o)))), i.moldingId = `molding<manualAddMolding_${
            HSCore.Util.String.randomGUID()
        }>`, i.validateNormal = void 0
}))
}
static updateFaceMaterial(e, t, o) {

    const i = (i, n) => {

        const r = i.clone();
        r.mixpaint.clearFaceGroup();
        const a = [];
        i.mixpaint.getFaceIds().forEach((e => {

            const s = this.replaceWithNewFaceId(e, t, o);
            r.mixpaint.faceGroupBoundMap[s] = i.mixpaint.faceGroupBoundMap[e], r.mixpaint.faceGroupId  +=  r.mixpaint.faceGroupId ? ";" + s : s, n.add(e), a.push({

                newId: s,
                oldId: e
            })
    })),
a.forEach((t => {

    const o = i;
    o.mixpaint = r.mixpaint, e.setFaceMaterial(t.newId, o), e.removeFaceMaterial(t.oldId)
}))
},
r = (e, r) => {

    const s = new Set;
    r.forEach(((r, l) => {

        if (s.has(l)) return;
        const c = this.replaceWithNewFaceId(l, t, o);
        r instanceof HSCore.Material.Material  &&  r.mixpaint  &&  r.mixpaint.faceGroupId ? i(r, s) : r instanceof HSCore.Material.Material ? (e.removeFaceMaterial(l), s.add(l), n.MaterialUtil.isMixPaintMaterial(r)  ||  r.createUniquePolygon(a.BackgroundPathUtil.getCurvePath(e, c), e, c), e.setFaceMaterial(c, r)) : (e.matMap.set(c, r), e.matMap.delete(l))
    }))
};
if (e.faceMaterials.size > 0  &&  r(e, e.faceMaterials), e.matMap.size > 0) {

    const t = new Map;
    e.matMap.forEach(((e, o) => {

        t.set(o, e)
    })),
r(e, t)
}
}
static updateBackgroundNormal(e) {

    const t = e.getFrontProjectionPlane();
    e.getLightSlotEntities().forEach((o => {

        if (o.parameters.backgroundFaceNormal) {

            const i = t.normal.clone();
            o.parameters.backgroundFaceNormal = i;
            const n = o.parameters.options.lightSlotId,
            r = WebCADModelAPI.setDocumentParameters(e.webCADDocument, n, {

                backgroundFaceNormal: i
            });
        r  &&  e.setWebCADDocumentQuietly(r)
    }
})),
e.getMoldingEntities().forEach((o => {

    if (o.parameters.backgroundNormal_molding) {

        const i = t.normal.clone();
        o.parameters.backgroundNormal_molding = i;
        const n = o.parameters.options.moldingId,
        r = WebCADModelAPI.setDocumentParameters(e.webCADDocument, n, {

            backgroundNormal_molding: i
        });
    r  &&  e.setWebCADDocumentQuietly(r)
}
}))
}
static autoAdjustSketch(e, t, o) {

    const i = e.getAllCurves();
    if (0   == =  i.length) return;
    const n = i.some((e => e instanceof HSCore.Model.Circle2d  ||  e instanceof HSCore.Model.CircleArc2d));
    let r = o[2] / t[2],
    a = o[3] / t[3];
    if (n  &&  (r = r > a ? a : r, a = a > r ? r : a), HSCore.Util.Math.nearlyEquals(r, 1)  &&  HSCore.Util.Math.nearlyEquals(a, 1)) return;
    const s = t[0] + t[2] / 2,
    l = t[1] + t[3] / 2;
    e.applyTransform(1, 1, -s, -l),
    e.applyTransform(r, a, 0, 0);
    const c = {

        x: o[0] + o[2] / 2,
        y: o[1] + o[3] / 2
    };
e.applyTransform(1, 1, c.x, c.y)
}
static isSameMatrix(e, t, o = HSCore.Util.Math.defaultTolerance) {

    let i = !0;
    for (let n = 0; i  &&  n < 16  &&  (i = HSCore.Util.Math.nearlyEquals(e.elements[n], t.elements[n], o), i); n++);
    return i
}
static updateNCustomizedFeatureModelChildren(e, t) {

    const o = t.idMap;
    e.forEachChild((i => {

        if (!(i instanceof r.NCustomizedModelMolding  ||  i instanceof r.NCustomizedModelLightSlot  ||  i instanceof r.NCustomizedModelLightBand)) return;
        const n = i,
        a = _.cloneDeep(null  ==  n ? void 0 : n.parameters);
        a.pathCoedge3dsTags = null  ==  a ? void 0 : a.pathCoedge3dsTags.map((e => e.split("|").map((e => o.get(e))).join("|"))), a.faceTag  &&  (a.faceTag = null  ==  a ? void 0 : a.faceTag.split("|").map((e => o.get(e))).join("|")), a.relyerId = e.id, n.parameters = a, n instanceof r.NCustomizedModelLightSlot  &&  this.updateNCustomizedModelMaterial(n, t)
    }))
}
static updateNCustomizedModelMaterial(e, t) {

    const o = t.idMap,
    i = new Map,
    n = new Map,
    a = (t, i) => {

        const n = t.clone();
        n.mixpaint.clearFaceGroup();
        const r = [];
        t.mixpaint.getFaceIds().forEach((i => {

            const a = s(i, o, e.id);
            n.mixpaint.faceGroupBoundMap[a] = t.mixpaint.faceGroupBoundMap[i], n.mixpaint.faceGroupId  +=  n.mixpaint.faceGroupId ? ";" + a : a, r.push({

                newId: a,
                oldId: i
            })
    })),
r.forEach((e => {

    const o = t;
    o.mixpaint = n.mixpaint;
    const r = e.newId.split("/"),
    a = r[r.length - 1],
    s = {

        material: o,
        sketchComId: a,
        tag: a
    };
i.set(a, s)
}))
},
s = (e, t, o) => {

    if (e) return e.replace(/(\d+)/g, (e => t.get(e)  ||  o))
};
for (const [t, i] of e.defaultmaterialmap) {

    const e = o.get(t);
    if (!e) continue;
    const r = {

        material: i.material.clone(),
        sketchComId: e,
        tag: e
    };
n.set(e, r)
}
for (const [t, n] of e.facematerialmap) {

    let s;
    if (e instanceof r.NCustomizedModelLightSlot) {

        const e = t.split("-");
        s = e[0] + "-" + e[1].split("|").map((e => o.get(e))).join("|")
    } else s = o.get(t);
if (!s  ||  i.has(s)) continue;
if (n.material instanceof HSCore.Material.Material  &&  n.material.mixpaint  &&  n.material.mixpaint.faceGroupId  &&  (a(n.material, i), i.has(s))) continue;
const l = {

    material: n.material.clone(),
    sketchComId: s,
    tag: s
};
i.set(s, l)
}
e.defaultmaterialmap = n,
e.facematerialmap = i
}
static getNCustomizedModelAutoGroupData(e, t) {

    const o = [],
    i = [],
    n = t.filter((t => e.faceIds.includes(t)));
    if (e instanceof r.NCustomizedModelLightSlot) {

        const t = e.parent;
        n.forEach((n => {

            o.push(n), i.push({

                entity: e,
                faceMeshKey: n
            });
        const r = e.getFaceTagByMeshKey(n);
        (null  ==  t ? void 0 : t.getContinousFaceByLightSlot(e.id, r)).forEach((e => {

            o.includes(e)  ||  (o.push(e), i.push({

                entity: t,
                faceMeshKey: e
            }))
    }))
}))
} else {

const t = n.map((t => {

    if (t.includes(e.tag)) return o.push(t), i.push({

        entity: e,
        faceMeshKey: t
    }), e.getFaceTagByMeshKey(t)
}));
e.getLightSlotContinousFaceBySketch(t).forEach((e => {

    o.includes(e.faceMeshKey)  ||  (o.push(e.faceMeshKey), i.push({

        entity: e.lightSlot,
        faceMeshKey: e.faceMeshKey
    }))
}))
}
return [o,
    i]
}
}
}
