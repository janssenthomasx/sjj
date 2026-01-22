/**
 * Module: CustomizedPMDwgUtil
 * Original ID: 97396
 * Exports: CustomizedPMDwgUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPMDwgUtil = void 0;
const i = o(55256),
n = o(20198);
t.CustomizedPMDwgUtil = class {

    static getDwgData(e, t, o) {

        const r = e.getBrepsWithPave();
        if (!r) return;
        let a,
        s;
        const l = r.find((e => (s = e.faceTagToMixPave.get(t), s  &&  (a = e.shell.getFaceByTag(t)), !!s)));
        if (!l  ||  !a  ||  !s) return;
        let c,
        d;
        const h = JSON.parse(s);
        if (!h) return;
        const u = (new n.MixPaveApi).loadMixPave(h),
        g = DiySdk.PaveInfoUtil.getFacePaveInfo([a]),
        p = {

            outer: g.outer,
            holes: g.holes
        };
    c = new n.MixPaveDwgDecorator(u, o).getDwgData([p]),
    d = g.paveTo3dMatrix,
    l.matrix  &&  d.preMultiply(l.matrix);
    const f = i.Matrix4.makeScale(i.Vector3.O(), .001);
    let m;
    return d.preMultiply(f),
    c  &&  d  &&  (m = {

        paveDwgData: c,
        worldTransform: d
    }),
m
}
}
}
