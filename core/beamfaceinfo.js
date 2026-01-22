/**
 * Module: BeamFaceInfo
 * Original ID: 15975
 * Exports: BeamFaceInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BeamFaceInfo = void 0;
const i = o(24616);
class n extends i.FaceInfo {

    constructor(e, t) {

        super(e),
        this.isAux = t,
        this.curve = this.linkBeam.curve
    }
get linkBeam() {

    return this.face.getMaster()
}
}
t.BeamFaceInfo = n
}
