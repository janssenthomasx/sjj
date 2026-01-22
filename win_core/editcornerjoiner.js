/**
 * Module: EditCornerJoiner
 * Original ID: 225
 * Exports: EditCornerJoiner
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
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditCornerJoiner = void 0;
var l,
h = s(n(0)),
c = n(11),
u = n(2),
p = n(5);
l = p.Tool,
i(d, l),
Object.defineProperty(d.prototype, "cornerJoiner", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
d.prototype.dragstart = function(e) {

    l.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target,
    this.snapFrames = [];
    var t = this.vshape.attrs.robot;
    e = new c.FrameUtil(this.view);
    this.snapFrames = e.getIntersectFramesOnce(t.cornerEdge)
}
,
d.prototype.dragmove = function(e) {

    var t = this;
    l.prototype.dragmove.call(this, e),
    u.ShapeHelper.restoreShapeMatrix(this.vshape);
    var n = this.vshape.attrs.robot;
    requestAnimationFrame((function() {

        var e, r, i, o, a, s;
        void 0  ! ==   t.vshape  &&  (t.dragOffsetVec = h.default.vector(),
        t.hideSnaps(),
        i = h.default.line(n.cornerEdge.start, n.cornerEdge.end),
        o = h.default.line(n.hostEdge.start, n.hostEdge.end),
        a = t.vshape.attrs.robot,
        t.magneticPoint = t.detectSnaps(n.cornerEdge, a, !0),
        t.magneticPoint  &&  (e = t.magneticPoint.clone()),
        t.magneticPoint = t.detectSnaps(n.hostEdge, a, !0),
        t.magneticPoint  &&  (r = t.magneticPoint.clone()),
        void 0  ! ==   e  &&  void 0   == =  r ? (s = e.projectionOn(i),
        t.dragOffsetVec = h.default.vector(s, e),
        t.magneticPoint = e.clone()) : void 0   == =  e  &&  void 0  ! ==   r ? (s = r.projectionOn(o),
        t.dragOffsetVec = h.default.vector(s, r),
        t.magneticPoint = r.clone()) : void 0  ! ==   e  &&  void 0  ! ==   r  &&  (e.distanceTo(i)[0] > r.distanceTo(o)[0] ? (s = r.projectionOn(o),
        t.dragOffsetVec = h.default.vector(s, r),
        t.magneticPoint = r.clone()) : (s = e.projectionOn(i),
        t.dragOffsetVec = h.default.vector(s, e),
        t.magneticPoint = e.clone())),
        t.doTask())
    }
))
}
,
d.prototype.doTask = function(e) {

    var t,
    n;
    void 0   == =  e  &&  (e = !1),
    void 0  ! ==   this.vshape  &&  (t = h.default.vector(this.prevPt, this.curPt),
    e  &&  this.magneticPoint  &&  (t = this.dragOffsetVec),
    (n = this.vshape.attrs.robot).translate(t),
    n.draw(this.view),
    e  &&  (n.skewFrame(this.view),
    this.view.shapeManager.refreshDimStatus()),
    this.prevPt = this.curPt)
}
,
d.prototype.mousedone = function(e) {

    var t;
    void 0  ! ==   this.vshape  &&  (this.doTask(!0),
    this.magneticPoint  &&  (this.hideSnaps(),
    this.curPt = this.magneticPoint),
    t = this.vshape.attrs.robot,
    t = new c.FrameUtil(this.view).getIntersectFramesOnce(t.cornerEdge),
    0 < (t = function(e, t) {

        if (e.constructor  ! ==   Array  ||  t.constructor  ! ==   Array)
        return [];
        e = new Set(e);
        var n = new Set(t);
        return Array.from(new Set(a(e).filter((function(e) {

            return !n.has(e)
        }
))))
}(this.snapFrames, t)).length  &&  t.forEach((function(e) {

var t = e.gshape.parent;
!t  ||  (e = t.getAttr("data"))  &&  e.hasOwnProperty("isCornerGroup")  &&  u.ShapeHelper.restoreShapeMatrix(t)
}
)),
this.view.mometoManager.checkPoint(),
l.prototype.mousedone.call(this, e),
this.vshape = void 0)
}
,
i = d;
function d(e) {

    var t = l.call(this, p.ToolType.editCornerJoiner, e)  ||  this;
    return t.view = e,
    t.prevPt = new h.default.Point,
    t.dragOffsetVec = h.default.vector(),
    t.snapFrames = [],
    t
}
t.EditCornerJoiner = i
}
