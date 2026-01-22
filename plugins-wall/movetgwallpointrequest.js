/**
 * Module: MoveTGWallPointRequest
 * Original ID: 981504
 * Exports: MoveTGWallPointRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveTGWallPointRequest = void 0;
var o = i(n(420799)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function m(e, t, n, i) {

    var a = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
var A = p.HSCore.Model.JointPointType;
t.MoveTGWallPointRequest = function(e) {

    function t(e, n, i) {

        var a;
        switch ((0, r.default)(this, t), (a = h(this, t))._wall = e, a._pointType = n, a._dragPoint = i, a._moveBeginPos = void 0, a._beginWallInfo = new Map, a._rotateCenter = void 0, a._wallAttachItemPosition = new Map, a._beforeData = new Map, a._allWallBeforeData = void 0, a._changedWalls = new Set, a._openingUpdater = new Map, n) {

            case p.HSCore.Model.JointPointType.from:
            a._moveBeginPos = a._wall.positionCurve.getStartPt().clone(),
            a._rotateCenter = a._wall.positionCurve.getEndPt().clone();
            break;
            case p.HSCore.Model.JointPointType.to:
            a._moveBeginPos = a._wall.positionCurve.getEndPt().clone(),
            a._rotateCenter = a._wall.positionCurve.getStartPt().clone();
            break;
            default:
            a._moveBeginPos = a._wall.positionCurve.getMidPt().clone(),
            a._rotateCenter = a._wall.positionCurve.getMidPt().clone()
        }
    a._allWallBeforeData = p.HSCore.Util.TgWall.getWallBeforeData(Object.values(a._wall.getUniqueParent().walls)),
    p.HSCore.Util.TgWall.getJointLinkWalls(a._wall).forEach((function(e) {

        return a._changedWalls.add(e)
    }));
for (var l = p.HSCore.Util.TgWall.getWallConnectedWalls(a._wall), s = 0, c = [a._wall].concat((0, o.default)(l)); s < c.length; s++) {

    var u = c[s];
    a._beginWallInfo.set(u.id, {

        curve: u.curve.clone(),
        jointCurve: u.jointCurve.clone()
    })
}
a._wall.forEachFace((function(e) {

    e.getMaster().id   == =  a._wall.id  &&  e.forEachContent((function(e) {

        e instanceof p.HSCore.Model.CustomizedFeatureModel  ||  e instanceof p.HSCore.Model.NCustomizedSketchModel  ||  a._wallAttachItemPosition.set(e, new g.Vector2(e.x, e.y))
    }))
})),
a._convertDIYJoints();
var d = p.HSCore.Util.Layer.getEntityLayer(e);
return p.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(d),
a
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            if ("gizmo.mousemove"  ! ==   e) return m(t, "onReceive", this, 3)([e, n]);
            var i = new g.Vector2(n.offset);
            return this._move(i), !0
        }
}, {

key: "_move",
value: function(e) {

    var t = this,
    n = this._wall.dump();
    this._pointType   == =  p.HSCore.Model.JointPointType.from  ||  this._pointType   == =  p.HSCore.Model.JointPointType.to ? (this._moveWallEndPoint(e), this._moveWallAttachmentItem(e)) : this._moveArcWallMiddlePoint(e), this._convertJoint(),
    function(e, t) {

        var n, i = v(HSApp.App.getApp().floorplan.wallJointManager.getWallJoints(e));
        try {

            for (i.s(); !(n = i.n()).done;) {

                var a = n.value,
                o = a.getWallPointType(e),
                r = a.getLinkWallInfo(e);
                if (r) {

                    var l = r.wall,
                    s = r.type;
                    if (a.type & p.HSCore.Model.JointType.Tangent  &&  s  ! ==   A.between) {

                        var c = o   == =  A.from ? new g.Line2d(e.from, e.to).rotate(g.CONST.PI_2, e.from) : new g.Line2d(e.to, e.from).rotate(g.CONST.PI_2, e.to);
                        p.HSCore.Util.TgWall.updateTangentWalls(l, s, c)
                    } else if (o  &&  o   == =  A.between  &&  s  ! ==   A.between) {

                    var u = t.get(l.id),
                    d = u.curve,
                    h = u.jointCurve,
                    f = p.HSCore.Util.TgWall.getPositionCurveByCurve(l, d),
                    m = a.point;
                    if (m) {

                        var y = p.HSCore.Util.Joint.isFromPointType(s) ? m.subtracted(h.getStartPt()) : m.subtracted(h.getEndPt());
                        switch (s) {

                            case A.from:
                            l.updateFromPoint(f.getStartPt().add(y));
                            break;
                            case A.to:
                            l.updateToPoint(f.getEndPt().add(y))
                        }
                }
        }
}
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
}(this._wall, this._beginWallInfo), p.HSCore.Util.TgWall.processWallsJoints([this._wall]), p.HSCore.Util.TgWall.getJointLinkWalls(this._wall).forEach((function(e) {

return t._changedWalls.add(e)
})), this._updateOpenings(), 0   == =  this._wall.curve.getLength()  &&  HSApp.App.getApp().errorLogger.push("wall length is zero!", {

errorStack: new Error("wall length is zero!"),
description: "墙体修改后长度为零",
errorInfo: {

    info: "wall length is zero!",
    path: {

        file: "/homestyler-tools-web/web/plugin/walledit/request/movetgwallpointrequest.ts",
        functionName: "_move()",
        functionParams: {

            originWall: n,
            newWall: this._wall.dump(),
            changedWalls: (0, o.default)(this._changedWalls).map((function(e) {

                return e.dump()
            })),
        offset: e
    }
}
}
}, {
})
}
}, {

key: "_updateOpenings",
value: function() {

    var e = this;
    this._changedWalls.forEach((function(t) {

        return t.forEachContent((function(n) {

            (n instanceof p.HSCore.Model.Opening  ||  n instanceof p.HSCore.Model.ParametricOpening  &&  1   == =  n.relatedWalls.length)  &&  (e._openingUpdater.has(n.id)  ||  e._openingUpdater.set(n.id, p.HSCore.Util.Opening.getWallChangeUpdater(n, {

                wallCurve: e._allWallBeforeData.get(t.id).curve,
                openingPos: new g.Vector2(n)
            }, t)))
    }))
})), this._openingUpdater.forEach((function(e) {

return e.update()
}))
}
}, {

key: "_moveWallAttachmentItem",
value: function(e) {

    var t = this;
    this._wallAttachItemPosition.forEach((function(n, i) {

        var a, o = t._wall,
        r = i,
        l = t._moveBeginPos;
        if (o  &&  r  &&  l) {

            r.rotation = p.HSCore.Util.Math.getNearestParallelAngle(r.rotation, o.rotation), t._beforeData.get(r.id)  ||  t._beforeData.set(r.id, {

                point: l
            });
        var s = null   == =  (a = t._beforeData.get(r.id))  ||  void 0   == =  a ? void 0 : a.point,
        c = p.HSCore.Util.Math.getLerpNumber(t._rotateCenter, s, n),
        u = e.multiplied(c);
        r.x = n.x + u.x, r.y = n.y + u.y
    }
}))
}
}, {

key: "_moveArcWallMiddlePoint",
value: function(e) {

    var t = e.dot(this._wall.sagittaDirection),
    n = this._wall.sagittaDirection.multiplied(t),
    i = this._moveBeginPos.added(n);
    this._wall.updateMidPoint(i)
}
}, {

key: "onCommit",
value: function() {

    var e = this,
    n = p.HSCore.Util.Layer.getEntityLayer(this._wall);
    if (!n) return [];
    var i = new Set([this._wall]);
    this._pointType  ! ==   p.HSCore.Model.JointPointType.between  &&  (p.HSCore.Util.TgWall.unlinkWallJoints([this._wall]).forEach((function(e) {

        return i.add(e)
    })), this._convertTShapeToLShape(), p.HSCore.Util.TgWall.createWallJoints(this._wall, Object.values(n.walls)));
p.HSCore.Util.TgWall.processWallsJoints(Array.from(i)), p.HSCore.Util.TgWall.getJointLinkWalls(this._wall).forEach((function(t) {

    return e._changedWalls.add(t)
})), this._updateOpenings(), p.HSCore.Util.TgWall.updateLayerByWalls(Object.values(n.walls), n, {

preHoleBuild: function() {

    e._getPOpenings().forEach((function(e) {

        return e.updateOpeningPos()
    }))
}
}), p.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), m(t, "onCommit", this, 3)([]);
var a = HSApp.App.getApp().floorplan.wallJointManager.getWallJoints(this._wall).map((function(e) {

    return e.walls
})).flat();
return (0, o.default)(new Set(a))
}
}, {

key: "onUndo",
value: function() {

    m(t, "onUndo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof p.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return p.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "onRedo",
value: function() {

    m(t, "onRedo", this, 3)([]);
    var e = this._wall.getUniqueParent();
    e instanceof p.HSCore.Model.Layer  &&  Object.values(e.openings).filter((function(e) {

        return p.HSCore.Util.Content.isSlabOpening(e)
    })).forEach((function(e) {

    return e.dirtyGeometry()
}))
}
}, {

key: "_convertJoint",
value: function() {

    this._convertTangentJoint()
}
}, {

key: "_convertTShapeToLShape",
value: function() {

    var e = this,
    t = HSApp.App.getApp().floorplan.wallJointManager.getWallJoints(this._wall).find((function(t) {

        return t.getWallPointType(e._wall)   == =  p.HSCore.Model.JointPointType.between
    }));
if (t) {

    var n = t.getLinkWallInfo(this._wall);
    n  &&  n.type  ! ==   p.HSCore.Model.JointPointType.between  &&  this._pointType  ! ==   p.HSCore.Model.JointPointType.between  &&  p.HSCore.Util.Joint.convertTShapeToLShape(n.wall, n.type, this._pointType, !0)
}
}
}, {

key: "_convertTangentJoint",
value: function() {

    if (this._pointType  ! ==   p.HSCore.Model.JointPointType.between) {

        var e = this._pointType   == =  p.HSCore.Model.JointPointType.from ? p.HSCore.Model.JointPointType.to : p.HSCore.Model.JointPointType.from;
        p.HSCore.Util.Joint.convertTangentShapeToLShape(this._wall, e), p.HSCore.Util.Joint.convertLShapeToTangentShape(this._wall, e)
    }
}
}, {

key: "_getPOpenings",
value: function() {

    var e = new Set;
    return this._changedWalls.forEach((function(t) {

        t.forEachContent((function(t) {

            t instanceof p.HSCore.Model.ParametricOpening  &&  e.add(t)
        }))
})), e
}
}, {

key: "_moveWallEndPoint",
value: function(e) {

    if (this._pointType  ! ==   p.HSCore.Model.JointPointType.between) {

        var t = this._pointType   == =  p.HSCore.Model.JointPointType.from,
        n = this._moveBeginPos.added(e);
        t ? this._wall.updateFromPoint(n) : this._wall.updateToPoint(n)
    }
}
}, {

key: "_disconnectWallJoints",
value: function() {

    if (this._pointType  ! ==   p.HSCore.Model.JointPointType.between  &&  this._dragPoint) {

        var e = HSApp.App.getApp().floorplan.wallJointManager,
        t = e.getWallEndJoints(this._wall, this._pointType),
        n = p.HSCore.Util.TgWall.getPointConnectedWalls(this._wall, this._pointType);
        n.push(this._wall), t.forEach((function(e) {

            return e.destroy()
        }));
    var i = n.map((function(t) {

        return e.getWallLink(t)
    })),
a = n.map((function(t) {

    return e.getWallJoints(t)
})).flat();
p.HSCore.Util.TgWall.buildJoint((0, o.default)(new Set(a)), i)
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

    return "通过墙体连接点移动墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "onActivate",
value: function() {

    this._disconnectWallJoints(), this._convertDIYJoints()
}
}, {

key: "_convertDIYJoints",
value: function() {

    var e, t = v(HSApp.App.getApp().floorplan.wallJointManager.getWallJoints(this._wall));
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            n.type   == =  p.HSCore.Model.JointType.DIYJoint  &&  (n.type = p.HSCore.Model.JointType.XMiter)
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
