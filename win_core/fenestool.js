/**
 * Module: FenesTool
 * Original ID: 57
 * Exports: FenesTool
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
t.FenesTool = void 0;
var o,
a = n(2);
o = n(5).DragDrawTool,
i(s, o),
s.prototype.addFenes = function(e) {
}
,
s.prototype.finishDrag = function(e) {

    var t = this
    ,
    n = !1;
    this.view.shapeManager.shapem.forEach((function(r) {

        r.avaiablePoly.forEach((function(r) {

            (0 < r.polygon.intersect(e.polygon).length  ||  r.polygon.contains(e.polygon))  &&  (t.addFenes(a.Utils.centroidOfPolygon(r)),
            n = !0)
        }
))
}
)),
n  ||  this.view.toolManager.releaseTool()
}
,
i = s;
function s() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.FenesTool = i
}
