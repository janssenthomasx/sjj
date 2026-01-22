/**
 * Module: ContinousHelper
 * Original ID: 34051
 * Exports: ContinousHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContinousHelper = void 0;
const i = o(81711),
n = o(55256);
class r {

    constructor(e) {

        this.cface = e
    }
getEdges() {

    const e = [];
    for (const t of this.cface.getFaces()) e.concat(...t.getEdges());
    return e
}
}
class a {

    getContinousFaceWires(e) {

        const t = [],
        o = new r(e),
        n = i.Continuous.ContinuousUtil.getAllInteractiveEdges(o);
        t.concat(...n.edges);
        for (const e of n.contEdges) t.concat(...e.getEdges());
        const a = t.map((e => e.tag)),
        s = [];
        for (const t of e.getFaces()) {

            const e = t.getCoedge3ds().filter((e => a.includes(e.getEdgeTag())));
            s.concat(...e)
        }
    const l = [],
    c = [];
    for (; l.length  ! ==   s.length;) {

        const e = [],
        t = 0;
        this.getSortedCoedge3dList(s, e, t, l),
        e.length  ||  c.push(new i.Wire(e))
    }
return c
}
getSortedCoedge3dList(e, t, o, i) {

    if (!(o  >=  e.length - 1  ||  t.length > 1  &&  t[0].getStartVertex().tag   == =  t[t.length - 1].getEndVertex().tag))
    if (i.includes(o)  &&  (++o, this.getSortedCoedge3dList(e, t, o, i)), 0   == =  t.length) t.push(e[0]),
    ++o,
    i.push(0),
    this.getSortedCoedge3dList(e, t, o, i);
    else {

        const n = t[t.length - 1].getEndVertex(),
        r = e[o];
        n.tag   == =  r.getStartVertex().tag  &&  (t.push(r), i.push(o)),
        ++o,
        this.getSortedCoedge3dList(e, t, o, i)
    }
}
getContinousFaceBounding(e) {

    const t = new n.Box3;
    for (const o of e.getFaces()) {

        const e = o.getBoundingBox();
        t.expandByPoint(...e.getCornerPts())
    }
return t
}
getContinousFaceArea(e) {

    let t = 0;
    for (const o of e.getFaces()) t  +=  o.calcPolygon().calcArea();
    return t
}
static getInstance() {

    return a._instance  ||  (a._instance = new a),
    a._instance
}
}
t.ContinousHelper = a
}
