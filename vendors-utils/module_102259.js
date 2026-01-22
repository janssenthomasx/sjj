/**
 * Module: module_102259
 * Original ID: 102259
 */

(A, g, I) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.createIHalfPlane3D = g.createIHalfPlane2D = void 0;
var C = I(785404);
g.createIHalfPlane2D = function(A, g) {

    var I = new C.Point2D(g.x - A.x, g.y - A.y);
    return I.normal().normalize(),
    {

        w: I,
        b: -I.dot(g)
    }
},
g.createIHalfPlane3D = function(A, g, I) {

    var e = new C.Point3D(g.x - A.x, g.y - A.y, g.z - A.z).cross({

        x: I.x - A.x,
        y: I.y - A.y,
        z: I.z - A.z
    });
return e.normalize(),
{

    w: e,
    b: -e.dot(A)
}
}
}
