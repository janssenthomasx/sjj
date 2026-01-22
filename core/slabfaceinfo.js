/**
 * Module: SlabFaceInfo
 * Original ID: 83936
 * Exports: SlabFaceInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabFaceInfo = void 0;
const i = o(24616);
class n extends i.FaceInfo {

    constructor(e, t) {

        super(e),
        this.isAux = t
    }
get linkStructureFaces() {

    const e = this.face.getUniqueParent();
    return e ? e.slabBuilder.getSlabFaceLinkedStructFaces(this.face) : []
}
}
t.SlabFaceInfo = n
}
