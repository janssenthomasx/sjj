/**
 * Module: PointOnPointAssociation
 * Original ID: 7747
 * Exports: PointOnPointAssociation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PointOnPointAssociation = void 0;
const i = o(39646),
n = o(17135),
r = o(96843);
class a extends i.Association {

    constructor(e, t) {

        super(e, t)
    }
compute(e = !0) {

    const t = this.entity,
    o = this.firstTarget;
    if (!(t  &&  o  &&  t instanceof n.Vertex  &&  o instanceof n.Vertex)) return;
    const i = HSCore.Util.Math.Vec2.difference(t, o);
    o.set(t.x, t.y, void 0, e);
    const a = new Set;
    r.PointUtil.getParentEdges(o).forEach((e => {

        e.isSplitEdge  &&  e.isInnerEdge  &&  a.add(e)
    })),
a.forEach((t => {

    const n = t.from   == =  o ? t.to : t.from;
    n.set(n.x + i.x, n.y + i.y, void 0, e)
}))
}
}
t.PointOnPointAssociation = a,
i.Association.registerClass(HSConstants.ModelClass.PointOnPointAssociation, a)
}
