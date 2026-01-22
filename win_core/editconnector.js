/**
 * Module: EditConnector
 * Original ID: 237
 * Exports: EditConnector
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditConnector = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(2),
c = n(5);
a = c.Tool,
i(u, a),
Object.defineProperty(u.prototype, "connector", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
u.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target
}
,
u.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    h.ShapeHelper.restoreShapeMatrix(this.vshape);
    var n = this.connector;
    requestAnimationFrame((function() {

        var e, r, i, o, a;
        void 0  ! ==   t.vshape  &&  (t.dragOffsetVec = s.default.vector(),
        t.hideSnaps(),
        i = s.default.line(n.outerEdges[0].start, n.outerEdges[0].end),
        o = s.default.line(n.outerEdges[1].start, n.outerEdges[1].end),
        t.magneticPoint = t.detectSnaps(n.outerEdges[0], n, !0),
        t.magneticPoint  &&  (e = t.magneticPoint.clone()),
        t.magneticPoint = t.detectSnaps(n.outerEdges[1], n, !0),
        t.magneticPoint  &&  (r = t.magneticPoint.clone()),
        void 0  ! ==   e  &&  void 0   == =  r ? (a = e.projectionOn(i),
        t.dragOffsetVec = s.default.vector(a, e),
        t.magneticPoint = e.clone()) : void 0   == =  e  &&  void 0  ! ==   r ? (a = r.projectionOn(o),
        t.dragOffsetVec = s.default.vector(a, r),
        t.magneticPoint = r.clone()) : void 0  ! ==   e  &&  void 0  ! ==   r  &&  (e.distanceTo(i)[0] > r.distanceTo(o)[0] ? (a = r.projectionOn(o),
        t.dragOffsetVec = s.default.vector(a, r),
        t.magneticPoint = r.clone()) : (a = e.projectionOn(i),
        t.dragOffsetVec = s.default.vector(a, e),
        t.magneticPoint = e.clone())),
        t.doTask())
    }
))
}
,
u.prototype.doTask = function(e) {

    var t,
    n;
    void 0   == =  e  &&  (e = !1),
    void 0  ! ==   this.vshape  &&  (t = s.default.vector(this.prevPt, this.curPt),
    e  &&  this.magneticPoint  &&  (t = this.dragOffsetVec),
    (n = this.vshape.attrs.robot).translate(t),
    n.draw(this.view),
    e  &&  this.magneticPoint  &&  this.view.shapeManager.refreshDimStatus(),
    this.prevPt = this.curPt)
}
,
u.prototype.mousedone = function(e) {

    void 0  ! ==   this.vshape  &&  (this.doTask(!0),
    this.magneticPoint  &&  (this.hideSnaps(),
    this.curPt = this.magneticPoint),
    this.view.mometoManager.checkPoint(),
    a.prototype.mousedone.call(this, e),
    this.vshape = void 0)
}
,
i = u;
function u(e) {

    var t = a.call(this, c.ToolType.editConnector, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t.dragOffsetVec = s.default.vector(),
    t.viewUtil = new l.FrameUtil(e),
    t
}
t.EditConnector = i
}
