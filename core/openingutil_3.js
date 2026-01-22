/**
 * Module: OpeningUtil
 * Original ID: 8249
 * Exports: OpeningUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningUtil = void 0;
const o = {

    reassignOpeningHost: (e, t, o) => {

        if (!e) return;
        const i = e.children,
        n = t  ||  [];
        let r = [];
        i  &&  (r = Object.values(i).filter((e => HSCore.Util.Content.isWallOpening(e)  ||  e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  ||  e.instanceOf(HSConstants.ModelClass.NgBayWindow))), n.length  &&  r.length  &&  r.forEach((e => {

            let t = 1 / 0,
            r = [],
            a = !1;
            const s = new THREE.Vector3(e.x, e.y, 0);
            for (let i = 0, l = n.length; i < l; i++) {

                const l = n[i],
                c = l.from,
                d = l.to,
                h = new THREE.Line3(new THREE.Vector3(c.x, c.y, c.z), new THREE.Vector3(d.x, d.y, d.z)),
                u = h.closestPointToPoint(s);
                if (e.instanceOf(HSConstants.ModelClass.NgOpening)) GeLib.LineUtils.isPointInsideLineSegment(s, h)  &&  (e.assignTo(l), a = !0);
                else {

                    const t = e.getHost();
                    if (t) {

                        const i = t.from,
                        n = t.to;
                        let r;
                        if (i  &&  n) r = new THREE.Line3(new THREE.Vector3(i.x, i.y, i.z), new THREE.Vector3(n.x, n.y, n.z));
                        else {

                            const e = o.get(t.id);
                            if (!e) continue;
                            r = new THREE.Line3(e.from, e.to)
                        }
                    const s = new THREE.Line3(c, d);
                    switch (!0) {

                        case e.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow):
                        case e.instanceOf(HSConstants.ModelClass.NgBayWindow):
                        case e.instanceOf(HSConstants.ModelClass.NgCornerWindow):
                        GeLib.LineUtils.isSameLines(r, s)  &&  GeLib.LineUtils.isPointOnLineSegment(u, h)  &&  (e.assignTo(l), a = !0)
                    }
            }
    }
if (a) break;
const g = s.distanceToSquared(u);
GeLib.MathUtils.nearlyEqual(g, t, .001) ? r.push({

    dist: t,
    wall: l
}) : g < t  &&  (t = g, r[0] = {

dist: t,
wall: l
}, r.length > 1  &&  r[1].dist  ! ==   t  &&  (r = r.slice(0, 1)))
}
if (!a) {

    const t = e.getHost();
    if (t instanceof HSCore.Model.Wall  &&  (t.from  ||  t.to)) {

        if (i[t.id]  &&  !n.includes(t)) return;
        if (1  ==  r.length) e.assignTo(r[0].wall);
        else if (r.length > 1  &&  (t.from  ||  t.to)) {

            const i = t.from,
            n = t.to;
            let a;
            if (i  &&  n) a = new THREE.Line3(new THREE.Vector3(i.x, i.y, i.z), new THREE.Vector3(n.x, n.y, n.z));
            else {

                const e = o.get(t.id);
                if (!e) return;
                a = new THREE.Line3(e.from, e.to)
            }
        let l = 1 / 0,
        c = r[0].wall;
        for (let e = 0, t = r.length; e < t; e++) {

            const t = r[e].wall,
            o = new THREE.Vector3(t.from.x, t.from.y, t.from.z),
            i = new THREE.Vector3(t.to.x, t.to.y, t.to.z),
            n = new THREE.Line3(o, i);
            if (GeLib.LineUtils.isSameLines(a, n)) {

                const e = s.distanceTo(o),
                n = s.distanceTo(i),
                r = e < n ? e : n;
                r < l  &&  (l = r, c = t)
            }
    }
e.assignTo(c)
}
} else r.length > 0  &&  e.assignTo(r[0].wall)
}
})))
}
};
t.OpeningUtil = o
}
