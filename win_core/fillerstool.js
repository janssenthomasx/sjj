/**
 * Module: FillersTool
 * Original ID: 80
 * Exports: FillersTool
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
t.FillersTool = void 0;
var o,
a = n(5),
s = n(1);
o = a.DragDrawTool,
i(l, o),
l.prototype.invalidFixedArea = function(e, t) {

    return t.usedPoly.some((function(t) {

        return e.polyId.equalTo(t)
    }
))
}
,
l.prototype.changeFillerType = function(e, t) {
}
,
l.prototype.finishDrag = function(e) {

    var t = this
    ,
    n = !1;
    this.view.shapeManager.shapem.forEach((function(r) {

        r.avaiablePoly.forEach((function(i) {

            t.invalidFixedArea(i, r)  ||  (0 < i.polygon.intersect(e.polygon).length  ||  i.polygon.contains(e.polygon))  &&  (t.changeFillerType(r.mulManager.fillerManager, i),
            n = !0)
        }
)),
r.sashManager.allSashes.forEach((function(r) {

    r.avaiablePoly.forEach((function(i) {

        (0 < i.polygon.intersect(e.polygon).length  ||  i.polygon.contains(e.polygon))  &&  (t.changeFillerType(r.mulManager.fillerManager, i),
        n = !0)
    }
))
}
))
}
)),
n ? s.Area.calcSerial(this.view.shapeManager.shapem) : this.view.toolManager.releaseTool()
}
,
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.FillersTool = i
}
