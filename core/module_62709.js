/**
 * Module: module_62709
 * Original ID: 62709
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isEleBoxIntersectRoom = t.isLoopIntersectLoop = t.isLoopValid = void 0;
const i = o(55256);
t.isLoopValid = function (e) {

    return new i.Loop(e).isValid()
},
t.isLoopIntersectLoop = function (e, t) {

    const o = new i.Loop(e),
    n = new i.Loop(t);
    return i.MathAlg.PositionJudge.loopToLoop(o, n)  ! ==   i.MathAlg.LoopLoopPositonType.OUT
},
t.isEleBoxIntersectRoom = function (e, t, o, n) {

    if (!t.isValid()) return !1;
    const r = new i.Interval(o, o + n),
    a = new i.Interval(t.min.z, t.max.z);
    if (0   == =  r.intersected(a).length  &&  !i.MathUtil.isNearlyEqual(r.min, a.max)  &&  !i.MathUtil.isNearlyEqual(r.max, a.min)) return !1;
    const s = t.getCornerPts(),
    l = [new i.Vector2(s[0].x, s[0].y),
        new i.Vector2(s[1].x, s[1].y),
        new i.Vector2(s[2].x, s[2].y),
        new i.Vector2(s[3].x, s[3].y)],
    c = new i.Loop(l),
    d = new i.Loop(e);
    if (4   == =  c.getAllCurves().length) {

        if (i.MathAlg.PositionJudge.loopToLoop(c, d)  ! ==   i.MathAlg.LoopLoopPositonType.OUT) return !0
    } else if ([t.min, t.max].some((e => i.MathAlg.PositionJudge.ptToLoop(new i.Vector2(e), d).type  ! ==   i.MathAlg.PtLoopPositonType.OUT))) return !0;
return !1
}
}
