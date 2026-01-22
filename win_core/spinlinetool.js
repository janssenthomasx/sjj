/**
 * Module: SpinLineTool
 * Original ID: 209
 * Exports: SpinLineTool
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
t.SpinLineTool = void 0;
var o,
a = n(10),
s = n(60);
o = n(45).DragDrawTool,
i(l, o),
Object.defineProperty(l.prototype, "shouldRelease", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
l.prototype.finishDrag = function(e) {

    var t = this.curPt;
    t = new a.SpinLine(t).create();
    this.view.shapeManager.addMullion(t)
}
,
i = l;
function l(e) {

    return o.call(this, s.ToolType.mullion_spin, e)  ||  this
}
t.SpinLineTool = i
}
