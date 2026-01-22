/**
 * Module: FaceUtil
 * Original ID: 50922
 * Exports: FaceUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceUtil = void 0;
const i = o(62697);
t.FaceUtil = {

    updateIsolateFace(e, t, o) {

        e.outerLoop = i.LoopUtil.updateLoopByPoints(e.outerLoop, t);
        const n = {
        },
    r = Object.values(e.innerLoops);
    o.forEach((e => {

        const t = function (e, t) {

            return t.find((t => t.getLoopVertices().length   == =  e.length))  ||  t[0]
        }(e, r);
    t  &&  r.xRemove(t);
    const o = i.LoopUtil.updateLoopByPoints(t, e);
    o  &&  (n[o.ID] = o)
})),
e.innerLoops = n
}
}
}
