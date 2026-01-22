/**
 * Module: PointUtil
 * Original ID: 39351
 * Exports: PointUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PointUtil = void 0;
const o = {

    canMergeWall(e) {

        const t = HSCore.Util.Point.getParentWalls(e);
        if (0   == =  t.length  ||  t.length > 3) return !1;
        t.sort((function (e, t) {

            return t.length - e.length
        }));
    const o = this.findMergeWalls(t);
    return !(!o  ||  o.merge.length < 2)  &&  2   == =  o.merge.filter((function (t) {

        return t  &&  (HSCore.Util.Math.isSamePoint(t.from, e)  ||  HSCore.Util.Math.isSamePoint(t.to, e))
    })).length
},
tryMergeWallOnPoint(e, t = !1) {

    const o = HSCore.Util.Point.getParentWalls(e);
    if (0   == =  o.length) return;
    if (!t  &&  o.length > 2) return;
    o.sort(((e, t) => t.length - e.length));
    const i = this.findMergeWalls(o);
    if (!i  ||  i.merge.length < 2) return;
    const n = i.merge.filter((t => t  &&  (HSCore.Util.Math.isSamePoint(t.from, e)  ||  HSCore.Util.Math.isSamePoint(t.to, e))), this);
    if (2  ! ==   n.length) return;
    const r = n[0];
    return r.merge(n[1]),
    r
},
findMergeWalls(e) {

    for (let t = 0; t < e.length; t++) {

        if (!e[t].isValid()) continue;
        let o;
        if (e.some((i => !(i.id   == =  e[t].id  ||  !i.isValid()  ||  !this._canMerge(e[t], i)  ||  (o = i, 0))), this)) return {

            merge: [e[t],
                o]
        }
}
},
_canMerge(e, t) {

    function o(e) {

        const t = GeLib.VectorUtils.toTHREEVector3(e.from),
        o = GeLib.VectorUtils.toTHREEVector3(e.to);
        let i;
        return i = HSCore.Util.Wall.isArcWall(e) ? GeLib.ArcUtils.createArcFromPoints(t, o, e.center, e.radius, e.clockwise) : new THREE.Line3(t, o),
        i
    }
if (e.from  ! ==   t.to  &&  e.to  ! ==   t.from  &&  e.from  ! ==   t.from  &&  e.to  ! ==   t.to) return !1;
if (! function (e, t) {

    const i = o(e),
    n = o(t);
    if (i instanceof THREE.Line3  &&  n instanceof THREE.ArcCurve  ||  i instanceof THREE.ArcCurve  &&  n instanceof THREE.Line3) return !1;
    if (i instanceof THREE.Line3) return GeLib.LineUtils.isSameLines(i, n);
    {

        const e = .001;
        return GeLib.MathUtils.nearlyEqual(i.aX, n.aX, e)  &&  GeLib.MathUtils.nearlyEqual(i.aY, n.aY, e)  &&  GeLib.MathUtils.nearlyEqual(i.xRadius, n.xRadius, e)
    }
}(e, t)) return !1;
if (e.isLoadBearing  ! ==   t.isLoadBearing) return !1;
if (!HSCore.Util.Math.nearlyEquals(e.height3d, t.height3d)) return !1;
const i = HSCore.Util.Wall.getClassifiedNeighborWalls(t, !0);
return !(!HSCore.Util.Wall.getWallWrapInfo(t, i).isWrapped  &&  !HSCore.Util.Math.nearlyEquals(e.width, t.width))
},
getAssociatedWall(e) {

    const t = HSCore.Doc.getDocManager().associationManager.getEntityByTarget(e, !1);
    if (t  &&  t instanceof HSCore.Model.Wall) return t
},
getConnectPoints(e) {

    const t = HSCore.Util.Point.getParentEdges(e),
    o = {
    };
return t.forEach((e => {

    o[e.from.id] = e.from, o[e.to.id] = e.to
})),
delete o[e.id],
Object.values(o)
},
setAssociateEntity(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager,
    i = o.getEntityByTarget(e, !1);
    i  ! ==   t  &&  (i  &&  o.removeAssociation(i.ID, e), t  &&  (t instanceof HSCore.Model.Vertex ? o.addAssociation(t, e, HSConstants.ModelClass.PointOnPointAssociation) : t instanceof HSCore.Model.Wall  &&  o.addAssociation(t, e, HSConstants.ModelClass.PointOnLineAssociation)))
}
};
t.PointUtil = o
}
