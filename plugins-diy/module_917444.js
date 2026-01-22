/**
 * Module: module_917444
 * Original ID: 917444
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = d(this, t))._cornerWindow = e,
        l._parametersInitial = l._cornerWindow.parameters,
        l._xInitial = l._cornerWindow.x,
        l._yInitial = l._cornerWindow.y,
        l._requestType = HSFPConstants.RequestType.EditCornerWindow,
        l._parameters = n,
        l._targetSize = a,
        l._gizmoParam = i,
        l
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            if (this._targetSize) this._commitRequest(), this.mgr.complete(this);
            else {

                var e = this.context.transManager;
                this._session = e.startSession({

                    undoRedo: !1
                })
        }
}
}, {

key: "_commitRequest",
value: function(e) {

    var t = this.context.transManager,
    n = t.createRequest(this._requestType, [this._cornerWindow, this._parameters, this._gizmoParam, e]);
    t.commit(n, !0)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onCleanup",
value: function() {

    this._session  &&  this._session.abort()
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = !0;
    switch (e) {

        case "dragmove":
        if (this._gizmoParam) {

            var u = this._getTargetSizeAndOffset(n.offset);
            this._commitRequest(u)
        }
    break;
    case "dragend":
    this._session.commit(), this._session = void 0, this.mgr.complete(this);
    break;
    case "sliderdragmove":
    this._parameters = n ? n.parameters : this._parameters, this._commitRequest();
    break;
    case "sliderdragend":
    this._parameters = n ? n.parameters : this._parameters, this._commitRequest(), this._session.commit(), this._session = void 0, this.mgr.complete(this);
    break;
    default:
    d = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(i, e)
    } : c)([e, n])
}
return d
}
}, {

key: "_getTargetSizeAndOffset",
value: function(e) {

    var t = {

        x: 0,
        y: 0
    },
n = {

    x: e[0],
    y: e[1]
},
a = this._gizmoParam.Dir,
o = 0;
if (o = GeLib.MathUtils.largerOrEqual(Math.abs(a.x), Math.abs(a.y)) ? GeLib.MathUtils.largerOrEqual(a.x, 0) ? -n.x : n.x : GeLib.MathUtils.largerOrEqual(a.y, 0) ? n.y : -n.y, this._cornerWindow.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  this._cornerWindow.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)) {

    var i = this._cornerWindow.partsInfo.boundings.innerBound,
    r = new HSCore.Util.Math.Vec2(i[1].x - i[0].x, i[1].y - i[0].y);
    switch (r.normalize(), this._gizmoParam.EditFlag) {

        case HSCore.Model.CornerWindowParamsEnum.sideB:
        this._parameters.sideA = this._parametersInitial.sideA - o, this._parameters.sideC = this._parameters.sideA;
        break;
        case HSCore.Model.CornerWindowParamsEnum.sideA:
        this._parameters.sideB = this._parametersInitial.sideB + o, t.x = this._xInitial - o / 2 * r.x, t.y = this._yInitial - o / 2 * r.y, t = this._getMaxMoveOffsetLeftOrRight(!0, t);
        break;
        case HSCore.Model.CornerWindowParamsEnum.sideC:
        this._parameters.sideB = this._parametersInitial.sideB + o, t.x = this._xInitial + o / 2 * r.x, t.y = this._yInitial + o / 2 * r.y, t = this._getMaxMoveOffsetLeftOrRight(!1, t)
    }
} else switch (this._gizmoParam.EditFlag) {

case HSCore.Model.CornerWindowParamsEnum.sideA:
this._parameters.sideA = this._parametersInitial.sideA + o;
break;
case HSCore.Model.CornerWindowParamsEnum.sideB:
this._parameters.sideB = this._parametersInitial.sideB + o;
var l = HSApp.Util.Opening.getSecondHostWallForCornerWindow(this._cornerWindow);
if (l) {

    var s = HSCore.Util.Geometry.getWallDimension(l),
    c = this._cornerWindow.getWindowHoles()[0],
    d = this._getMaxMoveLength(c, s);
    this._parameters.sideB > d  &&  (this._parameters.sideB = d)
}
break;
case HSCore.Model.CornerWindowParamsEnum.sideC:
this._parameters.sideC = this._parametersInitial.sideC - o;
var u = this._cornerWindow.getHost();
if (u) {

    var p = HSCore.Util.Geometry.getWallDimension(u),
    g = this._cornerWindow.getWindowHoles()[1],
    f = this._getMaxMoveLength(g, p);
    this._parameters.sideC > f  &&  (this._parameters.sideC = f)
}
break;
case HSCore.Model.CornerWindowParamsEnum.sideD:
this._parameters.sideD = this._parametersInitial.sideD - o
}
return t
}
}, {

key: "_getMaxMoveLength",
value: function(e, t) {

    var n = HSApp.Util.Opening.getClosestAdjacentPointOnWall(e, HSApp.App.DimensionTypeEnum.inner, t.walls);
    if (!n) return Number.MAX_VALUE;
    var a = n.start,
    o = n.end;
    return HSCore.Util.Math.Vec2.fromCoordinate(a).subtract(o).magnitude()
}
}, {

key: "_getMaxMoveOffsetLeftOrRight",
value: function(e, t) {

    var n = HSApp.Util.Opening.getClosestAdjacentPointOnWall(this._cornerWindow, HSApp.App.DimensionTypeEnum.inner);
    if (!n) return t;
    var a = n.start,
    o = n.end,
    i = HSCore.Util.Math.Vec2.fromCoordinate(a).subtract(o);
    if (i.normalize(), e) {

        var r = i.clone().scale(-this._parameters.sideB / 2),
        l = HSCore.Util.Math.Vec2.fromCoordinate(t).add(r).subtract(o);
        if (HSCore.Util.Math.Vec2.dot(l, i) < 0) {

            var s = new HSCore.Util.Math.Vec2(this._xInitial, this._yInitial);
            s.add(i.scale(this._parametersInitial.sideB / 2)), this._parameters.sideB = HSCore.Util.Math.Vec2.distance(s, o), t = HSCore.Util.Math.Vec2.lerp(s, o, .5)
        }
} else {

var c = i.clone().scale(this._parameters.sideB / 2),
d = HSCore.Util.Math.Vec2.fromCoordinate(t).add(c).subtract(a);
if (HSCore.Util.Math.Vec2.dot(d, i) > 0) {

    var u = new HSCore.Util.Math.Vec2(this._xInitial, this._yInitial);
    u.subtract(i.scale(this._parametersInitial.sideB / 2)), this._parameters.sideB = HSCore.Util.Math.Vec2.distance(u, a), t = HSCore.Util.Math.Vec2.lerp(u, a, .5)
}
}
return t
}
}, {

key: "getDescription",
value: function() {

    var e = Object.keys(this._parameters);
    return "编辑窗户的" + (e.length  >=  6 ? "恢复默认" : e.join(", "))
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
