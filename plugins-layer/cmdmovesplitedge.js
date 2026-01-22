/**
 * Module: CmdMoveSplitEdge
 * Original ID: 618106
 * Exports: CmdMoveSplitEdge
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveSplitEdge = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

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
var h = n(702894).MoveSplitEdge,
g = HSCore.Util.Math,
y = g.Vec2,
v = HSCore.Util.Edge;
t.CmdMoveSplitEdge = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = p(this, t)).entity = e,
        n.changedEdges = [],
        n.slab = n._getEdgeSlab(n.entity);
        var i = n._getFloorGeomPolys(e),
        r = n._getFloorLoopPolys(e);
        return n._floorGeomPolys = t._isPointInsidePolys(i, e.from)  &&  t._isPointInsidePolys(i, e.to) ? i : r,
        n._miniWallLen = .05,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_getEdgeSlab",
        value: function(e) {

            var t, n = c(v.getEdgeLoops(e));
            try {

                for (n.s(); !(t = n.n()).done;) {

                    var i = t.value.getUniqueParent();
                    if (i) {

                        var a = i.getUniqueParent();
                        if (a  &&  a instanceof HSCore.Model.Slab) return a
                    }
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
}
}, {

key: "_getFloorLoopPolys",
value: function(e) {

    if (!e) return [];
    var t, n = [],
    i = c(v.getEdgeLoops(e));
    try {

        for (i.s(); !(t = i.n()).done;) {

            var a = t.value;
            n.push(a.toPolygon())
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
return n
}
}, {

key: "_getFloorGeomPolys",
value: function(e) {

    if (!e) return [];
    var t, n = HSApp.App.getApp().floorplan.geometryManager,
    i = [],
    a = c(v.getEdgeLoops(e));
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value.getUniqueParent(),
            o = n.getGeometry(r);
            i.push(o)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return i
}
}, {

key: "onExecute",
value: function(e) {

    if (this.entity  &&  this.slab)
    if (this._computeConstraintDirection(), this.canMove()) {

        this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeSlab, [this.slab]), e  &&  e.position ? this.moveBeginPosition = {

            x: Array.isArray(e.position) ? e.position[0] : e.position.x,
            y: Array.isArray(e.position) ? e.position[1] : e.position.y
        } : (assert(!1, "MoveSplitEdge Command should have the Model position for beginning moving"), this.moveBeginPosition = this.entity.middle), this._saveData();
    var t = HSApp.Selection.Manager;
    HSApp.Util.Selection.hasOnlySelected(this.entity)  ||  (t.unselectAll(), t.select(this.entity)), this.createGizmo(), this.setCursor()
} else this._onCancel();
else this._onCancel()
}
}, {

key: "onCleanup",
value: function() {

    this.releaseCursor(), this.destroyGizmo()
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, r, o, u, c;
    switch (e) {

        case "gizmo.mousedown":
        return;
        case "gizmo.mousemove":
        return i = n.offset, void this.move(i.x, i.y);
        case "gizmo.mouseup":
        case "dragend":
        if (null  ==  this.moveBeginPosition  ||  null  ==  n.position) return;
        return void(g.isSamePoint(this.moveBeginPosition, n.position) ? this._onCancel() : (this._cleanupLoops(), this.changedEdges.push(this.entity), this._onComplete()));
        case "move":
        return i = n.offset, void this.move(i[0], i[1]);
        default:
        return log("move wall command: " + e), (a = t, r = "onReceive", o = this, u = 3, c = (0, l.default)((0, s.default)(1 & u ? a.prototype : a), r, o), 2 & u  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(o, e)
        } : c)([e, n])
}
}
}, {

key: "setCursor",
value: function() {

    var e = this.context.app.getActive2DView().context.cursorStatus,
    t = e.calEdgeCursorStatus(this.entity);
    e.holdingStatus(t)
}
}, {

key: "releaseCursor",
value: function() {

    this.context.app.getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "createGizmo",
value: function() {

    var e = this.context.app.getActive2DView(),
    t = e.gizmoManager;
    this.gizmo = new h(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
}
}, {

key: "destroyGizmo",
value: function() {

    var e = this.context.app.getActive2DView().gizmoManager;
    this.gizmo  &&  (e.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0)
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete(), this.context.transManager.commit(this._request);
    var e = HSApp.Selection.Manager;
    e.unselectAll(), e.select(this.entity)
}
}, {

key: "_onCancel",
value: function() {

    this.mgr.cancel(), this._request = void 0;
    var e = HSApp.Selection.Manager;
    e.unselectAll(), e.select(this.entity)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_saveData",
value: function() {

    this.dataFrom = {

        x: this.entity.from.x,
        y: this.entity.from.y
    }, this.dataTo = {

    x: this.entity.to.x,
    y: this.entity.to.y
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

key: "_cleanupLoops",
value: function() {

    var e, t = this.entity,
    n = HSCore.Util.Loop,
    i = c(v.getEdgeLoops(t));
    try {

        for (i.s(); !(e = i.n()).done;) {

            var a = e.value;
            n.cleanupLoop(a)
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}, {

key: "_computeConstraintDirection",
value: function() {

    var e = this.entity;
    this._fromPointConstraintInfo = t._getConstraintInfo(e, e.from), this._toPointConstraintInfo = t._getConstraintInfo(e, e.to)
}
}, {

key: "canMove",
value: function() {

    var e = this._fromPointConstraintInfo.constraintLine,
    t = this._toPointConstraintInfo.constraintLine;
    return !(!e  ||  !t)
}
}, {

key: "_move",
value: function(e, n) {

    if (this.canMove()) {

        var i = this.entity,
        a = this._fromPointConstraintInfo.constraintLine,
        r = this._toPointConstraintInfo.constraintLine,
        o = g.lineLineIntersection(a[0], a[1], e, n),
        s = g.lineLineIntersection(r[0], r[1], e, n);
        if (o  &&  s) {

            if (!(g.getDistance(o, s) < this._miniWallLen)  &&  !(y.dot(y.difference(i.from, i.to), y.difference(o, s)) < 0)  &&  t._isPointInsidePolys(this._floorGeomPolys, o)  &&  t._isPointInsidePolys(this._floorGeomPolys, s)) {

                var l = function(e, t, n) {

                    var i, a, r = !1;
                    if (t.needInsertNewEdge) r = !0;
                    else if (t.extConstraintLine) {

                        var o = y.difference(n, t.originalPoint),
                        s = {

                            x: t.extOriginalPoint.x + o.x,
                            y: t.extOriginalPoint.y + o.y
                        };
                    if (!g.isPointOnLineSegment(s, t.extConstraintPoint1, t.extConstraintPoint2)) {

                        r = !0;
                        var l = g.getDistance(s, t.extConstraintPoint1),
                        u = g.getDistance(s, t.extConstraintPoint2);
                        i = l < u ? t.constraintPoint1 : t.constraintPoint2, a = l < u ? t.extConstraintPoint1 : t.extConstraintPoint2
                    }
            } else if (t.constraintPoint1  &&  t.constraintPoint2) {

            if (!g.isPointOnLineSegment(n, t.constraintPoint1, t.constraintPoint2)) r = !0, i = g.getDistance(n, t.constraintPoint1) < g.getDistance(n, t.constraintPoint2) ? t.constraintPoint1 : t.constraintPoint2
        }
    return r  &&  (t.newEdge  ||  (t.originalVertex = e)), {

        needInsertNewEdge: r,
        constraintPoint: i,
        extConstraintPoint: a
    }
},
u = l(i.from, this._fromPointConstraintInfo, o),
c = l(i.to, this._toPointConstraintInfo, s);
if ((u.needInsertNewEdge  ||  this._fromPointConstraintInfo.constraintPoint2  ||  M(o, this._fromPointConstraintInfo))  &&  (c.needInsertNewEdge  ||  this._toPointConstraintInfo.constraintPoint2  ||  M(s, this._toPointConstraintInfo))) {

    var d = {
    };
d.from = {

    x: i.from.x,
    y: i.from.y,
    z: i.from.z
}, d.to = {

x: i.to.x,
y: i.to.y,
z: i.to.z
};
var p = this._fromPointConstraintInfo.originalVertex;
p  &&  (d.originalFromVertex = {

    x: p.x,
    y: p.y,
    z: p.z
});
var f = this._toPointConstraintInfo.originalVertex;
f  &&  (d.originalToVertex = {

    x: f.x,
    y: f.y,
    z: f.z
});
var h = this._fromPointConstraintInfo.extVertex;
h  &&  (d.extFromVertex = {

    x: h.x,
    y: h.y,
    z: h.z
});
var m = this._toPointConstraintInfo.extVertex;
m  &&  (d.extToVertex = {

    x: m.x,
    y: m.y,
    z: m.z
});
var S = function(e, t, n, a, r) {

    if (n  &&  e  &&  e.set(n.x, n.y), a  &&  t.extVertex  &&  t.extVertex.set(a.x, a.y), t.newEdge) n  &&  (assert(t.originalVertex), t.originalVertex.set(n.x, n.y));
    else {

        var o = v.insertEdgeAtEndPoint(i, r);
        o.newEdge  &&  (o.newEdge.isSplitEdge = !0), t.newEdge = o.newEdge
    }
};
u.needInsertNewEdge  &&  S(i.from, this._fromPointConstraintInfo, u.constraintPoint, u.extConstraintPoint, !0), c.needInsertNewEdge  &&  S(i.to, this._toPointConstraintInfo, c.constraintPoint, c.extConstraintPoint, !1);
var C = function(e, t, n, i) {

    if (e.set(n.x, n.y), !i) {

        if (t.extVertex) {

            var a = y.difference(n, t.originalPoint),
            r = {

                x: t.extOriginalPoint.x + a.x,
                y: t.extOriginalPoint.y + a.y
            };
        t.extVertex.set(r.x, r.y)
    }
t.newEdge  &&  !t.needInsertNewEdge  &&  t.originalVertex  &&  t.originalVertex.set(n.x, n.y)
}
};
C(i.from, this._fromPointConstraintInfo, o, u.needInsertNewEdge), C(i.to, this._toPointConstraintInfo, s, c.needInsertNewEdge), this._isLoopSelfIntersected()  &&  (i.from.set(d.from.x, d.from.y), i.to.set(d.to.x, d.to.y), p  &&  p.set(d.originalFromVertex.x, d.originalFromVertex.y), f  &&  f.set(d.originalToVertex.x, d.originalToVertex.y), h  &&  h.set(d.extFromVertex.x, d.extFromVertex.y), m  &&  m.set(d.extToVertex.x, d.extToVertex.y))
}
}
} else assert(!1, "bad calculation")
}

function _(e, t, n, i) {

    return !!n.isSplitEdge  ||  (g.getDistance(t, i) < .001  ||  !(y.dot(y.difference(t, i), y.difference(e, i)) < 0))
}

function M(e, t) {

    return !!t.newEdge  ||  !(t.constraintPoint1  &&  !_(t.originalPoint, e, t.connectEdge1, t.constraintPoint1))  &&  !(t.constraintPoint2  &&  !_(t.originalPoint, e, t.connectEdge2, t.constraintPoint2))
}
}
}, {

key: "_isLoopSelfIntersected",
value: function() {

    var e, t = HSCore.Util.Loop.isSelfIntersect,
    n = HSCore.Util.Loop.cleanupLoopArray,
    i = this.entity,
    a = c(v.getEdgeLoops(i));
    try {

        for (a.s(); !(e = a.n()).done;) {

            var r = e.value.toPolygon();
            if (r.splice(r.length - 1), t(r = n(r, g.isSamePoint))) return !0
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return !1
}
}], [{

key: "_isPointInsidePolys",
value: function(e, t) {

    if (!t  ||  !e  ||  e.length < 1) return !1;
    for (var n = g.isPointInPolygon, i = 0, a = e.length; i < a; i++) {

        if (n(t, e[i], !0)) return !0
    }
return !1
}
}, {

key: "canMoveEdge",
value: function(e) {

    var n = t._getConstraintInfo(e, e.from),
    i = t._getConstraintInfo(e, e.to),
    a = n.constraintLine,
    r = i.constraintLine;
    return !(!a  ||  !r)  &&  (!n.needInsertNewEdge  &&  !i.needInsertNewEdge)
}
}, {

key: "_getConstraintInfo",
value: function(e, t) {

    var n, i, a, r, o, s, l, u, c, d, p, f, h = e.from,
    v = e.to,
    m = function(e, t) {

        var n = [];
        for (var i in t.parents) {

            var a = t.parents[i];
            a  ! ==   e  &&  n.push(a)
        }
    return n
},
S = {

    x: t.x,
    y: t.y
},
C = !1,
_ = m(e, t);
if (1   == =  _.length)
if ((n = _[0]).isSplitEdge)
if (n.isInnerEdge) {

    var M = function(e, t, n) {

        var i = t.from,
        a = t.to;
        void 0   == =  n  &&  (n = 20);
        for (var r = 0, o = [], s = 0, l = e.length; s < l; s++) {

            var u = e[s];
            if (o.length > 0  &&  g.isParallel(o[0].from, o[0].to, u.from, u.to)) o.push(u);
            else {

                var c = g.lineLineAngle(u.from, u.to, i, a);
                c  >=  n  &&  c > r + .001  &&  (r = c, (o = []).push(u))
            }
    }
return o
}(m(n, s = n.from   == =  t ? n.to : n.from), e, 20);
if (M.length  <=  1) C = !0, s = void 0;
else {

    l = {

        x: s.x,
        y: s.y
    }, u = M[0], c = M[1];
var P = u.from   == =  s ? u.to : u.from;
d = [p = {

        x: P.x,
        y: P.y
    }, f = {

    x: (P = c.from   == =  s ? c.to : c.from).x,
    y: P.y
}];
var k = y.difference(u.to, u.from);
a = [{

        x: t.x,
        y: t.y
    }, {

    x: t.x + k.x,
    y: t.y + k.y
}];
var b = y.difference(S, l);
r  ||  (r = {

    x: p.x + b.x,
    y: p.y + b.y
}), o = {

x: f.x + b.x,
y: f.y + b.y
}
}
} else {

g.lineLineAngle(n.from, n.to, h, v) < 20  &&  (C = !0)
}
else C = !0;
else if (2   == =  _.length) {

    if (n = _[0], i = _[1], g.isParallel(n.from, n.to, i.from, i.to)) g.lineLineAngle(n.from, n.to, h, v) < 20  &&  (C = !0);
    else C = !0
} else C = !0;
if (C) {

    var H = new y(h.x - v.x, h.y - v.y).rotate(g.toRadians(90));
    a = [{

            x: t.x,
            y: t.y
        }, {

        x: t.x + H.x,
        y: t.y + H.y
    }]
} else a  ||  (a = [{

    x: n.from.x,
    y: n.from.y
}, {

x: n.to.x,
y: n.to.y
}], r = n.from   == =  t ? n.to : n.from, i  &&  (o = i.from   == =  t ? i.to : i.from));
return {

    originalPoint: S,
    needInsertNewEdge: C,
    connectEdge1: n,
    connectEdge2: i,
    constraintLine: a,
    constraintPoint1: r,
    constraintPoint2: o,
    extVertex: s,
    extOriginalPoint: l,
    extConnectEdge1: u,
    extConnectEdge2: c,
    extConstraintLine: d,
    extConstraintPoint1: p,
    extConstraintPoint2: f
}
}
}])
}(HSApp.Cmd.Command)
}
