/**
 * Module: MoveSlabProfileEdgeRequest
 * Original ID: 988810
 * Exports: MoveSlabProfileEdgeRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveSlabProfileEdgeRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(81274);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.MoveSlabProfileEdgeRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = p(this, t)).entity = void 0,
        i.layer = void 0,
        i.dataFrom = void 0,
        i.dataTo = void 0,
        i._fromPointConstraintInfo = void 0,
        i._toPointConstraintInfo = void 0,
        i._miniWallLen = void 0,
        i.entity = e,
        i.layer = n,
        i._miniWallLen = .05,
        i.dataFrom = {

            x: i.entity.from.x,
            y: i.entity.from.y
        },
    i.dataTo = {

        x: i.entity.to.x,
        y: i.entity.to.y
    },
i._computeConstraintDirection(),
i
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            return "move"   == =  e ? (this.move(n.offset.x, n.offset.y), !0) : h(t, "onReceive", this, 3)([e, n])
        }
}, {

key: "onActivate",
value: function() {

    this._tryInsertNewEdges()
}
}, {

key: "_tryInsertNewEdges",
value: function() {

    this._fromPointConstraintInfo.isNeedInsertNewEdge  &&  this._insertEdgeAtPoint(this.entity.from), this._toPointConstraintInfo.isNeedInsertNewEdge  &&  this._insertEdgeAtPoint(this.entity.to)
}
}, {

key: "_insertEdgeAtPoint",
value: function(e) {

    if (this.entity) {

        var t = c.HSCore.Util.Math.isSamePoint(this.entity.from, e, .001),
        n = c.HSCore.Model.Vertex.create(e.x, e.y),
        i = t ? e : n,
        a = t ? n : e,
        r = c.HSCore.Model.CoEdge.create(i, a);
        t ? this.entity.from = r.to : this.entity.to = r.from;
        var o = c.HSCore.Util.Edge.getCoEdgeLoop(this.entity);
        o  &&  (t ? o.appendCoEdge(r, this.entity.prev) : o.appendCoEdge(r, this.entity), assert(o.validate()))
    }
}
}, {

key: "move",
value: function(e, t) {

    var n = {

        x: this.dataFrom.x + e,
        y: this.dataFrom.y + t
    },
i = {

    x: this.dataTo.x + e,
    y: this.dataTo.y + t
};
this._move(n, i)
}
}, {

key: "_move",
value: function(e, t) {

    var n = this.entity.from,
    i = this.entity.to,
    a = this._fromPointConstraintInfo.constraintLine,
    r = this._toPointConstraintInfo.constraintLine,
    o = !1;
    if (a  &&  r  ||  (o = !0), o) n.set(e.x, e.y), i.set(t.x, t.y);
    else {

        var s = c.HSCore.Util.Math.lineLineIntersection(a[0], a[1], e, t),
        l = c.HSCore.Util.Math.lineLineIntersection(r[0], r[1], e, t);
        if (!s  ||  !l) return;
        if (c.HSCore.Util.Math.getDistance(s, l) < this._miniWallLen) return;
        if (c.HSCore.Util.Math.Vec2.dot(c.HSCore.Util.Math.Vec2.difference(n, i), c.HSCore.Util.Math.Vec2.difference(s, l)) < 0) return;
        if (isNaN(s.x)  ||  isNaN(s.x)  ||  isNaN(l.y)  ||  isNaN(l.y)  ||  !isFinite(s.x)  ||  !isFinite(s.x)  ||  !isFinite(l.y)  ||  !isFinite(l.y)) return void assert(!1, "bad calculation");
        n.set(s.x, s.y), i.set(l.x, l.y)
    }
}
}, {

key: "removeDuplicatePoints",
value: function() {

    var e = this.entity.from,
    t = this.entity.to,
    n = c.HSCore.Util.Point.getConnectPoints(e);
    n.forEach((function(t) {

        c.HSCore.Util.Math.isSamePoint(t, e)  &&  d.Util.tryMergeVertexOnLoop(t)
    })), (n = c.HSCore.Util.Point.getConnectPoints(t)).forEach((function(e) {

    c.HSCore.Util.Math.isSamePoint(e, t)  &&  d.Util.tryMergeVertexOnLoop(e)
}))
}
}, {

key: "_getConstraintInfo",
value: function(e) {

    var t = [];
    for (var n in e.parents) {

        var i = e.parents[n];
        i  ! ==   this.entity.edge  &&  t.push(i)
    }
var a, r, o = !1;
return 2   == =  t.length ? c.HSCore.Util.Math.isParallel(t[0].from, t[0].to, t[1].from, t[1].to) ? (r = [{

        x: t[0].from.x,
        y: t[0].from.y
    }, {

    x: t[0].to.x,
    y: t[0].to.y
}], o = !0) : (a = new c.HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(c.HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}], o = !0) : 1   == =  t.length ? c.HSCore.Util.Math.lineLineAngle(t[0].from, t[0].to, this.entity.from, this.entity.to) < 20 ? (a = new c.HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(c.HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}], o = !0) : r = [{

x: t[0].from.x,
y: t[0].from.y
}, {

x: t[0].to.x,
y: t[0].to.y
}] : (t.length > 2  &&  (o = !0), a = new c.HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(c.HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}]), {

constraintLine: r,
isNeedInsertNewEdge: o
}
}
}, {

key: "_computeConstraintDirection",
value: function() {

    this._fromPointConstraintInfo = this._getConstraintInfo(this.entity.from), this._toPointConstraintInfo = this._getConstraintInfo(this.entity.to)
}
}, {

key: "onCommit",
value: function() {

    this.removeDuplicatePoints(), c.HSCore.Util.TgSlab.updateLayerSlabFaces(this.layer), h(t, "onCommit", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "移动楼板边"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
