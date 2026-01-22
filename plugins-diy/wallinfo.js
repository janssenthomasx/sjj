/**
 * Module: WallInfo
 * Original ID: 264845
 * Exports: WallInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallInfo = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(815362),
s = n(635589),
c = n(2632),
d = n(786151);

function u(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.WallInfo = function() {

    return (0, r.default)((function e(t, n, a) {

        (0, i.default)(this, e), this._wall = void 0, this._layer = void 0, this._floorplanInfo = void 0, this._oriFrom = void 0, this._oriTo = void 0, this._from = void 0, this._to = void 0, this._id = void 0, this._isArc = void 0, this._overlapParameters = [], this._leftParams = void 0, this._wall = t, this._layer = n, this._floorplanInfo = a, this._from = this.createVec2ByVertex(this.wall.from), this._to = this.createVec2ByVertex(this.wall.to), this._oriFrom = this._from.clone(), this._oriTo = this._to.clone(), this._id = this.wall.id, this._isArc = s.HSCore.Util.Wall.isArcWall(this.wall), this.resizeFromToByOutline()
    }), [{

        key: "getWallEdgeData",
        value: function() {

            return this._layer.roomBuilder.getWallInfo(this._id).regions.map((function(e) {

                return e.path.outer
            })).flat()
    }
}, {

key: "getWallFromToData",
value: function() {

    return [new HSMath.Vector3(this._from.x, this._from.y, 0), new HSMath.Vector3(this._to.x, this._to.y, 0)]
}
}, {

key: "resizeFromToByOutline",
value: function() {

    var e = this;
    if (!this._isArc) {

        var t = 100,
        n = -100;
        new l.Polygon(new l.Loop(this._wall.crossPath)).toPaths().flat().forEach((function(a) {

            var o = s.HSCore.Util.Math.getLerpNumber(e._oriFrom, e._oriTo, a);
            o < t  &&  (t = o), n < o  &&  (n = o)
        })), this._from = this._oriFrom.interpolated(this._oriTo, t), this._to = this._oriFrom.interpolated(this._oriTo, n)
}
}
}, {

key: "createVec2ByVertex",
value: function(e) {

    return new l.Vector2(e.x, e.y)
}
}, {

key: "wall",
get: function() {

    return this._wall
}
}, {

key: "isArc",
get: function() {

    return this._isArc
}
}, {

key: "from",
get: function() {

    return this._from.clone()
}
}, {

key: "to",
get: function() {

    return this._to.clone()
}
}, {

key: "getId",
value: function() {

    return this._id
}
}, {

key: "propertyEquals",
value: function(e) {

    return !(!e  ||  !e.wall)  &&  (s.HSCore.Util.Math.nearlyEquals(this.wall.width, e.wall.width)  &&  s.HSCore.Util.Math.nearlyEquals(this.wall.height3d, e.wall.height3d)  &&  this.wall.wallType   == =  e.wall.wallType  &&  this.wall.isLoadBearing   == =  e.wall.isLoadBearing  &&  this.isArc   == =  e.isArc)
}
}, {

key: "addOverlapInfo",
value: function(e) {

    if (this.isOverlapped(e)) {

        var t = this.getOverlappedParameters(e);
        t  &&  t.length > 0  &&  this._overlapParameters.push(t)
    }
}
}, {

key: "getOverlappedParameters",
value: function(e) {

    return e ? c.DiffToolUtil.getOverlappedParameters(this._from, this._to, e._from, e._to) : []
}
}, {

key: "isOverlapped",
value: function(e) {

    return !!e  &&  (this.isArc   == =  e.isArc  &&  (!this.isArc  &&  s.HSCore.Util.Math.isSegmentsOverlapped(this._from, this._to, e._from, e._to)))
}
}, {

key: "getNonOverlappedOutlines",
value: function() {

    var e = this.getNonOverlappedData();
    return e  &&  e.length ? e.map((function(e) {

        return c.DiffToolUtil.computeOutline(e.center, e.width, e.height, e.rotation)
    })) : []
}
}, {

key: "preCalcWallRegionInfo",
value: function() {

    var e = this,
    t = this.calcNonOverlapParam();
    this._layer.roomBuilder.getWallInfo(this._id).regions.map((function(n) {

        if (n.linkWallIds.length > 1) {

            var a = e.getRegionParams(n),
            o = e.calcUnionPart(t, a.params);
            e._floorplanInfo.addShareWallRegionInfo(a.wallRegion, e._id, o)
        }
}))
}
}, {

key: "calcNonOverlapParam",
value: function() {

    var e = this._overlapParameters.slice(0);
    e.sort((function(e, t) {

        return s.HSCore.Util.Math.nearlyEquals(e[0], t[0]) ? e[1] < t[1] ? -1 : 1 : e[0] < t[0] ? -1 : 1
    }));
for (var t = [], n = 0, a = 1, o = 0; o < e.length; o++) e[o][0] > n  &&  (a = e[o][0], s.HSCore.Util.Math.nearlyEquals(n, a)  ||  t.push([n, a])), n = e[o][1];
return s.HSCore.Util.Math.nearlyEquals(n, 1)  ||  t.push([n, 1]), t
}
}, {

key: "getLeftParams",
value: function() {

    if (this._leftParams) return this._leftParams;
    if (this._isArc) return [];
    var e = this.calcNonOverlapParam();
    return 0   == =  e.length  ||  0   == =  (e = this.mergeLeftParamsAndRegionParams(e)).length ? [] : (this._leftParams = e, e)
}
}, {

key: "getPointAt",
value: function(e) {

    var t = this;
    if (0   == =  e  ||  1   == =  e) {

        var n = new l.Polygon(new l.Loop(this._wall.path)).toPaths().flat();
        if (0   == =  e) {

            var a = this.getNearPoints(n, this._oriFrom);
            if (a.length > 0) {

                var i = a.map((function(e) {

                    return s.HSCore.Util.Math.getLerpNumber(t._oriFrom, t._oriTo, e)
                })),
            r = Math.max.apply(Math, (0, o.default)(i));
            return s.HSCore.Util.Math.getLerpPoint(this._oriFrom, this._oriTo, r)
        }
} else if (1   == =  e) {

var c = this.getNearPoints(n, this._oriTo);
if (c.length > 0) {

    var d = c.map((function(e) {

        return s.HSCore.Util.Math.getLerpNumber(t._oriFrom, t._oriTo, e)
    })),
u = Math.min.apply(Math, (0, o.default)(d));
return s.HSCore.Util.Math.getLerpPoint(this._oriFrom, this._oriTo, u)
}
}
}
return s.HSCore.Util.Math.getLerpPoint(this._from, this._to, e)
}
}, {

key: "getNearPoints",
value: function(e, t) {

    for (var n = [], a = 0; a < e.length; a++)
    if (t.equals(e[a])) {

        n = 0   == =  a ? [e[e.length - 1], e[a + 1]] : a   == =  e.length - 1 ? [e[a - 1], e[0]] : [e[a - 1], e[a + 1]];
        break
    }
return n
}
}, {

key: "getNonOverlappedData",
value: function() {

    var e = this,
    t = this.getLeftParams(),
    n = this._wall.width,
    a = this._from.clone().subtract(this._to),
    o = new l.Vector2(1, 0).angleTo(a);
    return t.map((function(t) {

        var a = e.getPointAt(t[0]),
        i = e.getPointAt(t[1]),
        r = s.HSCore.Util.Math.Vec2.distance(a, i),
        c = s.HSCore.Util.Math.Vec2.lerp(a, i, .5),
        d = t[0],
        u = t[1],
        p = 0;
        return Object.values(e._wall.openings).forEach((function(t) {

            var n = e.calcModifyOpeningLength(a, i, t.id);
            p  +=  n * t.ZSize
        })), Array.from(e._wall.parametricOpenings.values()).forEach((function(t) {

        var n = e.calcModifyOpeningLength(a, i, t.id);
        p  +=  n * t.ZSize
    })), {

    center: new l.Vector2(c.x, c.y),
    width: r,
    height: n,
    rotation: o,
    left: d,
    right: u,
    openingArea: p
}
}))
}
}, {

key: "calcModifyOpeningLength",
value: function(e, t, n) {

    var a, o = u(this._floorplanInfo.getOpeningPathById(n));
    try {

        for (o.s(); !(a = o.n()).done;) {

            var i = a.value;
            if (s.HSCore.Util.Math.isParallel(e, t, i.from, i.to, .001)) {

                var r = s.HSCore.Util.Math.getLerpNumber(e, t, i.from),
                c = s.HSCore.Util.Math.getLerpNumber(e, t, i.to),
                d = Math.min(r, c),
                p = Math.max(r, c),
                g = Math.max(d, 0),
                f = Math.min(p, 1);
                if (l.MathUtil.isNearlySmaller(g, f)) {

                    var h = s.HSCore.Util.Math.getLerpPoint(e, t, g),
                    m = s.HSCore.Util.Math.getLerpPoint(e, t, f);
                    return s.HSCore.Util.Math.Vec2.distance(h, m)
                }
        }
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
return 0
}
}, {

key: "mergeLeftParamsAndRegionParams",
value: function(e) {

    var t = [],
    n = this.wallRegionParamsUion(e);
    if (0   == =  n.length) return [];
    for (var a = 0, o = 0;;) {

        if (e[a][0]  <=  n[o][0]  &&  n[o][0] < e[a][1]  ||  n[o][0]  <=  e[a][0]  &&  e[a][0] < n[o][1]) {

            var i = Math.max(n[o][0], e[a][0]),
            r = Math.min(n[o][1], e[a][1]);
            t.push([i, r])
        }
    if (e[a][1] < n[o][1]) {

        if (++a  >=  e.length) break
    } else if (++o  >=  n.length) break
}
for (var l = t.length - 1; l  >=  0; l--) s.HSCore.Util.Math.nearlyEquals(t[l][0], t[l][1])  &&  t.splice(l, 1);
return t
}
}, {

key: "wallRegionParamsUion",
value: function(e) {

    var t = this,
    n = this._layer.roomBuilder.getWallInfo(this._id).regions.map((function(e) {

        return t.getRegionParams(e)
    }));
n.sort((function(e, t) {

    return e.params[0] < t.params[0] ? -1 : 1
}));
for (var a = n.length - 1; a  >=  0; a--) {

    if (this.isShareRegion(n[a].wallRegion)) this.calcUnionPart(e, n[a].params)   == =  d.WallRegionDiffType.all  &&  (this._floorplanInfo.isWallRegionBelong(n[a].wallRegion, this._id)  ||  n.splice(a, 1))
}
for (var o = n.map((function(e) {

    return e.params
})), i = o.length - 1; i  >=  1; i--) s.HSCore.Util.Math.nearlyEquals(o[i][0], o[i - 1][1])  &&  (o[i - 1][1] = o[i][1], o.splice(i, 1));
return o
}
}, {

key: "calcUnionPart",
value: function(e, t) {

    for (var n = 0; n < e.length; n++) {

        if ((e[n][0] < t[0]  ||  s.HSCore.Util.Math.nearlyEquals(e[n][0], t[0]))  &&  (e[n][1] > t[1]  ||  s.HSCore.Util.Math.nearlyEquals(e[n][1], t[1]))) return d.WallRegionDiffType.all;
        if ((e[n][0] < t[0]  ||  s.HSCore.Util.Math.nearlyEquals(e[n][0], t[0]))  &&  e[n][1] < t[1]  &&  e[n][1] > t[0]) return d.WallRegionDiffType.part;
        if (e[n][0] > t[0]  &&  e[n][0] < t[1]  &&  (e[n][1] > t[1]  ||  s.HSCore.Util.Math.nearlyEquals(e[n][1], t[1]))) return d.WallRegionDiffType.part
    }
return d.WallRegionDiffType.none
}
}, {

key: "getRegionParams",
value: function(e) {

    var t = this,
    n = 100,
    a = -100;
    return new l.Polygon(new l.Loop(e.path.outer)).toPaths().flat().forEach((function(e) {

        var o = s.HSCore.Util.Math.getLerpNumber(t._from, t._to, e);
        o < n  &&  (n = o), a < o  &&  (a = o)
    })), {

    params: [n, a],
    wallRegion: e
}
}
}, {

key: "isShareRegion",
value: function(e) {

    return e.linkWallIds.length > 1
}
}, {

key: "isSegmentModified",
value: function(e) {

    if (this._isArc) return !1;
    var t = this.getOverlapParameters();
    if (0   == =  t.length) return !0;
    if (1   == =  t.length  &&  s.HSCore.Util.Math.nearlyEquals(t[0][0], 0)  &&  s.HSCore.Util.Math.nearlyEquals(t[0][1], 1)) return !1;
    var n = new s.HSCore.Util.Math.Vec2(e.x, e.y),
    a = s.HSCore.Util.Math.getLerpNumber(this._from, this._to, n);
    return !t.some((function(e) {

        return a > e[0]  &&  a < e[1]
    }))
}
}, {

key: "getOverlapParameters",
value: function() {

    return this._overlapParameters
}
}])
}()
}
