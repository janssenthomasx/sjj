/**
 * Module: ExtraDimRadiusTool
 * Original ID: 229
 * Exports: ExtraDimRadiusTool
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
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExtraDimRadiusTool = void 0;
var s,
l = a(n(0)),
h = (a = n(45),
n(2)),
c = n(8),
u = n(1);
s = a.DragDrawTool,
i(p, s),
p.prototype.initialTool = function() {

    s.prototype.initialTool.call(this),
    this.showAllPoints()
}
,
p.prototype.cleanup = function() {

    s.prototype.cleanup.call(this),
    this.hideAllPoints()
}
,
p.prototype.getAllPoints = function() {

    var e,
    t,
    n = new Map;
    try {

        for (var r = o(this.view.shapeManager.shapem), i = r.next(); !i.done; i = r.next())
        !function(e) {

            e.polygon.edges.forEach((function(t) {

                t instanceof l.default.Arc  &&  n.set([t.middle().x, t.middle().y].toString(), [t.middle(), e, t])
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
p.prototype.showAllPoints = function() {

    var e,
    t,
    n = this.getAllPoints();
    this.hideAllPoints();
    try {

        for (var r = o(n), i = r.next(); !i.done; i = r.next()) {

            var a = i.value
            ,
            s = new u.CirclePoly(a[0], this.snapDist)
            ,
            l = c.Artisan.recycleShape(s, this.view)
            ,
            p = h.ShapeColor.dragRobot;
            l.setAttr("data", {

                poly: s,
                fcolor: p,
                drag: !1,
                isExtraDimPoint: !0
            }),
        l.setAttr("robot", this),
        this.vshapes.push(l),
        this.view.activeLayer.add(l)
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
p.prototype.hideAllPoints = function() {

    this.vshapes.forEach((function(e) {

        return e.hide()
    }
)),
this.vshapes = []
}
,
p.prototype.snapPoint = function(e) {

    var t,
    n,
    r = this.getAllPoints();
    try {

        for (var i = o(r), a = i.next(); !a.done; a = i.next()) {

            var s = a.value;
            if (e.distanceTo(s[0])[0]  <=  c.DrawParams.Ins.snapVertex)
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
p.prototype.mousemove = function(e) {

    s.prototype.mousemove.call(this, e),
    this.hideSnaps(),
    e = this.snapPoint(this.curPt),
    e  &&  this.displayCircleSnap(e[0]),
    this.view.refresh()
}
,
p.prototype.finishDrag = function() {

    this.hideSnaps();
    var e,
    t,
    n,
    r,
    i = this.snapPoint(this.curPt);
    i  &&  (n = i[0],
    e = (r = i[2]).r.valueOf(),
    t = i[1],
    n = l.default.vector(n.x - r.center.x, i[0].y - r.center.y),
    r = l.default.vector(),
    n.equalTo(r)  ||  (r = n.normalize().multiply(2 * this.view.params.frame)),
    this.extraDim = new u.ExtraDimRadius(u.ExtraDimRadius.buildRadiusString(e), i[0].clone(), t, r),
    this.extraDim.createFrameRelation(),
    h.Utils.isZero(this.extraDim.value)  ||  this.extraDim.host.addExtraDim(this.extraDim),
    this.extraDim.draw(this.view)),
    this.view.toolManager.releaseTool(),
    this.drawAux(),
    this.view.mometoManager.checkPoint()
}
,
p.prototype.drawAux = function() {

    this.view.refresh()
}
,
i = p;
function p(e, t) {

    var n = s.call(this, e, t)  ||  this;
    return n.tool = e,
    n.view = t,
    n.vshapes = [],
    n.snapDist = n.view.params.extraDimSnapDist,
    n
}
t.ExtraDimRadiusTool = i
}
