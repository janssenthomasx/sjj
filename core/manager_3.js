/**
 * Module: Manager
 * Original ID: 28020
 * Exports: Manager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Manager = void 0;
const i = o(82060),
n = o(26643),
r = o(2810),
a = o(56599),
s = o(2264),
l = o(80601),
c = o(36385),
d = o(48961);
class h {

    constructor() {

        this._creators = new Map
    }
static instance() {

    return h._instance = h._instance  ||  new h,
    h._instance
}
registerCreator(e, t) {

    this._creators.set(e, t)
}
createParametricModel(e, t) {

    if (!e  ||  !e.type) return null;
    const o = this._creators.get(e.type);
    if (o) {

        const i = new o(t);
        return i.initByParameters(e),
        i
    }
return null
}
}
t.Manager = h,
h.instance().registerCreator(d.ParametricModelType.extrudedBody, i.ExtrudedBody),
h.instance().registerCreator(d.ParametricModelType.windowWall, n.WindowWall),
h.instance().registerCreator(d.ParametricModelType.windowFrame, r.WindowFrame),
h.instance().registerCreator(d.ParametricModelType.windowSill, a.WindowSill),
h.instance().registerCreator(d.ParametricModelType.windowCeiling, s.WindowCeiling),
h.instance().registerCreator(d.ParametricModelType.windowHole, l.WindowHole),
h.instance().registerCreator(d.ParametricModelType.windowPocket, c.WindowPocket)
}
