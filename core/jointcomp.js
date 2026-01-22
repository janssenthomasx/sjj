/**
 * Module: JointComp
 * Original ID: 30370
 * Exports: JointComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.JointComp = void 0;
const i = o(26005),
n = o(43762);
class r extends n.NodeComp {

    get type() {

        return r.Type
    }
dump() {

    return {

        tp: i.ComponentTypeDump.Joint
    }
}
static load(e, t) {

    const o = new r;
    return o._referObject = t,
    o
}
}
t.JointComp = r,
r.Type = n.NodeCompEnum.Joint
}
