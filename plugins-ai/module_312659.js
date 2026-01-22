/**
 * Module: module_312659
 * Original ID: 312659
 * Dependencies: delete camera is out of data range
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = n(403381);
t.default = function(e) {

    return new Promise((function(t, n) {

        var o = (0, a.getCameraPositions)();
        e  >=  o.length  ||  e < 0 ? n("delete camera is out of data range") : (o.splice(e, 1), (0, a.setCameraPositions)(o), t())
    }))
}
}
