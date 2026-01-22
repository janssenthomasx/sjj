/**
 * Module: MixPaint
 * Original ID: 33167
 * Exports: MixPaint
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaint = void 0;
const i = o(24567),
n = o(99692),
r = o(83037);
class a extends n.MixPaintV3 {

    constructor(e = "", t) {

        super(e, t)
    }
clone() {

    const e = new a;
    return e.copyFrom(this),
    e._faceGroup.clear(),
    e
}
load(e, t) {

    HSCore.Util.Version.isEarlierThan(t.version, "0.28") ? a.getUpdater().updateFromDump(this, e, t) : this.getIO().load(this, e, t)
}
loadMigrationData(e, t) {

    a.getUpdater().updateFromPaintData(this, e, t)
}
static getUpdater() {

    return r.MixPaintUpdaterProxy.getInstance()
}
}
t.MixPaint = a,
i.Entity.registerClass(HSConstants.ModelClass.MixPaint, a)
}
