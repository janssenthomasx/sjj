/**
 * Module: ParametricContentBase_IO
 * Original ID: 6087
 * Exports: ParametricContentBase, ParametricContentBase_IO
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
t.ParametricContentBase = t.ParametricContentBase_IO = void 0;
const n = o(24567),
r = o(78283),
a = o(67171),
s = o(28394),
l = o(55256),
c = o(98307),
d = o(86998),
h = o(61439),
u = o(53697),
g = o(72517),
p = o(97842),
f = o(41861);
s.PmWallSDK.onParamsChangedCallback = (e, t, o, i) => {

    const n = HSCore.Doc.getDocManager().activeDocument.entityList[t];
    return !!n  &&  (n.constructBrep(o), n.dirtyChildModels(!0), !0)
};
class m extends r.NCustomizedParametricModel_IO {

    dump(e, t, o, i) {

        const n = super.dump(e, void 0, o, i);
        return n[0].useMinMax = e.useMinMax,
        n
    }
load(e, t, o = {
}) {

var i,
n;
(null   == =  (i = t.parameters)  ||  void 0   == =  i ? void 0 : i.propertymp)  &&  (e.propertyRecord = e.map2record(t.parameters.propertymp)),
e.useMinMax = null  ! ==   (n = t.useMinMax)  &&  void 0  ! ==   n ? n : e.useMinMax,
super.load(e, t, o)
}
}
t.ParametricContentBase_IO = m;
class y extends r.NCustomizedParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.dependentSeekIds = [],
        this.propertyRecord = void 0
    }
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o);
    const i = e.userFreeData;
    this.metadata.parametricMeta = i
}
initParametricContentDocument(e, t, o, i) {

    this.openDocument(e, o, i),
    this.sizeInfo = e,
    this.constructBrep(o ? this.propertyRecord : void 0, t, o),
    this.dirtyChildModels(!0)
}
openDocument(e, t = !1, o) {

    const i = this.getDocFile();
    if (!i) return;
    const n = this.getOpenDocumentExtra(e, t);
    o  &&  Object.assign(n, {

        paramTree: o
    });
const r = this.metadata.seekId,
a = s.PmWallSDK.openDocument(r, i, this.id, n);
a ? this.parameters.uuid = a : f.Logger.console.assert(!1, "PmWallSDK.openDocument failed!")
}
initBySize() {

    this.sizeInfo = {

        W: 1e3 * this.XSize,
        D: 1e3 * this.YSize,
        H: 1e3 * this.ZSize
    },
this.constructBrep(void 0, !1, !1),
this.dirtyChildModels(!0)
}
initParametricContent(e, t) {

    this.constructBrep(t ? this.propertyRecord : void 0, e, t),
    this.dirtyChildModels(!0)
}
initModelDocument(e, t, o) {

    const i = this.sizeInfo;
    this.initParametricContentDocument(i, t, o)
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
    this.forEachChild((e => {

        e instanceof HSCore.Model.ParametricContentSubpart  &&  (o.find((t => e.eId   == =  t.eId))  ||  e.setFlagOn(n.EntityFlagEnum.hidden))
    })),
o.forEach((o => {

    let i = this.getChildrenByType(HSCore.Model.ParametricContentSubpart).find((e => e.eId   == =  o.eId));
    const r = t => {

        const i = this instanceof HSCore.Model.ParametricContentSubpart ? this.hideFaces : e.hideFaces;
        t.updateSubpartMeta(o, i)
    };
try {

    const e = a.Manager.instance().getProductBySeekIdSync(o.seekId, void 0);
    if (!e) return;
    i  &&  o.seekId   == =  i.seekId ? t ? (r(i), i.openDocument(void 0, t)) : r(i) : (i  &&  o.seekId  ! ==   i.seekId  &&  this.removeChild(i), e.contentType  &&  e.contentType.getTypeString()  ||  (e.contentType = new a.ContentType("param curtain part/styling")), i = new HSCore.Model.ParametricContentSubpart, i.initByMeta(e), this.addChild(i), r(i), i.openDocument(void 0, t)), o.visible ? i.setFlagOff(n.EntityFlagEnum.hidden) : i.setFlagOn(n.EntityFlagEnum.hidden), i.initParametricContent(!1, t), i.updateSubpart()
} catch (e) {

f.Logger.console.error(e)
}
}))
}
generateContent(e) {

    e.dataModel.contents.forEach((e => {

        let t = this.getChildrenByType(HSCore.Model.ParametricModelContent).find((t => t.eId   == =  e.eId));
        try {

            const o = a.Manager.instance().getProductBySeekIdSync(e.seekId, void 0);
            t  &&  e.seekId   == =  t.seekId  ||  (t = new u.ParametricModelContent, t.initByMeta(o), t.isSourceModel = !0, this.addChild(t)), e.visible ? t.setFlagOff(n.EntityFlagEnum.hidden) : t.setFlagOn(n.EntityFlagEnum.hidden), t.initContent(e)
        } catch (e) {

        f.Logger.console.error(e)
    }
}))
}
generateArray(e) {

    const t = e.dataModel.array;
    this.generateContentArray(t).forEach((e => {

        let t = this.getChildrenByType(HSCore.Model.ParametricModelArray).find((t => t.eId   == =  e.eId));
        try {

            t  ||  (t = new HSCore.Model.ParametricModelArray, this.addChild(t)), e.visible ? t.setFlagOff(n.EntityFlagEnum.hidden) : t.setFlagOn(n.EntityFlagEnum.hidden), t.initArray(e)
        } catch (e) {

        f.Logger.console.error(e)
    }
}))
}
generateContentArray(e) {

    const t = this.getChildrenByType(HSCore.Model.ParametricModelContent).filter((e => !e.isSourceModel  &&  !e.isSubpartArrayModel)),
    o = [];
    return e.forEach((e => {

        const {

            srcId: i,
            eId: r,
            matrix: s,
            last: c,
            visible: d
        } = e, h = this.getChildrenByType(HSCore.Model.ParametricModelContent).filter((e => e.eId   == =  i  &&  !t.includes(e)));
    if (h.length > 0)
    for (let e = 0; e < h.length; e++) {

        const o = h[e],
        g = s.map((e => ({

            matrix: e,
            plane: void 0
        })));
    c  &&  g.push(c);
    for (let e = 0; e < g.length; e++) {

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
    plane: p
} = g[e];
if (c) t.xRemove(c), c.copyFrom(o), c.srcModel = o, c.dirtyMaterial(), c.dirtyClipGeometry();
else {

    c = new u.ParametricModelContent;
    const e = a.Manager.instance().getProductBySeekIdSync(o.seekId, void 0);
    c.initByMeta(e), c.copyFrom(o), c.uId = s, c.eId = r, c.srcId = i, c.srcModel = o, this.addChild(c)
}
d ? c.setFlagOff(n.EntityFlagEnum.hidden) : c.setFlagOn(n.EntityFlagEnum.hidden);
const f = null  ==  p ? void 0 : p.clone().transform(h);
c.splitPlanes = o.splitPlanes.concat(f  ||  []);
const m = new l.Vector3(o.x, o.y, o.z).transformed(h);
c.updatePosition(m)
}
if (c  &&  c.matrix  &&  c.matrix.isIdentity()) {

    const e = (t, o) => {

        const i = null  ==  o ? void 0 : o.clone().transform(c.matrix);
        t.splitPlanes = t.splitPlanes.concat(i  ||  []), !t.isSourceModel  &&  t.srcId  &&  this.getChildrenByType(HSCore.Model.ParametricModelContent).filter((e => e.eId   == =  t.srcId)).forEach((t => {

            e(t, o)
        }))
};
e(o, c.plane)
}
} else o.push(e)
})),
g.NCustomizedFeatureModelUtil.ncpBgWallTraverse((e => {

    e.dirtyPosition()
}), this),
t.forEach((e => this.removeChild(e))),
o
}
getChildByEId(e) {

    if (!e) return;
    const t = this.getChildrenByType(HSCore.Model.ParametricContentSubpart),
    o = this.getChildrenByType(HSCore.Model.ParametricModelArray);
    for (const i of [...t, ...o])
    if (i.eId   == =  e) return i
}
getTopProjectionByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) {

        const e = [],
        o = this.getTopProjectionPlane(),
        i = d.ProjectionHelper.getInstance().exportSimple2DProjection([t], o, {

            entityTag: this.tag
        });
    return i  &&  (e.push(...i.projections), this.transformTopDistance(e), e.unioned = i.unioned, e.contours = d.ProjectionHelper.getInstance().calcProjectionContours(i.projections, i.unioned)),
    e
}
}
getFrontProjectionByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) {

        const e = [],
        o = this.getFrontProjectionPlane(),
        i = d.ProjectionHelper.getInstance().exportSimple2DProjection([t], o, {

            entityTag: this.tag
        });
    return i  &&  (e.push(...i.projections), this.transformFrontDistance(e), e.unioned = i.unioned, e.contours = d.ProjectionHelper.getInstance().calcProjectionContours(i.projections, i.unioned)),
    e
}
}
getBrepGraphicsDataByEId(e) {

    const t = this.getBrepPartByEId(e);
    if (t) return this._loadBrepGraphicsData(t, !0, !0)
}
getBrepPartByEId(e) {

    return this.breps.find((t => {

        const o = t.tag.toString().split("|");
        return !!o.length  &&  o[o.length - 1]   == =  e.toString()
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
r = c.ModelGraphicsHelper.getInstance().getGraphicsData(e, n);
for (const [e, t] of r.faces) i.faces.set(e, t);
for (const [e, t] of r.edges) i.edges.set(e, t);
return this.combineMaterialGraphics(i),
i
}
getOpenDocumentExtra(e, t) {

    const o = this.doc.designMetadata.get("sizeLimitUnlock");
    return this.useMinMax = t ? this.useMinMax : !o,
    {

        wdh: t ? {

            W: 1e3 * this.XSize,
            D: 1e3 * this.YSize,
            H: 1e3 * this.ZSize
        } : e,
    unitScale: .001,
    dontCalcPosition: !1,
    calcPosWithWDH: !0,
    useMinMax: this.useMinMax
}
}
getModelData(e, t = !1) {

    const o = this.getSDKData(this.seekId, this.id, e, t);
    return this.dirtyGeometry(),
    this.dirty(),
    o
}
getSDKData(e, t, o, i = !1) {

    const n = this.getOpenDocumentExtra(this.sizeInfo, i);
    n.wdh  &&  Object.assign(o, n.wdh);
    const r = {

        newParams: o,
        patchValidRegion: !0,
        addSubInstance: !0
    },
a = {

    useMinMax: n.useMinMax
};
return s.PmWallSDK.getWallData(e, t, r, a)
}
updateModelFromData(e, t) {

    if (e.systemParams) {

        if (!t) {

            const {

                W: t,
                D: o,
                H: i
            } = e.systemParams;
        this.XLength = t / 1e3,
        this.YLength = o / 1e3,
        this.ZLength = i / 1e3,
        this.XScale = 1,
        this.YScale = 1,
        this.ZScale = 1
    }
} else e.meta  &&  this.updateSizeFromMeta(e.meta)
}
generatePropertyPanelDatas(e) {

    const t = this.map2record(e),
    o = this.getSDKData(this.parameters.uuid, this.id, t);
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
transformTopDistance(e) {

    const t = [HSConstants.ModelClass.ParametricCurtain,
        HSConstants.ModelClass.ParametricBathroomCabinet],
    o = g.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, t);
    if (!o) return;
    const i = new l.Matrix4;
    this.getNCPTopMatrix(this, i);
    const n = this.getTopProjectionPlane(),
    r = null  ==  o ? void 0 : o.getTopProjectionPlane();
    if (n  &&  r) {

        const t = n.getOrigin().z,
        o = r.getOrigin().z;
        e.forEach((e => {

            if (void 0  ! ==   e.distanceWithDirection) {

                const n = new l.Vector3(0, 0, e.distanceWithDirection);
                n.transform(i), e.distanceWithDirection = n.z - t + o, e.distance = Math.abs(e.distanceWithDirection)
            }
    }))
}
}
transformFrontDistance(e) {

    const t = [HSConstants.ModelClass.ParametricCurtain,
        HSConstants.ModelClass.ParametricBathroomCabinet],
    o = g.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, t);
    if (!o) return;
    const i = new l.Matrix4;
    this.getNCPTopMatrix(this, i);
    const n = this.getFrontProjectionPlane(),
    r = null  ==  o ? void 0 : o.getFrontProjectionPlane();
    if (n  &&  r) {

        const t = n.getOrigin().y,
        o = r.getOrigin().y;
        e.forEach((e => {

            if (void 0  ! ==   e.distanceWithDirection) {

                const n = new l.Vector3(0, -e.distanceWithDirection, 0);
                n.transform(i), e.distanceWithDirection = -n.y - t + o, e.distance = Math.abs(e.distanceWithDirection)
            }
    }))
}
}
getNCPTopMatrix(e, t) {

    const o = e.parent;
    o instanceof HSCore.Model.ParametricContentBase  &&  (t = t.multiply((new l.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray())), this.getNCPTopMatrix(o, t))
}
getFacePlaneProject(e, t) {

    const o = this.getFaceProjectionMathPlane(e, t);
    if (!o) return;
    const i = d.ProjectionHelper.getInstance().export2DProjection(this.breps, o, {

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
const h = new l.Vector2({

    x: (a + n) / 2,
    y: c ? (r + s) / 2 : r
});
return i.projections.forEach((e => {

    e.paths.forEach((e => {

        e.paths = e.paths.map((e => e.map((e => (e.x  -=  h.x, e.y  -=  h.y, e)))))
    }))
})),
i.unioned = i.unioned.map((e => e.map((e => e.map((e => (e.x  -=  h.x, e.y  -=  h.y, e))))))),
i
}
mirror(e) {

    e.type   == =  h.MirrorType.Vertical ? this.ZRotation = 180 - this.ZRotation : this.ZRotation = -this.ZRotation,
    super.mirror(e);
    const t = new l.Vector3({

        x: this.x,
        y: this.y,
        z: this.z
    });
t.transform(e.matrix4),
this.x = t.x,
this.y = t.y,
this.z = t.z
}
dirtyChildModels(e = !1, t = !1) {

    Object.values(this.children).forEach((o => {

        (o instanceof HSCore.Model.ParametricContentSubpart  ||  o instanceof HSCore.Model.ParametricModelContent  ||  o instanceof HSCore.Model.ParametricModelArray)  &&  (e ? (o.dirtyGeometry(), o instanceof HSCore.Model.ParametricContentSubpart  &&  o.dirtyChildModels(e, t)) : (o.dirty(), o instanceof HSCore.Model.ParametricContentSubpart  &&  o.dirtyChildModels(e, t)), t  &&  o.dirtyMaterial())
    }))
}
getDeepMoldingEntities() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.ParametricContentSubpart  &&  e.push(...t.getDeepMoldingEntities())
    })),
e.push(...this.getMoldingEntities()),
e
}
getDeepLightBandEntities() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.ParametricContentSubpart  &&  e.push(...t.getDeepLightBandEntities())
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

        t instanceof HSCore.Model.ParametricContentSubpart  &&  e.push(...t.getDeepLightSlotEntities())
    })),
e.push(...this.getLightSlotEntities()),
e
}
getDeepContents() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof HSCore.Model.ParametricContentSubpart  &&  e.push(...t.getDeepContents())
    })),
e.push(...this.getChildrenByClass(u.ParametricModelContent)),
e
}
getIO() {

    return r.NCustomizedParametricModel_IO.instance()
}
}
i([(0, p.EntityField)({

        binaryEqual: () => !1
    })], y.prototype, "sizeInfo", void 0),
t.ParametricContentBase = y,
n.Entity.registerClass(HSConstants.ModelClass.ParametricContentBase, y)
}
