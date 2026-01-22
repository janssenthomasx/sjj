/**
 * Module: ConstraintUtil
 * Original ID: 795964
 * Exports: ConstraintUtil
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintUtil = void 0;
const o = n(629764),
r = n(815362);
class a {

    static getBodyIdFromBodyEntity(e) {

        return "number"  ==  typeof e ? `${
            e
        }` : `${
        e.id
    }`
}
static getEntityIdFromBodyId(e) {

    return Number(e)
}
static getFaceIdByEntityAndFaceType(e, t) {

    return `${
        "number" == typeof e?e:e.id
    }_${
    t
}`
}
static getEntityIdFromFaceId(e) {

    const t = e.split("_");
    return 2   == =  t.length ? Number(t[0]) : 0
}
static getFaceTypeFromFaceId(e) {

    const t = e.split("_");
    return 2   == =  t.length ? t[1] : o.EN_TYPE.EN_LEFT
}
static getFaceInfoFromFaceId(e) {

    const t = e.split("_");
    return 2   == =  t.length ? {

        id: Number(t[0]),
        type: t[1]
    } : null
}
static addConstraintToEntity(e, t, n) {

    const o = a.getBodyIdFromBodyEntity(e),
    r = e.spaceConstraint  ||  {

        bodyId: o,
        constraints: {
        }
};
r.constraints[t] = n,
e.setSpaceConstraint(r)
}
static deleteConstraintOnEntity(e, t) {

    const n = e.spaceConstraint;
    n  &&  n.constraints[t]  &&  (delete n.constraints[t], e.setSpaceConstraint(n))
}
static updateConstraintsRefIds(e, t) {

    e.forEach((e => {

        a.updateConstraintRefIds(e, t)
    }))
}
static updateConstraintRefIds(e, t) {

    const {

        constraints: n
    } = e;
a.updateBodyId(e, t);
for (const e in n)
if (Object.prototype.hasOwnProperty.call(n, e)) {

    const o = n[e];
    a.updateBodyId(o.refFace, t),
    a.updateFaceId(o.refFace, t)
}
}
static updateBodyId(e, t) {

    const {

        bodyId: n
    } = e,
o = a.getEntityIdFromBodyId(n),
r = t.has(o) ? t.get(o) : o,
i = a.getBodyIdFromBodyEntity(r);
return e.bodyId = i,
e
}
static updateFaceId(e, t) {

    const {

        faceId: n
    } = e,
o = a.getFaceInfoFromFaceId(n);
if (o) {

    const {

        id: n,
        type: r
    } = o,
i = t.has(n) ? t.get(n) : n,
s = a.getFaceIdByEntityAndFaceType(i, r);
e.faceId = s
}
return e
}
static getFloorOuterStartIndex(e) {

    if (0   == =  e.length) return -1;
    if (1   == =  e.length) return 0;
    const t = new r.Loop(e).getBoundingBox().min,
    n = e.map((e => e.clone().translate(new r.Vector2(-t.x, -t.y)))),
    o = {

        x: 0,
        y: 0
    };
let a = 0,
i = n[a].getStartPt(),
s = i.sqDistanceTo(o);
for (let e = 1; e < n.length; e++) {

    const t = n[e].getStartPt(),
    r = t.sqDistanceTo(o);
    r < s  &&  (a = e, i = t, s = r)
}
return a
}
}
t.ConstraintUtil = a
}
