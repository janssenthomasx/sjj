/**
 * Module: module_352072
 * Original ID: 352072
 */

(A, t, e) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.clipToPolyTree = t.clipToPaths = t.clipToPathsOrPolyTree = void 0;
var r = e(9478),
n = e(940626),
i = e(58829),
o = {
}  &&  !1,
a = function(A, t, e) {

    if (void 0  ! ==   t)
    for (var r = 0, i = t.length; r < i; r++) {

        var o = t[r],
        a = o.data;
        if (a  &&  !(a.length  <=  0)) {

            var g = void 0   == =  o.closed  ||  o.closed;
            if (Array.isArray(a[0])) {

                if (!A.addPaths(a, e, g)) throw new n.ClipperError("invalid paths")
            } else if (!A.addPath(a, e, g)) throw new n.ClipperError("invalid path")
    }
}
};

function g(A, t, e) {

    if (o  &&  !A  &&  e.subjectInputs  &&  e.subjectInputs.some((function(A) {

        return !A.closed
    }))) throw new Error("clip to a PolyTree (not to a Path) when using open paths");
var g = new r.Clipper(t, e);
try {

    a(g, e.subjectInputs, i.PolyType.Subject),
    a(g, e.clipInputs, i.PolyType.Clip);
    var I = void 0,
    s = void 0   == =  e.clipFillType ? e.subjectFillType : e.clipFillType;
    if (A) {

        if (void 0  ! ==   e.cleanDistance) throw new n.ClipperError("cleaning is not available for poly tree results");
        I = g.executeToPolyTee(e.clipType, e.subjectFillType, s)
    } else I = g.executeToPaths(e.clipType, e.subjectFillType, s, e.cleanDistance);
if (void 0   == =  I) throw new n.ClipperError("error while performing clipping task");
return I
} finally {

g.dispose()
}
}
t.clipToPathsOrPolyTree = g,
t.clipToPaths = function(A, t) {

    return g(!1, A, t)
},
t.clipToPolyTree = function(A, t) {

    return g(!0, A, t)
}
}
