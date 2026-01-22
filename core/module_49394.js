/**
 * Module: module_49394
 * Original ID: 49394
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PSegmentLoft: () => s,
        PSegmentLoft_IO: () => a
    }),
o(26551),
o(61227),
o(2121);
var i = o(62592),
n = o(24567),
r = o(40747);
class a extends i.PMolding_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        };
    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.paths  &&  delete r.paths,
    r.XStart = e.__XStart.id,
    r.YStart = e.__YStart.id,
    r.ZStart = e.__ZStart.id,
    r.XEnd = e.__XEnd.id,
    r.YEnd = e.__YEnd.id,
    r.ZEnd = e.__ZEnd.id,
    r.XLength = e.__XLength.id,
    r.YLength = e.__YLength.id,
    r.ZLength = e.__ZLength.id,
    t  &&  t(n, e),
    e.updatePosition(),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    ["XStart",
        "YStart",
        "ZStart",
        "XEnd",
        "YEnd",
        "ZEnd",
        "XLength",
        "YLength",
        "ZLength"].forEach((i => {

        const n = o.states[t[i]];
        n  &&  (e["__" + i].unbindObject(e), e["__" + i] = n, n.bindObjectFieldChanged(e, i))
    }))
}
}
class s extends i.PMolding {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineStateField("XStart", 0),
        this.defineStateField("YStart", 0),
        this.defineStateField("ZStart", 0),
        this.defineStateField("XEnd", 0),
        this.defineStateField("YEnd", 0),
        this.defineStateField("ZEnd", 0),
        this.defineStateField("XLength", 0),
        this.defineStateField("YLength", 0),
        this.defineStateField("ZLength", 0)
    }
static create(e) {

    const t = e.resource,
    o = new s;
    return o.material = r.Material.create(e.material),
    o.localId = e.localId,
    t  &&  (o.metadata = t, o.seekId = t.id, o.__XSize.__value = t.profileSizeX, o.__YSize.__value = t.profileSizeY),
    o
}
getPaths() {

    const e = this.getTransformData();
    return [
        [e.localEnd,
            e.localStart]
    ]
}
getProfilePath() {

    const e = this.getTransformData(),
    t = this.metadata.profile,
    o = this.metadata.profileSizeX,
    i = this.metadata.profileSizeY,
    n = t.split(" ").map((e => {

        e[0];
        const t = e.slice(1).split(", ");
        return new THREE.Vector2(t[0] * o, t[1] * i)
    }));
GeLib.PolygonUtils.isCounterClockwise(n)  &&  n.reverse();
const r = n.map((t => new THREE.Vector3(e.localStart.x, -t.x + e.localStart.y, t.y + e.localStart.z))),
a = e.localEnd.sub(e.localStart).length();
return this.length = a,
r
}
getIO() {

    return a.instance()
}
onFieldChanged(e, t, o) {

    "XStart"   == =  e  ||  "YStart"   == =  e  ||  "ZStart"   == =  e  ||  "XEnd"   == =  e  ||  "YEnd"   == =  e  ||  "ZEnd"   == =  e ? (this.updatePosition(), this.dirty(), this.signalGeometryChanged.dispatch()) : "x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e ? (this.dirty(), this.signalPositionChanged.dispatch()) : "metadata"   == =  e  &&  (this.dirty(), this.signalGeometryChanged.dispatch()),
    super.onFieldChanged(e, t, o)
}
updatePosition() {

    const e = this.getTransformData();
    this.x = e.originPoint.x,
    this.y = e.originPoint.y,
    this.z = e.originPoint.z,
    this.XRotation = e.rotationOfDeg.x,
    this.YRotation = e.rotationOfDeg.y,
    this.ZRotation = e.rotationOfDeg.z;
    const t = this.getSize();
    this.XLength = t.XLength,
    this.YLength = t.YLength,
    this.ZLength = t.ZLength
}
getTransformData() {

    const e = new THREE.Vector3(this.XStart, this.YStart, this.ZStart),
    t = new THREE.Vector3(this.XEnd, this.YEnd, this.ZEnd),
    o = new THREE.Vector3;
    o.subVectors(t, e),
    o.normalize();
    const i = new THREE.Vector3(0, 1, 0),
    n = new THREE.Vector3;
    n.crossVectors(o, i);
    const r = new THREE.Matrix4;
    r.makeBasis(o, i, n);
    const a = new THREE.Vector3;
    a.addVectors(e, t).multiplyScalar(.5),
    r.setPosition(a);
    const l = s.getProfileTransformMatrixByContentType(this.metadata);
    r.multiply(l);
    const c = new THREE.Matrix4;
    c.getInverse(r);
    const d = e.clone(),
    h = t.clone();
    d.applyMatrix4(c),
    h.applyMatrix4(c);
    const u = new THREE.Euler;
    return u.setFromRotationMatrix(r),
    {

        start: e,
        end: t,
        originPoint: a,
        matrix: r,
        inverseMatrix: c,
        localStart: d,
        localEnd: h,
        euler: u,
        rotationOfDeg: {

            x: u.x * THREE.Math.RAD2DEG,
            y: u.y * THREE.Math.RAD2DEG,
            z: u.z * THREE.Math.RAD2DEG
        }
}
}
getSize() {

    const e = {

        XLength: 0,
        YLength: 0,
        ZLength: 0
    },
t = this.metadata ? this.metadata.contentType : null;
if (t) {

    const o = new THREE.Vector3(this.XStart, this.YStart, this.ZStart),
    i = new THREE.Vector3(this.XEnd, this.YEnd, this.ZEnd).sub(o).length();
    t.isTypeOf(HSCatalog.ContentTypeEnum.ParamMullion) ? (e.XLength = this.XSize, e.YLength = this.YSize, e.ZLength = i) : (e.XLength = i, e.YLength = this.XSize, e.ZLength = this.YSize)
}
return e
}
static getProfileTransformMatrixByContentType(e) {

    const t = new THREE.Matrix4;
    if (e  &&  e.contentType) {

        const o = new THREE.Matrix4;
        e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamUpTrack) ? (o.makeTranslation(0, 0, e.profileSizeY), t.multiply(o)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDownTrack) ? (o.makeTranslation(0, 0, 0), t.multiply(o)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamMullion) ? (o.makeTranslation(0, -e.profileSizeY, 0), t.multiply(o), o.identity(), o.makeRotationX(Math.PI / 2), t.multiply(o)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamUpTransom) ? (o.makeTranslation(0, 0, e.profileSizeY), t.multiply(o)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamMiddleTransom) ? (o.makeTranslation(0, 0, e.profileSizeY / 2), t.multiply(o)) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDownTransom)  &&  (o.makeTranslation(0, 0, 0), t.multiply(o))
    }
return t
}
static getPSegmentLoftContentTypes() {

    return [HSCatalog.ContentTypeEnum.ParamUpTrack,
        HSCatalog.ContentTypeEnum.ParamDownTrack,
        HSCatalog.ContentTypeEnum.ParamMullion,
        HSCatalog.ContentTypeEnum.ParamUpTransom,
        HSCatalog.ContentTypeEnum.ParamMiddleTransom,
        HSCatalog.ContentTypeEnum.ParamDownTransom]
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPSegmentLoft, s)
}
