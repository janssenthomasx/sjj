/**
 * Module: GBPowerSysComp
 * Original ID: 82327
 * Exports: GBPowerSysComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GBPowerSysComp = void 0;
const i = o(1010),
n = o(26005),
r = o(1438);
class a extends r.PowerSysComp {

    constructor() {

        super(...arguments),
        this.houseHoldCableType = i.GBHouseHoldCableTypeEnum.BV750_2X10P_E10PVC25,
        this.totalBreakerType = i.GBTotalBreakerTypeEnum.C65N_40_2P
    }
get type() {

    return a.Type
}
clone() {

    const e = new a;
    return e.houseHoldCableType = this.houseHoldCableType,
    e.totalBreakerType = this.totalBreakerType,
    e
}
dump() {

    return {

        tp: n.ComponentTypeDump.GBPowerSys,
        hhc: this.houseHoldCableType,
        tbt: this.totalBreakerType
    }
}
static load(e, t) {

    const o = new a;
    return o._referObject = t,
    o.houseHoldCableType = e.hhc,
    o.totalBreakerType = e.tbt,
    o
}
}
t.GBPowerSysComp = a,
a.Type = r.PowerSysCompEnum.GBPowerSys
}
