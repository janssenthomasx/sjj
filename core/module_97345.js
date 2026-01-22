/**
 * Module: module_97345
 * Original ID: 97345
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        EulerOperations: () => g
    }),
o(68396),
o(60537),
o(26551),
o(61227),
o(77805),
o(4968);
var i = o(386),
n = o(61009),
r = o(7764),
a = o(11502),
s = o(82625),
l = o(41861);

function c(e) {

    return i.Vertex.create(e.x  ||  0, e.y  ||  0, e.z  ||  0)
}

function d(e, t) {

    e.next = t,
    t.prev = e
}

function h(e) {

    const t = [];
    for (const o in e.parents) {

        const i = e.parents[o];
        !t.includes(i)  &&  i instanceof HSCore.Model.Edge ? t.push(i) : l.Logger.console.assert(!1, "inconsistency data")
    }
return t
}

function u(e, t) {

    e  ! ==   t  &&  h(e).forEach((o => {

        o.from   == =  e ? o.from = t : o.to   == =  e  &&  (o.to = t)
    }))
}
class g {

    static mvsf(e) {

        const t = c(e),
        o = new a.Loop,
        i = new s.Face;
        return i.outerLoop = o,
        {

            face: i,
            loop: o,
            vertex: t
        }
}
static mev(e, t, o) {

    const i = e,
    n = c(t),
    a = r.CoEdge.create(i, n),
    s = r.CoEdge.create(n, i),
    l = a.edge;
    if (o.root) {

        const e = o.findCoEdgeToVertex(i),
        t = e.next;
        o.addChild(a),
        o.addChild(s),
        d(e, a),
        d(a, s),
        d(s, t)
    } else o.addChild(a),
o.addChild(s),
d(a, s),
d(s, a),
o.root = a;
return {

    edge: l,
    vertex: n
}
}
static kev(e, t, o) {

    const i = o.findCoEdgeToVertex(t),
    n = i.next;
    l.Logger.console.assert(i.edge   == =  e),
    l.Logger.console.assert(n.edge   == =  e);
    const r = i.prev,
    a = n.next;
    i.remove(),
    n.remove(),
    e.remove(),
    e.from = void 0,
    e.to = void 0,
    r   == =  n ? o.root = void 0 : (d(r, a), o.root = a),
    l.Logger.console.assert(o.validate())
}
static mef(e, t, o) {

    l.Logger.console.assert(o.validate());
    const i = r.CoEdge.create(e, t),
    n = r.CoEdge.create(t, e),
    s = new a.Loop,
    c = o.findCoEdgeToVertex(e),
    h = c.next,
    u = o.findCoEdgeToVertex(t),
    g = u.next;
    return o.root = i,
    d(c, i),
    d(i, g),
    s.root = n,
    d(u, n),
    d(n, h),
    o.forEachCoEdge((e => {

        e.setLoop(o)
    })),
s.forEachCoEdge((e => {

    e.setLoop(s)
})),
l.Logger.console.assert(o.validate()),
l.Logger.console.assert(s.validate()),
{

    edge: i.edge,
    loop: s
}
}
static kef(e, t) {

    const o = t.outerLoop,
    i = e.coedge,
    n = i.partner,
    r = i.getUniqueParent(),
    a = n.getUniqueParent(),
    s = i.prev,
    c = n.next,
    h = n.prev,
    u = i.next;
    d(s, c),
    d(h, u);
    const g = o   == =  r ? a : r;
    g.root   == =  i ? g.root = u : g.root   == =  n  &&  (g.root = c),
    g.forEachCoEdge((e => {

        g.addChild(e)
    })),
i.remove(),
n.remove(),
e.remove(),
e.from = void 0,
e.to = void 0,
o.removeAllChildren(),
o.root = void 0,
l.Logger.console.assert(g.validate())
}
static esplit(e, t) {

    if (t.length < 1) return;
    let o,
    i;
    Object.values(e.parents).filter((e => e  &&  e instanceof HSCore.Model.CoEdge)).forEach((t => {

        t.from   == =  e.from ? o = t : i = t
    }));
const a = o ? o.getUniqueParent() : void 0,
s = i ? i.getUniqueParent() : void 0,
c = t.concat(e.to);
e.to = t[0];
const d = [],
h = [],
u = [];
for (let t = 0; t < c.length - 1; t++) {

    const o = c[t],
    i = c[t + 1],
    l = n.Edge.create(o, i);
    if (l.copyProperty(e), e.curve  &&  (l.curve = e.curve.clone()), d.push(l), a) {

        const e = r.CoEdge.create(o, i);
        h.push(e)
    }
if (s) {

    const e = r.CoEdge.create(i, o);
    u.push(e)
}
}
return a  &&  h.forEach((e => {

    const t = a.findCoEdgeToVertex(e.from);
    a.appendCoEdge(e, t)
})),
s  &&  (u.reverse(), u.forEach((e => {

    let t = s.findCoEdgeToVertex(e.from);
    t  ||  (e.reversed = !e.reversed, t = s.findCoEdgeToVertex(e.from)), s.appendCoEdge(e, t)
}))),
a  &&  l.Logger.console.assert(a.validate()),
s  &&  l.Logger.console.assert(s.validate()),
{

    edges: d
}
}
static mergeEdgesOnVertex(e) {

    const t = h(e);
    if (2  ! ==   t.length) return !1;
    const o = t[0],
    i = t[1];
    if (o.isSplitEdge  ! ==   i.isSplitEdge  ||  o.isInnerEdge  ! ==   i.isInnerEdge) return;
    if (! function (e, t) {

        const o = HSCore.Util.Edge.toTHREECurve(e),
        i = HSCore.Util.Edge.toTHREECurve(t);
        if (o instanceof THREE.Line3  &&  i instanceof THREE.ArcCurve  ||  o instanceof THREE.ArcCurve  &&  i instanceof THREE.Line3) return !1;
        if (o instanceof THREE.Line3) return GeLib.LineUtils.isSameLines(o, i);
        {

            const e = .001;
            return GeLib.MathUtils.nearlyEqual(o.aX, i.aX, e)  &&  GeLib.MathUtils.nearlyEqual(o.aY, i.aY, e)  &&  GeLib.MathUtils.nearlyEqual(o.xRadius, i.xRadius, e)
        }
}(o, i)) return;
i.from   == =  e ? u(i.from, i.to) : i.to   == =  e  &&  u(i.to, i.from);
const n = i.coedge,
r = n.partner,
a = n ? n.getUniqueParent() : void 0,
s = r ? r.getUniqueParent() : void 0;
return a  &&  a.removeCoEdge(n),
s  &&  s.removeCoEdge(r),
i.from = void 0,
i.to = void 0,
i.remove(),
a  &&  l.Logger.console.assert(a.validate()),
s  &&  l.Logger.console.assert(s.validate()),
!0
}
}
}
