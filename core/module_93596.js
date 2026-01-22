/**
 * Module: module_93596
 * Original ID: 93596
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        TransUtil: () => s
    }),
o(61227),
o(4968),
o(2121);
var i = o(55256),
n = o(59145),
r = o(41861);
const a = e => (e  ||  0) % 360 * Math.PI / 180,
s = {

    toXYPlanMatrixUp(e) {

        let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0;
        const o = new THREE.Box3;
        if (!e) return new THREE.Matrix4;
        e.forEach((e => {

            o.expandByPoint(new THREE.Vector3(e.x, e.y, e.z))
        }));
    const i = o.getCenter();
    return this.toXYPlanMatrixUpEx(e, i, t)
},
toXYPlanMatrixUpEx(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : void 0;
    const i = this._getLocalToWorld(e, o),
    n = (new THREE.Matrix4).getInverse(i);
    return (new THREE.Matrix4).makeTranslation(-t.x, -t.y, -t.z).premultiply(n)
},
_getLocalToWorld(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0;
    const o = this._computeNormal(e)  ||  new THREE.Vector3(0, 0, 1);
    let i,
    r;
    return t ? ((0, n.nearlyEquals)(o.z, 1)  ||  (0, n.nearlyEquals)(o.z, -1) ? (i = t.clone(), r = o.clone().cross(i)) : (r = t.clone(), i = r.clone().cross(o), o.z > 0  &&  i.multiplyScalar(-1), r.angleTo(o) > Math.PI / 2  &&  i.multiplyScalar(-1), r = o.clone().cross(i)), (new THREE.Matrix4).makeBasis(i.normalize(), r.normalize(), o.normalize())) : ((0, n.nearlyEquals)(o.z, 0) ? (r = new THREE.Vector3(0, 0, 1), i = r.clone().cross(o)) : (i = new THREE.Vector3(1, 0, 0), r = o.clone().cross(i)), (new THREE.Matrix4).makeBasis(i.normalize(), r.normalize(), o.normalize()))
},
_computeNormal(e) {

    const t = GeLib.PolygonUtils.getPolygonNormal(e.map((e => new THREE.Vector3(e.x, e.y, e.z))));
    return r.Logger.console.assert(!!t, "Invalid normal got from face loop!"),
    t
},
toTHREEMatrix(e) {

    const t = new THREE.Matrix4,
    o = new THREE.Vector3,
    i = new THREE.Quaternion,
    n = new THREE.Vector3(1, 1, 1);
    return e.decompose(o, i, n),
    t.compose(new THREE.Vector3(o.x, o.z, -o.y), new THREE.Quaternion(i.x, i.z, -i.y, i.w), new THREE.Vector3(n.x, n.z, n.y)),
    t
},
toModelMatrix(e) {

    const t = new THREE.Matrix4,
    o = new THREE.Vector3,
    i = new THREE.Quaternion,
    n = new THREE.Vector3(1, 1, 1);
    return e.decompose(o, i, n),
    t.compose(new THREE.Vector3(o.x, -o.z, o.y), new THREE.Quaternion(i.x, -i.z, i.y, i.w), new THREE.Vector3(n.x, n.z, n.y)),
    t
},
convertMatrixUnit(e, t) {

    t = t  ||  HSCore.Util.Unit.LengthUnitTypeEnum.centimeter;
    const o = (new THREE.Vector3).setFromMatrixPosition(e),
    i = HSCore.Util.Unit.ConvertMeterToCustom(t, o.x),
    n = HSCore.Util.Unit.ConvertMeterToCustom(t, o.y),
    r = HSCore.Util.Unit.ConvertMeterToCustom(t, o.z);
    return e.setPosition(new THREE.Vector3(i, n, r)),
    e
},
revertMatrixUnit(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0;
    t = t  ||  HSCore.Util.Unit.LengthUnitTypeEnum.centimeter;
    const o = (new THREE.Vector3).setFromMatrixPosition(e),
    i = HSCore.Util.Unit.ConvertToMeter(t, o.x),
    n = HSCore.Util.Unit.ConvertToMeter(t, o.y),
    r = HSCore.Util.Unit.ConvertToMeter(t, o.z);
    return e.setPosition(new THREE.Vector3(i, n, r)),
    e
},
convertCoordUnit(e) {

    const t = (arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0)  ||  HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
    o = e.getOrigin().data.map((e => HSCore.Util.Unit.ConvertMeterToCustom(t, e))),
    n = e.clone();
    return n.setOrigin(new i.Vector3(o)),
    n
},
revertCoordUnit(e) {

    const t = (arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0)  ||  HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
    o = e.getOrigin().data.map((e => HSCore.Util.Unit.ConvertToMeter(t, e))),
    n = e.clone();
    return n.setOrigin(new i.Vector3(o)),
    n
},
getConvertPathMatrix(e, t) {

    function o(e) {

        const t = e[0],
        o = (new THREE.Vector3).subVectors(e[1], e[0]),
        i = (new THREE.Vector3).subVectors(e[2], e[0]),
        n = (new THREE.Vector3).crossVectors(o, i),
        r = new THREE.Matrix4;
        return r.set(t.x, t.y, t.z, 1, o.x, o.y, o.z, 0, i.x, i.y, i.z, 0, n.x, n.y, n.z, 0),
        r.transpose(),
        r
    }
const i = o(e),
n = o(t);
return (new THREE.Matrix4).multiplyMatrices(n, (new THREE.Matrix4).getInverse(i))
},
computeLocalTransform(e, t) {

    t = t  ||  {
    };
const o = e.x  ||  0,
i = e.y  ||  0,
n = e.z  ||  0,
r = -a(e.XRotation),
s = -a(e.YRotation),
l = -a(e.ZRotation);
let c = e.XScale  ||  1;
t.needFlip  &&  void 0  ! ==   e.flip  &&  (c = e.flip ? -c : c);
const d = e.YScale  ||  1,
h = e.ZScale  ||  1,
u = (new THREE.Matrix4).makeScale(c, d, h),
g = t.order  ||  "XYZ",
p = new THREE.Euler(r, s, l, g),
f = (new THREE.Matrix4).makeRotationFromEuler(p),
m = (new THREE.Matrix4).makeTranslation(0, 0, -e.ZLength / 2),
y = (new THREE.Matrix4).makeTranslation(0, 0, e.ZLength * h / 2),
_ = m.clone();
_.premultiply(u).premultiply(f).premultiply(y);
const C = new THREE.Vector3;
return C.setFromMatrixPosition(_),
_.setPosition(new THREE.Vector3(o + C.x, i + C.y, n + C.z)),
_
},
computeWorldTransform(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    };
const o = HSCore.Util.Layer.getEntityBaseHeight(e),
i = (new THREE.Matrix4).makeTranslation(0, 0, o),
n = this.computeLocalTransform(e, t);
return (new THREE.Matrix4).multiplyMatrices(i, n)
},
getUnitTransData: () => ({

    unitPos: new THREE.Vector3(0, 0, 0),
    unitQuat: new THREE.Quaternion,
    unitScale: new THREE.Vector3(1, 1, 1)
})
}
}
