/**
 * Module: WeakElecComp
 * Original ID: 88399
 * Exports: WeakElecComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WeakElecComp = void 0;
const i = o(26005),
n = o(15770);
class r extends n.TreeComp {

    get type() {

        return r.Type
    }
dump() {

    return {

        tp: i.ComponentTypeDump.WeakElec
    }
}
static load(e, t) {

    const o = new r;
    return o._referObject = t,
    o
}
}
t.WeakElecComp = r,
r.Type = n.TreeCompEnum.WeakElec
}
