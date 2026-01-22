/**
 * Module: DHoleProvider
 * Original ID: 4720
 * Exports: DHoleProvider
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DHoleProvider = void 0;
const i = o(67629);
class n extends i.IDataProvider {

    constructor(e) {

        super(),
        this._entity = e
    }
getFacePath(e, t) {

    if (this._entity.getHost() instanceof HSCore.Model.Wall) {

        const t = e.getOuterLoopPolygon();
        if (!t) return [];
        const o = t.map((e => new THREE.Vector3(e.x, e.y, e.z)));
        return o ? this._convertToWorldSpace(o) : []
    }
return []
}
_convertToWorldSpace(e) {

    const t = HSCore.Util.Matrix3DHandler.getMatrix4(this._entity);
    return e.map((e => e.clone().applyMatrix4(t)))
}
}
t.DHoleProvider = n
}
