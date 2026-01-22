/**
 * Module: OpeningFixer
 * Original ID: 33171
 * Exports: OpeningFixer
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningFixer = void 0;
const i = o(41464),
n = o(55256),
r = o(12239),
a = o(85492),
s = 1e-4,
l = 1e-9;
class c {

    constructor() {

    }
fixOpenings(e) {

    const t = e.filter((e => HSCore.Util.Content.isWallOpening(e))),
    o = t.filter((e => {

        if (e.host instanceof i.Wall) {

            const t = e.host.curve.getProjectedPtBy(e);
            if (e.host.curve.containsPoint(t)  &&  n.MathUtil.isNearlySmallerOrEqual(t.distanceTo(e), e.host.width / 2)) return !0
        }
    return !1
}));
this._fixSimilarOpenings(o),
o.forEach((e => {

    this._fixXSize(e), this._fixPositionToWallCurve(e), this._fixRotation(e), this._fixPositionToWallPath(e)
})),
t.forEach((e => this._fixOpeningProfile(e)))
}
_fixPositionToWallCurve(e) {

    const t = e.host;
    if (!HSCore.Util.Content.isWallNiche(e)) {

        const o = new n.Vector2(e);
        if (!t.curve.containsPoint(o, l)) {

            const i = t.curve.getProjectedPtBy(o);
            e.x = i.x,
            e.y = i.y
        }
}
}
_fixXSize(e) {

    const t = e.host;
    if (!HSCore.Util.Content.isWallNiche(e)  &&  !t.isArcWall()) {

        const o = t.leftPaths,
        i = t.rightPaths,
        r = o.reduce(((e, t) => e + t.getLength()), 0),
        a = i.reduce(((e, t) => e + t.getLength()), 0);
        let c;
        const d = e.XSize;
        n.MathUtil.isNearlyEqual(d, r, s)  &&  !n.MathUtil.isNearlyEqual(d, r, l) ? c = r : n.MathUtil.isNearlyEqual(d, a, s)  &&  !n.MathUtil.isNearlyEqual(d, a, l)  &&  (c = a),
        c  &&  this._editOpeningXSize(e, c)
    }
}
_fixPositionToWallPath(e) {

    if (!HSCore.Util.Content.isWallNiche(e)) {

        const t = e.host;
        let o = new n.Vector2(e);
        if (!t.isArcWall()) {

            o = new n.Vector2(e);
            const i = n.Vector2.X(e.XSize / 2),
            r = n.Vector2.Y(e.thickness / 2),
            a = [o.added(i).add(r),
                o.added(i).subtract(r),
                o.subtracted(i).subtract(i),
                o.subtracted(i).add(r)],
            c = n.Matrix3.makeRotate(o, n.MathUtil.degreeToRadius(-e.rotation));
            let d;
            if (a.forEach((e => e.transform(c))), t.path.map((e => e.getStartPt())).forEach((e => {

                if (!d) {

                    const t = a.find((t => !(!t.equals(e, s)  ||  t.equals(e, l))));
                    t  &&  (d = e.subtracted(t))
                }
        })), d) {

        const t = o.added(d);
        e.x = t.x,
        e.y = t.y
    }
}
}
}
_fixOpeningProfile(e) {

    const t = e.profile;
    if (!t) return !1;
    let o = r.OpeningHelper.getCurvesBySvg(t);
    const i = a.TgWallUtil.PTInstance().simplfy([o]);
    if (!i[0]  ||  !i[0][0]  ||  !i[0][0].length) return !1;
    o = i[0][0];
    const n = new r.OpeningHelper(e).getFrontProfile();
    if (a.TgWallUtil.isSame2D([{

            outer: n,
            holes: []
        }], [{

        outer: o,
        holes: []
    }])  &&  (o = n), !o.length) return !1;
const s = r.OpeningHelper.getSvgByCurves(o);
return e.refreshFrontProfile(s),
!0
}
_fixRotation(e) {

    const t = e.host;
    if (t.isArcWall()) {

        const o = t.curve.getParamAt(e);
        let i = 180 * t.curve.getTangentAt(o).angleTo(n.Vector2.X()) / Math.PI,
        r = i + 180;
        i = n.PeriodInterval.RegularizeParam(i, 360, -180),
        n.MathUtil.isNearlyEqual(i, -180)  &&  (i = 0),
        r = n.PeriodInterval.RegularizeParam(r, 360, -180),
        n.MathUtil.isNearlyEqual(r, -180)  &&  (r = 0);
        const a = [i,
            r].sort(((t, o) => Math.abs(t - e.rotation) - Math.abs(o - e.rotation)))[0];
        e.rotation = a
    } else n.MathUtil.isNearlyEqual(e.rotation, t.transRotation, s)  &&  !n.MathUtil.isNearlyEqual(e.rotation, t.transRotation, l)  &&  (e.rotation = t.transRotation)
}
_fixSimilarOpenings(e) {

    const t = e.slice();
    for (let e = 0; e < t.length; e++) {

        const o = t[e],
        i = new n.Vector2(o);
        for (let r = e + 1; r < t.length; r++) {

            const e = t[r];
            new n.Vector2(e).equals(i, s)  &&  n.MathUtil.isNearlyEqual(e.XSize, o.XSize, s)  &&  !n.MathUtil.isNearlyEqual(e.XSize, o.XSize, l)  &&  (this._editOpeningXSize(e, o.XSize), t.splice(r, 1), r  -=  1)
        }
}
}
_editOpeningXSize(e, t) {

    e.supportPM() ? e.updateByPM(t) : e.XScale = t / e.XLength
}
}
t.OpeningFixer = c,
c.ins = new c
}
