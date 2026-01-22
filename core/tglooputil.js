/**
 * Module: TgLoopUtil
 * Original ID: 9690
 * Exports: TgLoopUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgLoopUtil = void 0;
const i = o(11502),
n = o(55256);
t.TgLoopUtil = class {

    static createOrUpdateLoopByCurves(e, t, o = !0) {

        if (o) return i.Loop.createFromCurves(t);
        const r = e ? e.getCoEdges() : [];
        if (e  &&  r.length   == =  t.length) {

            const o = e.getLoopVertices(),
            i = t.map((e => e.getStartPt())),
            a = ((e, t) => {

                for (let o = 0; o < e.length; o++)
                for (let i = 0; i < t.length; i++)
                if (new n.Vector3(e[o]).equals(t[i])) return i - o;
                return 0
            })(o, i),
        s = o.length;
        for (let e = 0; e < s; e++) {

            const n = o[e],
            l = (e + a + s) % s,
            c = i[l];
            n.set(c.x, c.y, c.z  ||  0);
            const d = r[e];
            d.edge.curve = d.reversed ? t[l].reversed() : t[l]
        }
    return e
}
return i.Loop.createFromCurves(t)
}
}
}
