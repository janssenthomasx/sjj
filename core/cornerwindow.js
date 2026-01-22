/**
 * Module: CornerWindow
 * Original ID: 17123
 * Exports: CornerWindow
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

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
t.CornerWindow = void 0;
const n = o(75312),
r = o(83138),
a = o(23462),
s = o(87861);
class l extends n.BaseObject {

    constructor(e, t, o) {

        super(e, t, o),
        this.childModels = [],
        e.forEachChild((e => {

            this._createViewModel(e)
        })),
    this.signalHook.listen(this.entity.signalDirty, (e => {

        this._clipAidCSGs = void 0
    })),
this._webCadDocument = new a.WebCadDocument
}
_createViewModel(e) {

    const t = r.Manager.instance().createParametricModel(e, this._webCadDocument, this.context, this);
    t  &&  this.childModels.push(t)
}
onChildRemoved(e) {

    super.onChildRemoved(e);
    const t = e.data.entity;
    if (!t) return;
    const o = this.childModels.find((e => e.entity   == =  t));
    o  &&  (this.childModels.xRemove(o), o.clear())
}
updateRoomCustomAttrs() {

    const e = this.entity.getHost();
    let t = "none";
    if (e  &&  e.instanceOf(HSConstants.ModelClass.NgWall)) {

        const o = HSCore.Doc.getDocManager().geometryManager.getWallRoomsInfo(e)[0];
        o  &&  o.floor  &&  (t = o.floor.roomType ? `${
            o.floor.roomType
        }-${
        o.floor.id
    }` : `${
    t
}-${
o.floor.id
}`)
}
return {

    roomType: t
}
}
toGraphicsDataAsync() {

    return i(this, void 0, void 0, (function* () {

        let e = [],
        t = [];
        if (!this.entity.needUpdate) return {

            objects: t,
            meshDefs: e
        };
    const o = this.entity.getHost();
    let i = "none";
    if (o  &&  o.instanceOf(HSConstants.ModelClass.NgWall)) {

        const e = HSCore.Doc.getDocManager().geometryManager.getWallRoomsInfo(o)[0];
        e  &&  e.floor  &&  (i = e.floor.roomType ? `${
            e.floor.roomType
        }-${
        e.floor.id
    }` : `${
    i
}-${
e.floor.id
}`)
}
const n = [];
return this.childModels.forEach((o => {

    if (o.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)) {

        const r = o.toGraphicsDataAsync().then((o => {

            o  &&  (o.objects.forEach((e => {

                e.customAttrs = new Object, e.customAttrs.roomType = i, e.customAttrs.type = "BayWindow"
            })), e = e.concat(o.meshDefs), t = t.concat(o.objects))
    }));
n.push(r)
}
o.context.dirtyObjectMap.delete(o.entity.id)
})), Promise.all(n).then((() => (this.entity.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  this.entity.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow) ? e.forEach((e => {

const t = e.vertexPositions;
for (let e = 0, o = t.length; e < o; e  +=  3) t[e]  +=  this.entity.x, t[e + 1]  +=  this.entity.y, t[e + 2]  +=  this.entity.z
}), this) : o  ||  e.forEach((e => {

const t = e.vertexPositions;
for (let e = 0, o = t.length; e < o; e  +=  3) t[e]  +=  this.entity.x, t[e + 1]  +=  this.entity.y, t[e + 2]  +=  this.entity.z
}), this), {

objects: t,
meshDefs: e
}))).catch((e => ({

objects: [],
meshDefs: []
})))
}))
}
toGraphicsData() {

    const e = [],
    t = [];
    if (!this.entity.needUpdate) return {

        objects: t,
        meshDefs: e
    };
const o = this.entity.getHost();
let i = "none";
if (o  &&  o.instanceOf(HSConstants.ModelClass.NgWall)) {

    const e = HSCore.Doc.getDocManager().geometryManager.getWallRoomsInfo(o)[0];
    e  &&  e.floor  &&  (i = e.floor.roomType ? `${
        e.floor.roomType
    }-${
    e.floor.id
}` : `${
i
}-${
e.floor.id
}`)
}
return this.childModels.forEach((o => {

    if (o.entity.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)) {

        const n = o.toGraphicsData();
        o.updated = !1, n  &&  (n.objects.forEach((e => {

            e.customAttrs = new Object, e.customAttrs.roomType = i, e.customAttrs.type = "BayWindow"
        })), e.xPushCollection(n.meshDefs), t.xPushCollection(n.objects))
}
o.context.dirtyObjectMap.delete(o.entity.id)
})),
this.entity.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  this.entity.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow) ? e.forEach((e => {

    const t = e.vertexPositions;
    for (let e = 0; e < t.length; e  +=  3) t[e]  +=  this.entity.x, t[e + 1]  +=  this.entity.y, t[e + 2]  +=  this.entity.z
})) : o  ||  e.forEach((e => {

const t = e.vertexPositions;
for (let e = 0; e < t.length; e  +=  3) t[e]  +=  this.entity.x, t[e + 1]  +=  this.entity.y, t[e + 2]  +=  this.entity.z
})),
{

    objects: t,
    meshDefs: e
}
}
onUpdate() {

    this.entity.needUpdate  &&  this.childModels.forEach((function (e) {

        e.geometryDirty  &&  (e.onUpdate(), e.geometryDirty = !1, e.updated = !0)
    }))
}
getClipAidCSGs() {

    return this._clipAidCSGs  ||  (this._clipAidCSGs = this._createClipAidCSGs()),
    this._clipAidCSGs
}
_createClipAidCSGs() {

    const e = {

        amount: 2,
        bevelEnabled: !1
    },
t = new THREE.MeshBasicMaterial({

    color: 65280,
    transparent: !0,
    opacity: .25
}),
o = [];
let i;
return this.entity.getWindowHoles().forEach((n => {

    const r = s.Util.getContentNode(n),
    a = this._getBayWindowAidMesh(n, e, t, r);
    if (r.updateMatrixWorld(!1), a) {

        const e = a,
        t = new THREE.Box3;
        t.setFromObject(r), o.push({

            csg: e,
            box: t
        }), i = r
}
})),
{

    csgs: o,
    node: i
}
}
_getBayWindowAidMesh(e, t, o, i) {

    const n = e.getHost();
    if (!n  ||  !n.instanceOf(HSConstants.ModelClass.NgWall)) return;
    const r = s.Util.getVerticalToWall(n),
    a = l.getHoleLoop(this.entity, e);
    if (!a) return;
    const c = new THREE.Shape(a),
    d = new THREE.ExtrudeGeometry(c, t),
    h = new THREE.Mesh(d, o),
    u = t.amount / 2,
    g = (new THREE.Vector3).copy(r).multiplyScalar(u);
    return i.add(h),
    i.position.add(new THREE.Vector3(g.x, g.z, -g.y)),
    i.position.y  -=  e.ZSize / 2,
    i.rotation.set(THREE.Math.degToRad(-e.XRotation), THREE.Math.degToRad(-e.rotation), THREE.Math.degToRad(e.YRotation), "YZX"),
    h
}
onParentReplaced(e) {

    this.parent.childNodes.delete(this.entity.id),
    this.parent = this.context.objectMap.get(e.data.newParent.id),
    this.parent  &&  this.parent.childNodes.set(this.entity.id, this)
}
}
t.CornerWindow = l,
l.getHoleLoop = function (e, t) {

    let o = HSCore.Util.ProfileParser.parse(t.profile).map((e => new THREE.Vector2(e.x, e.y)));
    if (!o  ||  0   == =  o.length  ||  HSCore.Util.Math.isZero(GeLib.PolygonUtils.getArea(o))) return null;
    const i = e.getWindowPockets();
    if (e.showPocket  &&  i.length > 0  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.POrdinaryWindow)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerFlatWindow)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerWindow))) {

        const t = i[0] ? i[0].parameters.profileData.profileSizeX : 0;
        t  &&  (o = HSCore.Util.Collision.OffsetPolygon([o], t)[0]);
        const r = e.getWindowSills();
        r  &&  (n = r).length > 0  &&  !n[0].isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  r.length > 0  &&  o  &&  o.forEach((e => {

            e.y < 0  &&  (e.y = 0)
        }))
}
var n;
return o
}
}
