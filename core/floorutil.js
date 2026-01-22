/**
 * Module: FloorUtil
 * Original ID: 25527
 * Exports: FloorUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorUtil = void 0;
const o = {

    isPointInsideFloor(e, t) {

        const o = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(e.id).provider.getFacePath(e);
        return !!o  &&  0  ! ==   GeLib.PolygonUtils.pointInPolygon(t, o, 1e-4)
    }
};
t.FloorUtil = o
}
