/**
 * Module: FloorMixpaintUtil
 * Original ID: 27974
 * Exports: FloorMixpaintUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorMixpaintUtil = void 0;
const i = o(55256),
n = o(20198),
r = o(73441);
t.FloorMixpaintUtil = class {

    static _getUniqueRoomInfo(e) {

        var t;
        if (e.roomInfos.length > 0) return null   == =  (t = e.roomInfos)  ||  void 0   == =  t ? void 0 : t[0]
    }
static getFloorBackgroundWithOpening(e, t = !0) {

    var o;
    const r = e.worldRawPath2d;
    let a = this.getOpeningPaths(e);
    const s = n.ClipperService.ins.clip([r], a, n.ClipMode.Union);
    if (1   == =  s.length) {

        if (!t) return s[0];
        const {

            outer: n,
            holes: r
        } = s[0],
    a = i.Plane.XOY(),
    l = e.surfaceObj.localToWorld.inversed()  ||  new i.Matrix4;
    return {

        outer: n.map((e => {

            const t = a.getCurve3d(e).transform(l);
            return a.getCurve2d(t)
        })),
    holes: null  ! ==   (o = null  ==  r ? void 0 : r.map((e => e.map((e => {

        const t = a.getCurve3d(e).transform(l);
        return a.getCurve2d(t)
    })))))  &&  void 0  ! ==   o ? o : []
}
}
return t ? e.rawPath2d : e.worldRawPath2d
}
static getOpeningPaths(e) {

    var t,
    o;
    const i = null  ! ==   (o = null   == =  (t = this._getUniqueRoomInfo(e))  ||  void 0   == =  t ? void 0 : t.structures)  &&  void 0  ! ==   o ? o : [],
    n = [];
    return i.map((t => {

        if (t instanceof HSCore.Model.Wall)
        for (let o in t.openings) {

            const i = t.openings[o];
            if (r.DoorStoneMixpaintUtil.canOpeningPathMergedWithFloors(i, [e])) {

                let e = r.DoorStoneMixpaintUtil.getOpeningBottomPathOnFloor(i);
                e  &&  n.push(e)
            }
    }
})),
n
}
}
}
