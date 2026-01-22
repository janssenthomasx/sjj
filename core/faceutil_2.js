/**
 * Module: FaceUtil
 * Original ID: 58224
 * Exports: FaceUtil, XRotation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceUtil = void 0;
const i = o(97345),
n = o(59145),
r = o(14269),
a = o(47264),
s = o(41464),
l = o(55256),
c = o(41861),
d = {

    divideFloorByPaths({

        floor: e,
        path: t,
        startExtraPath: o,
        endExtraPath: i,
        startEdge: n,
        endEdge: r
    }) {

},
adjacentFloors(e) {

    const t = new Map;
    return e.outerLoop ? (e.outerLoop.forEachCoEdge((e => {

        const o = e.partner ? e.partner.getUniqueParent() : void 0,
        i = o ? o.getUniqueParent() : void 0;
        i  &&  (i instanceof a.Floor  ||  i instanceof r.Ceiling)  &&  (t.has(i)  ||  t.set(i, []), t.get(i).push(e.edge))
    })), t) : t
},
getSharedEdges(e, t) {

    if (!e.outerLoop  ||  !t.outerLoop) return [];
    const o = [];
    return e.outerLoop.forEachCoEdge((e => {

        t.outerLoop.forEachCoEdge((t => {

            e.edge   == =  t.edge  &&  o.push(e.edge)
        }))
})),
o
},
mergeFloorToAdjacent(e) {

    const t = this.adjacentFloors(e);
    for (const [o, i] of t)
    if (o.id  ! ==   e.id) return this.mergeFloorToOtherFloor(e, o, i)
},
mergeFloorToOtherFloor(e, t, o) {

    function n(e) {

        return e.from  &&  1   == =  Object.values(e.from.parents).length ? e.from : e.to  &&  1   == =  Object.values(e.to.parents).length ? e.to : void 0
    }

function s(e) {

    for (const t of e) {

        const e = n(t);
        if (e) return {

            edge: t,
            vertex: e
        }
}
}
if (o.length > 0) {

    const n = {
    };
o.forEach((e => {

    n[e.from.ID] = e.from, n[e.to.ID] = e.to
})),
i.EulerOperations.kef(o[0], e);
let l = s(o);
for (; l;) i.EulerOperations.kev(l.edge, l.vertex, t.outerLoop),
l = s(o);
for (const e in n) {

    const t = n[e];
    i.EulerOperations.mergeEdgesOnVertex(t)
}
return this.validateFace(t),
e instanceof a.Floor ? e.forEachContent((e => {

    (e instanceof HSCore.Model.NCustomizedPlatform  ||  e instanceof HSCore.Model.CustomizedPlatform)  &&  e.remove()
})) : r.Ceiling,
t.onDirty(),
t
}
},
validateFace(e) {

    c.Logger.console.assert(Boolean(e.outerLoop), "face's outerLoop is undefined"),
    e.outerLoop.validate()
},
autoFitContentToFace(e, t) {

    if (HSCore.Util.Content.isNiche(t)) {

        const o = t.getHost();
        if (HSCore.Util.Content.isValidWallOpeningHost(e, t)) {

            const i = e,
            r = n.getPerpendicularIntersect(t, i.to, i.from),
            a = -i.transRotation,
            s = i.transDirection.normalize().scale((i.width - t.thickness) / 2);
            let l;
            o  ! ==   e  &&  (t.thickness = i.width / 2);
            const c = GeLib.VectorUtils.toTHREEVector3(i.from),
            d = (new THREE.Vector3).subVectors({

                x: t.x,
                y: t.y,
                z: 0
            }, c),
        h = GeLib.VectorUtils.toTHREEVector3(i.transDirection),
        u = (new THREE.Vector3).crossVectors(h, d).z > 0,
        g = u ? 180 + a : a;
        t.rotation = -g;
        const p = u ? Math.PI / 2 : -Math.PI / 2;
        l = n.Vec2.rotateAroundPoint(s.clone().add(r), r, p),
        t.x = l.x,
        t.y = l.y
    } else {

    if (!HSCore.Util.Content.isValidSlabOpeningHost(e, t)) return !1;
    {

        const i = e;
        o  ! ==   e  &&  (t.thickness = i.thickness / 2),
        t.XRotation = 0,
        t.z = -t.thickness / 2
    }
}
return !0
}
return !1
},
findFaceLoop(e) {

    const t = e.roomInfos[0];
    if (t) return {

        faces: t.faces,
        frontbackFaces: [],
        points: t.geometry.outer,
        walls: t.structures.filter((e => e instanceof s.Wall))
    }
},
getFaceType(e) {

    let t = "unknown";
    const o = e.getMaster();
    return (o instanceof HSCore.Model.Wall  ||  o instanceof HSCore.Model.NCustomizedBeam  ||  o instanceof HSCore.Model.NCustomizedStructure  ||  o instanceof HSCore.Model.Slab  ||  o instanceof HSCore.Model.Opening  ||  o instanceof HSCore.Model.ParametricOpening)  &&  (t = o.getFaceType(e)),
    t
},
isFacesConnected(e) {

    const t = e => {

        const t = e instanceof HSCore.Model.Floor ? HSCore.Util.FloorMixpaint.getFloorBackgroundWithOpening(e, !1).outer.map((e => l.Plane.XOY().getCurve3d(e))) : e.wirePath.outer,
        o = HSCore.Util.Layer.getEntityBaseHeight(e),
        i = l.Matrix4.makeTranslate({

            x: 0,
            y: 0,
            z: o
        });
    return t.map((e => e.transformed(i)))
};
return e.every((o => t(o).some((i => e.some((e => e  ! ==   o  &&  t(e).some((e => l.MathAlg.PositionJudge.curveCurveOverlap(i, e)  ! ==   l.MathAlg.CurveCuvePositonType.NOT_INTERSECT))))))))
}
};
t.FaceUtil = d
}
