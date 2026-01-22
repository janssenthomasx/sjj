/**
 * Module: DataRequest
 * Original ID: 30590
 * Exports: DataRequest
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DataRequest = void 0;
const i = o(46382);
class n extends i.Request {

    constructor(e, t, o, i) {

        super(),
        this._before = e,
        this._after = t,
        this._setter = o,
        this._setterScope = i
    }
onCommit() {

    this._setter.call(this._setterScope, this._after)
}
onUndo() {

    this._setter.call(this._setterScope, this._before)
}
onRedo() {

    this._setter.call(this._setterScope, this._after)
}
}
t.DataRequest = n
}
