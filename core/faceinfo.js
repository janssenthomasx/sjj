/**
 * Module: FaceInfo
 * Original ID: 24616
 * Exports: FaceInfo
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceInfo = void 0,
t.FaceInfo = class {

    constructor(e) {

        this.face = e
    }
get prev() {

}
get next() {

}
get baseInfo() {

    const e = this.face.rawPath;
    return {

        outerPath: e.outer,
        innerPaths: e.holes,
        surface: this.face.surfaceObj.surface,
        sameDirWithSurface: this.face.surfaceObj.sameDirWithSurface
    }
}
}
}
