/**
 * Module: SashTool
 * Original ID: 156
 * Exports: SashTool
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
t.SashTool = void 0;
var o,
a = n(5),
s = n(57),
l = n(1);
o = s.FenesTool,
i(h, o),
h.prototype.addFenes = function(e) {

    var t = this;
    this.view.shapeManager.addSash(e, this.shapeTypes.get(this.name)),
    (this.handleType  ||  this.hingeType)  &&  (this.view.shapeManager.shapem.map((function(e) {

        return e.sashManager.sashes
    }
)).flat().filter((function(t) {

    return t.hitTest(e)
}
)).forEach((function(e) {

    t.handleType  &&  (e.hardwareManager.handleType = t.handleType),
    t.hingeType  &&  (e.hardwareManager.hingeType = t.hingeType),
    e.updatePoly(),
    e.draw(t.view),
    e.draw(t.view)
}
)),
this.view.shapeManager.optimizeHandleDim(),
this.view.refresh())
}
,
i = h;
function h(e, t, n, r) {

    return t = o.call(this, e, t)  ||  this,
    t.handleType = n,
    t.hingeType = r,
    t.shapeTypes = new Map([[a.ToolType.sash, l.ShapeType.Sash], [a.ToolType.screen, l.ShapeType.Screen], [a.ToolType.guardSash, l.ShapeType.GuardSash]]),
    t
}
t.SashTool = i
}
