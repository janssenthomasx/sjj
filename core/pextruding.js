/**
 * Module: PExtruding
 * Original ID: 99044
 * Exports: PExtruding
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PExtruding = void 0;
const i = o(79579),
n = o(23462),
r = o(41861);
class a extends i.PModel {

    constructor(e, t, o) {

        super(e, t, o),
        this._webCadDocument = new n.WebCadDocument
    }
onUpdate() {

    const e = this.entity.getPaths(),
    t = this.entity.height;
    let o,
    i = [];
    if (e.forEach((e => {

        let t = e.map((e => new THREE.Vector3(e.x, e.y, e.z))),
        o = !0;
        t.length > 0  &&  (t.every((e => (o = HSCore.Util.Math.nearlyEquals(t[0].z, e.z), o))), o  &&  (t = HSCore.Util.Math.removeDuplicatePoints(t)), i.push(t))
    })), 0  ! ==   i.length  &&  (o = GeLib.PolygonUtils.getPlaneFromPolygon(i[0])), !o) return void r.Logger.console.error("Invalid PExtruding paths.");
const a = o.xRay,
s = o.normal;
if (this.entity.setDirection(o.normal), i.length > 1) {

    const e = s.clone().multiplyScalar(-o.constant),
    t = s.clone().cross(a),
    n = i.map((o => o.map((o => {

        const i = o.clone().sub(e);
        return {

            x: i.dot(a),
            y: i.dot(t)
        }
})))),
r = n[0],
l = n.slice(1),
c = HSCore.Util.Collision.ClipPolygon2([r], l, {

    operation: HSCore.Util.Collision.ClipType.diff
}),
d = [];
c.forEach((e => {

    d.push(e.outer), d.push(...e.holes)
}));
const h = d.map((o => HSCore.Util.Math.removeDuplicatePoints(o).map((o => e.clone().addScaledVector(a, o.x).addScaledVector(t, o.y)))));
i = h
}
this.originalPaths = i,
this.snappingFaceKeys = ["extrudedface"];
const l = {

    pathData: {

        paths: i,
        plane: o,
        xRay: a,
        targetNormal: s
    },
value: t
};
this._cache  &&  this._cache   == =  JSON.stringify(l)  ||  (this._cache = JSON.stringify(l), this._webCadDocument = new n.WebCadDocument, this._webCadDocument.addExtrudedBody(l.pathData, l.value))
}
}
t.PExtruding = a
}
