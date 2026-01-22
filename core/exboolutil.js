/**
 * Module: ExboolUtil
 * Original ID: 35536
 * Exports: ExboolUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExboolUtil = void 0;
const i = o(55256),
n = o(41861);
var r,
a;
! function (e) {

    e.start = "start",
    e.end = "end"
}(r  ||  (r = {
})),
function (e) {

    e.line = "line",
    e.arc = "arc"
}(a  ||  (a = {
}));
const s = 1e-6;
t.ExboolUtil = class {

    static ptInEdgesFix(e) {

        if (e.length < 2) return;
        n.Logger.console.time("exbool.ptInEdgesFix");
        const t = [],
        o = new Map;
        for (let i = 0; i < e.length; i++) {

            const n = e[i].curve,
            s = n.getStartPt(),
            l = n.getEndPt(),
            c = n.isLine2d() ? a.line : a.arc;
            t.push({

                ctype: c,
                ptype: r.start,
                pt: s,
                index: i
            }),
        t.push({

            ctype: c,
            ptype: r.end,
            pt: l,
            index: i
        }),
    o.set(n, [s, l])
}
const s = 2e-6;
t.sort(((e, t) => e.pt.x - t.pt.x));
for (let n = 1; n < t.length; n++) {

    const r = t[n - 1],
    a = t[n],
    l = Math.abs(a.pt.x - r.pt.x);
    if (l > 0  &&  l  <=  s) {

        const a = new i.Vector2(r.pt.x, t[n].pt.y);
        this.relatedUpdate(t, n, e, a, o)
    }
}
t.sort(((e, t) => e.pt.y - t.pt.y));
for (let n = 1; n < t.length; n++) {

    const r = t[n - 1],
    a = t[n],
    l = Math.abs(a.pt.y - r.pt.y);
    if (l > 0  &&  l  <=  s) {

        const a = new i.Vector2(t[n].pt.x, r.pt.y);
        this.relatedUpdate(t, n, e, a, o)
    }
}
const l = new Set;
let c,
d = i.Vector2.O();
for (let n = 0; n < t.length; n++) {

    const {

        pt: r,
        ctype: s,
        index: h
    } = t[n];
if (!(c  &&  c.equals(r)  ||  l.has(n)  ||  s  ! ==   a.line)) {

    c = r;
    for (let a = 0, s = e.length; a < s; a++) h  ! ==   a  &&  e[a].curve.isLine2d()  &&  this.ptnearlyOnLine2d(r, e[a].curve, d, o)  &&  (this.relatedUpdate(t, n, e, d, o, l), d = i.Vector2.O())
}
}
n.Logger.console.timeEnd("exbool.ptInEdgesFix")
}
static relatedUpdate(e, t, o, n, s, l) {

    const c = e[t].pt,
    d = [];
    for (let o = t; o < e.length; o++) {

        if (e[o].ctype   == =  a.arc) {

            d.splice(0);
            break
        }
    e[o].pt.equals(c)  &&  (d.push(e[o]), null  ==  l  ||  l.add(o))
}
for (let e = 0; e < d.length; e++) {

    const t = o[d[e].index],
    l = t.curve;
    if (d[e].ptype   == =  r.start) {

        d[e].pt = n;
        const o = null  ==  s ? void 0 : s.get(l),
        r = o ? o[1] : l.getEndPt();
        if (d[e].ctype   == =  a.line) t.curve = new i.Line2d(n, r),
        null  ==  s  ||  s.set(t.curve, [n, r]);
        else if (d[e].ctype   == =  a.arc) {

            const e = t.curve.getCenter(),
            o = t.curve.isCCW();
            t.curve = i.Arc2d.makeArcByStartEndPoints(e, n, r, o)
        }
} else {

d[e].pt = n;
const o = null  ==  s ? void 0 : s.get(l),
r = o ? o[0] : l.getStartPt();
if (d[e].ctype   == =  a.line) t.curve = new i.Line2d(r, n),
null  ==  s  ||  s.set(t.curve, [r, n]);
else if (d[e].ctype   == =  a.arc) {

    const e = t.curve.getCenter(),
    o = t.curve.isCCW();
    t.curve = i.Arc2d.makeArcByStartEndPoints(e, r, n, o)
}
}
}
}
static ptnearlyOnLine2d(e, t, o, i) {

    const n = null  ==  i ? void 0 : i.get(t),
    r = n ? n[0] : t.getStartPt(),
    a = n ? n[1] : t.getEndPt();
    if (n  ||  null  ==  i  ||  i.set(t, [r, a]), e.x  >=  Math.min(r.x, a.x) - s  &&  e.x  <=  Math.max(r.x, a.x) + s  &&  e.y  >=  Math.min(r.y, a.y) - s  &&  e.y  <=  Math.max(r.y, a.y) + s) {

        const t = a.subtracted(r).normalize(),
        i = e.subtracted(r),
        n = t.subtracted(i.normalized());
        if (Math.abs(n.x) < 1e-10  &&  Math.abs(n.y) < 1e-10) return !1;
        const s = t.dot(i),
        l = i.getLength(),
        c = Math.sqrt(l * l - s * s);
        return !(c  >=  1e-6  ||  0   == =  c  ||  (o.copy(t.multiply(s).add(r)), 0))
    }
return !1
}
}
}
