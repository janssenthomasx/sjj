/**
 * Module: MigrateMixpaint
 * Original ID: 29461
 * Exports: MigrateMixpaint
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MigrateMixpaint = void 0;
const i = o(55256),
n = o(12039);
t.MigrateMixpaint = class {

    static doFaceGroup(e, t) {

        if (e.length < 2) return !1;
        const o = n.MigrateFacegroup.getConnectFacesInfo(e);
        return o ? n.MigrateFacegroup.initMixPaintForFaceGroup(o, t) : void 0
    }
static transformPath(e, t) {

    const o = e => e.forEach((e => e.transform(t)));
    return o(e.outer),
    e.holes  &&  e.holes.forEach((e => o(e))),
    e
}
static _disconnectFromOldFaceGroup(e, t, o) {

    const n = HSCore.Util.FaceGroup.getFaceGroupTransformMixpaint(e, t);
    if (!n) return;
    const r = n.inversed()  ||  new i.Matrix3,
    a = (new THREE.Matrix3).fromArray(r.toArray()),
    s = n.isIdentity() ? o.rawPath2d : this.transformPath(o.rawPath2d, n),
    l = t.clone();
    l  &&  o.material  &&  (l.updateBackgroundPolygon(s), l.transform(a), l.faceGroup.clear(), o.material.mixpaint = l)
}
static updateMigrationFaceGroup(e, t, o) {

    if (HSCore.Util.FaceGroup.isFaceGroupMixpaint(t)) {

        let i = !1;
        const n = t.faceGroup.getFaceIds(),
        r = [];
        if (e.every((e => n.includes(e)))) {

            for (let e = 0; e < n.length; e++) {

                const t = n[e],
                i = o.get(t);
                i  &&  i.length  &&  r.push(...i)
            }
        const e = this.doFaceGroup(r, t);
        e ? r.forEach((t => {

            t.material.mixpaint = e
        })) : i = !0
} else i = !0;
if (i)
for (let i = 0; i < e.length; i++) {

    const n = e[i],
    r = o.get(n);
    r  &&  r.length  &&  r.forEach((e => {

        this._disconnectFromOldFaceGroup(n, t, e)
    }))
}
} else e.forEach((e => {

const i = o.get(e);
if (i  &&  i.length) {

    const e = this.doFaceGroup(i, t);
    e ? i.forEach((t => {

        t.material.mixpaint = e
    })) : i.forEach((e => {

    var t;
    (null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.mixpaint)  &&  (e.material.mixpaint.faceEntity = e, e.material.mixpaint.updateBackgroundPolygon(e.rawPath2d))
}))
}
}))
}
}
}
