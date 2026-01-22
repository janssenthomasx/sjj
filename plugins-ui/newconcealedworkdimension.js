/**
 * Module: NewConcealedworkDimension
 * Original ID: 39353
 * Exports: NewConcealedworkDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NewConcealedworkDimension = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(815362),
p = n(223720),
h = n(635589),
f = n(933004);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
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
var a,
r = !0,
s = !1;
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

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}

function b(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.NewConcealedworkDimension = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = v(this, t, [e, n, i]))._defaultTol = .001,
        o._dirStartPts = [],
        o.type = "hsw.view.svg.gizmo.CWContentDimension",
        o.isValidContent = function(e) {

            var t = o.context.auxOptions;
            return !(e.isFlagOn(h.HSCore.Model.EntityFlagEnum.removed)  ||  e.isFlagOn(h.HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  !t.canCreateEntity(e)  ||  e.contentType.isTypeOf(p.ContentTypeEnum.CeilingLight))  &&  0  !=  Object.values(e.parents).length
        },
    o.getNearestIntersectInfo = function(e, t) {

        var n,
        i,
        a,
        r = e.getRightNormal(),
        s = o._dirStartPts.find((function(e) {

            return e.dir.equals(r)
        })).startPt,
    l = new d.Line2d(s, r, [0, 1e6]),
    c = 1 / 0;
    if (t.forEach((function(e) {

        var t = e.entity,
        o = e.curve,
        r = l.isParallelTo(o),
        u = o.clone();
        if (u.setRangeInfinit(), !r) {

            var p = d.MathAlg.CalculateIntersect.curve2ds(u, l);
            if (p[0]) {

                var h = p[0].point,
                f = s.distanceTo(h);
                f < c  &&  (c = f, n = h, i = o, a = t)
            }
    }
})), a instanceof h.HSCore.Model.Content  &&  h.HSCore.Util.Content.isCWUniqueContent(a)  &&  n) {

var u = h.HSCore.Util.Room.getRoomContentIn(o.entity);
if (u) {

    var p = a,
    f = o._getSnapedRoomCurveIn2D(o.entity, u),
    g = o._getSnapedRoomCurveIn2D(p, u);
    if (f  &&  g  &&  f.equals(g))
    if (0   == =  o._getAlginType(o.entity)) {

        var m = p.outline;
        n = o._getCenterOfSegment(m[2], m[3])
    }
}
}
var v = {

    startPoint: s,
    endPoint: n
},
y = o.calculateHelperData(i, n, a);
return {

    linearDimensionData: v,
    helperLinearData: y.helperLinearData,
    helperBoxData: y.helperBoxData
}
},
o.entity.bound.isValid(),
o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "computeChildGizmoInfo",
        value: function() {

            h.HSCore.Util.Room.getRoomContentIn(this.entity)  &&  (this._computeDirAndStartPt(), b(t, "computeChildGizmoInfo", this, 3)([]))
        }
}, {

key: "_onSettingChanged",
value: function(e) {

    "concealedWorkDimensionType"   == =  e.data.fieldName ? (this._computeDirAndStartPt(), this.update()) : b(t, "_onSettingChanged", this, 3)([e])
}
}, {

key: "checkCandidateContent",
value: function(e) {

    if (e   == =  this.entity) return !1;
    if (!this.isValidContent(e)) return !1;
    e.bound;
    return !h.HSCore.Util.Collision.outlineIntersect(e.outline, this.entity.outline)
}
}, {

key: "_findCandidateContents",
value: function(e) {

    var n = this,
    i = b(t, "_findCandidateContents", this, 3)([e]),
    o = new Set;
    return e.forEachStructureFace((function(e) {

        e.getLinkStructure().filter((function(e) {

            return e instanceof h.HSCore.Model.Wall
        })).forEach((function(e) {

        e.forEachContent((function(e) {

            n.checkCandidateContent(e)  &&  (e.bound.isValid(), o.add(e))
        }))
}))
})), i.concat(Array.from(o))
}
}, {

key: "computeOverLapDimensionInfo",
value: function(e, t) {

    var n = this.getDimensionInfoByLine(e, this.contentCurvesInfo),
    i = n.linearDimensionData,
    o = n.helperLinearData,
    a = n.helperBoxData,
    r = i.startPoint;
    if (i.endPoint) return {

        linearDimensionData: i,
        helperLinearData: o,
        helperBoxData: a
    };
var s = e.getRightNormal(),
l = new d.Line2d(r, s, [0, 1e6]),
c = l.getAllFootParams(t)[0],
u = l.getPtAt(c);
return {

    linearDimensionData: {

        startPoint: r,
        endPoint: u
    },
helperLinearData: {

    start: t,
    end: u
}
}
}
}, {

key: "getCandidateCurvesInfoByLine",
value: function(e, t) {

    for (var n = this, i = [], o = e.getStartPt(), a = e.getEndPt(), r = e.getRightNormal(), s = new d.Line2d(o, r, [0, 1e6]), l = new d.Line2d(a, r, [0, 1e6]), c = new d.Loop([o, a, s.getEndPt(), l.getEndPt()]).getAllCurves(), u = function() {

        var e = t[p],
        o = e.curve;
        c.some((function(e) {

            return d.MathAlg.PositionJudge.curveToCurve(o, e, n._defaultTol)  ! ==   d.MathAlg.CurveCuvePositonType.NOT_INTERSECT
        }))  &&  i.push(e)
}, p = 0; p < t.length; p++) u();
return i
}
}, {

key: "_computeDirAndStartPt",
value: function() {

    this._dirStartPts.length = 0;
    var e = this.entity.outline,
    t = new d.Vector2(e[2]),
    n = new d.Vector2(e[3]).subtract(t).normalize(),
    i = n.reversed().normalize(),
    o = n.vecRotated(Math.PI / 2).normalize(),
    a = o.reversed().normalize(),
    r = {

        left: n,
        right: i,
        top: o,
        bottom: a
    },
s = this._getCWContentStartPoint(this.entity);
this._dirStartPts.push({

    dir: r.left,
    startPt: s.left
}), this._dirStartPts.push({

dir: r.right,
startPt: s.right
}), this._dirStartPts.push({

dir: r.top,
startPt: s.top
}), this._dirStartPts.push({

dir: r.bottom,
startPt: s.bottom
})
}
}, {

key: "_getAlginType",
value: function(e) {

    var t = [h.HSCatalog.ContentTypeEnum.ColdHotWater, h.HSCatalog.ContentTypeEnum.ColdWater, h.HSCatalog.ContentTypeEnum.HotWater, h.HSCatalog.ContentTypeEnum.ColdWaterValve];
    return e.contentType.isTypeOf(t) ? 0 : adskUser.customizedSetting.concealedWorkDimensionType
}
}, {

key: "_getCWContentStartPoint",
value: function(e) {

    e.bound.isValid();
    var t, n, i, o, a = e.outline,
    r = e.contentType.isTypeOf(h.HSCatalog.ContentTypeEnum.SocketGroundSocket),
    s = new d.Vector2(e.x, e.y);
    t = n = i = o = s;
    var l = this._getAlginType(e);
    return 0   == =  l ? n = i = o = t = r ? s : new d.Vector2((a[2].x + a[3].x) / 2, (a[2].y + a[3].y) / 2) : 1   == =  l  &&  (r ? (t = this._getCenterOfSegment(a[3], a[0]), n = this._getCenterOfSegment(a[1], a[2]), i = this._getCenterOfSegment(a[2], a[3]), o = this._getCenterOfSegment(a[0], a[1])) : (t = new d.Vector2(a[3]), n = new d.Vector2(a[2]), o = i = new d.Vector2((a[2].x + a[3].x) / 2, (a[2].y + a[3].y) / 2))), {

        left: t,
        right: n,
        top: i,
        bottom: o
    }
}
}, {

key: "_getCenterOfSegment",
value: function(e, t) {

    return new d.Vector2((e.x + t.x) / 2, (e.y + t.y) / 2)
}
}, {

key: "_getSnapedRoomCurveIn2D",
value: function(e, t) {

    var n = this,
    i = t.roomInfos.length > 0  &&  t.roomInfos[0];
    if (i) {

        var a = i.path;
        if (a) {

            var r = a.outer,
            s = a.holes;
            if (0  ! ==   r.length) {

                var l, c, u = [r].concat((0, o.default)(s)),
                p = e.outline,
                h = new d.Line2d(p[2], p[3]),
                f = g(u);
                try {

                    for (f.s(); !(c = f.n()).done;) {

                        if (l = c.value.find((function(e) {

                            var t = d.MathAlg.PositionJudge.curveCurveOverlap(h, e, n._defaultTol);
                            return t   == =  d.MathAlg.CurveCuvePositonType.OVERLAP  ||  t   == =  d.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
                        }))) break
                }
        } catch (e) {

        f.e(e)
    } finally {

    f.f()
}
return l
}
}
}
}
}])
}(f.NewFurnitureDimension)
}
