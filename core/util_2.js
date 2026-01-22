/**
 * Module: Util
 * Original ID: 59991
 * Exports: Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
const i = o(59145),
n = o(43874);
class r {

    static getExtrudeSurfaceGeometry(e, t, o, i) {

        const n = e.map((e => new THREE.Vector3(e.x, e.y, o))),
        r = n.map((e => new THREE.Vector3(e.x, e.y, i))),
        a = function (e, t) {

            let o = e[0],
            i = e[0];
            const n = [];
            n.push(o);
            for (let r = 1; r < e.length; ++r) {

                const a = e[r],
                s = a.distanceTo(i),
                l = (new THREE.Vector3).addVectors(o, t.clone().setLength(s));
                n.push(l),
                i = a,
                o = l
            }
        return n
    }(n, t),
s = a.map((e => new THREE.Vector3(e.x, e.y, i))),
l = n.length,
c = [];
for (let e = 0; e < l - 1; e++) {

    const t = [n[e],
        n[e + 1],
        r[e + 1],
        r[e]],
    o = [a[e],
        a[e + 1],
        s[e + 1],
        s[e]];
    c.push({

        path: t,
        planePath: o
    })
}
return {

    path: n.concat(r.slice().reverse()),
    planePath: a.concat(s.slice().reverse()),
    segments: c
}
}
static getWallGeometryInfoExt(e) {

    if (!e) return;
    const t = n.DocManager.instance().geometries.get(e.id);
    if (!t) return;
    const o = t.geometry,
    i = t.indices;
    if (!o  ||  !i) return;
    const a = {

        borderlinePath: o,
        leftFrom: o[i[0]],
        leftTo: o[i[1]],
        rightFrom: o[i[2]],
        rightTo: o[i[3]],
        geometry: o,
        indices: i
    };

function s(e, t) {

    const o = this.indices[e],
    i = this.indices[t];
    return o < i ? this.geometry.slice(o, i + 1) : this.geometry.slice(o).concat(this.geometry.slice(0, i + 1))
}
return Object.create(a, {

    leftPath: {

        get() {

            return r.getPoints([this.leftFrom, this.leftTo], !1)
        }
},
rightPath: {

    get() {

        return r.getPoints([this.rightFrom, this.rightTo], !1)
    }
},
fromPath: {

    get() {

        return s.call(this, 3, 0)
    }
},
toPath: {

    get() {

        return s.call(this, 1, 2)
    }
},
path: {

    get() {

        const e = [],
        t = this.leftPath,
        o = this.rightPath,
        i = this.fromPath,
        n = this.toPath;
        return t.pop(), o.pop(), i.pop(), n.pop(), e.xPushCollection(i), e.xPushCollection(t), e.xPushCollection(n), e.xPushCollection(o), e
    }
}
})
}
static getPoints(e, t) {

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
        let l = this.getArcPoints(s, {
        });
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
}
static getArcPoints(e, t) {

    let o = (t  ||  {
    }).segments;
return o  ||  (o = Math.round(2.4 * Math.round(10 * e.xRadius)), o < 48 ? o = 48 : o > 72  &&  (o = 72), o = Math.round(o * e.getLength() / (2 * Math.PI * e.xRadius)), o = Math.max(3, o)),
e.getPoints(o)
}
}
t.Util = r
}
