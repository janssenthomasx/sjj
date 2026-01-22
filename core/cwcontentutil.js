/**
 * Module: CWContentUtil
 * Original ID: 87004
 * Exports: CWContentUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWContentUtil = void 0;
const i = o(55256),
n = o(14908);
var r;
! function (e) {

    e[e.toHostMaxDistance = .1] = "toHostMaxDistance"
}(r  ||  (r = {
})),
t.CWContentUtil = class {

    static getHostFace(e) {

        const t = e => !e  ||  e instanceof HSCore.Model.Floor  ||  e instanceof HSCore.Model.Wall ? e : t(e.getHost  &&  e.getHost());
        let o = t(e);
        const a = n.Util.Layer.getEntityLayer(e);
        if (o  &&  n.Util.Layer.getEntityLayer(o)  ! ==   a  &&  (o = void 0), o  &&  !(o instanceof HSCore.Model.Floor)) return o;
        let s = !0,
        l = !0,
        c = !0;
        e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Lighting)  &&  !e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetLighting, HSCatalog.ContentTypeEnum.DeskLamp, HSCatalog.ContentTypeEnum.FloorLamp]) ? e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WallLamp) ? (l = !1, s = !0) : (l = !0, s = !1) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ColdWaterValve)  &&  (l = !1, c = !1);
        let d = c ? e.z : void 0;
        const h = n.Util.Room.getRoomsContentIn(e, a)[0];
        if (!h) return o;
        const u = h.roomInfos.length > 0  &&  h.roomInfos[0];
        if (!u) return o;
        if (s  &&  (void 0   == =  d  ||  Math.abs(d) > r.toHostMaxDistance))
        for (const t of u.faces) {

            const n = t.worldRawPath2d.outer.find((e => i.MathUtil.isNearlyBigger(e.getLength(), 0)));
            if (!n) continue;
            const r = n.getProjectedPtBy(e);
            if (!n.containsPoint(r)) continue;
            const a = r.distanceTo(e);
            (void 0   == =  d  ||  d > a)  &&  (d = a, o = t)
        }
    if (l) {

        const t = e.getUniqueParent(),
        n = HSCore.Util.Layer.getLayerHeight(t);
        if (d  &&  Math.abs(n - (e.z + e.ZSize)) < d) {

            const t = u.ceilings.find((t => {

                const {

                    outer: o,
                    holes: n
                } = t.worldRawPath2d, r = [];
            r.push(new i.Loop(o)), n.forEach((e => r.push(new i.Loop(e))));
            const a = new i.Polygon(r),
            s = new i.Vector2(e);
            return i.MathAlg.PositionJudge.ptToPolygon(s, a)  ! ==   i.MathAlg.PtLoopPositonType.OUT
        }));
    t  &&  (o = t)
}
}
return o
}
}
}
