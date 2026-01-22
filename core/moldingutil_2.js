/**
 * Module: MoldingUtil
 * Original ID: 63961
 * Exports: MoldingUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoldingUtil = void 0;
const i = o(98790),
n = o(82625),
r = {

    getRoomMoldingData(e, t) {

        if (!e) return;
        let o;
        for (const i of e) {

            if (!(i instanceof HSCore.Model.Face)) continue;
            const e = i.getMolding(t);
            if (e  &&  0  ! ==   e.length) {

                o = {

                    profile: e[0].metadata,
                    material: e[0].material.metadata  ||  e[0].material
                };
            break
        }
}
return o
},
dirtyNeighborMoldingsByFacetype(e, t) {

    if (!(e instanceof n.Face)) return;
    const o = i.FaceUtil.findNeighborFace(e);
    if (o.pre) {

        const e = o.pre;
        if (e.face) {

            const o = e.face.getMolding(t);
            o  &&  o.length  &&  o.forEach((e => e.dirtyGeometry()))
        }
}
if (o.next) {

    const e = o.next;
    if (e.face) {

        const o = e.face.getMolding(t);
        o  &&  o.length  &&  o.forEach((e => e.dirtyGeometry()))
    }
}
}
};
t.MoldingUtil = r
}
