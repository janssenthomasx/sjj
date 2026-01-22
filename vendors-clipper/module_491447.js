/**
 * Module: module_491447
 * Original ID: 491447
 */

function(A, t, e) {

    "use strict";
    var r = this  &&  this.__assign  ||  function() {

        return r = Object.assign  ||  function(A) {

            for (var t, e = 1, r = arguments.length; e < r; e++)
            for (var n in t = arguments[e]) Object.prototype.hasOwnProperty.call(t, n)  &&  (A[n] = t[n]);
            return A
        },
    r.apply(this, arguments)
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.offsetToPolyTree = t.offsetToPaths = void 0;
var n = e(940626),
i = e(639189),
o = function(A, t) {

    if (void 0  ! ==   t)
    for (var e = 0, r = t.length; e < r; e++) {

        var n = t[e],
        i = n.data;
        !i  ||  i.length  <=  0  ||  (Array.isArray(i[0]) ? A.addPaths(i, n.joinType, n.endType) : A.addPath(i, n.joinType, n.endType))
    }
};

function a(A, t, e) {

    var a = r({

        arcTolerance: .25,
        miterLimit: 2
    }, e),
g = new i.ClipperOffset(t, a.miterLimit, a.arcTolerance);
try {

    if (o(g, e.offsetInputs), A) {

        if (void 0  ! ==   e.cleanDistance) throw new n.ClipperError("cleaning is not available for poly tree results");
        return g.executeToPolyTree(e.delta)
    }
return g.executeToPaths(e.delta, e.cleanDistance)
} catch (A) {

return
} finally {

g.dispose()
}
}
t.offsetToPaths = function(A, t) {

    return a(!1, A, t)
},
t.offsetToPolyTree = function(A, t) {

    return a(!0, A, t)
}
}
