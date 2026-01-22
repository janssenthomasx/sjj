/**
 * Module: ColdWaterComp
 * Original ID: 88567
 * Exports: ColdWaterComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ColdWaterComp = void 0;
const i = o(26005),
n = o(15770);
class r extends n.TreeComp {

    get type() {

        return r.Type
    }
dump() {

    return {

        tp: i.ComponentTypeDump.ColdWater
    }
}
static load(e, t) {

    const o = new r;
    return o._referObject = t,
    o
}
}
t.ColdWaterComp = r,
r.Type = n.TreeCompEnum.ColdWater
}
