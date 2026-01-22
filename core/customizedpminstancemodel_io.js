/**
 * Module: CustomizedPMInstanceModel_IO
 * Original ID: 54695
 * Exports: CustomizedPMInstanceModel, CustomizedPMInstanceModel_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMInstanceModel = t.CustomizedPMInstanceModel_IO = void 0;
const i = o(24567),
n = o(97842),
r = o(10850),
a = o(62709),
s = o(41861);
class l extends i.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.instanceId = e.instanceId,
    r.originPos = {

        x: e.originPos.x,
        y: e.originPos.y,
        z: e.originPos.z
    },
r.x = e.x,
r.y = e.y,
r.z = e.z,
e.XRotation  &&  (r.xRotation = e.XRotation),
e.YRotation  &&  (r.yRotation = e.YRotation),
e.ZRotation  &&  (r.zRotation = e.ZRotation),
1  ! ==   e.XScale  &&  (r.xScale = e.XScale),
1  ! ==   e.YScale  &&  (r.yScale = e.YScale),
1  ! ==   e.ZScale  &&  (r.zScale = e.ZScale),
r.xLength = e.XLength,
r.yLength = e.YLength,
r.zLength = e.ZLength,
r.contentType = e.contentType,
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o),
    e.initByData(t),
    o.duringRestore  &&  e.dirtyGeometry(void 0)
}
}
t.CustomizedPMInstanceModel_IO = l;
class c extends i.Entity {

    constructor(e) {

        super(e),
        this.outline = [],
        this._topProjectionNeedUpdate = !0,
        this._bottomProjectionNeedUpdate = !0,
        this.defineField("x", 0, void 0),
        this.defineField("y", 0, void 0),
        this.defineField("z", 0, void 0),
        this.defineField("XRotation", 0, void 0),
        this.defineField("YRotation", 0, void 0),
        this.defineField("ZRotation", 0, void 0),
        this.defineField("isScalable", !0, void 0),
        this.defineField("XScale", 1, void 0),
        this.defineField("YScale", 1, void 0),
        this.defineField("ZScale", 1, void 0),
        this.defineField("XLength", 1, void 0),
        this.defineField("YLength", 1, void 0),
        this.defineField("ZLength", 1, void 0),
        this.defineField("instanceId", void 0, void 0),
        this.defineField("originPos", new THREE.Vector3, void 0),
        this.defineField("contentType", new HSCatalog.ContentType(`${
            HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel
        }/${
        HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal
    }`), void 0),
(0, n.defineFields)(this, {

    XSize: {

        get() {

            return this.XScale * this.XLength
        }
},
YSize: {

    get() {

        return this.YScale * this.YLength
    }
},
ZSize: {

    get() {

        return this.ZScale * this.ZLength
    }
}
})
}
get metadata() {

    return {

        contentType: this.contentType
    }
}
get modelingDocId() {

    var e;
    return null   == =  (e = this.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.modelingDocId
}
get creator() {

    var e;
    return null   == =  (e = this.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.creator
}
get rotation() {

    return this.ZRotation
}
set rotation(e) {

    this.ZRotation = e
}
isDiyDocOpened() {

    const e = this.getUniqueParent();
    return e instanceof r.CustomizedPMModel  &&  Boolean(e.isDiyDocOpened())
}
clearProjections() {

    this._topProjection = void 0,
    this._bottomProjection = void 0,
    this._lightBandBottomProjection = void 0
}
initByData(e) {

    this.__instanceId = e.instanceId,
    this.__originPos = new THREE.Vector3(e.originPos.x, e.originPos.y, e.originPos.z);
    let t = e.contentType ? e.contentType._types : `${
        HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel
    }/${
    HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal
}`;
e.contentTypeStr  &&  (t = e.contentTypeStr),
this.__contentType = new HSCatalog.ContentType(t),
this.__x = e.x  ||  e.originPos.x,
this.__y = e.y  ||  e.originPos.y,
this.__z = e.z  ||  e.originPos.z,
this.__XLength = e.xLength  ||  .001,
this.__YLength = e.yLength  ||  .001,
this.__ZLength = e.zLength  ||  .001,
this.__XScale = e.xScale  ||  1,
this.__YScale = e.yScale  ||  1,
this.__ZScale = e.zScale  ||  1,
this.__XRotation = e.xRotation  ||  0,
this.__YRotation = e.yRotation  ||  0,
this.__ZRotation = e.zRotation  ||  0,
this.clearProjections()
}
updateByData(e) {

    this.instanceId = e.instanceId,
    e.contentTypeStr  &&  (this.__contentType = new HSCatalog.ContentType(e.contentTypeStr)),
    this.originPos = new THREE.Vector3(e.originPos.x, e.originPos.y, e.originPos.z),
    this.x = e.x  ||  e.originPos.x,
    this.y = e.y  ||  e.originPos.y,
    this.z = e.z  ||  e.originPos.z,
    this.XLength = e.xLength  ||  .001,
    this.YLength = e.yLength  ||  .001,
    this.ZLength = e.zLength  ||  .001,
    this.XScale = e.xScale  ||  1,
    this.YScale = e.yScale  ||  1,
    this.ZScale = e.zScale  ||  1,
    this.XRotation = e.xRotation  ||  0,
    this.YRotation = e.yRotation  ||  0,
    this.ZRotation = e.zRotation  ||  0,
    this.clearProjections()
}
_createNewMetadata() {

}
getIO() {

    return l.instance()
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    "x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e ? ("z"  ! ==   e  ||  HSCore.Util.Math.nearlyEquals(t, o)  ||  this.clearProjections(), this.dirtyPosition(void 0)) : "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  &&  "XScale"  ! ==   e  &&  "YScale"  ! ==   e  &&  "ZScale"  ! ==   e  ||  this.dirtyPosition(void 0)
}
getDefaultMaterialData() {

    var e;
    return null   == =  (e = this.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.getDefaultMaterialData()
}
resize(e, t, o) {

    this.XScale = e / this.XLength,
    this.YScale = t / this.YLength,
    this.ZScale = o / this.ZLength
}
getTransformMatrix() {

    const e = e => (e %= 360) * Math.PI / 180,
    t = this.x  ||  0,
    o = this.y  ||  0,
    i = this.z  ||  0,
    n = e(this.XRotation  ||  0),
    r = e(this.YRotation  ||  0),
    a = e(this.ZRotation  ||  0),
    s = this.XScale  ||  1,
    l = this.YScale  ||  1,
    c = this.ZScale  ||  1,
    d = new THREE.Matrix4;
    return d.multiply((new THREE.Matrix4).makeTranslation(t, o, i)),
    d.multiply((new THREE.Matrix4).makeRotationX(-n)),
    d.multiply((new THREE.Matrix4).makeRotationY(-r)),
    d.multiply((new THREE.Matrix4).makeRotationZ(-a)),
    d.multiply((new THREE.Matrix4).makeScale(s, l, c)),
    d.multiply((new THREE.Matrix4).makeTranslation(-this.originPos.x, -this.originPos.y, -this.originPos.z)),
    d
}
refreshBoundInternal() {

    const e = this.getTopProjection(),
    t = e  &&  e.unioned,
    o = this.getTransformMatrix();
    if (t  &&  t.length  &&  t[0].length) {

        const e = t[0][0],
        i = this.boundInternal;
        i.reset(),
        this.outline = e.map((e => {

            const t = new THREE.Vector3(e.x, e.y, e.z);
            t.applyMatrix4(o);
            const n = new THREE.Vector2(t.x, t.y);
            return i.appendPoint(n), n
        }))
} else this.outline = []
}
getLightBandBottomProjection() {

    if (!this._lightBandBottomProjection) {

        const e = HSCore.Util.Layer.getActiveLayer().getHeight() - this.z,
        t = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, e)),
        o = new DiySdk.math.Vector3(t.normal.x, t.normal.y, t.normal.z).multiply(-t.constant),
        i = DiySdk.math.Plane.makePlaneByPointNormal((new DiySdk.math.Vector3).translated(o), t.normal, {

            x: 1,
            y: 0,
            z: 0
        });
    if (!this.isDiyDocOpened()) return;
    const n = this.modelingDocId,
    r = this.instanceId ? [this.instanceId] : void 0;
    this._lightBandBottomProjection = DiySdk.DmDiyApi.generateLightBandProjection(n, i, r)
}
return this._lightBandBottomProjection
}
getBreps(e = 1) {

    if (!this.isDiyDocOpened()) return;
    const t = this.modelingDocId,
    o = this.instanceId ? [this.instanceId] : void 0;
    return DiySdk.DmDiyApi.getBreps(t, !1, o, e)
}
getBrepsWithPave() {

    if (!this.isDiyDocOpened()) return;
    const e = this.modelingDocId,
    t = this.instanceId ? [this.instanceId] : void 0;
    return DiySdk.DmDiyApi.getBrepsWithPave(e, !1, t)
}
getTopProjection() {

    if (this._topProjectionNeedUpdate  ||  !this._topProjection) {

        const e = this._getTopProjectionPlane(),
        t = new DiySdk.math.Vector3(e.normal.x, e.normal.y, e.normal.z).multiply(-e.constant),
        o = new DiySdk.math.Plane((new DiySdk.math.Vector3).translated(t), e.normal);
        if (!this.isDiyDocOpened()) return;
        const i = this.modelingDocId,
        n = this.instanceId ? [this.instanceId] : void 0,
        r = DiySdk.DmDiyApi.export2DProjection(i, o, n);
        this._topProjection = r,
        this._topProjectionNeedUpdate = !1
    }
return this._topProjection
}
getBottomProjection() {

    if (this._bottomProjectionNeedUpdate  ||  !this._bottomProjection) {

        const e = this._getBottomProjectionPlane(),
        t = new DiySdk.math.Vector3(e.normal.x, e.normal.y, e.normal.z).multiply(-e.constant),
        o = new DiySdk.math.Plane((new DiySdk.math.Vector3).translated(t), e.normal);
        if (!this.isDiyDocOpened()) return;
        const i = this.modelingDocId,
        n = this.instanceId ? [this.instanceId] : void 0,
        r = DiySdk.DmDiyApi.export2DProjection(i, o, n);
        this._bottomProjection = r,
        this._bottomProjectionNeedUpdate = !1
    }
return this._bottomProjection
}
getPathsCoplanarWithFace(e) {

    const t = null  ==  e ? void 0 : e.getOuterLoopPolygon();
    if (!t  ||  t.length < 3) return [];
    let o = t.map((e => new THREE.Vector3(e.x, e.y, e.z)));
    if (e instanceof HSCore.Model.Floor  ||  e instanceof HSCore.Model.Ceiling) {

        let i = 0;
        const n = HSCore.Util.Layer.getEntityLayer(e);
        if (n) {

            const t = HSCore.Util.Layer.getAltitude(n);
            i = t,
            e instanceof HSCore.Model.Ceiling  &&  (i = t + n.height)
        }
    o = t.map((e => new THREE.Vector3(e.x, e.y, i)))
}
let i = o[0];
const n = o[1],
r = new THREE.Line3(i, n);
let a = o.find((e => !GeLib.LineUtils.isPointOnLine(e, r)));
if (!a) return [];
HSCore.Util.Math.isClockwise(t)  ! ==   HSCore.Util.Math.isClockwise([i, n, a, i])  &&  ([i, a] = [a, i]);
const s = (new THREE.Plane).setFromCoplanarPoints(i, n, a),
l = new DiySdk.math.Vector3(s.normal.x, s.normal.y, s.normal.z).multiply(-s.constant),
c = new DiySdk.math.Plane((new DiySdk.math.Vector3).translated(l), s.normal),
d = this.getTransformMatrix(),
h = (new DiySdk.math.Matrix4).fromArray(d.elements),
u = this.modelingDocId,
g = this.instanceId ? [this.instanceId] : void 0;
return DiySdk.DmDiyApi.getPathsOnPlane(u, c, .1, g, h)
}
isContentInRoom(e) {

    return e  &&  this.getHostRoom().findIndex((t => t   == =  e)) > -1
}
getHost() {

    const e = this.getHostRoom();
    return e.length ? e[0] : void 0
}
_getMatrixAndBoxForHost() {

    const e = this.modelingDocId,
    t = this.instanceId ? [this.instanceId] : void 0,
    o = (new DiySdk.math.Matrix4).fromArray(this.getTransformMatrix().toArray()),
    i = DiySdk.DmDiyApi.getElesBoundingBox(e, t, o);
    return !!(null  ==  i ? void 0 : i.length)  &&  {

        contextMatrix: o,
        thisBoxes: i
    }
}
_calcProfile2dForHost(e) {

    let t = !1;
    return this._topProjection  &&  this._topProjection.unioned.length  &&  this._topProjection.unioned[0].length ? (t = this._topProjection.unioned.flat(2), t = t.map((t => new DiySdk.math.Vector3(t.x, t.y, 0).transform(e).toXY()))) : this._bottomProjection  &&  this._bottomProjection.unioned.length  &&  this._bottomProjection.unioned[0].length  &&  (t = this._bottomProjection.unioned.flat(2), t = t.map((t => new DiySdk.math.Vector3(-t.x, t.y, 0).transform(e).toXY()))),
    t
}
getHostRoom() {

    const e = [],
    t = this.doc,
    o = t.relationshipManager.getContentInRoomRelation();
    let i,
    n,
    r;
    return t.scene.forEachLayer((t => {

        t.forEachFloor((l => {

            const c = o.getData(this, l, !1);
            if (c) e.push(l);
            else if (void 0   == =  c) {

                if (void 0   == =  i) {

                    const e = this._getMatrixAndBoxForHost();
                    e  &&  (i = e.contextMatrix, n = e.thisBoxes)
                }
            if (i) {

                if (n) {

                    void 0   == =  r  &&  (r = this._calcProfile2dForHost(i));
                    const c = l.outerLoop.toDiscretePolygon();
                    if (!c) return void o.setData(!1, this, l, !1);
                    let d = !1;
                    const h = HSCore.Util.Layer.getAltitude(t),
                    u = l.ceilingHeight3d;
                    if ((0, a.isEleBoxIntersectRoom)(c, n[0], h, u))
                    if (r) {

                        let t = !0;
                        try {

                            t = (0, a.isLoopIntersectLoop)(c, r)
                        } catch (e) {

                        s.Logger.console.error(e)
                    }
                t  &&  (e.push(l), d = !0)
            } else e.push(l), d = !0;
        o.setData(d, this, l, !1)
    }
} else o.setData(!1, this, l, !1)
}
}))
})),
e
}
getHostLayer() {

    const e = [],
    t = this.doc;
    return t.scene.forEachLayer((o => {

        o  ! ==   t.scene.outdoorLayer  &&  this.isInstanceInLayer(o)  &&  e.push(o)
    })),
e
}
isInstanceInLayer(e) {

    if (!e) return !1;
    const t = HSCore.Util.Layer.getAltitude(e),
    o = e.height,
    i = this.modelingDocId,
    n = this.instanceId ? [this.instanceId] : void 0,
    r = (new DiySdk.math.Matrix4).fromArray(this.getTransformMatrix().toArray()),
    a = DiySdk.DmDiyApi.getElesBoundingBox(i, n, r);
    if (!a.length) return !1;
    const s = new DiySdk.math.Interval(a[0].min.z, a[0].max.z),
    l = new DiySdk.math.Interval(t, t + o);
    return s.intersected(l).length > 0
}
canEdit() {

    return !this.isFlagOn(i.EntityFlagEnum.freezed)
}
_getTopProjectionPlane() {

    const e = HSCore.Util.Layer.getActiveLayer(),
    t = HSCore.Util.Layer.getAltitude(e);
    return (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, t))
}
_getBottomProjectionPlane() {

    const e = HSCore.Util.Layer.getActiveLayer(),
    t = HSCore.Util.Layer.getAltitude(e);
    return (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, t))
}
}
t.CustomizedPMInstanceModel = c,
i.Entity.registerClass(HSConstants.ModelClass.CustomizedPMInstanceModel, c)
}
