/**
 * Module: PaveRubbleAlgorithm
 * Original ID: 653308
 * Exports: RubbleSizeTypeEnum, PaveRubbleAlgorithm
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RubbleSizeTypeEnum = t.PaveRubbleAlgorithm = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(857121),
l = a(815362),
c = t.RubbleSizeTypeEnum = function(e) {

    return e[e.box = 0] = "box",
    e[e.outerPath = 1] = "outerPath",
    e
}({
});
t.PaveRubbleAlgorithm = function() {

    function e(t, a, n) {

        (0, r.default)(this, e),
        this._rubbles = void 0,
        this._originalPath = void 0,
        this._originalArea = void 0,
        this._originalPartial = void 0,
        this._brickArea = void 0,
        this._brickPath = void 0,
        this._brickPartial = void 0,
        this._jointInfo = void 0,
        this._originalPath = a,
        this._originalArea = n  ||  i.MathService.ins.getArea(a),
        this._rubbles = t,
        this._rubbles.sort((function(e, t) {

            return t.area - e.area
        })),
    this._jointInfo = new Map
}
return (0, o.default)(e, [{

        key: "_getPartialAttr",
        value: function(e) {

            for (var t = this, a = [], n = e.map((function(e) {

                return t._getCurveAttr(e)
            })), r = 0, o = e.length - 1; r < e.length; o = r++) {

            var i = e[o].getEndTangent().multiply(-1),
            l = e[r].getStartTangent(),
            c = l.angleTo(i),
            s = {

                pre: {

                    edge: n[o],
                    dir: i
                },
            next: {

                edge: n[r],
                dir: l
            },
        angle: c,
        index: r,
        pos: e[r].getStartPt()
    };
a.push(s)
}
for (var u = 0, d = e.length; u < d; u++) {

    var p = a[u],
    f = 0   == =  u ? e.length - 1 : u - 1,
    m = u   == =  d - 1 ? 0 : u + 1;
    p.pre.vertex = a[f], p.next.vertex = a[m]
}
return a.sort((function(e, t) {

    return e.angle - t.angle
})), a
}
}, {

key: "_getCurveAttr",
value: function(e) {

    return {

        type: e.getType(),
        len: e.getLength(),
        radius: e.isArc2d() ? e.getRadius() : void 0
    }
}
}, {

key: "resetBrickInfo",
value: function() {

    this._brickPath = [this._originalPath], this._brickPartial = [this._originalPartial], this._brickArea = this._originalArea
}
}, {

key: "_calculateBrickInfo",
value: function(e, t) {

    var a = this;
    this._brickPath = e, this._brickPartial = this._brickPath.map((function(e) {

        return a._getPartialAttr(e)
    })), this._brickArea = t
}
}, {

key: "_ClipRubble",
value: function(e) {

    if (l.MathUtil.isNearlyBigger(e.rubble.area, this._brickArea)) return !1;
    if (e.keepUv) {

        if (this._clipKeepUv(e)) return !0
    } else {

    if (this._traverseClip(e, this._clipSameAngleVertex.bind(this))) return !0;
    if (e.rubbleVertexes.sort((function(e, t) {

        return t.next.edge.len - e.next.edge.len
    })), this._traverseClip(e, this._clipNearEdge.bind(this))) return !0;
e.rubbleVertexes.sort((function(e, t) {

    return t.angle - e.angle
}))
}
return !1
}
}, {

key: "_traverseClip",
value: function(e, t) {

    for (var a = e.rubbleVertexes, n = 0; n < a.length; n++)
    for (var r = 0; r < this._brickPartial.length; r++)
    if (e.clipBrick = this._brickPartial[r], t(e, n)) return !0;
    return !1
}
}, {

key: "_clipKeepUv",
value: function(e) {

    var t = e.rubble,
    a = e.collector,
    n = t.path;
    return !(i.MiscManager.ins.PTInstance().different([n], this._brickPath).length > 0)  &&  (this._ClipBrick(n, t.area, a), !0)
}
}, {

key: "_clipSameAngleVertex",
value: function(e, t) {

    var a = e.rubbleVertexes,
    n = e.rubble,
    r = e.clipBrick,
    o = e.collector,
    i = a[t],
    c = r.filter((function(e) {

        return l.MathUtil.isNearlyEqual(e.angle, i.angle)
    }));
if (!c.length) return !1;
for (var s = 0; s < c.length; s++) {

    var u = c[s];
    if (this._isSimilarEdge(i.next.edge, u.next.edge)  &&  !l.MathUtil.isNearlyBigger(i.next.edge.len, u.next.edge.len)  &&  (this._isSimilarEdge(i.pre.edge, u.pre.edge)  &&  !l.MathUtil.isNearlyBigger(i.pre.edge.len, u.pre.edge.len)  &&  this._clipOnVector(i, u, n, o))) return !0
}
return !1
}
}, {

key: "_clipNearEdge",
value: function(e, t) {

    var a = this,
    n = e.rubbleVertexes,
    r = e.rubble,
    o = e.clipBrick,
    i = e.collector,
    c = n[t],
    s = function(e) {

        return !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1] ? e.next : e.pre
    },
u = function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0],
    t = s(c, e),
    n = o.filter((function(n) {

        var r = s(n, e);
        return a._isSimilarEdge(r.edge, t.edge)  &&  l.MathUtil.isNearlyBiggerOrEqual(r.edge.len, t.edge.len)
    }));
n.sort((function(t, a) {

    return s(t, e).edge.len - s(a, e).edge.len
}));
for (var u = 0; u < n.length; u++) {

    var d = n[u],
    p = s(d, e);
    if (!l.MathUtil.isNearlyBigger(c.angle, d.angle)  &&  ((!l.MathUtil.isNearlyEqual(t.edge.len, p.edge.len)  ||  !l.MathUtil.isNearlyBigger(t.vertex.angle, p.vertex.angle))  &&  a._clipOnVector(c, d, r, i, e))) return !0
}
return !1
};
return u()  ||  u(!1)
}
}, {

key: "_clipOnVector",
value: function(e, t, a, n) {

    var r = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
    o = t.pos.subtracted(e.pos),
    c = r ? e.next.dir.angleTo(t.next.dir) : e.pre.dir.angleTo(t.pre.dir),
    s = l.Matrix3.makeTranslate(o);
    s.applyRotate(t.pos, c);
    var u = a.path.outer.map((function(e) {

        return e.transformed(s)
    }));
return !(i.MiscManager.ins.PTInstance().different([u], this._brickPath).length > 0)  &&  (this._ClipBrick(u, a.area, n), !0)
}
}, {

key: "_ClipBrick",
value: function(e, t, a) {

    var n = i.MiscManager.ins.PTInstance().different(this._brickPath, [e]);
    n.length > 0 ? this._calculateBrickInfo(n.map((function(e) {

        return e[0]
    })), this._brickArea  -=  t) : this._calculateBrickInfo([], 0), null  ==  a  ||  a.push(e)
}
}, {

key: "_allocatingByPercent",
value: function(e) {

    var t = this;
    if (e.length)
    if (e.length > 1) {

        var a = e.reduce((function(e, t) {

            return e + t.area
        }), 0);
    e.forEach((function(e) {

        var n = (t._jointInfo.get(e.uid)  ||  0) + e.area / a;
        t._jointInfo.set(e.uid, n)
    }))
} else {

var n = e[0],
r = (this._jointInfo.get(n.uid)  ||  0) + 1;
this._jointInfo.set(n.uid, r)
}
}
}, {

key: "jointRubbleTiles",
value: function(e) {

    var t = this;
    this._originalPartial = this._getPartialAttr(this._originalPath);
    var a = this._rubbles.map((function(e) {

        return t._getPartialAttr(e.path.outer)
    }));
this.resetBrickInfo();
var n, r = this._rubbles.length - 1,
o = this._rubbles[r].area,
i = 0,
c = 0,
s = function() {

    ! function() {

        for (var n = [], c = 0; c < t._rubbles.length; c++) {

            if (t._rubbles[c]) {

                var s = {

                    rubbleVertexes: a[c],
                    rubble: t._rubbles[c],
                    keepUv: e
                };
            if (t._ClipRubble(s)  &&  (n.push(t._rubbles[c]), t._rubbles[c] = void 0, t._brickArea < o  &&  c  ! ==   r)) {

                t.resetBrickInfo(), i++;
                break
            }
    }
c  ! ==   r  ||  l.MathUtil.isNearlyEqual(t._brickArea, t._originalArea)  ||  (t.resetBrickInfo(), i++)
}
n.length ? t._allocatingByPercent(n) : t._rubbles.forEach((function(e, a) {

    e  &&  (i++, t._allocatingByPercent([e]), t._rubbles[a] = void 0)
}))
}(), ++c > t._rubbles.length  ||  t._rubbles.find((function(e) {

return e
}))  &&  s()
};
return s(), this._jointInfo.forEach((function(e) {

    i  -=  e
})), l.MathUtil.isNearlyEqual(i, 0)  ||  (n = !0), {

countInfo: this._jointInfo,
error: n
}
}
}, {

key: "jointRectRubbleTiles",
value: function() {

    var e = this._rubbles,
    t = this._originalPath,
    a = t.reduce((function(e, t) {

        return e.union(t.getBoundingBox()), e
    }), new l.Box2).getSize(),
n = this._originalArea  ||  HSPaveSDK.MathService.ins.getArea(t),
r = 0,
o = 0;
e.forEach((function(e) {

    var t = e.path.outer.reduce((function(e, t) {

        return e.union(t.getBoundingBox()), e
    }), new l.Box2);
e.size = t.getSize(), o  +=  e.area
})), e.sort((function(e, t) {

return t.area - e.area
}));
for (var i, c = e.length, s = 0; s < c; s++)
if (e[s]) {

    for (var u = e[s].area, d = e[s].size, p = [e[s]], f = s + 1; f < c; f++)
    if (e[f]  &&  !(u + e[f].area > n)) {

        var m = e[f].size,
        g = d.x + m.x > a.x,
        h = d.y + m.y > a.y,
        y = d.x + m.y > a.x,
        v = d.y + m.x > a.y;
        g  &&  h  &&  y  &&  v  ||  (g ? h ? y ? v  ||  (d.x = d.x > m.y ? d.x : m.y, d.y  +=  m.x) : (d.x  +=  m.y, d.y = d.y > m.x ? d.y : m.x) : (d.x = d.x > m.x ? d.x : m.x, d.y  +=  m.y) : (d.x  +=  m.x, d.y = d.y > m.y ? d.y : m.y), u  +=  e[f].area, p.push(e[f]), e[f] = void 0)
    }
e[s] = void 0, this._allocatingByPercent(p), r++
}
var b = Math.ceil(o / n);
return r = (r = r < b ? b : r) > e.length ? e.length : r, e.length, this._jointInfo.forEach((function(e) {

    r  -=  e
})), l.MathUtil.isNearlyEqual(r, 0)  ||  (i = !0), {

countInfo: this._jointInfo,
error: i
}
}
}, {

key: "_isSimilarEdge",
value: function(e, t) {

    return e.type   == =  t.type  &&  e.radius   == =  t.radius
}
}], [{

key: "calculateRubbleCount",
value: function(t, a, n, r) {

    var o = t.seam.width / 2,
    i = t.unitsInfos.find((function(e) {

        return e.unitId   == =  a
    })),
l = {

    outer: i.outer
},
s = 0   == =  t.seam.width ? [l] : HSPaveSDK.ClipperService.ins.offset([l], -o);
return r  &&  r.outlineType  ! ==   c.box ? new e(n, s[0].outer, i.area).jointRubbleTiles(r.keepUv) : new e(n, s[0].outer, i.area).jointRectRubbleTiles()
}
}, {

key: "canUseBoxCalculate",
value: function(e) {

    for (var t = [i.PatternTypeSeekId.AlignRect, i.PatternTypeSeekId.RotMixPaint, i.PatternTypeSeekId.RotTile, i.PatternTypeSeekId.Shape369, i.PatternTypeSeekId.Shape37, i.PatternTypeSeekId.Shape28], a = 0; a < e.length; a++) {

        var n, r = e[a].patternInfo,
        o = (null   == =  (n = r.pavingOption)  ||  void 0   == =  n ? void 0 : n.rotation)  ||  0;
        if (!l.MathUtil.isNearlyEqual(o, 0)) return !1;
        if (!t.includes(r.seekId)) return !1
    }
return !0
}
}])
}()
}
