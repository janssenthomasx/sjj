/**
 * Module: ShapeHelper
 * Original ID: 430
 * Exports: ShapeHelper
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShapeHelper = void 0;
var r = (i.restoreShapeMatrix = function(e) {

    e.clearCache(),
    e._clearTransform(),
    e = e.attrs,
    delete e.offsetX,
    delete e.offsetY,
    delete e.skewX,
    delete e.skewY,
    delete e.x,
    delete e.y,
    delete e.scaleX,
    delete e.scaleY,
    delete e.rotation
}
,
i);
function i() {
}
t.ShapeHelper = r
}
