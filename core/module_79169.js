/**
 * Module: module_79169
 * Original ID: 79169
 */

(e, t, o) => {

    "use strict";
    o.d(t, {

        F: () => n
    }),
o(4155),
o(60537),
o(42020),
o(61227),
o(4968),
o(2121),
o(38776);
var i = o(41861);
const n = {

    ClipType: {

        union: 0,
        diff: 1,
        inter: 2,
        xor: 3
    },
PolyFillType: {

    evenOdd: 0,
    nonZero: 1,
    positive: 2,
    negative: 3
},
JoinType: {

    miter: 0,
    square: 1,
    round: 2
},
EndType: {

    openSquare: 0,
    openRound: 1,
    openButt: 2,
    closedLine: 3,
    closedPolygon: 4
},
outlineIntersect(e, t, o) {

    if (!SAT) return assert(!1, "The collision detection expected SAT library, import the external js in github : https://github.com/jriecken/sat-js", "HSCore.Util"),
    !1;
    if (!Array.isArray(e)  ||  e.length < 3) return !1;
    if (!Array.isArray(t)  ||  t.length < 3) return !1;
    const i = e.map((function (e) {

        return new SAT.Vector(e.x, e.y)
    })),
n = t.map((function (e) {

    return new SAT.Vector(e.x, e.y)
})),
r = new SAT.Response,
a = SAT.testPolygonPolygon(new SAT.Polygon(void 0, i), new SAT.Polygon(void 0, n), r);
return o  &&  Object.assign(o, r),
a
},
boundExpand(e, t) {

    const o = e.clone();
    return o.left  -=  t,
    o.top  -=  t,
    o.width  +=  2 * t,
    o.height  +=  2 * t,
    o
},
AABBIntersect(e, t, o) {

    const i = o  ||  0;
    return HSCore.Util.Math.rectIntersection(this.boundExpand(e, i), this.boundExpand(t, i))
},
MorphologicalOpeningPolygon(e, t) {

    i.Logger.console.assert(this.offsetPolygons, "this.offsetPolygons is undefined");
    const o = {

        joinType: n.JoinType.miter
    };
let r = this.offsetPolygons(e, -t, o);
return r = this.offsetPolygons(r, t, o),
r
},
MorphologicalClosingPolygon(e, t) {

    i.Logger.console.assert(this.offsetPolygons, "this.offsetPolygons is undefined");
    const o = {

        joinType: n.JoinType.miter
    };
let r = this.offsetPolygons(e, t, o);
return r = this.offsetPolygons(r, -t, o),
r
},
FixPolygon(e, t, o) {

    i.Logger.console.assert(this.offsetPolygons, "this.offsetPolygons is undefined");
    let n = this.offsetPolygons(e, -t, o);
    return n = this.offsetPolygons(n, t, o),
    n
},
CleanPolygons(e, t) {

    if (!ClipperLib) return assert(!1, "The collision detection expected Clipper library.", "HSCore.Util"),
    [];
    const o = function (e) {

        return e.map((function (e) {

            return e.map((function (e) {

                return {

                    X: e.x,
                    Y: e.y
                }
        }))
}))
}(e),
i = 1e6;
return ClipperLib.JS.ScaleUpPaths(o, i),
ClipperLib.Clipper.CleanPolygons(o, t * i).map((function (e) {

    return e.map((function (e) {

        return {

            x: e.X / i,
            y: e.Y / i
        }
}))
}))
},
getPolygonBound(e) {

    let t = -1 / 0,
    o = -1 / 0,
    i = 1 / 0,
    n = 1 / 0;
    for (let r = 0, a = e.length; r < a; r++) e[r].x > t  &&  (t = e[r].x),
    e[r].y > o  &&  (o = e[r].y),
    e[r].x < i  &&  (i = e[r].x),
    e[r].y < n  &&  (n = e[r].y);
    return {

        maxx: t,
        maxy: o,
        minx: i,
        miny: n,
        length: Math.abs(t - i),
        width: Math.abs(o - n),
        center: new THREE.Vector2((t + i) / 2, (o + n) / 2)
    }
},
ClipFaces(e, t, o) {

    i.Logger.console.assert(this.ClipPolygon2, "this.ClipPolygon2 is undefined");
    const n = e => {

        const t = [];
        return e.forEach((e => {

            e.outer  &&  e.outer.length  &&  t.push(e.outer), e.holes  &&  e.holes.forEach((e => {

                e  &&  e.length  &&  t.push(e)
            }))
    })),
t
},
r = n(e),
a = n(t);
return a.length > 0 ? this.ClipPolygon2(r, a, o) : e
},
CombinePolygons(e) {

    i.Logger.console.assert(this.ClipPolygon2, "this.ClipPolygon2 is undefined");
    const t = e.pop();
    if (0   == =  e.length) return [t];
    const o = this.ClipPolygon2(e, [t], {

        operation: n.ClipType.union
    });
return 0   == =  o.length ? [{

        outer: t
    }] : o
},
getPolygonArea: e => ClipperLib.JS.AreaOfPolygon(e.map((e => ({

    X: e.x,
    Y: e.y
})))),
overlapArea(e, t) {

    const o = {

        operation: n.ClipType.inter,
        subject_fillType: n.PolyFillType.positive,
        clip_fillType: n.PolyFillType.positive
    },
i = this.ClipFaces([e], [t], o),
r = this.getClipFacesArea(i);
return Math.abs(r)
},
getClipFacesArea(e) {

    if (!e) return 0;
    let t = 0;
    for (const o of e) {

        t  +=  GeLib.PolygonUtils.getArea(o.outer);
        for (const e of o.holes) t  +=  GeLib.PolygonUtils.getArea(e)
    }
return t
}
};
Object.freeze(n.ClipType),
Object.freeze(n.PolyFillType),
Object.freeze(n.JoinType),
Object.freeze(n.EndType)
}
