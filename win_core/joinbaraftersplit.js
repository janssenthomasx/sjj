/**
 * Module: JoinBarAfterSplit
 * Original ID: 171
 * Exports: JoinBarAfterSplit
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.JoinBarAfterSplit = void 0;
var i = r(n(0))
,
o = n(2);
a.prototype.join = function(e, t, n, r, a) {

    void 0   == =  n  &&  (n = !0);
    var s = t.mulShape;
    f = o.Utils.isSegHorizontal(s) ? i.default.vector(0, 1) : (f = s.tangentInStart(),
    s.start.y > s.end.y ? f.rotate90CW() : f.rotate90CCW()),
    n  &&  (f = f.invert());
    var l = i.default.line(s.middle(), f)
    ,
    h = e.find((function(e) {

        return e.box.center.leftTo(l)
    }
))
,
c = i.default.point()
,
u = -1
,
p = -1
,
d = (e = h.edges,
t.edges);
e.forEach((function(e, t) {

    d.forEach((function(n, r) {

        e.start.equalTo(n.start)  &&  (u = t,
        p = r,
        c = e.start)
    }
))
}
)),
e = [f.rotate90CW(),
    f.rotate90CCW()].find((function(e) {

    return 0 < i.default.vector(c, s.middle()).dot(e)
}
)),
t.editPoint(p, e.multiply(r)),
e = [f,
    f.invert()].find((function(e) {

    return i.default.vector(c, h.box.center).dot(e) < 0
}
)),
h.editPoint(u, e.multiply(a));
r = [h.mulShape.start,
    h.mulShape.end].find((function(e) {

    return e.equalTo(s.start)  ||  e.equalTo(s.end)
}
));
var f = r.equalTo(h.mulShape.start);
h.updateMulShape(c.translate(e.multiply(a)), r),
f ? h.epDock.stDock = o.Dock.None() : h.epDock.etDock = o.Dock.None()
}
,
n = a;
function a() {
}
t.JoinBarAfterSplit = n
}
