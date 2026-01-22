/**
 * Module: MoveTgWallRequest
 * Original ID: 109090
 * Exports: MoveTgWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveTgWallRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(815362),
g = n(522201);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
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
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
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
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function y(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var A = function(e, t, n) {

    var i = p.MathAlg.CalculateIntersect.curve2ds(d.HSCore.Util.TgWall.extendCurve(t), d.HSCore.Util.TgWall.extendCurve(e)),
    a = n   == =  d.HSCore.Model.JointPointType.from ? t.getStartPt() : t.getEndPt();
    return i.sort((function(e, t) {

        return e.point.distanceTo(a) - t.point.distanceTo(a)
    })),
i[0]  &&  i[0].point
};
t.MoveTgWallRequest = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = m(this, t))._wall = void 0,
        n._beginWallInfo = new Map,
        n._fromPointConstraint = void 0,
        n._toPointConstraint = void 0,
        n._oldConstraintFrom = void 0,
        n._oldConstraintTo = void 0,
        n._miniWallLen = void 0,
        n._wallAttachItemPosition = new Map,
        n._basePointsOffset = {

            from: p.Vector2.O(),
            to: p.Vector2.O(),
            middle: p.Vector2.O()
        },
    n._allWallBeforeData = void 0,
    n._changedWalls = new Set,
    n._changedJointWalls = new Set,
    n._openingUpdater = new Map,
    n._wall = e,
    n._miniWallLen = .05,
    n._allWallBeforeData = d.HSCore.Util.TgWall.getWallBeforeData(Object.values(n._wall.getUniqueParent().walls)),
    d.HSCore.Util.TgWall.getJointLinkWalls(n._wall).forEach((function(e) {

        return n._changedWalls.add(e)
    })),
n._wall.forEachFace((function(e) {

    e.getMaster().id   == =  n._wall.id  &&  e.forEachContent((function(e) {

        e instanceof d.HSCore.Model.CustomizedFeatureModel  ||  e instanceof d.HSCore.Model.NCustomizedSketchModel  ||  n._wallAttachItemPosition.set(e, new p.Vector2(e.x, e.y))
    }))
}));
var i,
a = h(d.HSCore.Util.TgWall.getJointLinkWalls(n._wall));
try {

    for (a.s(); !(i = a.n()).done;) {

        var r = i.value;
        n._beginWallInfo.set(r.id, {

            curve: r.curve.clone(),
            jointCurve: r.jointCurve.clone()
        })
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
n._beginWallInfo.get(n._wall.id)  ||  n._beginWallInfo.set(n._wall.id, {

    curve: n._wall.curve.clone(),
    jointCurve: e.jointCurve.clone()
});
var l = d.HSCore.Util.Layer.getEntityLayer(n._wall);
return d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(l),
n
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "isChangedWallsValid",
        value: function() {

            return (0, a.default)(this._changedWalls).every((function(e) {

                return !d.HSCore.Util.Math.isZero(e.curve.getLength())  &&  e.crossPath.every((function(e) {

                    return !d.HSCore.Util.Math.isZero(e.getLength())
                }))
        }))
}
}, {

key: "onReceive",
value: function(e, n) {

    var i = this;
    return "move"  ! ==   e ? y(t, "onReceive", this, 3)([e, n]) : (this.move(n.offset), d.HSCore.Util.TgWall.getJointLinkWalls(this._wall).forEach((function(e) {

        return i._changedWalls.add(e)
    })), this._updateOpenings(), !0)
}
}, {

key: "_updateOpenings",
value: function() {

    var e = this;
    this._changedWalls.forEach((function(t) {

        return t.forEachContent((function(n) {

            (n instanceof d.HSCore.Model.Opening  ||  n instanceof d.HSCore.Model.ParametricOpening  &&  1   == =  n.relatedWalls.length)  &&  (e._openingUpdater.has(n.id)  ||  e._openingUpdater.set(n.id, d.HSCore.Util.Opening.getWallChangeUpdater(n, {

                wallCurve: e._allWallBeforeData.get(t.id).curve,
                openingPos: new p.Vector2(n)
            }, t)))
    }))
})), this._openingUpdater.forEach((function(e) {

return e.update()
}))
}
}, {

key: "_getPOpenings",
value: function() {

    var e = new Set;
    return this._changedWalls.forEach((function(t) {

        t.forEachContent((function(t) {

            t instanceof d.HSCore.Model.ParametricOpening  &&  e.add(t)
        }))
})), e
}
}, {

key: "_useFreeMove",
value: function() {

    return !this._fromPointConstraint  &&  !this._toPointConstraint
}
}, {

key: "move",
value: function(e) {

    var t = this._beginWallInfo.get(this._wall.id).curve,
    n = t.getStartPt(),
    i = t.getEndPt(),
    a = t.getMidPt(),
    o = {

        from: p.Vector2.O(),
        to: p.Vector2.O(),
        middle: p.Vector2.O()
    },
r = t.clone().translate(e);
if (this._wall.isArcWall()) {

    if (this._useFreeMove()) this._wall.curve = r;
    else {

        var l = new p.Vector2(e).dot(this._wall.sagittaDirection),
        s = this._wall.sagittaDirection.multiplied(l),
        c = a.added(s);
        this._wall.updateMidPoint(c), o.from = p.Vector2.O(), o.to = p.Vector2.O(), o.middle = s
    }
this.postMove(o)
} else {

if (this._useFreeMove()) this._wall.curve = r;
else {

    var u = this._fromPointConstraint  ||  new p.Line2d(this._wall.from, this._wall.to).rotate(p.CONST.PI_2, this._wall.from),
    g = this._toPointConstraint  ||  new p.Line2d(this._wall.to, this._wall.from).rotate(p.CONST.PI_2, this._wall.to),
    h = A(u, r, d.HSCore.Model.JointPointType.from),
    f = A(g, r, d.HSCore.Model.JointPointType.to);
    if (!h  ||  !f) return;
    if (h.distanceTo(f) < this._miniWallLen) return;
    if (t.getDirection().dot(r.getDirection()) < 0) return;
    var m = h.subtracted(this._oldConstraintFrom),
    v = f.subtracted(this._oldConstraintTo);
    this._wall.curve = new p.Line2d(n.add(m), i.added(v)), o.from = m, o.to = v, o.middle = p.Vector2.O()
}
this.postMove(o)
}
}
}, {

key: "_convertJoint",
value: function() {

    for (var e = d.HSCore.Doc.getDocManager().activeDocument.wallJointManager, t = 0, n = [d.HSCore.Model.JointPointType.from, d.HSCore.Model.JointPointType.to]; t < n.length; t++) {

        var i = n[t],
        a = e.getWallEndJoint(this._wall, i);
        if (a) {

            var o = a.getLinkWallInfo(this._wall).type,
            r = d.HSCore.Util.Joint.convertJointShape(this._wall, i);
            r  &&  o   == =  d.HSCore.Model.JointPointType.between  &&  this._resetBasePointsOffset(r.convertedJoint, i)
        }
}
}
}, {

key: "postMove",
value: function(e) {

    this._convertJoint(), e.from.add(this._basePointsOffset.from), e.to.add(this._basePointsOffset.to), e.middle.add(this._basePointsOffset.middle), d.HSCore.Util.TgWall.updateLinkWalls(this._wall, e, this._beginWallInfo), d.HSCore.Util.TgWall.processWallsJoints([this._wall]);
    var t = this._beginWallInfo.get(this._wall.id).curve,
    n = this._wall.curve.getMidPt().subtracted(t.getMidPt());
    this._wallAttachItemPosition.forEach((function(e, t) {

        t.x = e.x + n.x, t.y = e.y + n.y
    }))
}
}, {

key: "onCommit",
value: function() {

    var e = this,
    n = d.HSCore.Util.TgWall.getJointLinkWalls(this._wall),
    i = d.HSCore.Util.TgWall.unlinkWallJoints(n),
    o = d.HSCore.Util.Layer.getEntityLayer(this._wall);
    d.HSCore.Util.TgWall.createWallJoints(this._wall, Object.values(o.walls)), d.HSCore.Util.TgWall.processWallsJoints((0, a.default)(new Set([].concat((0, a.default)(i), (0, a.default)(this._changedJointWalls), [this._wall])))), d.HSCore.Util.TgWall.getJointLinkWalls(this._wall).forEach((function(t) {

        return e._changedWalls.add(t)
    })), this._updateOpenings(), d.HSCore.Util.TgWall.updateLayerByWalls(Object.values(o.walls), o, {

    preHoleBuild: function() {

        e._getPOpenings().forEach((function(e) {

            return e.updateOpeningPos()
        }))
}
}), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), y(t, "onCommit", this, 3)([]);
var r = HSApp.App.getApp().floorplan.wallJointManager.getWallJoints(this._wall).map((function(e) {

    return e.walls
})).flat();
return (0, a.default)(new Set(r))
}
}, {

key: "onUndo",
value: function() {

    y(t, "onUndo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof d.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return d.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "onRedo",
value: function() {

    y(t, "onRedo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof d.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return d.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "_computeConstraints",
value: function() {

    var e = this,
    t = (0, g.getConstraintLine)(this._wall, d.HSCore.Model.JointPointType.from),
    n = (0, g.getConstraintLine)(this._wall, d.HSCore.Model.JointPointType.to);
    if (this._wall.curve instanceof p.Line2d) {

        var i = this._wall.curve.getDirection(),
        o = d.HSCore.Doc.getDocManager().activeDocument.wallJointManager,
        r = Math.PI / 32,
        l = [t, n].reduce((function(t, n, l) {

            var s = 0   == =  l;
            if (n instanceof p.Line2d) {

                var c = Math.abs(p.CONST.PI - n.getDirection().angleTo(i));
                if (c < r  ||  c > p.CONST.PI - r) {

                    var u = s ? o.getWallFromJoints(e._wall) : o.getWallToJoints(e._wall);
                    t.push.apply(t, (0, a.default)(u))
                }
        }
    return t
}), []);
l.length  &&  (l.forEach((function(t) {

    t  &&  t.walls.forEach((function(n) {

        o.removeJointFromWall(n, t), e._changedJointWalls.add(n)
    }))
})), t = (0, g.getConstraintLine)(this._wall, d.HSCore.Model.JointPointType.from), n = (0, g.getConstraintLine)(this._wall, d.HSCore.Model.JointPointType.to))
}
this._fromPointConstraint = t, this._toPointConstraint = n, this._oldConstraintFrom = this._fromPointConstraint  &&  A(this._fromPointConstraint, this._wall.curve, d.HSCore.Model.JointPointType.from)  ||  this._wall.curve.getStartPt(), this._oldConstraintTo = this._toPointConstraint  &&  A(this._toPointConstraint, this._wall.curve, d.HSCore.Model.JointPointType.to)  ||  this._wall.curve.getEndPt()
}
}, {

key: "_resetBasePointsOffset",
value: function(e, t) {

    var n = this._beginWallInfo.get(this._wall.id).curve,
    i = e.getLinkWallInfo(this._wall),
    a = i.wall,
    o = i.type,
    r = this._beginWallInfo.get(a.id).curve,
    l = d.HSCore.Util.Joint.isFromPointType(o),
    s = d.HSCore.Util.Joint.isFromPointType(t),
    c = {

        wall: a,
        curve: r,
        width: a.width,
        leftCurve: a.leftCurve.reversed(),
        rightCurve: a.rightCurve
    },
u = {

    wall: this._wall,
    curve: n,
    width: this._wall.width,
    leftCurve: this._wall.leftCurve.reversed(),
    rightCurve: this._wall.rightCurve
},
p = d.HSCore.Model.DDBuilder.genJointInfo(c, u, l, s).offset;
if (p) switch (t) {

    case d.HSCore.Model.JointPointType.from:
    this._basePointsOffset.from = p;
    break;
    case d.HSCore.Model.JointPointType.to:
    this._basePointsOffset.to = p;
    break;
    case d.HSCore.Model.JointPointType.between:
    this._basePointsOffset.middle = p
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "移动墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "onActivate",
value: function() {

    this._convertDIYTypeToXTypeJoints(), this._computeConstraints()
}
}, {

key: "_convertDIYTypeToXTypeJoints",
value: function() {

    var e = this,
    t = d.HSCore.Util.Joint.convertDIYTypeToXTypeJoints([this._wall]);
    0  ! ==   t.length  &&  (t.forEach((function(t) {

        return t.removeWall(e._wall)
    })), d.HSCore.Util.TgWall.processWallsJoints([this._wall], t))
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
