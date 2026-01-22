/**
 * Module: PointUtil
 * Original ID: 33037
 * Exports: PointUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PointUtil = void 0;
const i = o(44029);
t.PointUtil = class {

    static getParentWalls(e) {

        const t = [];
        if (!e) return t;
        for (const o in e.parents) {

            const n = e.parents[o];
            n instanceof i.Wall  &&  !t.includes(n)  &&  t.push(n)
        }
    return t
}
}
}
