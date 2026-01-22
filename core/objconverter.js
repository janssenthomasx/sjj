/**
 * Module: OBJConverter
 * Original ID: 31192
 * Exports: OBJConverter
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OBJConverter = void 0;
const i = o(55256);
class n {

    brep2obj(e) {

        const t = e.getFaces(),
        o = [];
        for (const e of t) {

            const t = e.discrete(),
            n = i.MathAlg.MeshUtil.toFlatMesh(t);
            o.push(n)
        }
    return i.ObjParser.exportMeshes(o)
}
static getInstance() {

    return this._instance  ||  (this._instance = new n),
    this._instance
}
}
t.OBJConverter = n
}
