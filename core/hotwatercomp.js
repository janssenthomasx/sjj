/**
 * Module: HotWaterComp
 * Original ID: 75772
 * Exports: HotWaterComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HotWaterComp = void 0;
const i = o(26005),
n = o(15770);
class r extends n.TreeComp {

    get type() {

        return r.Type
    }
dump() {

    return {

        tp: i.ComponentTypeDump.HotWater
    }
}
static load(e, t) {

    const o = new r;
    return o._referObject = t,
    o
}
}
t.HotWaterComp = r,
r.Type = n.TreeCompEnum.HotWater
}
