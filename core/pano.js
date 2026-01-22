/**
 * Module: Pano
 * Original ID: 74305
 * Exports: Pano
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Pano = void 0;
const o = {

    _isValidWall(e) {

        if (!e) return !1;
        if (!e.isValid) return !1;
        const t = HSCore.Doc.getDocManager().activeDocument;
        return !(e.height3d < t.global_wall_height3d  ||  e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden))
    },
_getDoorsFromFloorplan() {

    const e = HSCore.Doc.getDocManager().activeDocument,
    t = [];
    return e.forEachWall((e => {

        if (o._isValidWall(e))
        for (const o in e.openings) {

            const i = e.openings[o];
            if (i.instanceOf(HSConstants.ModelClass.NgDoor)) {

                let e = !1;
                for (let o = 0; o < t.length; ++o)
                if (t[o]  ==  i) {

                    e = !0;
                    break
                }
            e  ||  t.push(i)
        }
}
})),
t
},
_getWallSegments(e) {

    const t = [],
    i = HSCore.Doc.getDocManager().activeDocument,
    n = function (e, t) {

        return e.dis > t.dis
    },
r = function (e, t) {

    const o = e.x - t.x,
    i = e.y - t.y;
    return Math.pow(o * o + i * i, .5)
};
return i.forEachWall((i => {

    if (!o._isValidWall(i)) return;
    const a = [];
    for (const t in i.openings) {

        const o = i.openings[t];
        if (o  !=  e  &&  !o.instanceOf(HSConstants.ModelClass.NgHole)) continue;
        let n = {

            x: o.x - o.XSize / 2,
            y: o.y
        };
    n = HSCore.Util.Math.rotatePointCW(o, n, o.rotation);
    let s = {

        x: o.x + o.XSize / 2,
        y: o.y
    };
s = HSCore.Util.Math.rotatePointCW(o, s, o.rotation), new THREE.Vector2(s.x - n.x, s.y - n.y).normalize(), r(n, i.from) < r(s, i.from) ? a.push({

    from: n,
    to: s,
    dis: r(i.from, n)
}) : a.push({

from: s,
to: n,
dis: r(i.from, s)
})
}
if (a.length  <=  0) t.push(i);
else {

    a.sort(n);
    let e = i.from;
    a.forEach((function (o) {

        r(i.from, e) < r(i.from, o.from)  &&  (t.push({

            from: e,
            to: o.from
        }), e = o.to)
})), t.push({

from: e,
to: i.to
})
}
})),
t
},
_getOutDoors(e) {

    const t = e.pos,
    i = o._getDoorsFromFloorplan(),
    n = [];
    i.forEach((e => {

        const i = o._getWallSegments(e);
        let r = {

            x: e.x - e.XSize / 2,
            y: e.y
        };
    r = HSCore.Util.Math.rotatePointCW(e, r, e.rotation);
    let a = {

        x: e.x + e.XSize / 2,
        y: e.y
    };
a = HSCore.Util.Math.rotatePointCW(e, a, e.rotation);
const s = new THREE.Vector2((a.x - r.x) / 20, (a.y - r.y) / 20),
l = {

    x: r.x,
    y: r.y
};
for (let o = 1; o  <=  19; ++o) {

    l.x  +=  s.x, l.y  +=  s.y;
    let o = !1;
    for (let e = 0; e < i.length; ++e)
    if (HSCore.Util.Math.segmentSegmentIntersection(t, l, i[e].from, i[e].to)) {

        o = !0;
        break
    }
if (!o) {

    n.push(e);
    break
}
}
})),
e.outDoors = n
},
_getPosRoom(e) {

    const t = HSCore.Doc.getDocManager().activeDocument;
    if (!t) return null;
    if (!t.active_camera) return null;
    let o;
    return t.forEachRoom((function (t) {

        if (o) return;
        const i = t.toDiscretePolygon();
        HSCore.Util.Math.isPointInPolygon(e, i)  &&  (o = t)
    })),
o
},
_getInDoors(e) {

    const t = e.pos,
    i = o._getPosRoom(t),
    n = "none";
    e.inDoors = [],
    e.roomId = n,
    e.roomType = n,
    e.roomName = n,
    i  &&  (e.roomId = `${
        i.roomType  ||  n
    }-${
    i.ID
}`, e.roomType = i.roomType  ||  n, e.roomName = i.roomTypeDisplayName  ||  n, i.forEachWall((t => {

if (o._isValidWall(t))
for (const o in t.openings) {

    const i = t.openings[o];
    i instanceof HSCore.Model.Door  &&  e.inDoors.push(i)
}
})))
},
_getVisiblePanos(e, t) {

    const i = o._getWallSegments();
    e.visiblePanos = [],
    t.forEach((t => {

        if (e  !=  t) {

            let o = !1;
            for (let n = 0; n < i.length; ++n)
            if (HSCore.Util.Math.segmentSegmentIntersection(e.pos, t.pos, i[n].from, i[n].to)) {

                o = !0;
                break
            }
        o  ||  e.visiblePanos.push(t)
    }
}))
},
_getConnectors(e, t) {

    const i = e.outDoors;
    e.connectors = [];
    const n = function (e) {

        for (let o = 0; o < t.length; ++o)
        if (e  ==  t[o]) return o
    };
i.forEach((i => {

    const r = [],
    a = o._getPosRoom(e.pos),
    s = function (e, t, o) {

        let i = {

            x: o.x - 1e4 * o.XSize / 2,
            y: o.y
        };
    i = HSCore.Util.Math.rotatePointCW(o, i, o.rotation);
    let n = {

        x: o.x + 1e4 * o.XSize / 2,
        y: o.y
    };
return n = HSCore.Util.Math.rotatePointCW(o, n, o.rotation), HSCore.Util.Math.segmentSegmentIntersection(i, n, e, t)
};
var l;
let c;
if (l = "outDoors", t.forEach((t => {

    for (let n = 0; n < t[l].length; ++n) t  !=  e  &&  o._getPosRoom(t.pos)  !=  a  &&  (!s(t.pos, e.pos, i)  ||  t[l][n]  ==  i  &&  r.push(t))
})), 1  ==  r.length) c = r[0];
else if (r.length > 0) {

    const t = function (e) {

        let t = e[0],
        o = HSCore.Util.Math.getDistance(t.pos, i);
        for (let n = 1; n < e.length; ++n) {

            const r = HSCore.Util.Math.getDistance(e[n].pos, i);
            r < o  &&  (t = e[n], o = r)
        }
    return t
},
o = [];
for (let t = 0; t < r.length; ++t) s(r[t].pos, e.pos, i)  &&  o.push(r[t]);
o.length > 0  &&  (c = t(o)), c  ||  (c = t(r))
}
var d, h;
c  &&  (d = e.connectors, h = {

    pos: {

        x: i.x,
        y: i.y,
        z: i.ZLength * i.ZScale / 2
    },
id: n(c)
}, d.filter((function (e) {

return e.id   == =  h.id
}))[0]  ||  d.push(h))
}))
},
getPanosConnectors: e => (e.forEach((t => {

    o._getInDoors(t), o._getOutDoors(t), o._getVisiblePanos(t, e)
})), e.forEach((t => {

o._getConnectors(t, e)
})), e)
};
t.Pano = o
}
