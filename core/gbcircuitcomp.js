/**
 * Module: GBCircuitComp
 * Original ID: 11291
 * Exports: GBCircuitComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GBCircuitComp = void 0;
const i = o(1010),
n = o(26005),
r = o(84600);
class a extends r.CircuitComp {

    constructor() {

        super(...arguments),
        this.circuitType = i.GBCircuitTypeEnum.WL,
        this.circuitTypeNumber = 0,
        this.breakerType = i.GBBreakerTypeEnum.DPN_20_1P,
        this.tubeType = i.GBTubeTypeEnum.PVC20,
        this.wireType = i.GBWireTypeEnum.BVR_2X2D5,
        this.roomRange = []
    }
get type() {

    return a.Type
}
clone() {

    const e = new a;
    return e.circuitType = this.circuitType,
    e.circuitTypeNumber = this.circuitTypeNumber,
    e.breakerType = this.breakerType,
    e.tubeType = this.tubeType,
    e.wireType = this.wireType,
    e.roomRange = this.roomRange.slice(),
    e
}
dump() {

    return {

        tp: n.ComponentTypeDump.GBCircuit,
        ct: this.circuitType,
        ctn: this.circuitTypeNumber,
        bt: this.breakerType,
        tt: this.tubeType,
        wt: this.wireType,
        rr: this.roomRange
    }
}
static load(e, t) {

    const o = new a;
    return o._referObject = t,
    o.circuitType = e.ct,
    o.circuitTypeNumber = e.ctn,
    o.breakerType = e.bt,
    o.tubeType = e.tt,
    o.wireType = e.wt,
    o.roomRange = e.rr,
    o
}
}
t.GBCircuitComp = a,
a.Type = r.CircuitCompEnum.GBCircuit
}
