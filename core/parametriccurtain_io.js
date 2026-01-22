/**
 * Module: ParametricCurtain_IO
 * Original ID: 86517
 * Exports: ParametricCurtain, ParametricCurtain_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricCurtain = t.ParametricCurtain_IO = void 0;
const i = o(24567),
n = o(6087);
class r extends n.ParametricContentBase_IO {

}
t.ParametricCurtain_IO = r;
class a extends n.ParametricContentBase {

    getIO() {

        return r.instance()
    }
}
t.ParametricCurtain = a,
i.Entity.registerClass(HSConstants.ModelClass.ParametricCurtain, a)
}
