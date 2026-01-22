/**
 * Module: StrongElecComp
 * Original ID: 27648
 * Exports: StrongElecComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StrongElecComp = void 0;
const i = o(26005),
n = o(15770);
class r extends n.TreeComp {

    get type() {

        return r.Type
    }
dump() {

    return {

        tp: i.ComponentTypeDump.StrongElec
    }
}
static load(e, t) {

    const o = new r;
    return o._referObject = t,
    o
}
}
t.StrongElecComp = r,
r.Type = n.TreeCompEnum.StrongElec
}
