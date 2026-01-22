/**
 * Module: NCPCeilingDecorator
 * Original ID: 11122
 * Exports: NCPCeilingDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPCeilingDecorator = void 0;
const i = o(55256);
t.NCPCeilingDecorator = class {

    constructor(e) {

        this.entity = e
    }
getBottomFaces() {

    const e = i.Vector3.Z(-1),
    t = [];
    return this.entity.breps.forEach((o => {

        o.getFaces().forEach((o => {

            const i = o.getSurface();
            i.isPlane()  &&  i.getNorm().equals(e)  &&  t.push(o.tag)
        }))
})),
t
}
}
}
