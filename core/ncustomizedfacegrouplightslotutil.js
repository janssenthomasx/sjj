/**
 * Module: NCustomizedFaceGroupLightSlotUtil
 * Original ID: 38021
 * Exports: NCustomizedFaceGroupLightSlotUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedFaceGroupLightSlotUtil = void 0;
const i = o(55256),
n = o(32441),
r = o(77237);
t.NCustomizedFaceGroupLightSlotUtil = class {

    static splitLightSlotFaceGroups(e) {

        const t = this.getFaceGroupItems(e);
        for (let e = 0; e < t.length; e++) this._resetOrginBackgroundFromFaceGroup(t[e])
    }
static getFaceGroupItems(e) {

    const t = [];
    e.forEach((e => {

        e.faceMaterials.forEach(((o, i) => {

            var n;
            (null   == =  (n = o.mixpaint)  ||  void 0   == =  n ? void 0 : n.faceGroup.faceGroupId)  &&  t.push({

                entity: e,
                faceType: e.getMeshKeyByFaceTag(i)
            })
    }))
}));
const o = t.map((e => r.NCustomizedFaceGroupUtil.getFaceItems(e.entity, e.faceType))).flat(),
i = [];
return o.forEach((e => {

    i.find((t => t.faceType   == =  e.faceType))  ||  i.push(e)
})),
i
}
static _resetOrginBackgroundFromFaceGroup(e) {

    var t;
    const {

        entity: o,
        faceType: a
    } = e,
s = o.getFaceMaterial(a);
if (!s  ||  !s.mixpaint) return;
const l = s.clone();
if (l  &&  l.mixpaint) {

    const e = r.NCustomizedFaceGroupUtil.getFaceGroupTransform(o, a),
    s = n.BackgroundPathUtil.getCurvePath(o, a);
    if (e  &&  !e.isIdentity()) {

        s.outer.forEach((t => t.transform(e))),
        null   == =  (t = s.holes)  ||  void 0   == =  t  ||  t.forEach((t => t.forEach((t => t.transform(e))))),
        l.mixpaint.updateBackgroundPolygon(s);
        const o = e.inversed()  ||  new i.Matrix3;
        l.mixpaint.transform((new THREE.Matrix3).fromArray(o.toArray()))
    } else l.mixpaint.updateBackgroundPolygon(s);
l.mixpaint.faceGroup.clear(),
l.mixpaint.faceEntity = o,
l.mixpaint.faceId = a,
o.setFaceMaterial(a, l)
}
}
}
}
