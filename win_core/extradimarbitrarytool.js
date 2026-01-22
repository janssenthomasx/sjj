/**
 * Module: ExtraDimArbitraryTool
 * Original ID: 226
 * Exports: ExtraDimArbitraryTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__values  ||  function(e) {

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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExtraDimArbitraryTool = void 0;
var a,
s = n(45),
l = n(8),
h = n(1),
c = n(2);
a = s.DragDrawTool,
i(u, a),
u.prototype.initialTool = function() {

    a.prototype.initialTool.call(this),
    this.showAllPoints()
}
,
u.prototype.getAllPoints = function() {

    var e,
    t,
    n = new Map;
    try {

        for (var r = o(this.view.shapeManager.shapem), i = r.next(); !i.done; i = r.next())
        !function(e) {

            var t,
            r,
            i = e.polygon.vertices;
            try {

                for (var a = (t = void 0,
                o(i)), s = a.next(); !s.done; s = a.next()) {

                    var l = s.value;
                    n.set([l.x, l.y].toString(), [l, e])
                }
        } catch (e) {

        t = {

            error: e
        }
} finally {

try {

    s  &&  !s.done  &&  (r = a.return)  &&  r.call(a)
} finally {

if (t)
throw t.error
}
}
e.mulManager.dockMgr.forDoTask((function(t, r) {

    var i, a;
    try {

        for (var s = (i = void 0,
        o(r)), l = s.next(); !l.done; l = s.next()) {

            var h = l.value;
            n.set([h.pt.x, h.pt.y].toString(), [h.pt, e])
        }
} catch (t) {

i = {

    error: t
}
} finally {

try {

    l  &&  !l.done  &&  (a = s.return)  &&  a.call(s)
} finally {

if (i)
throw i.error
}
}
return c.DockTaskStatus.OK
}
))
}(i.value)
} catch (t) {

e = {

    error: t
}
} finally {

try {

    i  &&  !i.done  &&  (t = r.return)  &&  t.call(r)
} finally {

if (e)
throw e.error
}
}
return Array.from(n.values())
}
,
u.prototype.showAllPoints = function() {

    var e,
    t,
    n = this.getAllPoints();
    this.hideAllPoints();
    try {

        for (var r = o(n), i = r.next(); !i.done; i = r.next()) {

            var a = i.value
            ,
            s = new h.CirclePoly(a[0], this.snapDist)
            ,
            u = l.Artisan.recycleShape(s, this.view)
            ,
            p = c.ShapeColor.dragRobot;
            u.setAttr("data", {

                poly: s,
                fcolor: p,
                drag: !1,
                isExtraDimPoint: !0
            }),
        u.setAttr("robot", this),
        this.vshapes.push(u),
        this.view.activeLayer.add(u)
    }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    i  &&  !i.done  &&  (t = r.return)  &&  t.call(r)
} finally {

if (e)
throw e.error
}
}
this.view.refresh()
}
,
u.prototype.hideAllPoints = function() {

    this.vshapes.forEach((function(e) {

        return e.hide()
    }
)),
this.vshapes = []
}
,
u.prototype.snapPoint = function(e) {

    var t,
    n,
    r = this.getAllPoints();
    try {

        for (var i = o(r), a = i.next(); !a.done; a = i.next()) {

            var s = a.value;
            if (e.distanceTo(s[0])[0]  <=  l.DrawParams.Ins.snapVertex)
            return s
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
u.prototype.createDim = function(e) {

    this.extraDim = new h.ExtraDimArbitrary(e[0].clone(), e[0].clone(), e[1]),
    this.extraDim.createFrameRelation(),
    this.extraDim.draw(this.view)
}
,
u.prototype.mousedown = function(e) {

    a.prototype.mousedown.call(this, e),
    e = this.snapPoint(this.curPt),
    e  &&  this.createDim(e)
}
,
u.prototype.mousemove = function(e) {

    a.prototype.mousemove.call(this, e),
    this.auxDrawing  ||  (this.makeAux(),
    this.drawAux())
}
,
u.prototype.recyleAux = function() {

    this.hideAllPoints(),
    this.view.refresh()
}
,
u.prototype.drawAux = function() {

    this.view.refresh()
}
,
u.prototype.makeAux = function() {

    this.hideSnaps();
    var e = this.snapPoint(this.curPt);
    e  &&  this.displayCircleSnap(e[0]),
    this.extraDim  &&  (this.extraDim.ePt = this.curPt.clone(),
    this.extraDim.updatePoly(),
    this.extraDim.createFrameRelation(),
    this.extraDim.draw(this.view))
}
,
u.prototype.finishDrag = function(e) {

    var t,
    n;
    this.hideSnaps(),
    this.extraDim  &&  (n = void 0,
    n = ((t = this.snapPoint(this.curPt)) ? t[0] : this.curPt).clone(),
    this.extraDim.ePt = n.clone(),
    this.extraDim.updatePoly(),
    this.extraDim.createFrameRelation(),
    c.Utils.isZero(this.extraDim.value)  ||  this.extraDim.host.addExtraDim(this.extraDim),
    this.extraDim.draw(this.view)),
    this.drawAux(),
    this.view.toolManager.releaseTool()
}
,
i = u;
function u(e, t) {

    var n = a.call(this, e, t)  ||  this;
    return n.tool = e,
    n.view = t,
    n.vshapes = [],
    n.snapDist = n.view.params.extraDimSnapDist,
    n
}
t.ExtraDimArbitraryTool = i
}
