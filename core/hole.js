/**
 * Module: Hole
 * Original ID: 13264
 * Exports: Hole
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Hole = void 0;
const i = o(50265),
n = o(74336),
r = o(98415),
a = o(79668),
s = o(93596),
l = o(30522);
class c extends i.Content {

    constructor(e, t, o) {

        super(e, t, o)
    }
onChildAdded(e) {

    const t = e.data.entity;
    if (t  &&  t.instanceOf(HSConstants.ModelClass.NgPocket)) {

        const e = this.createPocketObject(t);
        this.childNodes  &&  this.childNodes.set(t.id, e)
    }
}
createFaceObject(e) {

    return new r.FaceGeometry(e, this.context, this, this.dataProvider, void 0)
}
createPocketObject(e) {

    return new a.Pocket(e, null, this.context, this)
}
get dataProvider() {

    return this._dataProvider  ||  (this._dataProvider = new n.HoleDataProvider(this.entity)),
    this._dataProvider
}
onInit() {

    const e = this.entity.getPocket();
    if (e) {

        const t = this.createPocketObject(e);
        this.childNodes  &&  this.childNodes.set(e.id, t)
    }
}
onEntityDirty(e) {

    this.childNodes  &&  this.childNodes.forEach((e => {

        e.geometryDirty = this.geometryDirty, e.positionDirty = this.positionDirty
    }), this),
e.data.type  ! ==   l.EntityEventType.Geometry  &&  e.data.type  ! ==   l.EntityEventType.Position  ||  (this._clipAidCSGs = void 0)
}
getClipAidCSGs(e) {

    return e  &&  this.entity instanceof HSCore.Model.Door ? this._createClipAidCSGs(e) : (this._clipAidCSGs  ||  (this._clipAidCSGs = this._createClipAidCSGs()), this._clipAidCSGs)
}
_createClipAidCSGs(e) {

    const t = this.entity,
    o = this.getOpeningLoop(e),
    i = {

        amount: 2,
        bevelEnabled: !1
    },
n = new THREE.Shape(o),
r = new THREE.ExtrudeGeometry(n, i),
a = new THREE.MeshBasicMaterial({

    color: 65280,
    transparent: !0,
    opacity: .25
}),
s = new THREE.Mesh(r, a),
l = new THREE.Vector3(0, 0, -i.amount / 2),
c = new THREE.Quaternion,
d = new THREE.Vector3(1, 1, 1),
h = (new THREE.Matrix4).compose(l, c, d),
u = s.geometry;
u.vertices = u.vertices.map((e => e.applyMatrix4(h)));
const g = HSCore.Geometry.Util.getContentNode(t),
p = HSCore.Util.Layer.getEntityLayer(this.entity);
let f = 0;
p instanceof HSCore.Model.Layer  &&  (f = HSCore.Util.Layer.getAltitude(p)),
g.position.y  -=  t.ZSize / 2 - f,
g.add(s),
g.updateMatrixWorld();
const m = s,
y = new THREE.Box3;
y.setFromObject(g);
const _ = new Array;
return _.push({

    csg: m,
    box: y
}),
{

    csgs: _,
    node: g
}
}
getOpeningLoop(e, t = !0) {

    const o = this.entity,
    i = o.getPocket();
    let n = i ? i.XSize : 0;
    if (i  &&  e  &&  e instanceof HSCore.Model.Face) {

        let t = e.roomInfos.length > 0;
        if (e.roomInfos.length > 0) {

            const o = i.parent instanceof HSCore.Model.Opening ? i.parent.host : void 0;
            if (o instanceof HSCore.Model.Wall) {

                const i = HSCore.Util.Face.getFaceType(e),
                n = Object.values(o.leftFaces),
                r = Object.values(o.rightFaces),
                a = o.roomInfos.map((e => e.faces)).flat();
                a.some((e => n.includes(e)))  &&  a.some((e => r.includes(e)))  &&  (t = "left"   == =  i)
            }
    }
const o = "inner"   == =  i.side ? 0 : i.outerThickness  ||  0,
r = "outer"   == =  i.side ? 0 : i.thickness  ||  0;
let a = t ? r : o;
i.parent instanceof HSCore.Model.Hole  &&  (a = i.thickness),
n = a
}
let r,
a,
s = HSCore.Util.ProfileParser.parseOpeningProfile(o);
if (!s  ||  0   == =  s.length) return;
if (n  &&  t) {

    s.forEach((e => {

        e.x  *=  o.XScale, e.y  *=  o.ZScale
    }));
const e = HSCore.Util.Collision.OffsetPolygon([s], n);
e[0].forEach((e => {

    e.x  /=  o.XScale, e.y  /=  o.ZScale
})),
s = e[0],
o.instanceOf(HSConstants.ModelClass.NgHole)  &&  o.z > 0  ||  o.instanceOf(HSConstants.ModelClass.NgWindow)  &&  !o.getWindowSill()  ||  s.forEach((e => {

    GeLib.MathUtils.smallerOrEqual(e.y, n)  &&  (e.y = 0)
}))
}
s.forEach((e => {

    void 0   == =  r ? (r = e.y, a = e.y) : (r = e.y < r ? e.y : r, a = e.y > a ? e.y : a)
}));
let l = !1;
return HSCore.Util.Math.nearlyEquals(o.z, 0)  &&  (l = !0),
s = s.map((e => l  &&  HSCore.Util.Math.nearlyEquals(e.y, a) ? new THREE.Vector2(e.x, e.y + .005) : l  &&  HSCore.Util.Math.nearlyEquals(e.y, r) ? new THREE.Vector2(e.x, e.y - .005) : new THREE.Vector2(e.x, e.y))),
s
}
onCleanup() {

    super.onCleanup(),
    this._dataProvider = void 0
}
onParentReplaced(e) {

    this.parent.childNodes.delete(this.entity.id),
    this.parent = this.context.WallGeometryService.getGeometryObject(e.data.newParent.id),
    this.parent.childNodes.set(this.entity.id, this)
}
getModelMatrix() {

    return this._modelMatrixLocal  ||  this._matrixLocal
}
_computeLocalMatrix(e = !0) {

    const t = this.entity,
    o = e => (e  ||  0) % 360 * Math.PI / 180,
    i = t.x  ||  0,
    n = t.y  ||  0,
    r = t.z  ||  0,
    a = new THREE.Vector3(i, n, r),
    s = o(t.XRotation),
    l = o(t.YRotation),
    c = o(t.ZRotation),
    d = new THREE.Euler(-s, -l, -c, "XYZ"),
    h = (new THREE.Matrix4).makeRotationFromEuler(d);
    let u = t.XScale  ||  1,
    g = t.YScale  ||  1,
    p = t.ZScale  ||  1;
    if (t instanceof HSCore.Model.Window) {

        let e = 1,
        o = 1;
        switch (t.swing) {

            case 1:
            e = -e;
            break;
            case 2:
            o = -o,
            e = -e;
            break;
            case 3:
            o = -o
        }
    u  *=  o,
    g  *=  e;
    const i = t.getIndentVector3();
    a.x  +=  i.x,
    a.y  +=  i.y,
    a.z  +=  i.z
}
e  ||  (u = 1, g = 1, p = 1);
const f = (new THREE.Matrix4).makeScale(u, g, p),
m = (new THREE.Matrix4).makeTranslation(0, 0, -t.ZLength / 2),
y = new THREE.Vector3(0, 0, 1).transformDirection(h).multiplyScalar(t.ZLength * p / 2),
_ = (new THREE.Matrix4).makeTranslation(y.x, y.y, y.z),
C = new THREE.Matrix4;
C.multiply(_).multiply(h).multiply(f).multiply(m);
const S = (new THREE.Matrix4).makeTranslation(a.x, a.y, a.z);
return C.premultiply(S),
C
}
onUpdatePosition() {

    this._matrixLocal = this._computeLocalMatrix(!0),
    s.TransUtil.convertMatrixUnit(this._matrixLocal, void 0),
    this.entity instanceof HSCore.Model.Door  &&  (this._modelMatrixLocal = this._computeLocalMatrix(!1), s.TransUtil.convertMatrixUnit(this._modelMatrixLocal, void 0))
}
}
t.Hole = c
}
