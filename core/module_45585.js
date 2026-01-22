/**
 * Module: module_45585
 * Original ID: 45585
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        RoomInfo: () => r,
        RoomInfoManager: () => a
    }),
o(60537),
o(33307),
o(53209),
o(61227),
o(77805),
o(4968),
o(2121),
o(10993);
var i = o(59145),
n = o(8013);
const r = {

    getRangeOverLap: function (e, t) {

        return e.min < t.max  &&  e.max > t.min ? Math.min(e.max, t.max) - Math.max(e.min, t.min) : 0
    },
getUnionRange: function (e, t) {

    if (e.min < t.max  &&  e.max > t.min) {

        const o = _.cloneDeep(e);
        return o.max = Math.min(e.max, t.max),
        o.min = Math.max(e.min, t.min),
        o
    }
return null
},
sortRanges: function (e) {

    return e.sort(((e, t) => e.min - t.min)),
    e
},
combineRanges: function (e) {

    const t = _.cloneDeep(e),
    o = [];
    return r.sortRanges(t),
    t.forEach((e => {

        if (0   == =  o.length) o.push(e);
        else {

            const t = o[o.length - 1];
            t.max > e.min ? t.max = Math.max(t.max, e.max) : o.push(e)
        }
})),
o
},
subRange: function (e, t) {

    const o = [];
    if (e.min < t.max  &&  e.max > t.min) {

        let i;
        e.min < t.min  &&  (i = _.cloneDeep(e), i.max = t.min, o.push(i)),
        e.max > t.max  &&  (i = _.cloneDeep(e), i.min = t.max, o.push(i))
    } else o.push(e);
return o
},
subRanges: function (e, t) {

    const o = r.combineRanges(e),
    i = r.combineRanges(t);
    return o.reduce(((e, t) => {

        let o = [t];
        return i.forEach((e => {

            o = o.reduce(((t, o) => t.concat(r.subRange(o, e))), [])
        })), e.concat(o)
}), [])
},
transformLineToAix: function (e, t) {

    const o = Math.atan2(t.y1 - t.y0, t.x1 - t.x0),
    n = Math.cos(o),
    r = Math.sin(o),
    a = function (e) {

        return {

            x: (e.x - t.x0) * n + (e.y - t.y0) * r,
            y: -(e.x - t.x0) * r + (e.y - t.y0) * n
        }
};
return e.map((e => {

    if (e instanceof i.Line) {

        let t = {

            x: e.x0,
            y: e.y0
        },
    o = {

        x: e.x1,
        y: e.y1
    };
return t = a(t), o = a(o), new i.Line(t.x, t.y, o.x, o.y)
}
return a(e)
}))
},
calculateEdgeRangeInformation: function (e, t, o) {

    function i(e, t) {

        return (t - e.min.x) * (e.max.y - e.min.y) / (e.max.x - e.min.x) + e.min.y
    }
const n = e[t];
let a = r.transformLineToAix(e, n);
o  &&  o instanceof Array  &&  o.map((e => r.transformLineToAix(e, n))).map((e => e.map(r.extractToEdges))).forEach((e => {

    a = a.concat(e)
}));
const s = n.getSegmentLength(),
l = [];
let c = [];
a.forEach(((e, o) => {

    if (o   == =  t) return;
    let i = Math.min(e.x0, e.x1),
    n = Math.max(e.x0, e.x1);
    if (n > 0  &&  i < s) {

        n > s  &&  (n = s), i < 0  &&  (i = 0);
        const t = (e.y1 - e.y0) * (i - e.x0) / (e.x1 - e.x0) + e.y0,
        o = (e.y1 - e.y0) * (n - e.x0) / (e.x1 - e.x0) + e.y0;
        l.push({

            min: {

                x: i,
                y: t
            },
        max: {

            x: n,
            y: o
        }
}), c.push(i, n)
}
})),
c = c.sort(((e, t) => e - t));
const d = [],
h = [];
let u = null;
return c.forEach((e => {

    (null   == =  u  ||  u < e - .01)  &&  (null  ! ==   u  &&  h.push({

        min: u,
        max: e
    }), u = e, d.push(e))
})),
h.forEach((e => {

    const t = {

        min: null,
        max: null
    };
l.forEach((o => {

    if (r.getRangeOverLap(e, {

        min: o.min.x,
        max: o.max.x
    }) > .01) {

    const n = i(o, e.min),
    r = i(o, e.max);
    (null   == =  t.min  ||  t.min > n)  &&  (t.min = n, t.max = r)
}
})), e.value = Math.min(t.min, t.max)
})),
h
},
extractToEdges: function (e, t, o) {

    const n = (t + 1) % o.length;
    return new i.Line(e.x, e.y, o[n].x, o[n].y)
},
getEdgeAnglesFromVertexs: function (e) {

    const t = e.length;
    return e.map((function (o, i) {

        const n = e[(i + 1) % t];
        return Math.atan2(n.y - o.y, n.x - o.x)
    }))
},
simplifyRoomGeo: function (e) {

    let t = e.map((e => ({

        x: e.x,
        y: e.y
    })));
const o = e.length;
if (e.length < 4) return e;
const i = r.getEdgeAnglesFromVertexs(t),
n = [];
let a = i[o - 1];
i.forEach(((e, t) => {

    Math.abs(a - e) < .01 ? n.push(t) : a = e
})),
n.sort(((e, t) => t - e)),
n.forEach((function (e) {

    t.splice(e, 1)
}));
const s = [];
for (let e = 0; e < t.length; ++e) {

    let o = e - 1;
    o < 0  &&  (o  +=  t.length);
    let i = e + 1;
    i  >=  t.length  &&  (i  -=  t.length),
    HSCore.Util.Math.closestDistanceToSegment(t[e], t[o], t[i]) < .01  &&  s.push(t[e])
}
return t = t.filter((e => void 0   == =  s.find((t => t   == =  e)))),
t
},
getLineAngle: function (e) {

    return Math.atan2(e.y1 - e.y0, e.x1 - e.x0)
},
isAngleParall: function (e, t, o) {

    void 0   == =  o  &&  (o = .01);
    let i = Math.abs(e - t);
    return i %= Math.PI,
    i < o  ||  i > Math.PI - o
},
closestSegmentDistance: function (e, t) {

    const o = {

        x: e.x0,
        y: e.y0
    },
i = {

    x: e.x1,
    y: e.y1
};
return HSCore.Util.Math.closestDistanceToSegment(t, o, i)
},
getOpeningHostEdgeInfo: function (e, t) {

    const o = t.getHost();
    if (!o) return null;
    const n = new i.Line(o.from.x, o.from.y, o.to.x, o.to.y),
    a = r.getLineAngle(n),
    s = {

        x: t.x,
        y: t.y
    },
l = e.map((e => {

    const t = r.getLineAngle(e);
    return r.isAngleParall(a, t, Math.PI / 180) ? r.closestSegmentDistance(e, s) : 1 / 0
}));
let c = null,
d = null;
if (l.forEach(((e, t) => {

    e  ! ==   1 / 0  &&  (null   == =  c  ||  c > e)  &&  (c = e, d = t)
})), null  ! ==   d) {

const i = {

    x: t.XSize,
    y: t.YSize
},
n = o.rotation,
r = HSCore.Util.Math.computeOutline(s, i.x, i.y, n),
a = e[d].getClosestPoint(r[0].x, r[0].y),
l = e[d].getClosestPoint(r[2].x, r[2].y);
let c = HSCore.Util.Math.getDistance(a, {

    x: e[d].x0,
    y: e[d].y0
}),
h = HSCore.Util.Math.getDistance(l, {

    x: e[d].x0,
    y: e[d].y0
});
const u = Math.min(c, h);
c = HSCore.Util.Math.getDistance(a, {

    x: e[d].x1,
    y: e[d].y1
}),
h = HSCore.Util.Math.getDistance(l, {

    x: e[d].x1,
    y: e[d].y1
});
const g = Math.min(c, h);
return {

    index: d,
    leftSpace: u,
    rightSpace: g
}
}
return null
}
};
class a {

    constructor(e) {

        if (e) {

            const t = HSCore.Doc.getDocManager().geometryManager.getGeometry(e),
            o = t.floor ? t.floor : t,
            i = n.GeometryUtil.getPoints(o),
            a = HSCore.Util.Collision.CleanPolygons([i], .001);
            this.Polygon = a[0],
            this.Edges = this.Polygon.map(r.extractToEdges),
            this.EdgesInfo = this.Edges.map((() => ({

                door: [],
                window: [],
                hole: []
            }))),
        e.forEachWall((e => {

            e.openings  &&  Object.keys(e.openings).forEach((t => {

                const o = e.openings[t];
                if (0   == =  Object.keys(o.parents).length) return;
                const i = r.getOpeningHostEdgeInfo(this.Edges, o),
                n = this.Edges[i.index].getSegmentLength(),
                a = {

                    min: i.leftSpace,
                    max: n - i.rightSpace
                };
            let s = null,
            l = o.contentType,
            c = !1;
            if (!l) {

                const e = o.getUniqueParent();
                e  &&  (e.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  ||  e.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  e.instanceOf(HSConstants.ModelClass.NgCornerFlatWindow))  &&  (l = e.contentType, c = !0)
            }
        l  &&  (l.isTypeOf(HSCatalog.ContentTypeEnum.Door) ? s = "door" : l.isTypeOf(HSCatalog.ContentTypeEnum.Window)  ||  c ? s = "window" : l.isTypeOf([HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening])  &&  (s = "hole"), this.setOpening(s, t, i.index, a))
    }))
}))
}
}
setOpening(e, t, o, i) {

    function n(e) {

        return e.sort(((e, t) => e.range.min - t.range.min))
    }
const r = this.EdgesInfo[o];
"window"   == =  e ? (r.window.push({

    range: i,
    ID: t
}), n(r.window)) : "door"   == =  e ? (r.door.push({

range: i,
ID: t
}), n(r.door)) : (r.hole.push({

range: i,
ID: t
}), n(r.hole))
}
}
}
