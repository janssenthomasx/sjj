/**
 * Module: FloorUtil
 * Original ID: 70947
 * Exports: FloorUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorUtil = void 0;
const i = o(20198),
n = o(93932),
r = o(82400),
a = o(85492),
s = {

    getFloorCeiling(e) {

        const t = HSCore.Util.Layer.getEntityLayer(e);
        if (!t) return;
        const o = e.worldRawPath2d;
        let r,
        s = 0;
        return t.forEachCeilingSlab((e => {

            const t = e.getFaces(HSCore.Model.SlabFaceType.bottom);
            for (const e in t) {

                const l = t[e];
                if (l.isSplitCeiling) continue;
                const c = l.worldRawPath2d,
                d = n.TgUtil.clip([o], [c], i.ClipMode.Inter),
                h = a.TgWallUtil.getArea(d);
                (!r  ||  h > s)  &&  (r = l, s = h)
            }
    })),
r
},
findWallsLoopWithFloor(e, t) {

    const o = r.LayerUtil.getEntityLayer(e);
    if (!o) return;
    if (!t) return;
    const i = t.getCCWLoops();
    if (0   == =  i.length) return;
    const n = (e => {

        const t = HSCore.Util.Collision.OffsetPolygon([e], -.02);
        if (t  &&  t.length > 0) return t[0]
    })(e.getOuterLoopVertices());
if (!n  ||  n.length < 3) return;
let a;
const s = i.find((e => (a = function (e) {

    const t = [];
    return e.forEach((e => {

        t.push({

            x: e.x,
            y: e.y,
            z: 0
        })
})), t
}(e.loopPoints), HSCore.Util.Math.isPolygonOverlapped(n, a))));
if (!s) return;
const l = [];
let c = [];
const d = HSCore.Util.Face.findFaceMidPoint;
for (let e = 0; e < s.boundEdgeIds.length; e++) {

    const t = s.boundEdgeIds[e],
    i = Object.values(o.walls).find((e => e.id   == =  t));
    if (!i) continue;
    l.push(i);
    let n = Object.values(i.getFaces(HSCore.Model.WallFaceType.left));
    n = n.concat(Object.values(i.getFaces(HSCore.Model.WallFaceType.right)));
    const r = n.filter((e => {

        const t = d(e);
        return 0  ! ==   GeLib.PolygonUtils.pointInPolygon(t, a, 1e-4)
    }));
0  ! ==   r.length  &&  (c = c.concat(r))
}
return {

    faces: c,
    walls: l,
    loop: s
}
},
getFaceLayer: e => e.getUniqueParent(),
findInteriorWallsInFloor(e) {

    const t = e.getOuterLoopPolygon();
    if (!t) return [];
    const o = this.getFaceLayer(e);
    if (!o) return [];
    const i = Object.values(o.walls),
    n = function (e) {

        return HSCore.Util.Math.isPointOnPolygon(e.from, t)  ||  HSCore.Util.Math.isPointOnPolygon(e.to, t)
    },
r = [];
for (const e of i) n(e)  &&  r.push(e);
return r
}
};
t.FloorUtil = s
}
