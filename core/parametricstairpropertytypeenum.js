/**
 * Module: ParametricStairPropertyTypeEnum
 * Original ID: 32638
 * Exports: NCustomizedParametricStairs, NCustomizedParametricStairs_IO, ParametricStairRotationDirectionEnum, ParametricStairHandrailSideEnum, ParametricStairTypeEnum, ParametricStairMaterialPartTypeEnum, ParametricStairPropertyTypeEnum
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedParametricStairs = t.NCustomizedParametricStairs_IO = t.ParametricStairRotationDirectionEnum = t.ParametricStairHandrailSideEnum = t.ParametricStairTypeEnum = t.ParametricStairMaterialPartTypeEnum = t.ParametricStairPropertyTypeEnum = void 0;
const i = o(24567),
n = o(28394);
Object.defineProperty(t, "ParametricStairPropertyTypeEnum", {

    enumerable: !0,
    get: function () {

        return n.EN_STAIRS_PROPERTY_PANEL_TYPE
    }
}),
Object.defineProperty(t, "ParametricStairMaterialPartTypeEnum", {

    enumerable: !0,
    get: function () {

        return n.EN_STAIRS_MATERIAL_PART_TYPE
    }
}),
Object.defineProperty(t, "ParametricStairTypeEnum", {

    enumerable: !0,
    get: function () {

        return n.EN_STAIRS_TYPE
    }
}),
Object.defineProperty(t, "ParametricStairHandrailSideEnum", {

    enumerable: !0,
    get: function () {

        return n.HandrailSides
    }
}),
Object.defineProperty(t, "ParametricStairRotationDirectionEnum", {

    enumerable: !0,
    get: function () {

        return n.RotationDirections
    }
});
const r = o(55256),
a = o(78283),
s = o(41861),
l = o(98307),
c = o(86998),
d = o(30522),
h = o(31192),
u = o(28775),
g = o(93611);
class p extends a.NCustomizedParametricModel_IO {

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
        stairsType: e.parameters.stairsType
    },
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

super.load(e, t, o),
t.parameters  &&  (e.parameters = {

    uuid: t.parameters.uuid,
    stairsType: t.parameters.stairsType
}, e.parameters.propertytree = e.generatePropertyPanelDatas(t.parameters.propertymp)),
e.initStairsDocument(!1, !0)
}
}
t.NCustomizedParametricStairs_IO = p;
class f extends a.NCustomizedParametricModel {

    constructor() {

        super(...arguments),
        this.parameters = {
        }
}
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o),
    e.userFreeData.parametricMeta  ||  (e.userFreeData.parametricMeta = JSON.stringify(e.userFreeData));
    const i = e.userFreeData.parametricMeta;
    this.metadata.parametricMeta = i;
    const n = JSON.parse(i);
    this.parameters.stairsType = n.stairsType,
    o  &&  this.initStairs(o)
}
generatePropertyPanelDatas(e) {

    const t = this.map2record(e),
    o = n.StairsSDK.getStairsData(this.parameters.uuid, this.id, t);
    return null  ==  o ? void 0 : o.propertyPanelData
}
getPropertyMap() {

    var e;
    return n.StairsSDK.getPropertyMap(null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.propertytree)
}
getFaceIdsByPartType(e) {

    const t = [];
    if (this.parameters  &&  this.parameters.modelData) {

        const o = this.parameters.modelData,
        {

            parts: i,
            brepShells: n
        } = o.dataModel;
    if (i  &&  (null  ==  n ? void 0 : n.length)) {

        const o = i[e];
        n.forEach((e => {

            const i = "string"  ==  typeof e.eId ? parseInt(e.eId) : e.eId;
            o.includes(i)  &&  e.shells.forEach((e => e.getFaces().forEach((e => t.push(this.getMeshKeyByFaceTag(e.tag))))))
        }))
}
}
return t
}
getPartMaterialMap() {

    const e = new Map;
    if (this.parameters  &&  this.parameters.modelData) {

        const t = this.parameters.modelData,
        {

            parts: o,
            brepShells: i
        } = t.dataModel;
    if (o) {

        const t = Object.entries(o);
        null  ==  i  ||  i.forEach((o => {

            var i, n;
            const r = "string"  ==  typeof o.eId ? parseInt(o.eId) : o.eId,
            a = t.find((e => e[1].includes(r)));
            if (a) {

                const t = a[0];
                if (!e.get(t)) {

                    const r = null   == =  (n = null   == =  (i = o.shells[0])  ||  void 0   == =  i ? void 0 : i.getFaces()[0])  ||  void 0   == =  n ? void 0 : n.tag,
                    a = this.facematerialmap.get(r)  ||  this.defaultmaterialmap.get(r);
                    (null  ==  a ? void 0 : a.material)  &&  e.set(t, a.material)
                }
        }
}))
}
}
return e
}
getNeedUpdateFaceInfos() {

    if (this.parameters  &&  this.parameters.modelData) {

        const e = this.parameters.modelData,
        {

            parts: t,
            brepShells: o
        } = e.dataModel;
    if (t  &&  (null  ==  o ? void 0 : o.length)) {

        const e = {
        },
    t = {
    };
this.facematerialmap.forEach((o => {

    const i = o.tag,
    n = o.material,
    r = i.split(">");
    if (2   == =  r.length) {

        const o = r[0];
        t[o] ? t[o].push(i) : (t[o] = [i], e[o] = {

            material: n
        })
}
}));
const i = [];
if (o.forEach((e => {

    const o = e.eId + "",
    n = t[o];
    n  &&  e.shells.forEach((e => {

        e.getFaces().forEach((e => {

            if (!n.includes(e.tag)) {

                const t = i.find((e => e.eId   == =  o));
                t ? t.tags.push(e.tag) : i.push({

                    eId: o,
                    tags: [e.tag]
                })
        }
}))
}))
})), i.length) return i.map((t => ({

faceIds: t.tags.map((e => this.getMeshKeyByFaceTag(e))),
material: e[t.eId].material
})))
}
}
}
getModelData(e, t = !1) {

    const o = t ? super.getPropertyRecord() : e;
    return n.StairsSDK.getStairsData(this.parameters.uuid, this.id, o)
}
initStairs(e) {

    this.initStairsDocument(e)
}
isBottomFace(e) {

    if (e.getSurface().isPlane()) {

        const t = e.getCenterNorm(),
        o = r.Vector3.Z().reverse();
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
getPropertyRecord(e) {

    const t = {
    },
o = this.getPropertyMap();
if (e)
for (const i of Object.keys(e)) {

    const n = o.get(i);
    void 0  ! ==   n ? t[n.name] = e[i] : t[i] = e[i]
}
return t
}
getDefaultPropertyValueMap() {

    var e;
    const t = new Map;
    if (null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.modelData) {

        const e = this.parameters.modelData,
        o = Array.from(this.getPropertyMap());
        e.defaultVariables.forEach(((e, i) => {

            const n = o.find((e => {

                var t;
                return (null   == =  (t = e[1])  ||  void 0   == =  t ? void 0 : t.name)   == =  i
            }));
        n  &&  t.set(n[0], e)
    }))
}
return t
}
_clearNonexistentMaterial() {

    const e = this.breps.reduce(((e, t) => e.concat(t.getFaces().map((e => e.tag)))), []);
    Array.from(this.defaultmaterialmap.keys()).forEach((t => {

        e.includes(t)  ||  this.defaultmaterialmap.delete(t)
    }))
}
updateDefaultMaterial(e) {

    this._clearNonexistentMaterial(),
    super.updateDefaultMaterial(e)
}
setParamsToStairs(e) {

    var t;
    (null   == =  (t = this.parameters)  ||  void 0   == =  t ? void 0 : t.modelData)  &&  (this.__XScale = 1, this.__YScale = 1, this.__ZScale = 1, this.constructBrep(e), this.refreshFaceMaterial(), this._dirty())
}
getMeshKeyByFaceTag(e) {

    const t = this.getFaceByTag(e);
    return t ? this.tag + "/" + t.getShell().tag + "/" + t.tag : ""
}
initStairsDocument(e, t) {

    const o = n.StairsSDK.openDocument(JSON.stringify(JSON.parse(this.metadata.parametricMeta)), this.id, {

        unitScale: .001
    });
o ? (this.parameters.uuid = o, this.constructBrep(void 0, e, t), this._dirty()) : s.Logger.console.assert(!1, "RoofSDK.openDocument failed!")
}
_dirty() {

    this.dirtyChildModels(!0),
    this.dirty()
}
getIO() {

    return p.instance()
}
getGraphicsOption(e, t = !0, o = !1) {

    const i = super.getGraphicsOption(e, t, o);
    return i.isStairs = !0,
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
} else s.Logger.console.assert("dotMesh"   == =  e, "please input meshKey for getFaceProjection")
}
getBrepsForTopProjection() {

    const e = [];
    if (this.parameters  &&  this.parameters.modelData) {

        const t = this.parameters.modelData;
        if (t.dataModel) {

            const {

                brepShells: o,
                parts: i
            } = t.dataModel;
        if (o  &&  i) {

            const t = 0   == =  i.tread.length ? i.main : i.tread;
            t.length > 0  &&  o.forEach((o => {

                const i = "string"  ==  typeof o.eId ? parseInt(o.eId) : o.eId;
                t.includes(i)  &&  e.push(...o.shells)
            }))
    }
}
}
return e.length > 0 ? e : this.breps
}
getMainBox() {

    const e = new r.Box3;
    if (this.parameters  &&  this.parameters.modelData) {

        const t = this.parameters.modelData;
        if (t.dataModel) {

            const {

                brepShells: o,
                parts: i
            } = t.dataModel;
        if (o  &&  i) {

            const t = [];
            t.push(...i.main, ...i.tread, ...i.kick),
            t.length > 0  &&  o.forEach((o => {

                const i = "string"  ==  typeof o.eId ? parseInt(o.eId) : o.eId;
                t.includes(i)  &&  o.shells.forEach((t => {

                    e.union(t.getBoundingBox())
                }))
        }))
}
}
}
return e
}
updatePositionFromMeta() {

}
generateChildren() {

    this._dirty()
}
refreshBoundInternal() {

    const e = this.getTopProjection(),
    t = e  &&  e.contours;
    if (t  &&  t.length > 0) {

        const e = t[0].map((e => new c.BigXY(e.x * this.XScale, e.y * this.YScale))),
        o = this.boundInternal;
        o.reset();
        const i = new THREE.Vector2,
        n = new THREE.Vector2(this.x, this.y),
        r = THREE.Math.degToRad(-this.rotation  ||  0);
        this.outline = e.map((e => {

            const t = new THREE.Vector2(e.x, e.y);
            return t.rotateAround(i, r), t.add(n), o.appendPoint(t), t
        }))
} else {

const e = {

    x: 0,
    y: 0
},
t = this.boundInternal;
t.reset();
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: this.XSize / 2,
    y: this.YSize / 2
}, this.rotation).add(this);
this.outline[3] = i,
this.outline[2] = n,
this.outline[1] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
this.outline[0] = {

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
}
onFieldChanged(e, t, o) {

    ["XScale",
        "YScale",
        "ZScale"].includes(e) ? ("ZScale"   == =  e  &&  this.moveAttachedContents("z", (t - o) * this.ZLength + this.z), this.dirty({

        type: d.EntityEventType.Geometry
    }, {
}), this._boundDirty = !0, this.verifyFaceMoldingAffect()) : super.onFieldChanged(e, t, o)
}
setShellDefaultMaterial(e) {

    var t,
    o;
    const i = e.materials.get("");
    if (!i) return;
    const n = u.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(i),
    a = null   == =  (o = ((null   == =  (t = e.shells[0])  ||  void 0   == =  t ? void 0 : t.getFaces())  ||  [])[0])  ||  void 0   == =  o ? void 0 : o.tag,
    s = a ? this.defaultmaterialmap.get(a) : void 0;
    e.shells.forEach((e => {

        e.getFaces().forEach((e => {

            const t = this.facematerialmap.get(e.tag);
            if ((null  ==  t ? void 0 : t.material)  &&  t.material instanceof HSCore.Material.Material) {

                const o = new HSCore.Material.MaterialDecorator(t.material).getMaterials().materials[0].seekId;
                if (o   == =  n.seekId) return void this.setFaceMaterialPolygon(t.material, e.tag, o)
            }
        const o = !e.tag.includes("s")  &&  e.getSurface().getType()   == =  r.EN_GEO_ELEMENT_TYPE.EN_PLANE;
        this.defaultmaterialmap.get(e.tag)  ||  (s ? this.setMaterialData(e.tag, s.material) : this.setFaceDefaultMaterial(e.tag, i, o, n))
    }))
}))
}
constructBrep(e, t, o = !1) {

    this._innerLightBandGraphicsData = void 0,
    super.constructBrep(e, t, o)
}
getLightBandData() {

    const e = super.getLightBandData();
    if (this.parameters  &&  this.parameters.modelData) {

        const t = this.parameters.modelData.dataModel.lightBands;
        if (t  &&  t.length > 0) {

            const o = this.getInnerLightBandGraphicsData();
            o  &&  t.forEach(((t, i) => {

                t.shells.forEach(((t, n) => {

                    const a = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this),
                    s = new THREE.Vector3,
                    l = new THREE.Quaternion,
                    c = new THREE.Vector3;
                    a.decompose(s, l, c);
                    const d = new THREE.Euler;
                    d.setFromQuaternion(l);
                    const u = t.clone().transform(r.Matrix4.makeRotateX(-r.CONST.PI_2)),
                    g = `innerLightBand_${
                        this.id
                    }_${
                    i
                }_${
                n
            }`,
        p = h.OBJConverter.getInstance().brep2obj(u),
        f = {

            faces: new Map,
            edges: new Map
        };
    o.faces.forEach(((e, t) => {

        e.sketchModelData.documentId   == =  g  &&  f.faces.set(t, e)
    })), o  &&  e.push({

    docId: g,
    x: s.x,
    y: s.z,
    z: -s.y,
    rotation: THREE.Math.degToRad(d.z / Math.PI * 180),
    XScale: c.x,
    YScale: c.z,
    ZScale: c.y,
    obj: p,
    graphicsData: f
})
}))
}))
}
}
return e
}
getInnerLightBandGraphicsData() {

    if (!this._innerLightBandGraphicsData  &&  this.parameters  &&  this.parameters.modelData) {

        const e = this.parameters.modelData.dataModel.lightBands;
        if (e  &&  e.length > 0) {

            const t = {

                faces: new Map,
                edges: new Map
            },
        o = {

            isCeiling: !1,
            entityTag: this.tag,
            getEdge: !1,
            useHighResolution: !0,
            useDynamicResolution: !1,
            isLightSlot: !1,
            isLightband: !0,
            isMolding: !1,
            sketchModelType: "LIGHTBAND",
            documentId: this.tag
        };
    e.forEach(((e, i) => {

        e.shells.forEach(((e, n) => {

            o.documentId = `innerLightBand_${
                this.id
            }_${
            i
        }_${
        n
    }`;
const r = l.ModelGraphicsHelper.getInstance().getGraphicsData(e, o);
for (const [e, o] of r.faces) t.faces.set(e, o);
for (const [e, o] of r.edges) t.edges.set(e, o)
}))
})),
this._innerLightBandGraphicsData = t
}
}
return this._innerLightBandGraphicsData
}
isInHouse() {

    const e = this.getUniqueParent();
    if (e instanceof g.Layer) {

        const t = e.slabBuilder.getGlobalPaths().filter((e => e.outer  &&  e.outer.length > 2)).map((e => new r.Loop(e.outer)));
        if (t.length > 0) {

            this.refreshBoundInternal();
            const e = new r.Loop(this.outline.map((e => new r.Vector2(e.x, e.y))));
            if (e.isValid())
            for (let o = 0; o < t.length; o++)
            if (r.MathAlg.PositionJudge.loopToLoop(e, t[o])  ! ==   r.MathAlg.LoopLoopPositonType.OUT) return !0
        }
}
return !1
}
_calc2DProjection(e, t) {

    let o = 1e6,
    i = 0;
    const n = [],
    a = e.map((e => t.getCurve2d(e)));
    let l = [];
    if (!a  ||  !a.length) return {

        paths: n,
        realPaths: l,
        distance: o,
        perimeter: i
    };
const d = a,
h = [];
for (let a = 0; a < e.length; a++) {

    const l = e[a],
    u = d[a];
    if (i  +=  l.getLength(), u instanceof r.Line2d) {

        const e = l.getStartPt(),
        i = l.getEndPt(),
        r = u.getStartPt(),
        a = u.getEndPt();
        n.push({

            startPoint: r,
            endPoint: a
        });
    const s = t.distanceToPoint(e),
    d = t.distanceToPoint(i);
    s < o  &&  (o = s),
    d < o  &&  (o = d),
    h.push(new c.BigXY(e.x, -e.y))
} else if (u instanceof r.Arc2d) {

const e = u.discrete(),
i = l.getStartPt(),
r = l.getEndPt();
for (let t = 0; t < e.length - 1; t++) {

    const o = e[t],
    i = e[t + 1];
    n.push({

        startPoint: o,
        endPoint: i
    })
}
const a = t.distanceToPoint(i),
s = t.distanceToPoint(r);
a < o  &&  (o = a),
s < o  &&  (o = s)
} else s.Logger.console.assert(!1, "unconsidered curve type, please check!")
}
return l = d,
{

    paths: n,
    realPaths: l,
    distance: o,
    perimeter: i,
    contours: h.length > 0 ? [h] : void 0,
    defaultIntensity: 200
}
}
getLightBandBottomProjection() {

    var e;
    const t = [];
    if (this.parameters  &&  this.parameters.modelData) {

        const o = null   == =  (e = this.getPropertyMap().get(n.EN_STAIRS_PROPERTY_PANEL_TYPE.STEP_HEIGHT))  ||  void 0   == =  e ? void 0 : e.value,
        i = this.parameters.modelData.dataModel.lightBands;
        i  &&  i.length > 0  &&  i.forEach((e => {

            e.shells.forEach(((e, i) => {

                e.getFaces().filter((e => e.getSurface().getNorm().equals(r.Vector3.Z()))).forEach((e => {

                    const n = e.getCoedge3ds().map((e => e.getCurve())),
                    a = (void 0  ! ==   o ? o / 1e3 : .145) * i,
                    s = r.Plane.makePlaneByPointNormal(new r.Vector3(0, 0, a), new r.Vector3(0, 0, -1), new r.Vector3(1, 0, 0)),
                    l = this._calc2DProjection(n, s);
                    l.paths.length > 0  &&  t.push(l)
                }))
        }))
}))
}
return t
}
getTopProjectOption() {

    const e = [];
    return this.getBrepsForTopProjection().forEach((t => {

        t.getFaces().forEach((t => {

            const o = t.getSurface();
            o.isPlane()  &&  !o.getNorm().equals(r.Vector3.Z())  &&  e.push(t.tag)
        }))
})),
{

    entityTag: this.tag,
    excludeFaceTags: e
}
}
getStairsHandrail2DPaths() {

    var e;
    if (!this.parameters.uuid) return [];
    const t = this.getPropertyMap().get(n.EN_STAIRS_PROPERTY_PANEL_TYPE.HANDRAIL_THICKNESS),
    o = (t ? t.value : 60) / 1e3;
    let i;
    if ((null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.modelData)  &&  (i = this.parameters.modelData.handrailSweepPaths), !i) {

        i = n.StairsSDK.getStairsHandrailSweepPaths(this.parameters.uuid, this.id);
        const e = {

            x: -this.XLength / 2,
            y: -this.YLength / 2,
            z: 0
        },
    t = r.Matrix4.makeScale(r.Vector3.O(), .001).applyTranslate(e);
    i.forEach((e => {

        e.forEach((e => {

            e.forEach((e => e.transform(t)))
        }))
}))
}
const a = [],
l = r.Plane.XOY();
return i.forEach((e => {

    e.forEach((e => {

        const t = [];
        if (e.forEach((e => {

            if (e.getLength() > 1e-6) try {

                if (e.isSmoothPoly3d()) {

                    const o = e.getSegments();
                    o.length > 0  &&  o.forEach((e => {

                        const o = l.getCurve2d(e);
                        o  &&  o.getLength() > 1e-6  &&  t.push(o)
                    }))
            } else {

            const o = l.getCurve2d(e);
            o  &&  o.getLength() > 1e-6  &&  t.push(o)
        }
} catch (e) {

s.Logger.console.warn("Failed to convert 3D curve to 2D:", e)
}
})), t.length > 0) {

const e = o / 2,
i = [],
n = [];
if (t.forEach((t => {

    i.push(r.OffsetCurve2d.makeByOffset(t, e)), n.push(r.OffsetCurve2d.makeByOffset(t, -e).reverse())
})), n.reverse(), i.length > 0  &&  n.length > 0) {

const e = [],
t = i[0].getStartPt(),
o = n[n.length - 1].getEndPt();
if (e.push(new r.Line2d(o, t)), i.length > 1) {

    let o = t;
    for (let t = 0; t < i.length - 1; t++) {

        const n = i[t],
        a = i[t + 1],
        s = r.MathAlg.Intersect.curve2ds(n.clone().extend(n.getLength(), !0), a.clone().extend(a.getLength(), !1));
        if (s.length > 0) {

            const t = new r.Line2d(o, s[0].point);
            e.push(t), o = s[0].point
        }
}
e.push(new r.Line2d(o, i[i.length - 1].getEndPt()))
} else e.push(...i);
const s = i[i.length - 1].getEndPt(),
l = n[0].getStartPt(),
c = new r.Line2d(s, l);
if (e.push(c), n.length > 1) {

    let t = l;
    for (let o = 0; o < n.length - 1; o++) {

        const i = n[o],
        a = n[o + 1],
        s = r.MathAlg.Intersect.curve2ds(i.clone().extend(i.getLength(), !0), a.clone().extend(a.getLength(), !1));
        if (s.length > 0) {

            const o = new r.Line2d(t, s[0].point);
            e.push(o), t = s[0].point
        }
}
e.push(new r.Line2d(t, n[n.length - 1].getEndPt()))
} else e.push(...n);
a.push(e)
}
}
}))
})),
a
}
autoHeightByLayerHeight() {

    var e;
    const t = this.getDefaultPropertyValueMap().get(n.EN_STAIRS_PROPERTY_PANEL_TYPE.HEIGHT),
    o = this.getDefaultPropertyValueMap().get(n.EN_STAIRS_PROPERTY_PANEL_TYPE.STEP_NUMBER);
    let i = HSCore.Util.Layer.getActiveLayer();
    const a = this.parent;
    a instanceof HSCore.Model.Layer  &&  (i = a);
    const s = i.next,
    l = s ? s.slabThickness : 0,
    c = 1e3 * (i.height + l),
    d = Math.floor(c / 145),
    h = null   == =  (e = this.getPropertyMap().get(HSCore.Model.ParametricStairPropertyTypeEnum.HEIGHT))  ||  void 0   == =  e ? void 0 : e.value,
    u = this.isInHouse() ? c : t,
    g = this.isInHouse() ? d : o;
    return !r.MathUtil.isNearlyEqual(u, h, .001)  &&  (this.setParamsToStairs({

        [n.EN_STAIRS_PROPERTY_PANEL_TYPE.HEIGHT]: u,
        [n.EN_STAIRS_PROPERTY_PANEL_TYPE.STEP_NUMBER]: g
    }), !0)
}
}
t.NCustomizedParametricStairs = f,
i.Entity.registerClass(HSConstants.ModelClass.NCustomizedParametricStairs, f)
}
