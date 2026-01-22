/**
 * Module: WallUtil
 * Original ID: 98013
 * Exports: WallUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallUtil = void 0;
const i = o(59145),
n = o(386),
r = o(24567),
a = o(59130),
s = o(41861),
l = {

    insertWallsByPath(e, t, o, i) {

        return this._executeWallOperation(e, t, o, i)
    },
_executeWallOperation: (e, t, o, i) => [],
getGeometryInfo(e) {

    if (!e) return;
    const t = HSCore.Doc.getDocManager().geometryManager.getGeometry(e);
    return t ? t.geometry  &&  t.indices ? {

        getPoint: e => t.geometry[t.indices[e]],
        getRange(e, o) {

            const i = (t.indices[o] - t.indices[e] + t.geometry.length) % t.geometry.length + 1;
            return t.geometry.concat(t.geometry).slice(t.indices[e], t.indices[e] + i)
        },
    left() {

        return [this.getPoint(0),
            this.getPoint(1)]
    },
right() {

    return [this.getPoint(2),
        this.getPoint(3)]
},
front() {

    return this.getRange(3, 0)
},
back() {

    return this.getRange(1, 2)
},
top: () => t.geometry.filter((function (e) {

    return e
}))
} : null : void 0
},
getPointAssociateWall(e) {

    const t = HSCore.Doc.getDocManager().associationManager.getEntityByTarget(e);
    if (t instanceof HSCore.Model.Wall) return t
},
getPartialWalls(e, t) {

},
tryAssignWallProperties(e, t, o) {

    e  &&  t  &&  0  ! ==   e.length  &&  0  ! ==   t.length  &&  t.forEach((t => {

        const i = (t => {

            const i = [];
            for (let o = 0, n = e.length; o < n; o++) {

                const n = e[o];
                HSCore.Util.Math.isSegmentsOverlapped(t.from, t.to, n.from, n.to)  &&  i.push(n)
            }
        let n, r = Number.MAX_VALUE;
        for (let e = 0, a = i.length; e < a; e++) {

            const a = i[e];
            if (o  &&  o.includes(a)) return a;
            const s = Math.abs(a.length - t.length);
            (void 0   == =  n  ||  s < r)  &&  (r = s, n = a)
        }
    return n
})(t);
i  &&  t.copyProperty(i)
}))
},
tryAssignWallContents(e, t) {

    const o = [];
    e.forEach((e => {

        e.forEachContent((e => {

            o.push(e)
        }))
})),
o.forEach((e => {

    (e => {

        let o, i;
        const n = e.getHost();
        t.forEach((t => {

            if (!t.isValid()) return;
            if (!HSCore.Util.Math.isSegmentsOverlapped(n.from, n.to, t.from, t.to)) return;
            const r = HSCore.Util.Math.closestDistanceToSegment(e, t.from, t.to);
            (void 0   == =  i  ||  r < i)  &&  (i = r, o = t)
        })), o  &&  e.assignTo(o)
})(e)
}))
},
getRoomWallIn(e) {

    if (!e) return;
    let t;
    return HSCore.Doc.getDocManager().activeDocument.forEachRoom((o => {

        const i = HSCore.Util.Face.findWallsLoopWithFloor(o);
        i  &&  i.faces.find((t => t.id   == =  e.id))  &&  (t = o)
    })),
t
},
getWallSideNormal(e, t = HSCore.Model.WallFaceType.left) {

    const o = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to),
    n = GeLib.VectorUtils.getPerpendicularVector(i.clone().sub(o));
    return t   == =  HSCore.Model.WallFaceType.right  &&  n.negate(),
    n
},
getAssociatedCornerWindow(e) {

    const t = [],
    o = e => {

        e  &&  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  t.push(e)
    };
e.forEachContent((function (e) {

    o(e)
}));
const i = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e);
if (i) {

    const e = i.prev;
    e  &&  e.forEachContent((function (e) {

        e.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  o(e)
    }))
}
return t
},
isWallConnected: (e, t) => [e.from,
    e.to].some((e => e   == =  t.from  ||  e   == =  t.to)),
cleanUpInvalidWalls(e) {

},
updatePointsAssociationOnWalls(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager;
    for (const i of e) {

        const e = t.filter((e => e.from  ! ==   i  &&  e.to  ! ==   i  &&  !(!e.from  ||  !e.to)  &&  HSCore.Util.Wall.isPointOnWall(e, i))),
        n = e.length > 0 ? e[0] : void 0,
        r = o.getEntityByTarget(i, !1);
        n  ! ==   r  &&  (r  &&  o.removeAssociation(r.ID, i), n  &&  o.addAssociation(n, i, HSConstants.ModelClass.PointOnLineAssociation))
    }
},
cleanUpAssociations(e, t) {

    const o = this.getWallsPoints(e);
    o.length < 1  ||  this.updatePointsAssociationOnWalls(o, t)
},
_removeZeroLengthWalls(e) {

    const t = [];
    return e.forEach((e => {

        const o = GeLib.VectorUtils.toTHREEVector3(e.from),
        i = GeLib.VectorUtils.toTHREEVector3(e.to);
        GeLib.VectorUtils.isPointEqual(o, i)  &&  t.push(e)
    })),
t.forEach((e => {

    this.removeWall(e)
})),
t.length > 0
},
getAllWallsPoints(e) {

    const t = new Set;
    for (const o of e) t.add(o.from),
    t.add(o.to);
    return Array.from(t)
},
splitCrossedWalls(e, t) {

    const o = this.getAllWallsPoints(t.concat(e));

    function r(e) {

        for (const t of o)
        if (i.isSamePoint(e, t, .001)) return t
    }
const a = HSCore.Util.Wall.toTHREECurve,
s = new Map;
for (const o of e) {

    const e = [],
    n = a(o);
    for (const r of t) {

        if (o   == =  r) continue;
        if (o.from   == =  r.from  ||  o.to   == =  r.from) continue;
        if (o.from   == =  r.to  ||  o.to   == =  r.to) continue;
        const t = GeLib.VectorUtils.toTHREEVector3(r.from),
        s = GeLib.VectorUtils.toTHREEVector3(r.to),
        l = a(r);
        i.isPointOnCurve(t, n, o.width / 2)  &&  e.push(t),
        i.isPointOnCurve(s, n, o.width / 2)  &&  e.push(s);
        const c = GeLib.CurveUtils.getIntersectionInfo(n, l),
        d = c ? c.intersects.length : 0;
        for (let t = 0; t < d; t++) {

            const o = c.thisParams[t],
            i = c.thatParams[t];
            o > 0  &&  o < 1  &&  i > 0  &&  i < 1  &&  e.push(c.intersects[t])
        }
}
e.length > 0  &&  s.set(o, e)
}
let l = [];
for (const [e, t] of s) {

    const o = t.map((e => r(e)  ||  n.Vertex.create(e.x, e.y)));
    l = l.concat(e.splitByPoints(o, !1))
}
return l
},
removeWall(e) {

    const t = e.getUniqueParent();
    s.Logger.console.assert(Boolean(t), "wall does not have unique parent"),
    t  &&  t.removeChild(e)
},
isPointOnWall(e, t, o = !0) {

    const n = GeLib.VectorUtils.toTHREEVector3(t);
    o  &&  (n.z = e.from.z);
    const r = HSCore.Util.Wall.toTHREECurve(e);
    return i.isPointOnCurve(n, r)
},
getWallsPoints(e) {

    return this.getAllWallsPoints(e)
},
getLayerWallsPoints(e) {

    return this.getWallsPoints(Object.values(e.walls))
},
cleanUpDuplicateWalls(e) {

    const t = new Set,
    o = e.length;
    for (let i = 0; i < o - 1; i++) {

        const n = e[i];
        for (let r = i + 1; r < o; r++) {

            const o = e[r];
            (n.from   == =  o.from  &&  n.to   == =  o.to  ||  n.from   == =  o.to  &&  n.to   == =  o.from)  &&  t.add(o)
        }
}
t.forEach((e => {

    this.removeWall(e)
}), this)
},
removeAssociationOnWallChanged(e) {

    if (!e) return;
    const t = HSCore.Doc.getDocManager().associationManager,
    o = e => {

        const o = t.getEntityByTarget(e);
        if (o) {

            const i = (e => {

                const t = GeLib.VectorUtils.toTHREEVector3(e.from),
                o = GeLib.VectorUtils.toTHREEVector3(e.to);
                return new THREE.Line3(t, o)
            })(o),
        n = GeLib.VectorUtils.toTHREEVector3(e);
        GeLib.LineUtils.isPointInsideLineSegment(n, i)  ||  t.removeAssociation(o.id, e)
    }
};
o(e.from),
o(e.to)
},
addAssociationOnWallChanged(e, t) {

    const o = .001,
    i = HSCore.Doc.getDocManager().associationManager,
    n = (e, t) => {

        HSCore.Util.Math.closestDistanceToSegment(e, t.from, t.to)  <=  t.width / 2  &&  i.addAssociation(t, e, HSConstants.ModelClass.PointOnLineAssociation)
    };
e instanceof r.Entity  &&  t instanceof r.Entity  &&  (HSCore.Util.Math.isSamePoint(e.from, t.from, o)  ||  HSCore.Util.Math.isSamePoint(e.from, t.to, o)  ||  n(e.from, t), HSCore.Util.Math.isSamePoint(e.to, t.from, o)  ||  HSCore.Util.Math.isSamePoint(e.to, t.to, o)  ||  n(e.to, t), HSCore.Util.Math.isSamePoint(t.from, e.from, o)  ||  HSCore.Util.Math.isSamePoint(t.from, e.to, o)  ||  n(t.from, e), HSCore.Util.Math.isSamePoint(t.to, e.from, o)  ||  HSCore.Util.Math.isSamePoint(t.to, e.to, o)  ||  n(t.to, e))
},
getWallsAssociatedByWall(e) {

    const t = HSCore.Doc.getDocManager().associationManager,
    o = this._getWallsAssociatedByWall(t, e);
    return Array.from(o)
},
copyWalls(e) {

    const t = {
    };
e.forEach((e => {

    const o = e.clone();
    return t[e.id] = o, o
}));
const o = HSCore.Doc.getDocManager().activeDocument;
let i = e.map((e => o.wallJointManager.getWallJoints(e))).flat();
i = [...new Set(i)];
for (const e of i) {

    const o = a.WallJoint.create(e.type),
    i = [];
    for (const {

        wall: o,
        type: n
    } of e.wallInfos) {

    const e = t[o.id];
    i.push({

        wall: e,
        type: n
    })
}
o.wallInfos = i
}
return Object.values(t)
},
findWallsInsideLoop: (e, t, o, i) => Object.values(t.walls).filter((t => {

    if (i  &&  i.includes(t)) return !1;
    if (o) {

        const o = 0  ! ==   GeLib.PolygonUtils.pointInPolygon(t.from, e, 1e-4),
        i = 0  ! ==   GeLib.PolygonUtils.pointInPolygon(t.to, e, 1e-4);
        return o  ||  i
    }
return 0  ! ==   GeLib.PolygonUtils.pointInPolygon(t.from, e, 1e-4)  &&  0  ! ==   GeLib.PolygonUtils.pointInPolygon(t.to, e, 1e-4)
}))
};
t.WallUtil = l
}
