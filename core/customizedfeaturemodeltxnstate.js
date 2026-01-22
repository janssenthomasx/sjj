/**
 * Module: CustomizedFeatureModelTxnState
 * Original ID: 35285
 * Exports: CustomizedFeatureModelTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedFeatureModelTxnState = void 0;
const i = o(99768),
n = o(55173);
class r extends i.ContentTxnState {

    constructor(e, t = n.EntityTransactionType.Modification) {

        super(e, t)
    }
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    o  &&  o.rebuildAfterLoad()
}
}
t.CustomizedFeatureModelTxnState = r
}
