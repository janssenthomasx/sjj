/**
 * Module: RoomBuilderTxnState
 * Original ID: 44427
 * Exports: RoomBuilderTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomBuilderTxnState = void 0;
const i = o(72664);
class n extends i.EntityTxnState {

    constructor(e, t) {

        super(e, t)
    }
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    o  &&  o.dirty()
}
}
t.RoomBuilderTxnState = n
}
