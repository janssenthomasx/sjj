/**
 * Module: SwitchArcWallRequest
 * Original ID: 346753
 * Exports: SwitchArcWallRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SwitchArcWallRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589),
d = n(815362);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function m(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.SwitchArcWallRequest = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = p(this, t))._wall = e,
        o._toArc = n,
        o._wallAttachItemPosition = new Map,
        o._allWallBeforeData = void 0,
        o._changedWalls = new Set,
        o._openingUpdater = new Map,
        o.getContentOffsetOutLineLoop = function(e) {

            var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
            n = e.outline;
            return d.MathAlg.PolygonOffset.execute(new d.Polygon(n), t).offsetPolygon
        },
    o._allWallBeforeData = u.HSCore.Util.TgWall.getWallBeforeData(Object.values(o._wall.getUniqueParent().walls)),
    u.HSCore.Util.TgWall.getJointLinkWalls(o._wall).forEach((function(e) {

        return o._changedWalls.add(e)
    })),
o._wall.forEachFace((function(e) {

    e.forEachContent((function(e) {

        e instanceof u.HSCore.Model.CustomizedFeatureModel  ||  e instanceof u.HSCore.Model.NCustomizedSketchModel  ||  o._wallAttachItemPosition.set(e, new d.Vector2(e.x, e.y))
    }))
})),
o
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = u.HSCore.Util.TgWall.getWallCurve(this._wall.fromPoint, this._wall.toPoint, this._toArc);
            if (n) {

                var o = this._wall.getUniqueParent();
                u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(o), u.HSCore.Util.Joint.convertDIYTypeToXTypeJoints([this._wall]);
                var a = this._wall.curve;
                return this._wall.curve = u.HSCore.Util.TgWall.getCurveByPositionCurve(this._wall, n), (this._wall.isArcWall()  &&  !this._wall.midPoint  ||  !this._wall.isArcWall()  &&  this._wall.midPoint)  &&  console.error("Middle point is wrong!"), u.HSCore.Util.Joint.covertJointsForArcSwitch(this._wall), u.HSCore.Util.TgWall.processWallsJoints([this._wall]), u.HSCore.Util.TgWall.getJointLinkWalls(this._wall).forEach((function(t) {

                    return e._changedWalls.add(t)
                })), this.updateContentsPosition(a, this._wall.curve), this._updateOpenings(), u.HSCore.Util.TgWall.updateLayer(this._wall.getUniqueParent(), {

                preHoleBuild: function() {

                    e._getPOpenings().forEach((function(e) {

                        return e.updateOpeningPos()
                    }))
            }
    }), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), m(t, "onCommit", this, 3)([]), [this._wall]
}
}
}, {

key: "onUndo",
value: function() {

    m(t, "onUndo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof u.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return u.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "onRedo",
value: function() {

    m(t, "onRedo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof u.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return u.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "_getPOpenings",
value: function() {

    var e = new Set;
    return this._changedWalls.forEach((function(t) {

        t.forEachContent((function(t) {

            t instanceof u.HSCore.Model.ParametricOpening  &&  e.add(t)
        }))
})), e
}
}, {

key: "_updateOpenings",
value: function() {

    var e = this;
    this._changedWalls.forEach((function(t) {

        return t.forEachContent((function(n) {

            (n instanceof u.HSCore.Model.Opening  ||  n instanceof u.HSCore.Model.ParametricOpening  &&  1   == =  n.relatedWalls.length)  &&  (e._openingUpdater.has(n.id)  ||  e._openingUpdater.set(n.id, u.HSCore.Util.Opening.getWallChangeUpdater(n, {

                wallCurve: e._allWallBeforeData.get(t.id).curve,
                openingPos: new d.Vector2(n)
            }, t)))
    }))
})), this._openingUpdater.forEach((function(e) {

return e.update()
}))
}
}, {

key: "getSagitta",
value: function(e, t, n) {

    var o, a = 0;
    if ((n.bound  &&  this.getContentOffsetOutLineLoop(n)).getAllCurves().some((function(e) {

        return !!new d.Vector2(e.getStartPt(), e.getEndPt()).isParallel(t)  &&  (o = e, !0)
    })), o) {

    var i = .5 * o.getLength(),
    r = e.getA() - this._wall.width / 2;
    a = r - Math.sqrt(r * r - i * i)
}
return a
}
}, {

key: "updateContentsPosition",
value: function(e, t) {

    var n = this,
    o = e.getRange().getLength(),
    a = e.getStartParam(),
    i = t.getRange().getLength(),
    r = t.getStartParam();
    this._wallAttachItemPosition.forEach((function(l, s) {

        var c = e.getParamAt(l),
        p = e.getPtAt(c),
        g = i * ((c - a) / o) + r,
        m = t.getPtAt(g),
        h = t.getTangentAt(g),
        f = u.HSCore.Util.Math.getAngleHorizontaleCCW(new u.HSCore.Util.Math.Vec2(0, 0), h);
        s.rotation = -f;
        var v = 0;
        t.isArc2d() ? v = n.getSagitta(t, h, s) : e.isArc2d()  &&  (v = -n.getSagitta(e, h, s));
        var y = l.distanceTo(p) + v,
        b = d.MathAlg.CalculateDistance.pointToCurve2dSigned(l, e) > 0 ? -Math.PI / 2 : Math.PI / 2,
        _ = h.rotated(d.Vector2.O(), b).normalized(),
        S = m.added(_.multiply(y));
        s.x = S.x, s.y = S.y
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "转直墙或者弧形墙操作"
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "switchArcWall",
            name: "转为弧墙"
        }
}
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
