/**
 * Module: Manager
 * Original ID: 83138
 * Exports: Manager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Manager = void 0;
const i = o(65238),
n = o(67457),
r = o(72537),
a = o(36881),
s = o(94142),
l = o(17915),
c = o(55811);
class d {

    constructor() {

        this._creators = new Map
    }
static instance() {

    return d._instance = d._instance  ||  new d,
    d._instance
}
registerCreator(e, t) {

    this._creators.set(e, t)
}
createParametricModel(e, t, o, i) {

    if (!e  ||  !e.parameters  ||  !e.parameters.type) return null;
    const n = this._creators.get(e.parameters.type);
    return n ? new n(e, t, o, i) : null
}
}
t.Manager = d,
d.instance().registerCreator("extrudedBody", i.ExtrudedBody),
d.instance().registerCreator("wall", n.Wall),
d.instance().registerCreator("window", r.Window),
d.instance().registerCreator("windowSill", a.WindowSill),
d.instance().registerCreator("windowCeiling", s.WindowCeiling),
d.instance().registerCreator("windowHole", l.WindowHole),
d.instance().registerCreator("windowPocket", c.WindowPocket)
}
