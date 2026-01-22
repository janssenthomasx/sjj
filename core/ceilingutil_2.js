/**
 * Module: CeilingUtil
 * Original ID: 19118
 * Exports: CeilingUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CeilingUtil = void 0;
const i = o(11502),
n = o(386),
r = {

    getCeilingFloor(e) {

        const t = HSCore.Util.Layer.getEntityLayer(e);
        if (!t) return;
        const o = HSCore.Doc.getDocManager().geometryManager;
        let i;
        return t.forEachFloor((t => {

            const n = o.getFaceRoomInfo(t);
            n  &&  n.ceilingFace   == =  e  &&  (i = t)
        })),
    i
},
isValidDivideInfo(e, t) {

    const o = HSCore.Util.Collision.ClipPolygon([e], t, {

        operation: HSCore.Util.Collision.ClipType.diff
    });
return !(o  &&  o.length > 0)
},
loadCeilingDivideInfo(e, t) {

    let o = e.divideInfo;
    const r = [],
    a = HSCore.Util.Loop.getLoopPoints(e.outerLoop),
    s = t => {

        const o = [],
        a = [],
        s = [];
        t.forEach((e => {

            const t = r.find((t => HSCore.Util.Math.isSamePoint3(t, e)));
            t ? o.push(t) : (o.push(n.Vertex.create(e.x, e.y, e.z  ||  0)), r.push(o[o.length - 1])), a.push(e.arcInfo), s.push(e.splitEdgeInfo)
        }));
    const l = i.Loop.createFromPoints(o),
    c = s.every((e => !e));
    let d = 0;
    l.forEachCoEdge((e => {

        c  &&  Object.keys(e.edge.parents).length > 1  &&  (e.edge.isSplitEdge = !0);
        const t = a[d];
        t  &&  e.edge.changeToArcEdge(t.center, e.reversed ? !t.clockwise : t.clockwise);
        const o = s[d];
        o  &&  (e.edge.isSplitEdge = o.isSplitEdge, e.edge.isInnerEdge = o.isInnerEdge), d++
    })),
HSCore.Model.Ceiling.create([], l, e.__material).isSplitCeiling = !0
};
o  &&  !this.isValidDivideInfo(a, o)  &&  (o = void 0),
!o  ||  o.length  <=  1 ? (e.divideInfo = [], s(a)) : o.forEach((e => {

    s(e)
}))
}
};
t.CeilingUtil = r
}
