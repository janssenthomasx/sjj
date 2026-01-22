/**
 * Module: EditCrossHandleTool
 * Original ID: 219
 * Exports: EditCrossHandleTool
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
t.EditCrossHandleTool = void 0;
var o,
a = n(5),
s = n(115),
l = n(1);
o = s.EditHardwareTool,
i(h, o),
h.prototype.doTask = function() {

    var e,
    t = this;
    void 0  ! ==   this.hardware  &&  ((e = this.hardware.manager.sash).parent instanceof l.DoubleKfcSash ? e.parent.sashes.forEach((function(e) {

        e = e.hardwareManager.handle,
        e.offsetPoint = t.curPt,
        e.updatePoly(),
        e.draw(t.view)
    }
)) : (this.hardware.offsetPoint = this.curPt,
this.hardware.updatePoly(),
this.hardware.draw(this.view)))
}
,
i = h;
function h(e) {

    var t = o.call(this, a.ToolType.editCrossHandle, e)  ||  this;
    return t.view = e,
    t
}
t.EditCrossHandleTool = i
}
