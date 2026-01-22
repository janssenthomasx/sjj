/**
 * Module: NCPContentClipper
 * Original ID: 20307
 * Exports: NCPContentClipper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPContentClipper = void 0;
const i = o(40884),
n = o(42640),
r = o(72517);
class a extends i.ContentClipper {

    constructor(e) {

        super(e),
        this.ncpcontent = e
    }
cutPlanesToMeshDefs(e, t, o = !1, i = !1, r = 0) {

    const a = HSCore.Util.Layer.getEntityLayer(this.ncpcontent);
    let s = 0;
    a instanceof HSCore.Model.Layer  &&  (s = HSCore.Util.Layer.getAltitude(a));
    const l = [],
    c = (e => {

        e = e > 13 ? 13 : e;
        let t = (new Date).getTime();
        return t  +=  1e3 * Math.floor(1e3 * Math.random() + 1), t.toString().substring(13 - e)
    })(13);
return (e  &&  e.length ? this._constructBoxFromCutPlanes(e, t, i) : []).forEach(((e, t) => {

    const i = [],
    a = [];
    let d, h;
    e.forEach((e => {

        e.forEach((e => {

            void 0   == =  d ? (d = e.y, h = e.y) : (d = e.y < d ? e.y : d, h = e.y > h ? e.y : h)
        }))
})), e.forEach((e => {

const t = [];
e.forEach((e => {

    o  &&  HSCore.Util.Math.nearlyEquals(e.y, d) ? t.push([e.x, e.y - 5e-4, e.z]) : o  &&  HSCore.Util.Math.nearlyEquals(e.y, h) ? t.push([e.x, e.y + 5e-4, e.z]) : t.push([e.x, e.y, e.z])
})), n.polygon.triangulate(t, []).forEach((e => {

e.forEach((e => {

    a.push(e[0], -e[2], e[1] + s)
}))
}))
}));
for (let e = 0, t = a.length; e < t / 3; e++) i.push(e);
const u = {

    meshKey: c + "/" + r + "/" + t,
    faceIndices: i,
    indexCount: i.length,
    vertexPositions: a,
    vertexCount: a.length / 3,
    visible: !1
};
l.push(u)
})),
l
}
getAllClipMeshes(e, t) {

    const o = new Map,
    i = HSCore.Geometry.Util.getNCPContentClipPlanes(this.ncpcontent);
    let n = [];
    return HSConstants.Config.ClipBackgroundWallEnable  &&  (n = r.NCustomizedFeatureModelUtil.getObstacleInfos(this.ncpcontent)),
    {

        clipMeshes: [],
        cutPlanes: i,
        nodeMap: o,
        cutObstacles: n
    }
}
ModelSpaceToViewSpace(e) {

    return new THREE.Vector3(e.x, e.z, -e.y)
}
}
t.NCPContentClipper = a
}
