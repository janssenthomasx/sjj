/**
 * Module: BlockGroup
 * Original ID: 99837
 * Exports: BlockGroupMap, BlockGroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BlockGroupMap = t.BlockGroup = void 0;
const i = o(55256);
class n {

    constructor(e) {

        this.brickMap = new Map,
        this.outer = [],
        this.bbox = new i.Box2,
        this.pattern = e,
        e.forEachChild((e => {

            const t = e.getPaintOutline(),
            o = new i.Box2(t),
            n = HSCore.Util.Math.getMassProperties(t),
            r = {

                outer: e.getPaintOutline(),
                bbox: new i.Box2(t),
                mass: new i.Vector2(n[1], n[2])
            };
        this.brickMap.set(e.localId, r), this.outer.push(...t), this.bbox.union(o)
    }));
const t = e.anchorPoints,
o = t.anchorPoint1,
n = t.anchorPoint2,
r = t.basePoint1,
a = t.basePoint2;
this.u = new i.Vector2(r.x - o.x, r.y - o.y),
this.v = new i.Vector2(a.x - n.x, a.y - n.y)
}
computeGlobalPavingPoint(e, t) {

    const o = this.brickMap.get(e.localId),
    n = (t = t  ||  new i.Box2(e.points)).min.added(e.pavingOption.point),
    r = new i.Vector2(-o.mass.x, -o.mass.y),
    a = e.rotation;
    return 0  !=  a  &&  r.vecRotate(a),
    n.add(r)
}
computeLocalPavingPoint(e) {

    const t = new i.Box2(e.points);
    return this.computeGlobalPavingPoint(e, t).subtract(t.min)
}
}
class r {

    constructor(e, t, o) {

        this.blocks = [],
        this.localIdToMassMap = new Map,
        this.blocks.push(e),
        this.patternCache = t;
        const n = e.rotation,
        r = 0  ! ==   n ? i.Matrix3.makeRotate(i.Vector2.O(), n) : void 0;
        this.u = new i.Vector2(t.u),
        this.v = new i.Vector2(t.v),
        r  &&  (this.u.vecTransform(r), this.v.vecTransform(r));
        const a = t.brickMap.get(e.localId);
        t.brickMap.forEach(((t, i) => {

            if (i   == =  e.localId) this.localIdToMassMap.set(e.localId, o);
            else {

                const e = t.mass.subtracted(a.mass);
                r  &&  e.vecTransform(r), e.add(o), this.localIdToMassMap.set(i, e)
            }
    }))
}
static getBlockMass(e) {

    return new i.Box2(e.points).min.added(e.pavingOption.point)
}
canMerge(e, t) {

    const o = this.localIdToMassMap.get(e.localId),
    i = t.subtracted(o),
    n = .001,
    r = function (e, t = 1e-6) {

        return e < t  &&  e > -t
    };
let a = 0,
s = 0;
if (r(this.u.x)) {

    if (r(this.v.x)  ||  r(this.u.y)) return !1;
    s = i.x / this.v.x,
    a = (i.y - s * this.v.y) / this.u.y
} else if (r(this.u.y)) {

if (r(this.v.y)) return !1;
s = i.y / this.v.y,
a = (i.x - s * this.v.x) / this.u.x
} else if (r(this.v.x)) {

if (r(this.v.y)) return !1;
a = i.x / this.u.x,
s = (i.y - a * this.u.y) / this.v.y
} else if (r(this.v.y)) a = i.y / this.u.y,
s = (i.x - a * this.u.x) / this.v.x;
else {

    let e = this.u.x * this.v.y - this.u.y * this.v.x;
    if (r(e, n)) {

        if (e = this.v.x * this.u.y - this.v.y * this.u.x, r(e, n)) return !1;
        s = (i.x * this.u.y - i.y * this.u.x) / e,
        a = (i.x - s * this.v.x) / this.u.x
    } else a = (i.x * this.v.y - i.y * this.v.x) / e,
s = (i.y - a * this.u.y) / this.v.y
}
const l = Math.round(a),
c = Math.round(s),
d = i.x - (l * this.u.x + c * this.v.x),
h = i.y - (l * this.u.y + c * this.v.y);
return r(d, n)  &&  r(h, n)
}
merge(e, t) {

    return !!this.canMerge(e, t)  &&  (this.blocks.push(e), !0)
}
}
t.BlockGroup = r,
t.BlockGroupMap = class {

    constructor() {

        this.patToRotGroupMap = new Map,
        this._patToCacheMap = new Map
    }
mergeBlock(e) {

    const t = r.getBlockMass(e),
    o = e.pattern,
    i = this.getPatternCache(o);
    let n = this.patToRotGroupMap.get(o);
    if (n) {

        const o = n.get(e.rotation);
        if (o) {

            if (!o.find((o => o.merge(e, t)))) {

                const n = new r(e, i, t);
                o.push(n)
            }
    } else {

    const o = new r(e, i, t);
    n.set(e.rotation, [o])
}
} else {

const a = new r(e, i, t);
n = new Map,
n.set(e.rotation, [a]),
this.patToRotGroupMap.set(o, n)
}
}
getPatternCache(e) {

    let t = this._patToCacheMap.get(e);
    return t  ||  (t = new n(e), this._patToCacheMap.set(e, t)),
    t
}
}
}
