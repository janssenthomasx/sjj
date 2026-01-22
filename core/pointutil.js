/**
 * Module: PointUtil
 * Original ID: 96843
 * Exports: PointUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PointUtil = void 0;
const i = o(41464),
n = {

    getParentWalls(e) {

        const t = [];
        if (!e) return t;
        for (const o in e.parents) {

            const n = e.parents[o];
            n instanceof i.Wall  &&  !t.includes(n)  &&  t.push(n)
        }
    return t
},
getParentEdges(e) {

    const t = [];
    if (!e) return t;
    for (const o in e.parents) {

        const i = e.parents[o];
        !t.includes(i)  &&  i instanceof HSCore.Model.Edge  &&  t.push(i)
    }
return t
},
replace(e, t) {

    e  ! ==   t  &&  HSCore.Util.Math.isSamePoint(e, t, .001)  &&  this.getParentWalls(e).forEach((o => {

        o.from   == =  e ? o.from = t : o.to   == =  e  &&  (o.to = t)
    }))
},
savePoints2(e) {

    return this._savePoints(e, 2)
},
loadPoints2(e) {

    return e  &&  e.length ? "number"  !=  typeof e[0] ? e : this._loadPoints(e, 2) : []
},
savePoints3(e) {

    return this._savePoints(e, 3)
},
loadPoints3(e) {

    return e  &&  e.length ? "number"  !=  typeof e[0] ? e : this._loadPoints(e, 3) : []
},
_savePoints(e, t) {

    if (!e  ||  !e.length) return;
    if (2  ! ==   t  &&  3  ! ==   t) return;
    const o = 3   == =  t,
    i = [];
    for (let t = 0, n = e.length; t < n; t++) {

        const n = e[t];
        n  &&  (i.push(n.x, n.y), o  &&  i.push(n.z))
    }
return i
},
_loadPoints(e, t) {

    if (!e  ||  !e.length) return [];
    if ("number"  !=  typeof e[0]) return e;
    if (2  ! ==   t  &&  3  ! ==   t) return;
    const o = 3   == =  t,
    i = [],
    n = Math.floor(e.length / t) * t;
    for (let r = 0; r < n; r  +=  t) {

        const t = o ? {

            x: e[r],
            y: e[r + 1],
            z: e[r + 2]
        } : {

        x: e[r],
        y: e[r + 1]
    };
i.push(t)
}
return i
}
};
t.PointUtil = n
}
