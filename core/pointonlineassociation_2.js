/**
 * Module: PointOnLineAssociation
 * Original ID: 34877
 * Exports: PointOnLineAssociation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PointOnLineAssociation = void 0;
const i = o(39646),
n = o(96843);
class r extends i.AssociationBase {

    constructor(e, t) {

        super(e, t)
    }
get entity() {

    return this._entity
}
compute(e = !0) {

    const t = r._wallVertexToLine(this.entity);
    let o,
    i;
    const a = new Set,
    s = this.firstTarget;
    n.PointUtil.getParentEdges(s).forEach((e => {

        const n = r._wallVertexToLine(e),
        l = GeLib.LineUtils.getIntersection(t, n);
        if (!l) return;
        e.isSplitEdge  &&  e.isInnerEdge  &&  a.add(e);
        const c = HSCore.Util.Math.Vec2.difference(l, s);
        (!i  ||  i.length() > c.length())  &&  (o = l, i = c)
    })),
o  &&  (s.set(o.x, o.y, void 0, e), a.forEach((t => {

    const o = t.from   == =  s ? t.to : t.from;
    o.set(o.x + i.x, o.y + i.y, void 0, e)
})), e  &&  s._invalidateSubgraph())
}
static _wallVertexToLine(e) {

    const t = GeLib.VectorUtils.toTHREEVector3(e.from),
    o = GeLib.VectorUtils.toTHREEVector3(e.to);
    return t.z = 0,
    o.z = 0,
    new THREE.Line3(t, o)
}
static _extendWallToPoint(e, t) {

    const o = GeLib.VectorUtils.toTHREEVector3(t),
    i = GeLib.VectorUtils.toTHREEVector3(e.from),
    n = GeLib.VectorUtils.toTHREEVector3(e.to),
    r = new THREE.Line3(i, n);
    GeLib.LineUtils.isPointOnLine(o, r)  &&  (i.distanceTo(o) > n.distanceTo(o) ? e.to.set(o.x, o.y) : e.from.set(o.x, o.y), e.dirty())
}
}
t.PointOnLineAssociation = r,
i.Association.registerClass(HSConstants.ModelClass.PointOnLineAssociation, r)
}
