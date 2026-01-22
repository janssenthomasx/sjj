/**
 * Module: ScalableFrame
 * Original ID: 142
 * Exports: ScalableFrame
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
t.ScalableFrame = void 0;
var o,
a = n(5),
s = n(1);
o = a.DragDrawTool,
i(l, o),
Object.defineProperty(l.prototype, "clickShape", {

    get: function() {

        return s.PolygonCreator.Ins.rectangleShape(this.curPt)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "shouldRelease", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
l.prototype.finishDrag = function(e) {

    this.view.shapeManager.add(e)
}
,
i = l;
function l(e) {

    return o.call(this, a.ToolType.frame_scalable, e)  ||  this
}
t.ScalableFrame = i
}
