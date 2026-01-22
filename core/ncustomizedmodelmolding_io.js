/**
 * Module: NCustomizedModelMolding_IO
 * Original ID: 39989
 * Exports: NCustomizedModelMolding, NCustomizedModelMolding_IO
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
t.NCustomizedModelMolding = t.NCustomizedModelMolding_IO = void 0;
const r = o(14502),
a = o(55256),
s = o(81711),
l = o(47195),
c = o(98307),
d = o(24567),
h = o(25678),
u = o(30522),
g = o(97842),
p = o(52881),
f = o(86998),
m = o(62781),
y = o(55995),
C = o(41861);
class S extends r.Molding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    let s = "";
    return e.parameters  &&  e.parameters.materialData  &&  (l.MaterialData.dumpMaterialData(e.parameters.materialData, i), s = e.parameters.materialData.id),
    e.parameters  &&  (r.parameters = {

        seekId: e.parameters.seekId,
        profile: e.parameters.profile,
        previewProfile: e.parameters.previewProfile,
        relyerId: e.parameters.relyerId,
        profileWidth: e.parameters.profileWidth,
        profileHeight: e.parameters.profileHeight,
        flipHorizontal: e.parameters.flipHorizontal,
        flipVertical: e.parameters.flipVertical,
        flip: e.parameters.flip,
        offsetX: e.parameters.offsetX,
        offsetY: e.parameters.offsetY,
        pathCoedge3dsTags: e.parameters.pathCoedge3dsTags.map((e => e instanceof a.Curve3d ? e.dump() : e)),
        faceTag: e.parameters.faceTag,
        materialData: s,
        normalTexture: e.parameters.normalTexture,
        normalTextureHigh: e.parameters.normalTextureHigh,
        iconSmall: e.parameters.iconSmall,
        contentType: e.parameters.contentType,
        offset: e.parameters.offset ? e.parameters.offset : 0
    }, e.parameters.coord  &&  (r.coord = e.parameters.coord.dump())),
r.metaId = e.metadata.id,
r.moldingId = e.moldingId,
t  &&  t(n, e),
n
}
load(e, t, o) {

    const i = HSCore.Material.MaterialData.loadFromDumpById(t.parameters.materialData, o),
    n = [];
    t.parameters.pathCoedge3dsTags.forEach((e => {

        if ("string"  ==  typeof e  ||  e instanceof a.Curve3d) n.push(e);
        else switch (e.type) {

            case a.EN_GEO_ELEMENT_TYPE.EN_CIRCLE_3D:
            n.push((new a.Circle3d).load(e));
            break;
            case a.EN_GEO_ELEMENT_TYPE.EN_ARC_3D:
            n.push((new a.Arc3d).load(e));
            break;
            case a.EN_GEO_ELEMENT_TYPE.EN_LINE_3D:
            default:
            n.push((new a.Line3d).load(e))
        }
}));
const r = {

    seekId: t.parameters.seekId,
    profile: t.parameters.profile,
    previewProfile: t.parameters.previewProfile,
    relyerId: t.parameters.relyerId,
    profileWidth: t.parameters.profileWidth,
    profileHeight: t.parameters.profileHeight,
    flipHorizontal: t.parameters.flipHorizontal,
    flipVertical: t.parameters.flipVertical,
    flip: t.parameters.flip,
    offsetX: t.parameters.offsetX,
    offsetY: t.parameters.offsetY,
    pathCoedge3dsTags: n,
    faceTag: t.parameters.faceTag,
    materialData: i,
    normalTexture: t.parameters.normalTexture,
    normalTextureHigh: t.parameters.normalTextureHigh,
    iconSmall: t.parameters.iconSmall,
    contentType: t.parameters.contentType,
    offset: t.parameters.offset ? t.parameters.offset : 0
};
if (t.coord  &&  (r.coord = (new a.Coordinate3).load(t.coord)), t.metaId  &&  o.productsMap) {

    const i = o.productsMap.get(t.metaId);
    if (i) {

        const t = i;
        e.metadata = i;
        let o = t.contentTypeStr;
        o  &&  "unknow"  ! ==   o  ||  (o = r.contentType);
        const n = Object.assign(Object.assign({
        }, t), {

        contentTypeStr: o
    });
e.init(n, r)
}
} else C.Logger.console.assert(!1, "load molding failed, please check!");
e.moldingId = t.moldingId,
this._migrate(e),
super.load(e, t, o)
}
_migrate(e) {

    e.moldingId.includes("parametricCeilingAddMolding-")  ||  e.parameters  &&  (e.moldingId.includes(e.parameters.relyerId)  ||  (e.moldingId  +=  "-" + e.parameters.relyerId))
}
}
t.NCustomizedModelMolding_IO = S;
const P = {

    midHighPrecisionCurveLengthThreshold: .6
};
class E extends r.Molding {

    constructor(e = "", t) {

        super(e, t),
        this.moldingId = "manualAddMolding-" + this.id,
        this._graphicsData = void 0,
        this.signalClipDirty = new y.Signal(this)
    }
init(e, t) {

    t  &&  t.profile  &&  (this.metadata = e, this.metadata.profileSizeX = e.profileSizeX, this.metadata.profileSizeY = e.profileSizeY, this.metadata.contentType = new HSCatalog.ContentType(e.contentTypeStr), this.metadata.id  ||  (this.metadata.id = "moldingDefault"), this.parameters = t)
}
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
set previewMode(e) {

    this._previewMode = e
}
get previewMode() {

    return this._previewMode  ||  !1
}
get relyer() {

    if (this.parameters) return this.getRelyerById(this.parameters.relyerId)
}
getMaterialData() {

    var e;
    return null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.materialData
}
dirty(e, t = {
}) {

this.updateExistence()  &&  ((null  ==  e ? void 0 : e.type)   == =  u.EntityEventType.Geometry  &&  (this._graphicsData = void 0, this._brepcache = void 0), (e = e  ||  {

    type: u.EntityEventType.Display
}).options = t, this.signalDirty.dispatch(e), this.onDirty(e))
}
clone() {

    const e = new E;
    return e.copyFrom(this),
    e
}
copyFrom(e) {

    this.parameters = _.cloneDeep(e.parameters),
    super.copyFrom(e)
}
getGraphicsData() {

    var e,
    t;
    if (this._graphicsData) return this._graphicsData;
    (null   == =  (e = this.relyer)  ||  void 0   == =  e ? void 0 : e.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot))  &&  0   == =  this.relyer.breps.length ? this.relyer.getBrep() : (null   == =  (t = this.relyer)  ||  void 0   == =  t ? void 0 : t.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel))  &&  0   == =  this.relyer.breps.length  &&  this.relyer.generateBrep(!0);
    let o = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
const i = this.getBrep(this.previewMode);
if (!i) return o;
const n = {

    isCeiling: !1,
    entityTag: this.tag,
    getEdge: !1,
    useHighResolution: !0,
    useDynamicResolution: !0,
    isLightSlot: !1,
    isLightband: !1,
    isMolding: !0,
    sketchModelType: "MOLDING",
    documentId: this.moldingId,
    discretePrecisionParam: P
};
o = c.ModelGraphicsHelper.getInstance().getGraphicsData(i, n);
const r = this.getProfileFullData(),
a = _.clone(r.data  ||  r);
if (void 0   == =  a.considerYRayNegate  &&  (a.considerYRayNegate = r.considerYRayNegate), void 0   == =  a.profileWidth  &&  (a.profileWidth = a.profileSizeX), void 0   == =  a.profileHeight  &&  (a.profileHeight = a.profileSizeY), r.materialData  &&  (r.normalTextureUrl  ||  r.normalTexture ? (r.materialData.normalTextureUrl = r.normalTextureUrl  ||  r.normalTexture, r.materialData.normalTexture = r.materialData.normalTextureUrl) : (r.materialData.normalTextureUrl = r.materialData.normalTextureUrl  ||  r.materialData.normalTexture, r.materialData.normalTexture = r.materialData.normalTextureUrl)), void 0  ! ==   r.flipHorizontal  &&  (a.flipHorizontal = r.flipHorizontal), !this.parameters) return o;
for (const [, e] of o.faces) {

    e.customData.fpMaterialData = this.parameters.materialData.toJson(),
    e.customData.uvs = [];
    for (let t = 0; t < e.vertexUVs.length;) {

        const o = e.customData.uoffset ? e.customData.uoffset : 0,
        i = e.customData.voffset ? e.customData.voffset : 0;
        e.vertexUVs[t]  +=  o,
        e.vertexUVs[t + 1]  +=  i,
        e.customData.uvs.push({

            x: e.vertexUVs[t],
            y: e.vertexUVs[t + 1]
        }),
    t  +=  2
}
e.customData.faceMaterialId = "group.molding" + this.metadata.seekId + "/0_0/profile",
e.sketchModelData.profileData = a
}
return this.getUniqueParent()  &&  this.getUniqueParent() instanceof HSCore.Model.NCPBackgroundWallBase  &&  HSConstants.Config.ClipBackgroundWallEnable ? this._graphicsData = m.GraphicsCutter.getInstance().clipSweepGeomByObstacles(o, this) : this._graphicsData = o,
this._graphicsData
}
getProfileFullData() {

    const e = {

        data: this.metadata.toJSON ? this.metadata.toJSON() : Object.assign({
        }, this.metadata),
    flipHorizontal: this.flipHorizontal,
    flipVertical: this.flipVertical,
    flip: this.flip,
    materialData: this.materialData  &&  this.materialData instanceof HSCore.Material.MaterialData ? this.materialData.toJson() : this.materialData,
    normalTexture: this.parameters  &&  this.parameters.normalTexture ? this.parameters.normalTexture : void 0
};
return e.data.profileWidth = this.profileWidth,
e.data.profileHeight = this.profileHeight,
this.parameters  &&  (void 0  ! ==   this.parameters.offsetX  &&  (e.data.offsetX = this.offsetX), void 0  ! ==   this.parameters.offsetY  &&  (e.data.offsetY = this.offsetY)),
e
}
getGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        return new Promise((e => {

            e(this.getGraphicsData())
        }))
}))
}
get profileWidth() {

    return this.parameters  &&  this.parameters.profileWidth  ||  this.metadata.profileSizeX
}
get profileHeight() {

    return this.parameters  &&  this.parameters.profileHeight  ||  this.metadata.profileSizeY
}
get offsetX() {

    return this.parameters  &&  this.parameters.offsetX  ||  0
}
get offsetY() {

    return this.parameters  &&  this.parameters.offsetY  ||  0
}
get flip() {

    return !!this.parameters  &&  !!this.parameters.flip
}
get flipVertical() {

    return !!this.parameters  &&  !!this.parameters.flipVertical
}
get flipHorizontal() {

    return !!this.parameters  &&  !!this.parameters.flipHorizontal
}
get materialData() {

    if (this.parameters) return this.parameters.materialData
}
set materialData(e) {

    if (!this.parameters) return;
    const t = Object.assign({
    }, this.parameters);
t.materialData = e instanceof HSCore.Material.MaterialData ? e : HSCore.Material.MaterialData.create(e),
this.parameters = t
}
set from(e) {

    if (!this.parameters) return;
    const t = this.getSweepPath3D();
    if (t[0].getStartPt().equals(e)) return;
    const o = this.parameters.from,
    i = this.parameters.to;
    o  &&  (this.parameters.from = void 0);
    let n = !1;
    for (let o = 0; o < t.length; o++) {

        const r = t[o];
        if (i  &&  r.containsPoint(i)  &&  !r.containsPoint(e)) break;
        if (r.containsPoint(e)) {

            if (!i) {

                n = !0;
                break
            }
        if (!r.containsPoint(i)) {

            n = !0;
            break
        }
    if (r.getParamAt(e) < r.getParamAt(i)) {

        n = !0;
        break
    }
break
}
}
n ? this.parameters.from = e : o  &&  (this.parameters.from = o)
}
set to(e) {

    if (!this.parameters) return;
    const t = this.getSweepPath3D();
    if (t[t.length - 1].getEndPt().equals(e)) return;
    const o = this.parameters.from,
    i = this.parameters.to;
    i  &&  (this.parameters.to = void 0);
    let n = !1,
    r = !o;
    for (let i = 0; i < t.length; i++) {

        const a = t[i];
        if (o  &&  a.containsPoint(o)  &&  !a.containsPoint(e)  &&  (r = !0), a.containsPoint(e)) {

            if (r) {

                n = !0;
                break
            }
        if (o  &&  a.containsPoint(o)  &&  a.getParamAt(e) > a.getParamAt(o)) {

            n = !0;
            break
        }
}
}
n ? this.parameters.to = e : i  &&  (this.parameters.to = i)
}
get path() {

    if (!this.parameters) return [];
    if (!this.parameters  ||  !this.parameters.pathCoedge3dsTags  ||  !this.parameters.pathCoedge3dsTags.length  ||  "string"  !=  typeof this.parameters.pathCoedge3dsTags[0]) return [];
    const e = this.relyer.breps;
    return h.MoldingSweepHelper.getInstance().getPathCoedge3ds(this.parameters.pathCoedge3dsTags, e, this.parameters.faceTag)
}
getSweepPath3D() {

    if (!this.parameters) return [];
    const e = this.relyer.breps,
    t = this.relyer instanceof HSCore.Model.NCPBackgroundWallBase ? void 0 : this.parameters.faceTag;
    return h.MoldingSweepHelper.getInstance().getSweepPath3D(this.parameters.pathCoedge3dsTags, e, t, this.parameters.from, this.parameters.to)
}
getSweepProfile(e = !1) {

    if (!this.metadata  ||  !this.metadata.profile) return;
    if (!this.parameters) return;
    let t = "";
    this.contentType.isTypeOf("baseboard") ? t = "baseboard" : this.contentType.isTypeOf("positive angle line") ? t = "positive angle line" : this.contentType.isTypeOf("necking outline") ? t = "necking outline" : this.contentType.isTypeOf("cornice") ? t = "cornice" : this.contentType.isTypeOf("decoline") ? t = "decoline" : this.contentType.isTypeOf("door window pocket")  &&  (t = "pocket");
    let o = this.parameters.profile;
    (e  ||  this.parent instanceof HSCore.Model.NCustomizedParametricBackgroundWall)  &&  (o = this.parameters.previewProfile ? this.parameters.previewProfile : this.parameters.profile);
    const i = {

        profile: o,
        profileWidth: this.profileWidth,
        profileHeight: this.profileHeight,
        offsetX: this.offsetX,
        offsetY: this.offsetY,
        flip: this.flip  ||  !1,
        flipX: this.flipHorizontal  ||  !1,
        flipY: this.flipVertical  ||  !1,
        contentType: t
    };
return h.MoldingSweepHelper.getInstance().calcMoldingProfileLoop(i)
}
getLocalCoordinate() {

    const e = this.sweepStartPoint;
    if (!e) return;
    if (this.parameters  &&  this.parameters.coord) return this.parameters.coord.clone();
    const t = this.path.find((t => t.getCurve().containsPoint(e))).getFace();
    return h.MoldingSweepHelper.getInstance().getLocalCoordinateBySweepPath(this.getSweepPath3D(), e, t)
}
get sweepStartPoint() {

    const e = this.getSweepPath3D();
    if (0  ! ==   e.length) return e[0].getStartPt()
}
getBrep(e = !1) {

    try {

        if (!this._brepcache) {

            const t = this.getLocalCoordinate();
            if (!t) return;
            const o = t,
            i = this.getSweepProfile(e);
            if (!i) return;
            const n = this.getSweepPath3D(),
            r = new Map;
            this._brepcache = s.alg.BodyBuilder.sweepByCurve2ds(n, [i.getAllCurves()], o, s.alg.PreviewType.PreviewOnly, r);
            let l = 0;
            const c = 0;
            for (const [e, t] of r)
            if (e instanceof a.Curve2d) {

                for (const e of t) e  &&  (e.userData = {

                    uoffset: l,
                    voffset: c
                });
            l  +=  e.getLength()
        }
}
} catch (e) {

C.Logger.console.assert(!1, "线条几何构建失败！")
}
return this._brepcache
}
getIO() {

    return S.instance()
}
dirtyGeometry(e) {

    super.dirtyGeometry(e),
    this._brepcache = void 0,
    this._graphicsData = void 0
}
dirtyClipGeometry(e) {

    this.signalClipDirty.dispatch({

        type: u.EntityEventType.Clip
    }),
this.dirty({

    type: u.EntityEventType.Geometry
}, e),
this._boundDirty = !0,
this._brepcache = void 0,
this._graphicsData = void 0
}
updateExistence() {

    var e,
    t;
    return !(!this.parent  ||  (!this.parent.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  ||  this.parent.sketch.id   == =  Object.values(this.parent.children)[0].id)  &&  (this.relyer  ||  this.parent instanceof HSCore.Model.NCPBackgroundWallBase ? (0   == =  this.getSweepPath3D().length  &&  (this.relyer  &&  this.relyer.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot) ? (0  ! ==   this.relyer.breps.length  &&  this.relyer.dirtyGeometry({

        selfonly: !0
    }), this.relyer.getBrep()) : this.relyer  &&  this.relyer.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  &&  (0  ! ==   this.relyer.breps.length  &&  this.relyer.dirtyGeometry(), this.relyer.generateBrep(!0))), (this.relyer instanceof HSCore.Model.NCustomizedBackgroundWall  ||  this.relyer instanceof HSCore.Model.NCPBackgroundWallUnit)  &&  !this.relyer.breps.length  &&  this.path.length  ||  0   == =  this.path.length  &&  0   == =  this.getSweepPath3D().length  &&  (null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(this.id), 1)) : (null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.removeChild(this.id), 1)))
}
copy(e, t, o) {

    if (!t  &&  !o) return;
    const i = new E,
    n = this.parameters,
    r = {

        seekId: n.seekId,
        profile: n.profile,
        previewProfile: n.previewProfile,
        relyerId: e,
        profileHeight: n.profileHeight,
        profileWidth: n.profileWidth,
        flipHorizontal: n.flipHorizontal,
        flipVertical: n.flipVertical,
        flip: n.flip,
        offsetX: n.offsetX,
        offsetY: n.offsetY,
        pathCoedge3dsTags: t,
        faceTag: o,
        materialData: n.materialData,
        normalTexture: n.normalTexture,
        normalTextureHigh: n.normalTextureHigh,
        iconSmall: n.iconSmall,
        contentType: this.metadata.contentType.getTypeString()
    };
i.init({

    profile: r.profile,
    profileSizeX: r.profileWidth,
    profileSizeY: r.profileHeight,
    contentTypeStr: r.contentType
}, r);
const a = this.getRelyerById(e);
a  &&  (a.addChild(i), i.dirtyGeometry())
}
getRelyerById(e) {

    let t;
    if (this.parent  &&  this.parent.id   == =  e) t = this.parent;
    else if (this.parent) {

        const e = Object.values(this.parent.children).filter((e => {

            var t;
            return e.id   == =  (null   == =  (t = this.parameters)  ||  void 0   == =  t ? void 0 : t.relyerId)
        }));
    e.length > 0  &&  (t = e[0])
}
if (t) {

    if (t instanceof p.NCustomizedFeatureModel) return t;
    if (t.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot)) return t;
    C.Logger.console.assert(!1, "molding relyer is not NCustomizedFeatureModel or NCustomizedModelLightSlot, please check!")
}
if (t = this._floorplan.entityList[e], t) return t instanceof p.NCustomizedFeatureModel  ||  t.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot) ? t : void 0
}
getProjection(e) {

    const t = [];
    if (!this._brepcache) return t;
    const o = f.ProjectionHelper.getInstance().export2DProjection([this._brepcache], e, {

        entityTag: this.tag
    });
return t.push(...o.projections),
t.unioned = o.unioned,
o  &&  (t.surfaceArea = f.ProjectionHelper.getInstance().getSurffaceArea([this._brepcache], [e]), t.contours = f.ProjectionHelper.getInstance().calcProjectionContours(o.projections, o.unioned)),
this.updateProjectionTypesFlag(t),
t
}
getMoldingProjectionPaths(e, t) {

    const o = e.map((e => e.paths[0].realPaths)).map((e => new a.Loop(e[0]))),
    i = a.MathAlg.BoolOperate2d.union(o).getAllCurves(),
    n = [];
    let r = 0;
    return i.forEach((e => {

        if (r  +=  e.getLength(), e instanceof a.Line2d) n.push({

            startPoint: e.getStartPt().toXY(),
            endPoint: e.getEndPt().toXY()
        });
    else {

        const t = e.discrete();
        for (let e = 1; e < t.length; e++) n.push({

            startPoint: t[e - 1].toXY(),
            endPoint: t[e].toXY()
        })
}
})),
{

    paths: n,
    realPaths: t,
    perimeter: r,
    distance: e[0]  &&  e[0].distance
}
}
getMoldingInfo(e, t) {

    if (!this.parameters) return;
    if (!this._brepcache) return;
    const o = new HSCatalog.ContentType(this.parameters.contentType);
    let i = r.MoldingTypeEnum.Cornice;
    (o.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  o.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (i = r.MoldingTypeEnum.Baseboard);
    const n = this.getSweepPath3D().reduce(((e, t) => e + t.getLength()), 0),
    s = this.getProjection(e),
    l = this.getProjection(t),
    c = this.getSweepPath3D(),
    d = c.map((t => a.MathAlg.Project.curve3dToPlane(t, e))).filter((e => !!e)),
    h = c.map((e => a.MathAlg.Project.curve3dToPlane(e, t))).filter((e => !!e));
    return {

        profile: this.parameters.seekId,
        material: this.parameters.materialData.id,
        moldingLength: n,
        type: i,
        moldingWidth: this.profileWidth,
        moldingHeight: this.profileHeight,
        topProjection: this.getMoldingProjectionPaths(s, d),
        frontProjection: this.getMoldingProjectionPaths(l, h)
    }
}
updateProjectionTypesFlag(e) {

    for (let t = 0; t < e.length; t++) e[t].isLightBand = !1,
    e[t].isLightSlot = !1,
    e[t].isMolding = !0
}
isValid() {

    return !!this.getUniqueParent()
}
}
i([(0, g.EntityField)({

        partialSet(e) {

            e.pathCoedge3dsTags.length  ||  C.Logger.console.assert(!1, "ncustomizedmodelmolding parameter pathCoedge3dsTags missing!"), this.__parameters = e
        },
    binaryEqual: () => !1
})], E.prototype, "parameters", void 0),
t.NCustomizedModelMolding = E,
d.Entity.registerClass(HSConstants.ModelClass.NCustomizedModelMolding, E)
}
