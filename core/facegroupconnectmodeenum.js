/**
 * Module: FaceGroupConnectModeEnum
 * Original ID: 7513
 * Exports: FaceGroup, FaceGroupConnectModeEnum
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceGroup = t.FaceGroupConnectModeEnum = void 0;
const i = o(55256),
n = o(59145),
r = o(81846);
var a;
! function (e) {

    e[e.None = 0] = "None",
    e[e.Manual = 1] = "Manual",
    e[e.Auto = 2] = "Auto"
}(a = t.FaceGroupConnectModeEnum  ||  (t.FaceGroupConnectModeEnum = {
}));
class s {

    constructor() {

        this._faceGroupId = "",
        this._faceGroupBoundMap = {
        },
    this._connectMode = a.None
}
copyFrom(e) {

    this._faceGroupId = e._faceGroupId,
    this._faceGroupBoundMap = this._validateMapObj(_.cloneDeep(e._faceGroupBoundMap)),
    this._connectMode = e._connectMode
}
clone() {

    const e = new s;
    return e.copyFrom(this),
    e
}
set connectMode(e) {

    this._connectMode = e
}
get connectMode() {

    return this._connectMode
}
set faceGroupId(e) {

    this._faceGroupId = e
}
get faceGroupId() {

    return this._faceGroupId
}
set faceGroupBoundMap(e) {

    this._faceGroupBoundMap = this._validateMapObj(e)
}
get faceGroupBoundMap() {

    return this._faceGroupBoundMap
}
get transformMap() {

    const e = {
    };
return Object.keys(this.faceGroupBoundMap).forEach((t => {

    const o = this.faceGroupBoundMapLeftBottom[t],
    n = o.matrix ? o.matrix : i.Matrix3.makeTranslate({

        x: o.left,
        y: o.bottom
    });
e[t] = n
})),
e
}
_validateMapObj(e = {
}) {

return Object.entries(e  ||  {
}).reduce(((e, [t, o]) => (null  !=  o  &&  (e[t] = o), e)), {
})
}
get faceGroupBoundMapLeftBottom() {

    const e = {
    },
t = Object.keys(this.faceGroupBoundMap);
if (!t.length) return e;
const o = new Map;
t.forEach((e => {

    if (void 0   == =  this.faceGroupBoundMap[e]) return;
    const {

        left: t,
        top: n,
        width: r,
        height: a
    } = this.faceGroupBoundMap[e], s = new i.Box2([{

        x: t,
        y: n
    }, {

    x: t + r,
    y: n - a
}]);
o.set(e, s)
}));
const n = new i.Box2;
for (const e of o) n.union(e[1]);
for (const t of o) {

    const o = t[0],
    i = t[1],
    r = i.min.x - n.min.x,
    a = i.min.y - n.min.y,
    s = i.max.x - i.min.x,
    l = i.max.y - i.min.y;
    e[o] = {

        left: r,
        bottom: a,
        width: s,
        height: l,
        matrix: this.faceGroupBoundMap[o].transform
    }
}
return e
}
init(e, t) {

    this._faceGroupId = e,
    this._faceGroupBoundMap = this._validateMapObj(t)
}
clear() {

    this.faceGroupId = "",
    this.faceGroupBoundMap = {
    },
this.connectMode = a.None
}
getFaceIds() {

    return this._faceGroupId  &&  this._faceGroupId.split(";
    ")  ||  []
}
getTransformById(e) {

    const t = this.getFaceIds();
    if (e  &&  t.includes(e)) return this.transformMap[e]
}
transformBoundMap(e) {

    if (!this.faceGroupBoundMap) return;
    const t = (new i.Matrix3).fromArray(e.toArray()),
    o = Object.keys(this.faceGroupBoundMap);
    if (!o.length) return;
    const r = new Map,
    a = [];
    if (o.forEach((e => {

        if (void 0   == =  this.faceGroupBoundMap[e]) return;
        const {

            left: o,
            top: s,
            width: l,
            height: c
        } = this.faceGroupBoundMap[e], d = [new i.Vector2(o, s), new i.Vector2(o, s - c), new i.Vector2(o + l, s - c), new i.Vector2(o + l, s)].map((e => e.transformed(t)));
    a.xPushCollection(d), r.set(e, (0, n.getBounds)(d))
})), !a.length) return;
const s = (0, n.getBounds)(a);
r.forEach(((e, t) => {

    const [o, i, n, r] = e;
    this.faceGroupBoundMap[t] = {

        left: o - s[0],
        top: i + r - (s[1] + s[3]),
        width: n,
        height: r
    }
})),
o.forEach((e => {

    var o;
    const i = null   == =  (o = this.faceGroupBoundMap[e])  ||  void 0   == =  o ? void 0 : o.transform;
    i  &&  i.preMultiply(t)
}))
}
getPaveBoundingBox(e) {

    const t = this.faceGroupBoundMap[e];
    if (!t) return;
    let o = 0;
    return Object.values(this.faceGroupBoundMap).forEach((e => {

        o = Math.max(o, e.height - e.top)
    })),
new THREE.Box2(new THREE.Vector2(t.left, o + t.top - t.height), new THREE.Vector2(t.left + t.width, o + t.top))
}
load(e, t) {

    const o = r.FaceGroupUpdater.migrationConnectMode(r.FaceGroupUpdater.migrationFaceGroupIdMap(e, t), t);
    this._faceGroupId = o.faceGroupId,
    this._connectMode = o.cm;
    const n = Object.keys(o.faceGroupBoundMap),
    a = {
    };
n.forEach((e => {

    const t = o.faceGroupBoundMap[e];
    a[e] = {

        left: t.left,
        top: t.top,
        width: t.width,
        height: t.height,
        transform: t.tf  &&  (new i.Matrix3).load(t.tf)
    }
})),
this._faceGroupBoundMap = a
}
dump() {

    const e = {
    };
Object.keys(this._faceGroupBoundMap).forEach((t => {

    const o = this._faceGroupBoundMap[t];
    e[t] = {

        left: o.left,
        top: o.top,
        width: o.width,
        height: o.height
    }, o.transform  &&  (e[t].tf = o.transform.dump())
}));
const t = {

    faceGroupId: this._faceGroupId,
    faceGroupBoundMap: e
};
return this._connectMode  &&  (t.cm = this._connectMode),
t
}
}
t.FaceGroup = s
}
