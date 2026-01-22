/**
 * Module: module_322850
 * Original ID: 322850
 */

(A, g) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.MeshModelEnum = g.ClipPathMode = g.JointType = void 0,
function(A) {

    A[A.jtMiter = 0] = "jtMiter",
    A[A.jtRound = 1] = "jtRound",
    A[A.jtSquare = 2] = "jtSquare"
}(g.JointType  ||  (g.JointType = {
})),
function(A) {

    A[A.Complete = 0] = "Complete",
    A[A.Delete = 1] = "Delete"
}(g.ClipPathMode  ||  (g.ClipPathMode = {
})),
function(A) {

    A[A.Mesh2D = 0] = "Mesh2D",
    A[A.Mesh3D = 1] = "Mesh3D"
}(g.MeshModelEnum  ||  (g.MeshModelEnum = {
}))
}
