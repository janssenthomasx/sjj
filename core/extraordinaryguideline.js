/**
 * Module: ExtraordinaryGuideline
 * Original ID: 39593
 * Exports: ExtraordinaryGuideline
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryGuideline = void 0;
const i = o(71518);
class n extends i.ExtraordinarySketchBase {

    constructor(e, t, o, i, n) {

        super(n),
        this._curve = e,
        this._fromAnchor = t,
        this._endAnchor = o,
        this._type = i
    }
static create(e, t, o, i, r) {

    return new n(e, t, o, i, r)
}
get fromAnchor() {

    return this._fromAnchor
}
get endAnchor() {

    return this._endAnchor
}
get curve() {

    return this._curve
}
get type() {

    return this._type
}
changeType(e) {

    this._type = e
}
}
t.ExtraordinaryGuideline = n
}
