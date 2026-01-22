/**
 * Module: GeometryUtil
 * Original ID: 7031
 * Exports: GeometryUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GeometryUtil = void 0;
const i = o(59145);
t.GeometryUtil = {

    getLoopPoints(e) {

        if (!e) return [];
        const t = [];
        return e.forEachCoEdge((e => {

            const o = GeLib.VectorUtils.toTHREEVector3(e.from),
            i = e.arcInfo;
            i  &&  (o.arcInfo = i), t.push(o)
        })),
    this.getPoints(t, !0)
},
getPoints(e, t) {

    if (!e  ||  !e.length) return null;
    t = void 0   == =  t  ||  t,
    e = e.filter((function (e) {

        return e
    })),
i.isSamePoint(e[0], e[e.length - 1])  &&  (t = !1);
const o = e.length,
n = [],
r = [];
let a = t ? e[e.length - 1] : void 0;
for (let t = 0; t < o; ++t) {

    const o = e[t];
    if (a  &&  a.arcInfo) {

        const e = a.arcInfo;
        let t = a,
        i = o;
        null  !=  e.center.z  &&  (t = new THREE.Vector3(a.x, a.y, e.center.z), i = new THREE.Vector3(o.x, o.y, e.center.z));
        const s = GeLib.ArcUtils.createArcFromPoints(t, i, e.center, e.radius, e.clockwise);
        let l = this.getArcPoints(s, void 0);
        l = l.filter((e => e)),
        r.push(l);
        for (let e = 1; e < l.length; e++) n.push(l[e])
    } else n.push((new THREE.Vector2).copy(o));
a = o
}
return Object.create(n, {

    arcPaths: {

        writable: !1,
        value: r
    }
})
},
getArcPoints(e, t) {

    let o = (t  ||  {
    }).segments;
return o  ||  (o = Math.round(2.4 * Math.round(10 * e.xRadius)), o < 48 ? o = 48 : o > 72  &&  (o = 72), o = Math.round(o * e.getLength() / (2 * Math.PI * e.xRadius)), o = Math.max(3, o)),
e.getPoints(o)
}
}
}
