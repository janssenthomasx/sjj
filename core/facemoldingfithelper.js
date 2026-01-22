/**
 * Module: FaceMoldingFitHelper
 * Original ID: 40295
 * Exports: FaceMoldingFitHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceMoldingFitHelper = void 0;
const i = o(93611);
class n {

    constructor() {

        this._changedFaces = new Set,
        this.signals = []
    }
startListening(e) {

    this.stopAllListening(),
    this._changedFaces = new Set,
    (e instanceof i.Layer ? [e] : e).forEach((e => {

        e.forEachFace((e => {

            e.signalFaceGeometryChanged.listen((() => {

                this._changedFaces.add(e)
            })), this.signals.push(e.signalFaceGeometryChanged)
    }))
}))
}
autoFit() {

    this._changedFaces.forEach((e => {

        HSCore.Util.Molding.reAddFaceMolding(e)
    })),
this.stopAllListening()
}
stopAllListening() {

    this.signals.forEach((e => {

        e.unlistenAll()
    })),
this.signals = []
}
static getInstance() {

    return this._instance  ||  (this._instance = new n),
    this._instance
}
}
t.FaceMoldingFitHelper = n
}
