/**
 * Module: CustomizedModelTxnState
 * Original ID: 96287
 * Exports: CustomizedModelTxnState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedModelTxnState = void 0;
const i = o(72664);
class n extends i.EntityTxnState {

    constructor(e, t) {

        super(e, t)
    }
postRestore(e, t) {

    super.postRestore(e, t);
    const o = this._getEntityFromContext(e);
    o  &&  o.signalWebCADDocChanged.dispatch()
}
}
t.CustomizedModelTxnState = n
}
