/**
 * Module: VertexTxnState
 * Original ID: 58317
 * Exports: VertexTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VertexTxnState = void 0;
const i = o(72664),
n = o(55173);
class r extends i.EntityTxnState {

    constructor(e, t = n.EntityTransactionType.Modification) {

        super(e, t)
    }
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    o  &&  Object.values(o.parents).forEach((e => {

        e.dirtyGeometry()
    }))
}
}
t.VertexTxnState = r
}
