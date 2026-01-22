/**
 * Module: NCustomizedFeatureModelUtil
 * Original ID: 72517
 * Exports: NCustomizedFeatureModelUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedFeatureModelUtil = void 0;
const i = o(78283),
n = o(55256),
r = o(46973),
a = o(62266);
class s {

    static getContinousFaceItemByLightSlot(e, t) {

        const o = e.getBrep();
        if (!o) return;
        const i = o.getFaces().filter((e => e.tag.startsWith("1-")  ||  e.tag.startsWith("7-"))),
        r = e.relyer;
        if (!r) return;
        let a = [];
        return e.path.forEach((e => {

            var o;
            if (t  &&  !t.includes(e.tag)) return;
            let i = e.getFace();
            i  &&  a.push(i), i = null   == =  (o = e.getTwin())  ||  void 0   == =  o ? void 0 : o.getFace(), i  &&  a.push(i)
        })),
    a = a.filter((e => !!e  &&  i.some((t => {

        const o = t.getSurface(),
        i = e.getSurface();
        return !!o.isCoplanar(i, new n.Tolerance)
    })))),
{

    lightSlotFaces: {

        entity: e,
        meshKeys: i.map((t => e.getMeshKeyByFaceTag(t.tag)))
    },
relyerFaces: {

    entity: r,
    meshKeys: Array.from(new Set(a)).map((e => r.getMeshKeyByFaceTag(e.tag)))
}
}
}
static getContinousLightSlotItemsByRelyerFace(e, t, o) {

    const i = e.getLightSlotEntities();
    if (0   == =  i.length) return [{

            lightSlotFaces: void 0,
            relyerFaces: {

                entity: e,
                meshKeys: [t]
            }
    }];
const n = e.getFaceTagByMeshKey(t);
return i.filter((e => o ? e.path.some((e => {

    if (o.includes(e.tag)) return !0;
    const t = e.getTwin();
    return t  &&  o.includes(t.tag)
})) : e.path.some((e => {

var t, o, i;
return [null   == =  (t = e.getFace())  ||  void 0   == =  t ? void 0 : t.tag, null   == =  (i = null   == =  (o = e.getTwin())  ||  void 0   == =  o ? void 0 : o.getFace())  ||  void 0   == =  i ? void 0 : i.tag].includes(n)
})))).map((e => this.getContinousFaceItemByLightSlot(e)))
}
static getParentByEntityTypes(e, t) {

    let o = e.getUniqueParent();
    for (; o;) {

        if (o.Class  &&  t.includes(o.Class)) return o;
        o = o.getUniqueParent()
    }
}
static ncpBgWallTraverse(e, t) {

    t instanceof i.NCustomizedParametricModel  &&  (e(t), s.ncpBgWallTraverse(e, t.getUniqueParent()))
}
static getObstacleInfos(e) {

    var t;
    const o = [];
    let i = this.getParentByEntityTypes(e, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall]);
    if (!i) {

        if (!(e instanceof r.NCPBackgroundWallBase)) return o;
        i = e
    }
const s = i.getHost();
if (!s  ||  !(s instanceof HSCore.Model.Face)  ||  s instanceof HSCore.Model.Floor) return o;
const l = HSCore.Util.SameLineFace.getSameLineConnectedFaces(s),
c = a.ParametricModelDecorator.getLocalToBaseMatrix(e).inverse(),
d = i.getTargetFaceInfoBySize(void 0).newOuter;
if (!d  ||  !d.length) return o;
const h = i.getInfoByOuter(d, null   == =  (t = i.parameters.targetFaceInfo)  ||  void 0   == =  t ? void 0 : t.D);
if (!h) return o;
const u = h.wallLine,
g = n.Plane.makePlaneByPoints(d.map((e => new n.Vector3(e)))),
p = n.Plane.makePlaneByPointNormal(u.getOrigin(), g.getNorm(), u.getDirection()).getCoord();
if (!c) return o;
const f = p.transformed(c),
m = HSCore.Util.Layer.getEntityBaseHeight(i);
return p.translate({

    x: 0,
    y: 0,
    z: m
}),
l.forEach((e => {

    e.openings.forEach((t => {

        const i = (new n.Matrix4).fromArray(t.getLocalToWorldMatrix().toArray()),
        r = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(t.ID);
        if (!r) return;
        const a = r.getOpeningLoop(e);
        if (!a) return;
        const s = a.map((e => new n.Vector3(e.x, 0, e.y))),
        l = HSCore.Util.Layer.getEntityBaseHeight(t);
        s.forEach((e => {

            e.transform(i), e.add({

                x: 0,
                y: 0,
                z: l
            })
    }));
const c = s.map((e => p.getLocalPtAt(e))),
d = new n.Loop(c);
o.push({

    baseCoord: f,
    coord: p,
    loop: d,
    extruderHeight: HSConstants.Constants.EXTRUDER_DEAULT_HEIGHT
})
})), e.parametricOpenings.forEach((t => {

const i = HSCore.Doc.getDocManager().geometryManager.entityId2GeomObject.get(t.ID);
if (!i) return;
const r = i.getOpeningOuter(e);
if (!r) return;
const {

    points: a,
    extruderHeight: s
} = r, l = HSCore.Util.Layer.getEntityBaseHeight(t), c = a.map((e => (e.add({

x: 0,
y: 0,
z: l
}), p.getLocalPtAt(e)))), d = new n.Loop(c);
o.push({

    baseCoord: f,
    coord: p,
    loop: d,
    extruderHeight: s + HSConstants.Constants.CLIP_DEAFULT_OFFSET
})
}))
})),
o
}
static _getTagByMeshName(e) {

    let t = e.slice(e.lastIndexOf("/") + 1);
    return t.includes("_") ? t = t.slice(0, t.indexOf("_")) : t.includes("-")  &&  (t = t.slice(0, t.indexOf("-"))),
    t
}
static _getBrepShellsInfo(e) {

    var t;
    const o = null   == =  (t = e.parameters)  ||  void 0   == =  t ? void 0 : t.modelData;
    if (o  &&  o.dataModel.brepShells) return o.dataModel.brepShells
}
static getVariableNameByMeshName(e, t) {

    let o;
    if (!t  ||  !e) return;
    const i = this._getTagByMeshName(t);
    let n,
    r = !1;
    const a = e => {

        const t = this._getBrepShellsInfo(e);
        if (t  &&  Array.isArray(t)) {

            for (const e of t) {

                if (r) break;
                const t = "string"  ==  typeof e.eId ? e.eId + "/" + i : i;
                for (const o of e.shells)
                if (o.getFaces().find((e => e.tag   == =  t))) {

                    const o = e.materials.get(t);
                    n = !o  ||  o.regions  &&  o.pats ? e.materials.get("") : e.materials.get(t),
                    r = !0;
                    break
                }
        }
    if (n) {

        const t = n.refVariable,
        i = t  &&  t.includes("#") ? t.split("#")[1] : t;
        if (i) {

            const t = this.getRefRootVariables(e, i);
            o = t[0]
        }
} else e.children  &&  Object.values(e.children).length > 0  &&  e.forEachChild((e => {

!o  &&  (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart)  &&  a(e)
}))
}
};
return a(e),
o
}
static getRefRootVariables(e, t, o) {

    const i = [t];
    if (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart) {

        const t = this.getInstanceInfo(e);
        if (!(null  ==  t ? void 0 : t.refParentVariables)) return [];
        this._coverVariables(e, i, o)
    } else if (e instanceof HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof HSCore.Model.NCustomizedModelMolding  ||  e instanceof HSCore.Model.NCustomizedModelLightBand  ||  e instanceof HSCore.Model.NCPBackgroundWallContent  ||  e instanceof HSCore.Model.ParametricModelContent) {

    const t = e.getUniqueParent();
    if (t  &&  (t instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  t instanceof HSCore.Model.ParametricContentSubpart)) {

        const e = this.getInstanceInfo(t);
        if (!(null  ==  e ? void 0 : e.refParentVariables)) return [];
        this._coverVariables(t, i)
    }
}
return i.flat()
}
static _coverVariables(e, t, o) {

    if (e instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e instanceof HSCore.Model.ParametricContentSubpart) {

        const i = this.getInstanceInfo(e);
        if (i) {

            const e = i.refParentVariables;
            t.flat().forEach(((o, i) => {

                const n = null  ==  e ? void 0 : e.get(o);
                n  &&  (t[i] = n)
            }))
    }
e.parent  &&  (e.parent instanceof HSCore.Model.NCPBackgroundWallSubpart  ||  e.parent instanceof HSCore.Model.ParametricContentSubpart)  &&  e.parent.id  ! ==   o  &&  this._coverVariables(e.parent, t)
}
}
static getInstanceInfo(e) {

    var t,
    o;
    const i = null   == =  (t = e.getUniqueParent().parameters)  ||  void 0   == =  t ? void 0 : t.modelData,
    n = null   == =  (o = null  ==  i ? void 0 : i.dataModel)  ||  void 0   == =  o ? void 0 : o.instances;
    if (n  &&  Array.isArray(n)) return n.find((t => t.eId   == =  e.eId))
}
static getTopLevelModel(e) {

    if (e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit) return e;
    if (e instanceof HSCore.Model.NCPBackgroundWallBase  ||  e instanceof HSCore.Model.NCPBackgroundWallArray  ||  e instanceof HSCore.Model.NCPBackgroundWallContent) {

        const t = this.getParentByEntityTypes(e, [HSConstants.ModelClass.NCustomizedParametricBackgroundWall, HSConstants.ModelClass.NCPBackgroundWallUnit]);
        if (t) return t
    }
}
static checkOverlapWall(e, t, o, i = !0, r = n.Tolerance.LENGTH_EPS) {

    if (t  &&  t.faceInfo) {

        const a = t.faceInfo.baseInfo.surface,
        s = a.getNorm(),
        l = n.Plane.makePlaneByPoints(e.map((e => new n.Vector3(e))));
        if (!l) return !1;
        const c = l.getNorm(),
        d = new n.Vector3(e[0]).transform(o);
        return c.equals(i ? s : s.multiplied(-1))  &&  a.containsPoint(d, r)
    }
return !1
}
}
t.NCustomizedFeatureModelUtil = s
}
