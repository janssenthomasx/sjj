/**
 * Module: LayerTxnState
 * Original ID: 25396
 * Exports: LayerTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerTxnState = void 0;
const i = o(72664);
class n extends i.EntityTxnState {

    constructor(e, t) {

        super(e, t)
    }
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    o  &&  HSCore.Util.Layer.dirtyLayerInfo(o)
}
}
t.LayerTxnState = n
}
