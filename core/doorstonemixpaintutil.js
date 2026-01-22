/**
 * Module: DoorStoneMixpaintUtil
 * Original ID: 73441
 * Exports: DoorStoneMixpaintUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DoorStoneMixpaintUtil = void 0;
const i = o(55256);
t.DoorStoneMixpaintUtil = class {

    static _isTwoFacesConnected(e, t) {

        const o = e.rawPath.outer,
        n = t.rawPath.outer,
        r = HSCore.Util.Layer.getAltitude(e.parent),
        a = HSCore.Util.Layer.getAltitude(t.parent);
        for (const e of o) {

            const t = e.transformed(i.Matrix4.makeTranslate({

                x: 0,
                y: 0,
                z: r
            }));
        for (const e of n) {

            const o = e.transformed(i.Matrix4.makeTranslate({

                x: 0,
                y: 0,
                z: a
            })),
        n = i.MathAlg.PositionJudge.curveCurveOverlap(t, o);
        if (n   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  n   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return !0
    }
}
return !1
}
static getOpeningBottomPathOnFloor(e) {

    if (HSCore.Util.Math.isZero(e.z)) {

        const t = e.getBottomFaces();
        if (t.length > 0) return t[0].worldRawPath2d
    }
}
static isOpeningInRoomGivenFloors(e, t) {

    const o = e.hostFace;
    return !!o  &&  t.some((e => this._isTwoFacesConnected(o, e)))
}
static canOpeningPathMergedWithFloors(e, t) {

    return !!t.every((e => e instanceof HSCore.Model.Floor))  &&  (e instanceof HSCore.Model.Hole  ||  e instanceof HSCore.Model.Door)  &&  !e.isDoorStoneMaterialEnabled()  &&  !!HSCore.Util.Math.isZero(e.z)  &&  !!this.isOpeningInRoomGivenFloors(e, t)
}
}
}
