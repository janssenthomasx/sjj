/**
 * Module: DecorationBarTool
 * Original ID: 247
 * Exports: DecorationBarTool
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
t.DecorationBarTool = void 0;
var o,
a = n(5),
s = n(31);
o = a.DragDrawTool,
i(l, o),
Object.defineProperty(l.prototype, "shouldRelease", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
l.prototype.finishDrag = function(e) {

    var t = this
    ,
    n = !1;
    this.view.shapeManager.shapem.forEach((function(r) {

        r.avaiablePoly.forEach((function(r) {

            var i;
            (0 < r.polygon.intersect(e.polygon).length  ||  r.polygon.contains(e.polygon))  &&  (i = s.DecorationBarCreator.Instance.create(t.name),
            r = new s.DecorationShape(i, r),
            t.view.shapeManager.addDecorationBar(e.box.center, r),
            n = !0)
        }
))
}
)),
n  ||  this.view.toolManager.releaseTool()
}
,
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.DecorationBarTool = i
}
