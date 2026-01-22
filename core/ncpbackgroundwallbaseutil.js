/**
 * Module: NCPBackgroundWallBaseUtil
 * Original ID: 11577
 * Exports: NCPBackgroundWallBaseUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBackgroundWallBaseUtil = void 0;
const i = o(55256),
n = o(82625),
r = o(41861);
t.NCPBackgroundWallBaseUtil = class {

    static resizeParametricWalls(e, t, o) {

        const n = o.x ? o.x : 1,
        r = o.y ? o.y : 1,
        a = o.z ? o.z : 1;
        for (const o of e) {

            const e = new i.Vector3(o.x, o.y, o.z),
            s = i.Matrix4.makeRotateZ(-i.MathUtil.degreeToRadius(o.rotation)).applyTranslate(e),
            l = new i.Vector3(t).transform(s.inversed()),
            c = l.x * n - l.x,
            d = l.y * r - l.y,
            h = l.x * a - l.z,
            u = new i.Vector3(-c, -d, -h).transform(s);
            o.x = u.x,
            o.y = u.y,
            o.z = u.z,
            o.XLength = o.XLength * n,
            o.YLength = o.YLength * r,
            o.ZLength = o.ZLength * a,
            o.initBySize()
        }
}
static getSameLineFaceForClip(e, t) {

    t  ||  (t = new Map),
    t.set(e.id, e);
    const o = e.faceInfo,
    i = null  ==  o ? void 0 : o.prev,
    n = null  ==  o ? void 0 : o.next;
    return i  &&  !t.get(i.id)  &&  e.surfaceObj.getNormal().equals(null  ==  i ? void 0 : i.surfaceObj.getNormal())  &&  this.getSameLineFaceForClip(i, t),
    n  &&  !t.get(n.id)  &&  e.surfaceObj.getNormal().equals(null  ==  n ? void 0 : n.surfaceObj.getNormal())  &&  this.getSameLineFaceForClip(n, t),
    t
}
static isContentInRoom(e, t, o = !1) {

    if (!t) return !1;
    if (!(t instanceof HSCore.Model.Face)) return assert(!1, `invalid arg ${
        t.tag
    }.`, "HSCore.Model"),
!1;
if (e.host  &&  e.host instanceof n.Face  &&  e.host.roomInfos) return e.host.roomInfos.some((e => e.floors.includes(t)));
if (HSCore.Util.Layer.getEntityLayer(e)  ! ==   HSCore.Util.Layer.getEntityLayer(t)) return !1;
const i = t.getOuterLoopPolygon();
if (!i  ||  !i.length) return r.Logger.console.assert(!1, "invalid room!"),
!1;
const a = HSCore.Util.Content.getContentPosSize(e),
s = {

    x: a.x,
    y: a.y
};
return HSCore.Util.Math.isValidPoint(s)  &&  HSCore.Util.Math.isPointInPolygon(s, i, o)
}
}
}
