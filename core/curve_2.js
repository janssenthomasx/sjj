/**
 * Module: Curve
 * Original ID: 68469
 * Exports: Curve_IO, Curve
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Curve_IO = t.Curve = void 0;
const o = new Map;
class i {

    static instance() {

        return this.hasOwnProperty("_instance")  ||  (this._instance = new this),
        this._instance
    }
dump(e, t, o = !0, i = {
}) {

return {

    Class: e.Class
}
}
load(e, t, o, i) {

}
}
t.Curve_IO = i,
t.Curve = class {

    static registerClass(e, t) {

        t.prototype.Class = e,
        o.set(e, t)
    }
load(e, t) {

    this.getIO().load(this, e, t)
}
dump(e, t = !0, o = {
}) {

return this.getIO().dump(this, e, t, o)
}
getIO() {

    return i.instance()
}
static buildCurveFromDump(e, t, i) {

    if (!e) return;
    let n = HSConstants.ClassSNameToLName.get(e.Class);
    n  ||  (n = e.Class);
    const r = o.get(n);
    if (!r) return void assert(!1, "unkown curve type", "HSCore.Verify.Error");
    const a = new r;
    return a.load(e, t),
    a
}
}
}
