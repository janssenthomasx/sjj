/**
 * Module: DContent_IO
 * Original ID: 91304
 * Exports: DContent, DContent_IO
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
t.DContent = t.DContent_IO = void 0;
const n = o(55256),
r = o(20551),
a = o(24567),
s = o(97842),
l = o(41500),
c = o(48584);
class d extends r.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0],
    a = e;
    if (r.masterId = a.__masterId, r.layoutInfo = a.__layoutInfo, r.cuttingInfo = a.__cuttingInfo, r.hiddenByConstrain = a.__hiddenByConstrain, r.customizationContentType = a.__customizationContentType, r.isFunctionComponent = a.isFunctionComponent, r.imodelParentId = a.imodelParentId, r.fixK = a.fixK, r.fixS = a.fixS, r.materialId = a.materialId, a.__textureType  &&  (r.textureType = a._textureType), r.textureType = a.__textureType, a.__textureMaterialMap) {

        const e = [];
        a.__textureMaterialMap.forEach(((t, o) => {

            e.push({

                key: o,
                value: t.value,
                angle: t.angle
            })
    })),
e.length  &&  (r.textureMaterials = e)
}
return r.modelCutPlanes = a.__modelCutPlanes.map((e => e.dump())),
o  &&  a.forEachChild((e => {

    n = n.concat(e.dump(t, o, i))
})),
t  &&  t(n, a),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__masterId = t.masterId,
    i.__layoutInfo = t.layoutInfo,
    i.__cuttingInfo = t.cuttingInfo,
    i.__hiddenByConstrain = t.hiddenByConstrain,
    i.__customizationContentType = t.customizationContentType  ||  [],
    i.__textureType = t.textureType  ||  "",
    i.__isFunctionComponent = t.isFunctionComponent,
    i.__imodelParentId = t.imodelParentId,
    i.__fixK = t.fixK,
    i.__fixS = t.fixS,
    i.__materialId = t.materialId;
    const r = new Map;
    t.textureMaterials  &&  t.textureMaterials.forEach((e => {

        r.set(e.key, {

            value: e.value,
            angle: e.angle
        })
})),
i.__textureMaterialMap = r,
t.modelCutPlanes  &&  (i.__modelCutPlanes = t.modelCutPlanes.map((e => (new n.Coordinate3).load(e))))
}
postLoad(e, t) {

    if (super.postLoad(e, t), HSCore.Util.Version.isEarlierThan(t.version, "0.22")) try {

        e.migrateOldDContent()
    } catch (t) {

    t instanceof Error  &&  log.error(`Floorplan throws '${
        t.stack
    }' when migrating ${
    e.tag
}`, "HSCore.Load.Error")
}
}
}
t.DContent_IO = d;
class h extends r.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__hiddenByConstrain = !1,
        this.__customizationContentType = [],
        this.__layoutInfo = void 0,
        this.__modelCutPlanes = [],
        this.__cuttingInfo = void 0,
        this.__textureMaterialMap = void 0,
        this.__localId = "",
        this.__textureType = void 0,
        this.__isFunctionComponent = !1,
        this.cuttingInfo = void 0,
        this.textureMaterialMap = void 0
    }
static create(e, t) {

    const o = new h;
    return e  &&  (o.initByMeta(e), o.setDefaultMaterial()),
    t  &&  (o.layoutInfo = Object.assign({
    }, t.layoutInfo), o.cuttingInfo = t.cuttingInfo, o.textureMaterialMap = t.textureMaterialMap),
o
}
get needClip() {

    var e;
    return this.layoutInfo  &&  (void 0  ! ==   this.layoutInfo.end  ||  void 0  ! ==   this.layoutInfo.start)  ||  (null   == =  (e = this.modelCutPlanes)  ||  void 0   == =  e ? void 0 : e.length)
}
migrateOldDContent() {

    if (this.__XLength = this.XSize, this.__YLength = this.YSize, this.__ZLength = this.ZSize, this.__XScale = 1, this.__YScale = 1, this.__ZScale = 1, this.parent  &&  this.parent.Class   == =  HSConstants.ModelClass.DMolding) return;
    this.parent  &&  this.parent.Class   == =  HSConstants.ModelClass.DContent  &&  (this.__x  *=  this.parent.XScale, this.__y  *=  this.parent.YScale, this.__z  *=  this.parent.ZScale);
    const e = HSCore.Util.Matrix3DHandler.getMatrix4(this, !0);
    e.setPosition(new THREE.Vector3);
    const t = new THREE.Vector3(this.__XLength / 2, -this.__YLength / 2, this.__ZLength / 2);
    t.applyMatrix4(e),
    this.__y  -=  t.y,
    this.__z  +=  this.__ZLength / 2;
    const o = this.metadata  &&  this.metadata.categories  &&  "71cbb821-760a-48a2-aac4-1fcbf8675b3b"   == =  this.metadata.categories[0];
    if (!o) {

        this.__x  -=  t.x;
        const o = HSCore.Util.Math.computeOutline({

            x: this.__XLength / 2,
            y: -this.__YLength / 2
        }, this.__XLength, this.__YLength, 0),
    i = [];
    o.forEach((e => {

        i.push(new THREE.Vector3(e.x, e.y, 0)), i.push(new THREE.Vector3(e.x, e.y, this.__ZLength))
    }));
const n = i.map((t => t.clone().applyMatrix4(e)));
let r = 1 / 0,
a = -1 / 0;
n.forEach((e => {

    r = Math.min(r, e.z), a = Math.max(a, e.z)
})),
this.__z  -=  (a + r) / 2
}
const i = o ? new THREE.Vector3(0, -this.__YLength / 2, 0) : new THREE.Vector3(this.__XLength / 2, -this.__YLength / 2, 0);
i.applyMatrix4(e),
this.__x  +=  i.x,
this.__y  +=  i.y,
this.__z  +=  i.z
}
updateContentMetaData(e) {

    this.metadata = e,
    this.isScalable = e.isScalable,
    this.XScale = 1,
    this.YScale = 1,
    this.ZScale = 1,
    this.topView = e.top  ||  "",
    this.model3d = e.model3d,
    this.modelTexture = e.modelTexture
}
resize(e, t, o) {

    this.XLength = e,
    this.YLength = t,
    this.ZLength = o,
    this.XScale = 1,
    this.YScale = 1,
    this.ZScale = 1
}
getOriginSize() {

    return {

        x: "number"  !=  typeof this.metadata.XLength  ||  0   == =  this.metadata.XLength ? this.XLength : this.metadata.XLength,
        y: "number"  !=  typeof this.metadata.YLength  ||  0   == =  this.metadata.YLength ? this.YLength : this.metadata.YLength,
        z: "number"  !=  typeof this.metadata.ZLength  ||  0   == =  this.metadata.ZLength ? this.ZLength : this.metadata.ZLength
    }
}
getRealScale() {

    const e = this.getOriginSize(),
    t = (e, t) => {

        let o = e;
        return e < .001  &&  (o = .001),
        t < .001 ? 1 : o / t
    };
return {

    x: t(this.XLength, e.x),
    y: t(this.YLength, e.y),
    z: t(this.ZLength, e.z)
}
}
getLocalMatrix(e = !0) {

    const t = HSCore.Util.Matrix3DHandler.getMatrix4WithAnimationMat(this, !0);
    if (e) {

        const e = this.getRealScale();
        t.multiply((new THREE.Matrix4).makeScale(e.x, e.y, e.z))
    }
if (this.parent instanceof HSCore.Model.DContent  &&  this.parent.shapeRotation) {

    const e = new THREE.Matrix4,
    o = (new THREE.Euler).set(-(this.parent.shapeRotation.x  ||  0) * Math.PI / 180, -(this.parent.shapeRotation.y  ||  0) * Math.PI / 180, -(this.parent.shapeRotation.z  ||  0) * Math.PI / 180);
    e.makeRotationFromEuler(o),
    t.premultiply(e)
}
return t
}
getLocalOutLine() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundOutline(this, !0, !0)
}
getGlobalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBound3dPoints(this, !0, !0)
}
getGlobalBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getGlobalBoundingBox3d(this, !0, !0)
}
getBoundingBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBoundingBox3d(this, !0, !0)
}
getBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getBound3dPoints(this, !0, !0)
}
getLocalBound3dPoints() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBound3dPoints(this, !0, !0)
}
getLocalBoundBox3d() {

    return HSCore.Util.DEntityUtils.BoundUtil.getLocalBoundBox3d(this, !0, !0)
}
verify() {

    return super.verify()
}
getIO() {

    return d.instance()
}
isContentInLoop(e, t = !1) {

    return HSCore.Util.Content.isContentInLoop(this, e, t)
}
canTransactField() {

    return !1
}
getUniqueParent() {

    return super.getUniqueParent()  ||  ((0, l.tryFixMultiParentsData)(this) ? super.getUniqueParent() : void 0)
}
getProxyId() {

    return c.EntityProxyTypeEnum.CustomizationProduct
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return c.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, s.EntityField)()], h.prototype, "masterId", void 0),
i([(0, s.EntityField)()], h.prototype, "hiddenByConstrain", void 0),
i([(0, s.EntityField)()], h.prototype, "customizationContentType", void 0),
i([(0, s.EntityField)()], h.prototype, "layoutInfo", void 0),
i([(0, s.EntityField)()], h.prototype, "modelCutPlanes", void 0),
i([(0, s.EntityField)()], h.prototype, "cuttingInfo", void 0),
i([(0, s.EntityField)()], h.prototype, "textureMaterialMap", void 0),
i([(0, s.EntityField)()], h.prototype, "localId", void 0),
i([(0, s.EntityField)()], h.prototype, "textureType", void 0),
i([(0, s.EntityField)()], h.prototype, "isFunctionComponent", void 0),
i([(0, s.EntityField)()], h.prototype, "imodelParentId", void 0),
i([(0, s.EntityField)()], h.prototype, "fixK", void 0),
i([(0, s.EntityField)()], h.prototype, "fixS", void 0),
i([(0, s.EntityField)()], h.prototype, "materialId", void 0),
i([(0, s.EntityField)()], h.prototype, "shapeRotation", void 0),
t.DContent = h,
a.Entity.registerClass(HSConstants.ModelClass.DContent, h)
}
