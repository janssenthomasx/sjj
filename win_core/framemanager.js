/**
 * Module: FrameManager
 * Original ID: 130
 * Exports: FrameManager
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FrameManager = void 0;
var o = i(n(0))
,
a = n(8)
,
s = n(65)
,
l = n(11)
,
h = n(2)
,
c = n(1);
Object.defineProperty(u.prototype, "edgeWidth", {

    get: function() {

        var e = this
        , t = this.host.topFrame.profileSizeManager.get(this.host.type);
        return this._edgeWidth = this._edgeWidth.slice(0, this.host.polygon.edges.length),
        this.host.polygon.edges.forEach((function(n, r) {

            void 0   == =  e._edgeWidth[r]  &&  (e._edgeWidth[r] = t)
        }
)),
this._edgeWidth
},
set: function(e) {

    this._edgeWidth = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "allProfileSize", {

    set: function(e) {

        this._edgeWidth = this.host.polygon.edges.map((function() {

            return e
        }
))
},
enumerable: !1,
configurable: !0
}),
u.prototype.create = function() {

    var e,
    t,
    n = (this.renderPoly  ||  this.host.polygon).frametify(this.edgeWidth, this.ejw);
    this.innerPoly = n.innerPolys,
    this.host.innerPoly = n.innerPolys.map((function(e) {

        return e.clone()
    }
));
try {

    for (var i = r(n.barPolys), o = i.next(); !o.done; o = i.next()) {

        var a = o.value;
        this.host.type  ! ==   c.ShapeType.Frame  &&  this.calcEpDock(a);
        var s = new c.Bar(a, this.host.type);
        this.host.add(s)
    }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    o  &&  !o.done  &&  (t = i.return)  &&  t.call(i)
} finally {

if (e)
throw e.error
}
}
}
,
u.prototype.initProfileSize = function() {

    var e = this
    ,
    t = this.host.polygon.edges
    ,
    n = this.host.polygon.box.center
    ,
    r = this.host.topFrame.profileSizeManager
    ,
    i = r.get(this.host.type)
    ,
    a = this.host.polygon.asMulEdgeIndexes
    ,
    s = this.host.topFrame.profileSizeManager._frameMullion;
    this._edgeWidth = [],
    t.forEach((function(t, h) {

        var u = a.some((function(e) {

            return e   == =  h
        }
)) ? s : i;
e.host.type  ! ==   c.ShapeType.Sash  &&  e.host.type  ! ==   c.ShapeType.KfcSash  ||  (0 < o.default.segment(n, n.translate(0, -9999)).intersect(t).length ? u = r.upSash : 0 < o.default.segment(n, n.translate(0, 9999)).intersect(t).length  &&  (u = r.downSash)),
e.host instanceof c.SlideSash  &&  e.host.host  &&  ((t = l.EdgeFinder.Instance.findDirection(e.host.polygon, h))   == =  l.Direction.Right  &&  e.host.interlockOnRight  ||  t   == =  l.Direction.Left  &&  e.host.interlockOnLeft)  &&  (u = r.interlock),
e._edgeWidth.push(u)
}
))
}
,
u.prototype.isConvex = function(e, t, n) {

    return e instanceof o.default.Arc  &&  (e = o.default.segment(e.middle(), e.end)),
    t instanceof o.default.Arc  &&  (t = o.default.segment(t.start, t.middle())),
    t = o.default.vector(e.start, e.end).cross(o.default.vector(t.start, t.end)),
    n.orientation   == =  o.default.ORIENTATION.CCW ? o.default.Utils.GE(t, 0) : o.default.Utils.LT(t, 0)
}
,
u.prototype.calcEpDock = function(e) {

    var t,
    n,
    r,
    i,
    o = this.host.polygon.edDock.docks,
    a = this.host.polygon.edges.length;
    o.filter((function(e) {

        return e
    }
)).length   == =  a  &&  (t = e.polyId.idx,
n = (i = this.host.polygon.edges)[(t + a - 1) % a],
r = i[(t + 1) % a],
i = i[t],
this.isConvex(n, i, e) ? e.epDock.setDock(!0, o[(t + a - 1) % a]) : e.epDock.setDock(!0, h.Dock.None()),
this.isConvex(i, r, e) ? e.epDock.setDock(!1, o[(t + 1) % a]) : e.epDock.setDock(!1, h.Dock.None()))
}
,
u.prototype.recreated = function(e, t) {

    this.host.polygon = e,
    this.host.clearChildren(),
    this.create(),
    this.host.updateFrame(!1),
    t  &&  this.host.draw(t)
}
,
u.prototype.recreateBars = function() {

    this.allBars.forEach((function(e) {

        return e.remove()
    }
)),
this.create()
}
,
u.prototype.getJointWay = function(e) {

    return this.ejw[e]
}
,
u.prototype.setJointWay = function(e, t, n) {

    this.ejw[e] = t,
    this.host.type   == =  c.ShapeType.Frame ? this.recreated(this.host.polygon, n) : (this.recreateBars(),
    this.host.draw(n)),
    n.activeLayer.batchDraw()
}
,
u.prototype.getEdgeWidth = function(e) {

    return this.edgeWidth[e]
}
,
u.prototype.setEdgeWidth = function(e, t, n, r) {

    void 0   == =  r  &&  (r = !1),
    e < 0  ||  e  >=  this._edgeWidth.length  ||  (this._edgeWidth[e] = t,
    r ? ((r = this.host).updatePoly(),
    r.draw(n)) : this.recreated(this.host.polygon, n),
    n.activeLayer.batchDraw())
}
,
u.prototype.toJSON = function() {

    return {

        ejw: this.ejw,
        ew: this.edgeWidth,
        vs: this._virtuals.map((function(e) {

            return e.toJSON()
        }
))
}
}
,
u.prototype.deserialize = function(e) {

    var t,
    n = this;
    this.ejw = e.ejw,
    e.ew  &&  0 < e.ew.length ? this._edgeWidth = e.ew : (this._edgeWidth = [],
    t = this.host.topFrame.profileSizeManager.get(this.host.type),
    e.ejw.forEach((function(e) {

        return n._edgeWidth.push(t)
    }
))),
e.vs  &&  Array.isArray(e.vs)  &&  (this._virtuals = e.vs.map((function(e) {

    return new h.PolyId(e.idx, e.pos)
}
)))
}
,
u.prototype.translate = function(e) {

    this.host.polygon.translate(e),
    this.host.innerPoly.forEach((function(t) {

        return t.translate(e)
    }
)),
this.innerPoly.forEach((function(t) {

    return t.translate(e)
}
)),
this.allBars.forEach((function(t) {

    return t.translate(e)
}
)),
this.host.borders.translate(e)
}
,
Object.defineProperty(u.prototype, "allBars", {

    get: function() {

        var e = this
        , t = [];
        return this.host.children.forEach((function(n) {

            n instanceof c.Bar  &&  n.where   == =  e.host.type  &&  t.push(n)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "bars", {

    get: function() {

        return this.allBars.filter((function(e) {

            return !e.virtual
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "selected", {

    get: function() {

        return this.bars.some((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
u.prototype.snapEdge = function(e, t, n) {

    for (var r = this.allBars, i = this.host.polygon.edges, o = i.findIndex((function(e, t) {

        var i = r.find((function(e) {

            return e.polygon.polyId.idx   == =  t
        }
));
return i  &&  n instanceof c.Bar  &&  n.parentId   == =  i.parentId  &&  n.polygon.polyId.equalTo(i.polygon.polyId)
}
)), a = -1  ! ==   o ? [(o - 1 + i.length) % i.length, o, (o + 1) % i.length] : [], s = 0; s < i.length; s++) {

    var l = function(n) {

        if (a.some((function(e) {

            return e   == =  n
        }
)))
return "continue";
var r = i[n];
return h.Utils.canSnap(e, r, t) ? {

    value: r
} : void 0
}(s);
if ("object"  ==  typeof l)
return l.value
}
}
,
u.prototype.snapVertex = function(e) {

    var t,
    n,
    i = this.host.polygon.edges;
    try {

        for (var o = r(i), s = o.next(); !s.done; s = o.next()) {

            var l = s.value;
            if (l.start.distanceTo(e)[0] < a.DrawParams.Ins.snapVertex)
            return l.start
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
}
,
u.prototype.hitBar = function(e, t) {

    var n = this;
    if ((this.activeBarIndex = void 0)  ! ==   this.edgeRobot  &&  this.edgeRobot.hitBar(e))
    return this.highlight(!1),
    h.HitResult.Control;
    var r,
    i = h.HitResult.None,
    o = 0,
    a = 0;
    return this.bars.forEach((function(e) {

        return a  +=  e.highlighted ? 1 : 0
    }
)),
a   == =  this.bars.length ? o = 1 : 1   == =  a  &&  (o = 2),
1   == =  o  ||  2   == =  o ? this.bars.forEach((function(t, r) {

    var o = t.hitTest(e);
    o  &&  (n.activeBarIndex = r),
    t.highlight(o),
    o  &&  (i = h.HitResult.Bar)
}
)) : (r = this.bars.some((function(t) {

    return t.hitTest(e)
}
)),
this.bars.forEach((function(e) {

    return e.highlight(r)
}
)),
r  &&  (i = h.HitResult.All)),
this.showEdgeRobot(t),
i
}
,
u.prototype.showEdgeRobot = function(e) {

    void 0   == =  this.edgeRobot  &&  (this.edgeRobot = new s.EdgeJointRobot(this, e));
    var t = 0;
    this.bars.forEach((function(e) {

        return t  +=  e.highlighted ? 1 : 0
    }
)),
0 < t ? this.edgeRobot.attachTo(this.host) : this.edgeRobot.hide()
}
,
u.prototype.highlight = function(e) {

    this.bars.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
u.prototype.hideAssist = function() {

    void 0  ! ==   this.edgeRobot  &&  this.edgeRobot.hide()
}
,
u.prototype.dragFrame = function(e, t, n) {

    void 0   == =  n  &&  (n = o.default.point());
    var r = e.polygon.polyId.idx;
    return !(r < 0  ||  e.parentId  ! ==   this.host.id  ||  (this.host.polygon = this.host.polygon.dragEdge(r, t, n),
    this.host.clearChildren(),
    this.create(),
    0))
}
,
u.prototype.dragVertex = function(e, t, n, r, i) {

    void 0   == =  i  &&  (i = o.default.point());
    try {

        var a = this.host.polygon.dragVertex(t, e, n, i);
        this.recreated(a, r)
    } catch (e) {

    console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
u.prototype.dragArc = function(e, t, n) {

    this.host instanceof c.ThreedArcFrame ? this.host.dragArc(t, e) : (e = this.host.polygon.dragArc(t, e),
    this.recreated(e, n))
}
,
u.prototype.setDefaultEdgeJointWay = function() {

    this.host instanceof c.Frame ? 4   == =  this.host.polygon.edges.length  &&  (this.host.sashManager  &&  0 < this.host.sashManager.slides.length ? this.ejw = this.host.polygon.edges.map((function() {

        return a.DrawParams.Ins.slideFrameEdgeJointWay
    }
)) : this.ejw = this.host.polygon.edges.map((function() {

    return a.DrawParams.Ins.frameEdgeJointWay
}
))) : this.host instanceof c.Bead ? this.ejw = this.host.polygon.edges.map((function() {

    return a.DrawParams.Ins.fixedBeadJointWay
}
)) : this.host instanceof c.Sash  &&  (this.ejw = this.host.polygon.edges.map((function() {

    return a.DrawParams.Ins.sashEdgeJointWay
}
)))
}
,
u.prototype.setVirtual = function(e, t) {

    var n = this._virtuals.findIndex((function(t) {

        return t.equalTo(e)
    }
))
,
r = -1  ! ==   n;
t ? r  ||  this._virtuals.push(e) : r  &&  this._virtuals.splice(n, 1)
}
,
n = u;
function u(e, t) {

    void 0   == =  t  &&  (t = []),
    this.host = e,
    this.ejw = t,
    this.innerPoly = [],
    this._edgeWidth = [],
    this._virtuals = [],
    this.initProfileSize(),
    this.setDefaultEdgeJointWay(),
    this.create()
}
t.FrameManager = n
}
