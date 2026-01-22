/**
 * Module: DHole
 * Original ID: 21766
 * Exports: DHole
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DHole = void 0;
const i = o(75312),
n = o(93596),
r = o(82625),
a = o(98415),
s = o(4720);
class l extends i.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this._dataProvider = new s.DHoleProvider(this.entity),
        e.forEachChild  &&  e.forEachChild((e => {

            e instanceof r.Face  &&  this.createFaceObject(e)
        }), this),
    this.updateMatrix(),
    this.updateWorldMatrix(!0)
}
onUpdate(e) {

    this.updateMatrix(),
    this.updateWorldMatrix(!0)
}
updateMatrix() {

    this._matrixLocal = HSCore.Util.Matrix3DHandler.getMatrix4WithAnimationMat(this.entity, !0),
    n.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
createFaceObject(e) {

    const t = new a.FaceGeometry(e, this.context, this, this._dataProvider, void 0);
    this.childNodes  &&  this.childNodes.set(e.id, t)
}
getClipAidCSGs() {

    return this._clipAidCSGs  ||  (this._clipAidCSGs = this._createClipAidCSGs()),
    this._clipAidCSGs
}
_createClipAidCSGs() {

    const e = this.entity,
    t = e.getPocket(),
    o = t ? t.XSize / e.XScale : 0;
    let i,
    n,
    r = HSCore.Util.ProfileParser.parseOpeningProfile(e);
    if (!r  ||  0   == =  r.length) return;
    o  &&  (r = HSCore.Util.Collision.OffsetPolygon([r], o)[0]),
    r.forEach((e => {

        void 0   == =  i ? (i = e.y, n = e.y) : (i = Math.min(e.y, i), n = Math.max(e.y, n))
    }));
let a = !1;
HSCore.Util.Math.nearlyEquals(e.z, 0)  &&  (a = !0);
const s = r.map((e => a  &&  HSCore.Util.Math.nearlyEquals(e.y, n) ? new THREE.Vector2(e.x, e.y + .001) : a  &&  HSCore.Util.Math.nearlyEquals(e.y, i) ? new THREE.Vector2(e.x, e.y - .001) : new THREE.Vector2(e.x, e.y))),
l = {

    amount: 2,
    bevelEnabled: !1
},
c = new THREE.Shape(s),
d = new THREE.ExtrudeGeometry(c, l),
h = new THREE.MeshBasicMaterial({

    color: 65280,
    transparent: !0,
    opacity: .25
}),
u = new THREE.Mesh(d, h),
g = new THREE.Vector3(0, 0, -l.amount / 2),
p = new THREE.Quaternion,
f = new THREE.Vector3(1, 1, 1),
m = (new THREE.Matrix4).compose(g, p, f),
y = u.geometry;
y instanceof THREE.Geometry  &&  (y.vertices = y.vertices.map((e => e.applyMatrix4(m))));
const _ = HSCore.Geometry.Util.getContentNode(e),
C = HSCore.Util.Layer.getEntityLayer(this.entity);
let S = 0;
C instanceof HSCore.Model.Layer  &&  (S = HSCore.Util.Layer.getAltitude(C)),
_.position.y  -=  e.ZSize / 2 - S,
_.add(u),
_.updateMatrixWorld(!1);
const P = u,
E = new THREE.Box3;
E.setFromObject(_);
const M = new Array;
return M.push({

    csg: P,
    box: E
}),
{

    csgs: M,
    node: _
}
}
}
t.DHole = l
}
