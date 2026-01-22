/**
 * Module: EditHardwareTool
 * Original ID: 115
 * Exports: EditHardwareTool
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditHardwareTool = void 0;
var o,
a = n(2);
o = n(5).Tool,
i(s, o),
Object.defineProperty(s.prototype, "manager", {

    get: function() {

        return this.hardware.manager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "sash", {

    get: function() {

        return this.manager.sash
    },
enumerable: !1,
configurable: !0
}),
s.prototype.dragstart = function(e) {

    o.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.hardware = this.vshape.attrs.robot
}
,
s.prototype.dragmove = function(e) {

    var t = this;
    o.prototype.dragmove.call(this, e),
    this.vshape  &&  a.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        t.vshape  &&  void 0  ! ==   t.hardware  &&  (t.detectHardwareSnap(),
        t.doTask(!0))
    }
))
}
,
s.prototype.mousedone = function(e) {

    void 0  ! ==   this.hardware  &&  (this.magneticPoint  &&  (this.hideSnaps(),
    this.curPt = this.magneticPoint),
    this.doTask(!1),
    this.view.mometoManager.checkPoint(),
    this.vshape  &&  a.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.hardware = void 0,
    this.vshape = void 0,
    o.prototype.mousedone.call(this, e))
}
,
s.prototype.detectHardwareSnap = function() {

    var e = this;
    this.hideSnaps(),
    this.magneticPoint = void 0;
    var t = this.hardware.allSameHardwares().map((function(t) {

        return t.snapHardware(e.hardware, e.curPt)
    }
)).filter((function(e) {

    return void 0  ! ==   e
}
));
0  ! ==   t.length  &&  (this.displaySnap(t[0].snapLine.start, t[0].snapLine.end),
this.magneticPoint = t[0].snapLine.end)
}
,
i = s;
function s(e, t) {

    return e = o.call(this, e, t)  ||  this,
    e.view = t,
    e
}
t.EditHardwareTool = i
}
