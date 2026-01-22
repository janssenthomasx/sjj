/**
 * Module: ProfileFactory
 * Original ID: 38361
 * Exports: ProfileFactory
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ProfileFactory = void 0;
const i = o(94828),
n = o(81882);
t.ProfileFactory = class {

    constructor() {

    }
createFaceProfile(e, t) {

    const o = e.getUniqueParent();
    if (o instanceof i.Slab) switch (o.getFaceType(e)) {

        case i.SlabFaceType.top:
        case i.SlabFaceType.bottom:
        return new n.SlabProfile(e, t);
        case i.SlabFaceType.side:
        return
    }
}
}
}
