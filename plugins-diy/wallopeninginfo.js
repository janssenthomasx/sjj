/**
 * Module: WallOpeningInfo
 * Original ID: 228077
 * Exports: WallOpeningInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallOpeningInfo = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(815362),
s = n(635589),
c = n(2632);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.WallOpeningInfo = function() {

    return (0, r.default)((function e(t, n) {

        (0, i.default)(this, e), this._floorplanInfo = void 0, this._content = void 0, this._openings = void 0, this._originOpenings = void 0, this._outline = void 0, this._isArc = !1, this._floorplanInfo = n, this._content = t, this._openings = [], this._originOpenings = [], this._outline = this.createOutline(t), this.init()
    }), [{

        key: "init",
        value: function() {

            this.initArcInfo(), this.initOpeningData()
        }
}, {

key: "initOpeningData",
value: function() {

    var e = this,
    t = [],
    n = !1,
    a = this._content.getHost();
    if (a  &&  a instanceof s.HSCore.Model.Wall) {

        var o = this._floorplanInfo.getWallInfoById(a.id);
        if (o  &&  o.isArc) {

            var i = this._outline[0].midTo(this._outline[3]),
            r = this._outline[1].midTo(this._outline[2]);
            t.push({

                from: i,
                to: r,
                width: this._content.YSize
            }), n = !0
    }
}
if (n  ||  (this._content instanceof s.HSCore.Model.Opening ? t = this.createOpeningCenterLine() : this._content instanceof s.HSCore.Model.ParametricOpening  &&  (t = this.createParametricCenterLine(this._content))), t) {

    var c = new l.Vector2(0, this.getZFrom(this._content)),
    d = new l.Vector2(0, this.getZTo(this._content)),
    u = this._content.z,
    p = this._content.ZSize;
    t.forEach((function(t) {

        e._originOpenings.push({

            from: t.from,
            to: t.to,
            zFrom: c,
            zTo: d,
            z: u,
            ZSize: p,
            width: t.width
        })
})), this.openings = this.originOpenings.slice(0)
}
}
}, {

key: "getZFrom",
value: function(e) {

    return e instanceof s.HSCore.Model.ParametricOpening ? e.getHoleZ() : e.z
}
}, {

key: "getZTo",
value: function(e) {

    return e instanceof s.HSCore.Model.ParametricOpening ? e.getHoleZ() + e.ZSize : e.z + e.ZSize
}
}, {

key: "createParametricCenterLine",
value: function(e) {

    var t = this,
    n = [],
    a = e.relatedWalls.slice(),
    o = "",
    i = [];
    if (a.length > 1) {

        var r = this.getWallPath(a[0].id),
        d = this.getWallPath(a[1].id);
        if (r  &&  d) {

            var u = s.HSCore.Util.TgWall.PTInstance().intersect([r], [d]);
            if (u.length > 0) {

                var p = this.allPointsOnPolygon(u[0][0], r),
                g = this.allPointsOnPolygon(u[0][0], d);
                if (p  ! ==   g)
                if (p) {

                    if (!g) {

                        o = a[0].id;
                        var f = s.HSCore.Util.TgWall.PTInstance().different([r], [d]);
                        i = new l.Polygon(new l.Loop(f[0][0])).toPaths().flat()
                    }
            } else {

            o = a[1].id;
            var h = s.HSCore.Util.TgWall.PTInstance().different([d], [r]);
            i = new l.Polygon(new l.Loop(h[0][0])).toPaths().flat()
        }
    else {

        o = a[0].id;
        var m = s.HSCore.Util.TgWall.PTInstance().different([r], [d]);
        i = new l.Polygon(new l.Loop(m[0][0])).toPaths().flat()
    }
}
}
}
return a.forEach((function(a) {

    var r = t._floorplanInfo.getWallInfoById(a.id),
    s = e.get2DViewData();
    if (r  &&  s  &&  s.innerPath  &&  s.innerPath.length > 0) {

        var d = s.innerPath[0].slice();
        if (d  &&  d.length > 0) {

            var u = c.DiffToolUtil.calcLocalToParentMatrix2d(e);
            d = d.map((function(e) {

                return new l.Vector2(e.x, e.y).transform(u)
            }));
        var p = r.from.clone(),
        g = r.to.clone();
        if (a.id   == =  o) {

            var f = c.DiffToolUtil.calcParametricOpeningFromTo(p, g, i);
            p = f[0], g = f[1]
        }
    var h = c.DiffToolUtil.calcParametricOpeningFromTo(p, g, d);
    h.length > 0  &&  n.push({

        from: h[0],
        to: h[1],
        width: c.DiffToolUtil.getWallWidth(a)
    })
}
}
})), n
}
}, {

key: "allPointsOnPolygon",
value: function(e, t) {

    var n, a = new l.Polygon(new l.Loop(e)).toPaths().flat(),
    o = new l.Polygon(new l.Loop(t)),
    i = !0,
    r = d(a);
    try {

        for (r.s(); !(n = r.n()).done;) {

            var s = n.value;
            if (l.MathAlg.PositionJudge.ptToPolygon(s, o)   == =  l.MathAlg.PtLoopPositonType.IN) {

                i = !1;
                break
            }
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return i
}
}, {

key: "getWallPath",
value: function(e) {

    var t = this._floorplanInfo.getWallInfoById(e);
    if (t) return t.wall.path.slice()
}
}, {

key: "createOpeningCenterLine",
value: function() {

    var e = [],
    t = this._content.getHost();
    if (t  &&  t instanceof s.HSCore.Model.Wall) {

        var n = this._floorplanInfo.getWallInfoById(t.id);
        if (n) {

            var a = c.DiffToolUtil.calcParametricOpeningFromTo(n.from, n.to, this._outline);
            if (a.length < 1) {

                var o = this._outline[0].midTo(this._outline[3]),
                i = this._outline[1].midTo(this._outline[2]);
                return e.push({

                    from: o,
                    to: i,
                    width: c.DiffToolUtil.getContentParentWallWidth(this._content)
                }), e
        }
    for (var r = [], d = n.to.subtract(n.from), u = this._outline.length, p = 0; p < u; p++) {

        var g = this._outline[p % u],
        f = this._outline[(p + 1) % u],
        h = f.subtracted(g);
        d.isPerpendicular(h)  &&  r.push(g.interpolated(f, .5))
    }
if (2   == =  r.length) {

    var m = new l.Line2d(r[0], r[1]),
    y = m.getParamAt(a[0]);
    a[0] = m.getPtAt(y);
    var _ = m.getParamAt(a[1]);
    a[1] = m.getPtAt(_)
}
e.push({

    from: a[0],
    to: a[1],
    width: c.DiffToolUtil.getContentParentWallWidth(this._content)
})
}
}
return e
}
}, {

key: "initArcInfo",
value: function() {

    var e = this._content.getHost();
    if (e  &&  e instanceof s.HSCore.Model.Wall) {

        var t = this._floorplanInfo.getWallInfoById(e.id);
        t  &&  (this._isArc = t.isArc)
    }
}
}, {

key: "getId",
value: function() {

    return this._content.id
}
}, {

key: "isArc",
get: function() {

    return this._isArc
}
}, {

key: "content",
get: function() {

    return this._content
}
}, {

key: "openings",
get: function() {

    return this._openings
},
set: function(e) {

    this._openings = e
}
}, {

key: "originOpenings",
get: function() {

    return this._originOpenings
}
}, {

key: "propertyEquals",
value: function(e) {

    return c.DiffToolUtil.propertyEqual(this.content, e)
}
}, {

key: "createOutline",
value: function(e) {

    if (e instanceof s.HSCore.Model.ParametricOpening) {

        var t = e.bound.toBox();
        return [new l.Vector2(t.left, t.top), new l.Vector2(t.right, t.top), new l.Vector2(t.right, t.bottom), new l.Vector2(t.left, t.bottom)]
    }
if (e instanceof s.HSCore.Model.Opening) {

    var n = c.DiffToolUtil.getContentBound(e, !s.HSCore.Util.Content.isWallNiche(e));
    return c.DiffToolUtil.computeOutline(n.center, n.width, n.height, -n.rotation / 180 * Math.PI)
}
return []
}
}, {

key: "addOverlapInfo",
value: function(e) {

    var t = this,
    n = [];
    this.openings.forEach((function(a) {

        var i = [],
        r = !1;
        e.originOpenings.forEach((function(n) {

            if (!t.isArc  &&  !e.isArc  &&  t.isOverlapped(a, n)) {

                var l = c.DiffToolUtil.getOverlappedParameters(a.from, a.to, n.from, n.to),
                s = c.DiffToolUtil.getOverlappedParameters(a.zFrom, a.zTo, n.zFrom, n.zTo);
                i.push.apply(i, (0, o.default)(t.splitOpening(a, l, s))), r = !0
            }
    })), r ? n.push.apply(n, i) : n.push(a)
})), this.openings = n
}
}, {

key: "isOverlapped",
value: function(e, t) {

    return !(!e  ||  !t)  &&  (s.HSCore.Util.Math.isSegmentsOverlapped(e.from, e.to, t.from, t.to)  &&  s.HSCore.Util.Math.isSegmentsOverlapped(e.zFrom, e.zTo, t.zFrom, t.zTo))
}
}, {

key: "createSplitData",
value: function(e, t, n, a, o, i, r, s) {

    return {

        from: new l.Vector2(e.x, e.y),
        to: new l.Vector2(t.x, t.y),
        zFrom: new l.Vector2(n.x, n.y),
        zTo: new l.Vector2(a.x, a.y),
        z: o,
        ZSize: i,
        width: r,
        direction: s
    }
}
}, {

key: "splitOpening",
value: function(e, t, n) {

    var a = [],
    o = s.HSCore.Util.Math.getLerpPoint(e.from, e.to, t[0]),
    i = s.HSCore.Util.Math.getLerpPoint(e.from, e.to, t[1]),
    r = s.HSCore.Util.Math.getLerpPoint(e.zFrom, e.zTo, n[0]),
    l = s.HSCore.Util.Math.getLerpPoint(e.zFrom, e.zTo, n[1]),
    c = this.getOpeningDiffDirection(t, n);
    return s.HSCore.Util.Math.nearlyEquals(t[0], 0)  ||  a.push(this.createSplitData(e.from, o, e.zFrom, e.zTo, e.z, e.ZSize, e.width, c)), s.HSCore.Util.Math.nearlyEquals(t[1], 1)  ||  a.push(this.createSplitData(i, e.to, e.zFrom, e.zTo, e.z, e.ZSize, e.width, c)), s.HSCore.Util.Math.nearlyEquals(t[0], t[1])  ||  (s.HSCore.Util.Math.nearlyEquals(n[0], 0)  ||  a.push(this.createSplitData(o, i, e.zFrom, r, e.zFrom.y, r.y - e.zFrom.y, e.width, c)), s.HSCore.Util.Math.nearlyEquals(n[1], 1)  ||  a.push(this.createSplitData(o, i, l, e.zTo, l.y, e.zTo.y - l.y, e.width, c))), a
}
}, {

key: "getOpeningDiffDirection",
value: function(e, t) {

    var n = "",
    a = !s.HSCore.Util.Math.nearlyEquals(e[0], 0)  ||  !s.HSCore.Util.Math.nearlyEquals(e[1], 1),
    o = !(s.HSCore.Util.Math.nearlyEquals(e[0], e[1])  ||  s.HSCore.Util.Math.nearlyEquals(t[0], 0)  &&  s.HSCore.Util.Math.nearlyEquals(t[1], 1));
    return o  &&  !a ? n = "v" : !o  &&  a ? n = "h" : o  &&  a  &&  (n = "vh"), n
}
}, {

key: "computeOutline",
value: function() {

    this.openings.forEach((function(e) {

        var t = e.from,
        n = e.to,
        a = t.clone().subtract(n),
        o = new l.Vector2(1, 0).angleTo(a),
        i = t.interpolated(n, .5),
        r = a.getLength(),
        s = e.width;
        e.outline = c.DiffToolUtil.computeOutline(i, r, s, o)
    }))
}
}])
}()
}
