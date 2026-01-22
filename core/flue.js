/**
 * Module: Flue
 * Original ID: 12563
 * Exports: Flue
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Flue = void 0;
const i = o(998),
n = o(24567);
class r extends i.Obstacle {

    constructor(e = "", t = void 0) {

        super(e, t)
    }
initByMeta(e) {

    super.initByMeta(e),
    this.webCADDocument = WebCADModelAPI.validateBodyFaceNormals(this.webCADDocument)
}
}
t.Flue = r,
n.Entity.registerClass(HSConstants.ModelClass.NgFlue, r)
}
