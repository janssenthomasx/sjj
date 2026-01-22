/**
 * Module: ComponentLoaderManager
 * Original ID: 78309
 * Exports: ComponentLoaderManager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ComponentLoaderManager = void 0;
const i = o(26005),
n = o(93608),
r = o(30370),
a = o(27648),
s = o(75772),
l = o(88399),
c = o(88567),
d = o(11291),
h = o(82327);
class u {

    static get ins() {

        return u._ins  ||  (u._ins = new u),
        u._ins
    }
load(e, t) {

    let o;
    switch (e.tp) {

        case i.ComponentTypeDump.Device:
        o = n.DeviceComp.load(e, t);
        break;
        case i.ComponentTypeDump.Joint:
        o = r.JointComp.load(e, t);
        break;
        case i.ComponentTypeDump.StrongElec:
        o = a.StrongElecComp.load(e, t);
        break;
        case i.ComponentTypeDump.WeakElec:
        o = l.WeakElecComp.load(e, t);
        break;
        case i.ComponentTypeDump.HotWater:
        o = s.HotWaterComp.load(e, t);
        break;
        case i.ComponentTypeDump.ColdWater:
        o = c.ColdWaterComp.load(e, t);
        break;
        case i.ComponentTypeDump.GBCircuit:
        o = d.GBCircuitComp.load(e, t);
        break;
        case i.ComponentTypeDump.GBPowerSys:
        o = h.GBPowerSysComp.load(e, t)
    }
return o
}
}
t.ComponentLoaderManager = u
}
