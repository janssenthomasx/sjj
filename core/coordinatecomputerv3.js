/**
 * Module: CoordinateComputerV3
 * Original ID: 7947
 * Exports: CoordinateComputerV3
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CoordinateComputerV3 = void 0;
const i = o(89724),
n = o(55256);
t.CoordinateComputerV3 = class {

    constructor(e) {

        this._matrix = i.DataModelConvertor.computeSketchToPaveMatrix(e.sketch2d.faces)
    }
toTHREEMatrix() {

    return (new THREE.Matrix3).fromArray(this._matrix.toArray())
}
getPathFromWires(e) {

    return i.DataModelConvertor.convertPathFromWires(e.outerLoop, e.innerLoops, this._matrix)
}
getPathFromPoints(e, t) {

    return i.DataModelConvertor.convertPathFromPoints(e, t, this._matrix)
}
transformd(e) {

    return new n.Vector2(e.x, e.y).transform(this._matrix)
}
transform(e) {

    return e.transform(this._matrix)
}
transformPath(e) {

    var t;
    return e.outer.forEach((e => e.transform(this._matrix))),
    null   == =  (t = e.holes)  ||  void 0   == =  t  ||  t.forEach((e => e.forEach((e => e.transform(this._matrix))))),
    e
}
}
}
