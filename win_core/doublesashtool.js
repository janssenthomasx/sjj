/**
 * Module: DoubleSashTool
 * Original ID: 161
 * Exports: DoubleSashTool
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
t.DoubleSashTool = void 0;
var o,
a = n(5),
s = n(1);
o = a.FenesTool,
i(l, o),
l.prototype.addFenes = function(e) {

    var t = this;
    this.view.shapeManager.addDoubleSash(e, this.shapeTypes.get(this.name)),
    (this.handleType  ||  this.hingeType)  &&  (this.view.shapeManager.shapem.map((function(e) {

        return e.sashManager.doubleSashes
    }
)).flat().filter((function(t) {

    return t.sashes.find((function(t) {

        return t.hitTest(e)
    }
))
}
)).forEach((function(e) {

    e.sashes.forEach((function(e) {

        t.handleType  &&  (e.hardwareManager.handleType = t.handleType),
        t.hingeType  &&  (e.hardwareManager.hingeType = t.hingeType),
        e.updatePoly(),
        e.draw(t.view)
    }
)),
e.draw(t.view)
}
)),
this.view.shapeManager.optimizeHandleDim(),
this.view.refresh())
}
,
i = l;
function l(e, t, n, r) {

    return t = o.call(this, e, t)  ||  this,
    t.handleType = n,
    t.hingeType = r,
    t.shapeTypes = new Map([[a.ToolType.doubleSash, s.ShapeType.DoubleSash], [a.ToolType.doubleScreen, s.ShapeType.DoubleScreen]]),
    t
}
t.DoubleSashTool = i
}
