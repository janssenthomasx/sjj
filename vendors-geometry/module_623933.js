/**
 * Module: module_623933
 * Original ID: 623933
 */

(e, t, n) => {

    var o = n(942674),
    r = n(420540),
    a = {

        getIntersectionInfo: function(e, t) {

            var n = void 0;
            return e instanceof THREE.Line3 ? t instanceof THREE.Line3 ? (n = o.getIntersectionInfo2(e, t, !1))  &&  (n = {

                intersects: [n.intersect],
                thisParams: [n.param1],
                thatParams: [n.param2]
            }) : (n = r.getArcLineIntersectionInfo(t, e))  &&  (n = {

            intersects: n.intersects,
            thisParams: n.lineParams,
            thatParams: n.arcParams
        }) : t instanceof THREE.Line3 ? (n = r.getArcLineIntersectionInfo(e, t))  &&  (n = {

        intersects: n.intersects,
        thisParams: n.arcParams,
        thatParams: n.lineParams
    }) : (n = r.getArcArcIntersectionInfo(e, t))  &&  (n = {

    intersects: n.intersects,
    thisParams: n.arc1Params,
    thatParams: n.arc2Params
}),
n
}
};
e.exports = a
}
