/**
 * Module: BaseRobot
 * Original ID: 66
 * Exports: BaseRobot
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseRobot = void 0;
var r = n(8)
,
i = n(2)
,
o = n(13);
a.prototype.checkEnable = function() {

    return this.view.dimManager.mode   == =  o.dimModeEnum.normal
}
,
a.prototype.attachTo = function(e) {

    this.checkEnable()  &&  this.attach(e)
}
,
a.prototype.attach = function(e) {
}
,
a.prototype.hide = function() {

    0 < this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        i.ShapeHelper.restoreShapeMatrix(e)
    }
)),
this.vshapes = [])
}
,
n = a;
function a(e) {

    this.view = e,
    this.shapes = [],
    this.vshapes = [],
    this.rsize = 1.5 * r.DrawParams.Ins.robotSize
}
t.BaseRobot = n
}
