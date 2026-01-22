/**
 * Module: GlassHoleTool
 * Original ID: 264
 * Exports: GlassHoleTool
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
t.GlassHoleTool = void 0;
var o,
a = n(1),
s = n(5);
o = s.Tool,
i(l, o),
l.prototype.mouseup = function(e) {

    var t = this;
    o.prototype.mouseup.call(this, e),
    e = this.fetchGlasses().find((function(e) {

        return e.polygon.contains(t.curPt)
    }
)),
e  &&  (e.makeHole(this.curPt, "100"),
e.draw(this.view),
this.view.refresh(),
this.view.mometoManager.checkPoint(),
this.view.toolManager.releaseTool())
}
,
l.prototype.fetchGlasses = function() {

    var e = [];
    return this.view.shapeManager.shapem.forEach((function(t) {

        t.mulManager.glasses.forEach((function(t) {

            t instanceof a.Glass  &&  e.push(t)
        }
)),
t.sashManager.allSashes.forEach((function(t) {

    t.mulManager.glasses.forEach((function(t) {

        t instanceof a.Glass  &&  e.push(t)
    }
))
}
))
}
)),
e
}
,
i = l;
function l(e) {

    var t = o.call(this, s.ToolType.glassHole, e)  ||  this;
    return t.view = e,
    t
}
t.GlassHoleTool = i
}
