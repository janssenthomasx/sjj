/**
 * Module: NCustomizedModelLightBand_IO
 * Original ID: 52614
 * Exports: NCustomizedModelLightBand, NCustomizedModelLightBand_IO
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
t.NCustomizedModelLightBand = t.NCustomizedModelLightBand_IO = void 0;
const r = o(55256),
a = o(81711),
s = o(53355),
l = o(98307),
c = o(24567),
d = o(30522),
h = o(97842),
u = o(52881),
g = o(92005),
p = o(62781),
f = o(41861),
m = o(86998),
y = o(90550),
C = o(55995);
class S extends c.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n,
    a,
    s,
    l,
    c,
    d,
    h;
    const u = super.dump(e, void 0, o, i),
    g = u[0];
    let p = [];
    return e.parameters  &&  (p = e.parameters.pathCoedge3dsTags.map((e => e instanceof r.Curve3d ? e.dump() : e))),
    g.parameters = {

        flipVertical: (null   == =  (n = e.parameters)  ||  void 0   == =  n ? void 0 : n.flipVertical)  ||  !1,
        flip: (null   == =  (a = e.parameters)  ||  void 0   == =  a ? void 0 : a.flip)  ||  !1,
        pathCoedge3dsTags: p,
        faceTag: null   == =  (s = e.parameters)  ||  void 0   == =  s ? void 0 : s.faceTag,
        relyerId: (null   == =  (l = e.parameters)  ||  void 0   == =  l ? void 0 : l.relyerId)  ||  "",
        profileWidth: null   == =  (c = e.parameters)  ||  void 0   == =  c ? void 0 : c.profileWidth,
        profileHeight: null   == =  (d = e.parameters)  ||  void 0   == =  d ? void 0 : d.profileHeight
    },
(null   == =  (h = e.parameters)  ||  void 0   == =  h ? void 0 : h.coord)  &&  (g.coord = e.parameters.coord.dump()),
g.lightBandId = e.lightBandId,
t  &&  t(u, e),
u
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.parameters = t.parameters,
t.coord  &&  e.parameters  &&  (e.parameters.coord = (new r.Coordinate3).load(t.coord)),
e.lightBandId = t.lightBandId
}
}
t.NCustomizedModelLightBand_IO = S;
class P extends c.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.lightBandId = "manualAddLightBand_" + this.id,
        this._graphicsData = void 0,
        this.signalClipDirty = new C.Signal(this)
    }
get relyer() {

    if (this.parameters) return this.getRelyerById(this.parameters.relyerId)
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
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
clone() {

    const e = new P;
    return e.copyFrom(this),
    e
}
copyFrom(e) {

    this.parameters = _.cloneDeep(e.parameters),
    super.copyFrom(e)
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
    getEdge: !1,
    useHighResolution: !0,
    useDynamicResolution: !1,
    isLightSlot: !1,
    isLightband: !0,
    isMolding: !1,
    sketchModelType: "LIGHTBAND",
    documentId: this.lightBandId
};
return e = l.ModelGraphicsHelper.getInstance().getGraphicsData(t, o),
this.parent  &&  this.parent instanceof HSCore.Model.NCustomizedParametricModel  ||  e.faces.forEach(((t, o) => {

    o.includes("/1-")  ||  e.faces.delete(o)
})),
e.faces.forEach((e => {

    e.customData.faceMaterialId = "group.lightband", e.customData.lineMaterialId = "group.lightband"
})),
e.faces.forEach((t => {

    t.auxiliaryFacesForPick = Object.values(e.faces)
})),
this.getUniqueParent()  &&  this.getUniqueParent() instanceof HSCore.Model.NCPBackgroundWallBase  &&  HSConstants.Config.ClipBackgroundWallEnable ? this._graphicsData = p.GraphicsCutter.getInstance().clipSweepGeomByObstacles(e, this) : this._graphicsData = e,
this._graphicsData
}
getGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        return this.getGraphicsData()
    }))
}
getTopProjection() {

    if (this.topProjection  &&  this.topProjection.paths  &&  this.topProjection.paths.length > 0) return this.topProjection;
    const e = this.parent.getTopProjectionPlane();
    return this.topProjection = g.LightBandProjectionHelper.getInstance().export2DProjection(this, e),
    this.topProjection
}
getFrontProjection() {

    if (this.frontProjection  &&  this.frontProjection.paths  &&  this.frontProjection.paths.length > 0) return this.frontProjection;
    const e = this.parent.getFrontProjectionPlane();
    return this.frontProjection = g.LightBandProjectionHelper.getInstance().export2DProjection(this, e),
    this.frontProjection
}
getBottomProjection() {

    if (this.bottomProjection  &&  this.bottomProjection.paths  &&  this.bottomProjection.paths.length > 0) return this.bottomProjection;
    const e = this.parent.getBottomProjectionPlane();
    return this.bottomProjection = g.LightBandProjectionHelper.getInstance().export2DProjection(this, e),
    this.parent instanceof u.NCustomizedFeatureModel  &&  this.bottomProjection.paths.forEach((e => {

        e.startPoint.y = -e.startPoint.y, e.endPoint.y = -e.endPoint.y
    })),
this.bottomProjection
}
getBottomProjectionContours() {

    if (this.bottomProjectionContours  &&  this.bottomProjectionContours.length > 0) return this.bottomProjectionContours;
    const e = this.parent.getBottomProjectionPlane(),
    t = m.ProjectionHelper.getInstance().export2DProjection(this.breps, e, {

        entityTag: this.tag
    });
return this.bottomProjectionContours = m.ProjectionHelper.getInstance().calcProjectionContours(t.projections, t.unioned),
this.bottomProjectionContours.forEach((e => {

    e.forEach((e => {

        e.y = -e.y
    }))
})),
this.bottomProjectionContours
}
clearProjectionCache() {

    this.topProjection = void 0,
    this.frontProjection = void 0,
    this.bottomProjection = void 0,
    this.bottomProjectionContours = void 0
}
get profileWidth() {

    var e,
    t,
    o,
    i;
    const n = null  ! ==   (t = null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.profileWidth)  &&  void 0  ! ==   t ? t : .04,
    r = null  ! ==   (i = null   == =  (o = this.parameters)  ||  void 0   == =  o ? void 0 : o.profileWidth)  &&  void 0  ! ==   i ? i : .01;
    return this.lightBandId.includes("manualAddLightBand_") ? n : r
}
get profileHeight() {

    var e;
    return (null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.profileHeight)  ||  .001
}
dirty(e, t = {
}) {

this.updateExistence()  &&  ((null  ==  e ? void 0 : e.type)   == =  d.EntityEventType.Geometry  &&  (this._graphicsData = void 0, this._brepcache = void 0), (e = e  ||  {

    type: d.EntityEventType.Display
}).options = t, this.signalDirty.dispatch(e), this.onDirty(e))
}
init(e) {

    this.parameters = e
}
get path() {

    if (!this.parameters) return [];
    const e = this.relyer.breps;
    return s.LightBandSweepHelper.getInstance().getPathCoedge3ds(this.parameters.pathCoedge3dsTags, e, this.parameters.faceTag)
}
getSweepPath3D() {

    if (!this.parameters  ||  !this.relyer) return [];
    const e = this.relyer.breps,
    t = this.relyer instanceof HSCore.Model.NCustomizedParametricBackgroundWall ? void 0 : this.parameters.faceTag;
    return s.LightBandSweepHelper.getInstance().getSweepPath3D(this.parameters.pathCoedge3dsTags, e, t)
}
getSweepProfile() {

    const e = this.getOriginSweepProfile();
    return this.parameters.flipVertical  &&  e.transform(r.Matrix3.makeMirror(r.Vector2.O(), r.Vector2.X())),
    !this.parameters.flipVertical  &&  this.parameters.flip ? e.transform(r.Matrix3.makeMirror(r.Vector2.O(), r.Vector2.Y()).preMultiply(r.Matrix3.makeRotate(r.Vector2.O(), r.CONST.PI_2))) : this.parameters.flipVertical  &&  this.parameters.flip  &&  e.transform(r.Matrix3.makeMirror(r.Vector2.O(), r.Vector2.X()).preMultiply(r.Matrix3.makeRotate(r.Vector2.O(), r.CONST.PI_2))),
    e.getAllCurves()
}
getOriginSweepProfile() {

    const e = new r.Vector2(this.profileHeight, 0);
    e.userData = {

        id: 1
    };
const t = e.translated({

    x: 0,
    y: this.profileWidth
});
t.userData = {

    id: 2
};
const o = e.translated({

    x: -this.profileHeight,
    y: this.profileWidth
});
o.userData = {

    id: 3
};
const i = e.translated({

    x: -this.profileHeight,
    y: 0
});
i.userData = {

    id: 4
};
const n = e.clone();
n.userData = {

    id: 1
};
const a = new r.Line2d(e, t);
a.userData = {

    id: 1,
    startPointId: 1,
    endPointId: 2
};
const s = new r.Line2d(t, o);
s.userData = {

    id: 2,
    startPointId: 2,
    endPointId: 3
};
const l = new r.Line2d(o, i);
l.userData = {

    id: 3,
    startPointId: 3,
    endPointId: 4
};
const c = new r.Line2d(i, n);
return c.userData = {

    id: 4,
    startPointId: 4,
    endPointId: 1
},
new r.Loop([a, s, l, c])
}
getLocalCoordinate() {

    const e = this.sweepStartPoint;
    if (e) return this.parameters  &&  this.parameters.coord ? this.parameters.coord.clone() : s.LightBandSweepHelper.getInstance().getLocalCoordinateBySweepPath(this.getSweepPath3D(), e, this.path[0].getFace())
}
get sweepStartPoint() {

    const e = this.getSweepPath3D();
    if (0  ! ==   e.length) return e[0].getStartPt()
}
getBrep() {

    try {

        if (!this._brepcache) {

            const e = this.getLocalCoordinate();
            if (!e) return;
            const t = e,
            o = this.getSweepProfile(),
            i = this.getSweepPath3D(),
            n = new Map;
            this._brepcache = a.alg.BodyBuilder.sweepByCurve2ds(i, [o], t, a.alg.PreviewType.TryGenerate, n),
            y.LightBandBrepnameHelper.getInstance().reconstructBrepNames(this, n)
        }
} catch (e) {

f.Logger.console.assert(!1, "灯带几何构建失败！")
}
return this._brepcache
}
getIO() {

    return S.instance()
}
updateExistence() {

    var e,
    t;
    return !(!this.parent  ||  (!this.parent.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  ||  this.parent.sketch.id   == =  Object.values(this.parent.children)[0].id)  &&  (this.relyer  ||  this.parent instanceof HSCore.Model.NCustomizedParametricBackgroundWall ? (0   == =  this.getSweepPath3D().length  &&  (this.relyer  &&  this.relyer.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot) ? (0  ! ==   this.relyer.breps.length  &&  this.relyer.dirtyGeometry({

        selfonly: !0
    }), this.relyer.getBrep()) : this.relyer  &&  this.relyer.instanceOf(HSConstants.ModelClass.NCustomizedSketchModel)  &&  (0  ! ==   this.relyer.breps.length  &&  this.relyer.dirtyGeometry(), this.relyer.generateBrep(!0))), 0   == =  this.getSweepPath3D().length  &&  (null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t.removeChild(this.id), 1)) : (null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.removeChild(this.id), 1)))
}
copy(e, t, o) {

    if (!t  &&  !o) return;
    const i = new P,
    n = this.parameters,
    r = {

        flipVertical: n.flipVertical,
        flip: n.flip,
        pathCoedge3dsTags: t,
        faceTag: o,
        relyerId: e
    };
i.init(r);
const a = this.getRelyerById(e);
a  &&  (a.addChild(i), i.dirtyGeometry())
}
resetSweepPath(e, t) {

    if (!e  &&  !t) return;
    const o = this.parameters,
    i = {

        flipVertical: o.flipVertical,
        flip: o.flip,
        pathCoedge3dsTags: e,
        faceTag: t,
        relyerId: o.relyerId
    };
this.init(i)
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

    if (t instanceof u.NCustomizedFeatureModel) return t;
    if (t.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot)) return t;
    f.Logger.console.assert(!1, "lightband relyer is not NCustomizedFeatureModel or NCustomizedModelLightSlot, please check!")
}
if (t = this._floorplan.entityList[e], t) return t instanceof u.NCustomizedFeatureModel  ||  t.instanceOf(HSConstants.ModelClass.NCustomizedModelLightSlot) ? t : void 0
}
resetSize() {

    var e,
    t;
    if ((null   == =  (e = this.parameters)  ||  void 0   == =  e ? void 0 : e.profileWidth)  ||  (null   == =  (t = this.parameters)  ||  void 0   == =  t ? void 0 : t.profileHeight)) {

        const e = _.cloneDeep(this.parameters);
        e.profileWidth = void 0,
        e.profileHeight = void 0,
        this.parameters = e,
        this.dirtyGeometry()
    }
}
dirtyGeometry() {

    super.dirtyGeometry(),
    this.clearProjectionCache()
}
dirtyClipGeometry(e) {

    this.signalClipDirty.dispatch({

        type: d.EntityEventType.Clip
    }),
this.dirty({

    type: d.EntityEventType.Geometry
}, e),
this._boundDirty = !0,
this._brepcache = void 0,
this._graphicsData = void 0
}
isValid() {

    return !!this.getUniqueParent()
}
}
i([(0, h.EntityField)({

        partialSet(e) {

            if (!e.pathCoedge3dsTags.length) return void f.Logger.console.assert(!1, "NCustomizedModelLightBand parameter pathCoedge3dsTags missing!");
            const t = [];
            e.pathCoedge3dsTags.forEach((e => {

                if ("string"  ==  typeof e  ||  e instanceof r.Curve3d) t.push(e);
                else switch (e.type) {

                    case r.EN_GEO_ELEMENT_TYPE.EN_CIRCLE_3D:
                    t.push((new r.Circle3d).load(e));
                    break;
                    case r.EN_GEO_ELEMENT_TYPE.EN_ARC_3D:
                    t.push((new r.Arc3d).load(e));
                    break;
                    case r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D:
                    default:
                    t.push((new r.Line3d).load(e))
                }
        })), e.pathCoedge3dsTags = t, this.__parameters = e
},
binaryEqual: (e, t) => !1
})], P.prototype, "parameters", void 0),
t.NCustomizedModelLightBand = P,
c.Entity.registerClass(HSConstants.ModelClass.NCustomizedModelLightBand, P)
}
