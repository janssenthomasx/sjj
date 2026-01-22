/**
 * Module: ParametricBathroomCabinet_IO
 * Original ID: 60785
 * Exports: ParametricBathroomCabinet, ParametricBathroomCabinet_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricBathroomCabinet = t.ParametricBathroomCabinet_IO = void 0;
const i = o(24567),
n = o(6087);
class r extends n.ParametricContentBase_IO {

}
t.ParametricBathroomCabinet_IO = r;
class a extends n.ParametricContentBase {

    getIO() {

        return r.instance()
    }
}
t.ParametricBathroomCabinet = a,
i.Entity.registerClass(HSConstants.ModelClass.ParametricBathroomCabinet, a)
}
