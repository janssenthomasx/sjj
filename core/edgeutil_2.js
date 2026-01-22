/**
 * Module: EdgeUtil
 * Original ID: 1460
 * Exports: EdgeUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EdgeUtil = void 0;
const i = o(59145),
n = o(97345),
r = o(386),
a = {

    splitEdgeByPoints(e, t) {

        if (e.length < .001) return [];
        const o = HSCore.Util.Edge.toTHREECurve(e),
        a = [];
        t.forEach((t => {

            if (i.isSamePoint(t, e.from)) return void a.push({

                vertex: e.from,
                lerp: 0,
                point: t
            });
        if (i.isSamePoint(t, e.to)) return void a.push({

            vertex: e.to,
            lerp: 1,
            point: t
        });
    const n = GeLib.VectorUtils.toTHREEVector3(t);
    let s;
    if (s = o instanceof THREE.ArcCurve ? GeLib.ArcUtils.getParameter(o, new THREE.Vector3(n.x, n.y, 0)) : o.closestPointToPointParameter(n), s > 0  &&  s < 1) {

        const e = r.Vertex.create(t.x, t.y, t.z  ||  0);
        a.push({

            vertex: e,
            lerp: s,
            point: t
        })
} else a.push({

vertex: void 0,
lerp: s,
point: t
})
}));
const s = a.sort((function (e, t) {

    return e.lerp - t.lerp
})),
l = [];
return s.forEach((e => {

    e.lerp > 0  &&  e.lerp < 1  &&  e.vertex  &&  l.push(e.vertex)
})),
l.length > 0  &&  n.EulerOperations.esplit(e, l),
s
}
};
t.EdgeUtil = a
}
