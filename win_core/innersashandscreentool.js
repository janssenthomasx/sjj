/**
 * Module: InnerSashAndScreenTool
 * Original ID: 157
 * Exports: InnerSashAndScreenTool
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
t.InnerSashAndScreenTool = void 0;
var o,
a = n(5),
s = n(7),
l = n(13),
h = n(1);
o = a.FenesTool,
i(c, o),
c.prototype.addFenes = function(e) {

    var t = this;
    this.view.shapeManager.addSash(e, h.ShapeType.Screen),
    this.view.shapeManager.addSash(e, h.ShapeType.Sash),
    this.view.shapeManager.shapem.map((function(e) {

        return e.sashManager.sashes
    }
)).flat().filter((function(t) {

    return t.hitTest(e)
}
)).forEach((function(e) {

    e.hardwareManager.openToward = l.OpenToward.Inward,
    e.hardwareManager.updatePoly(),
    e.draw(t.view),
    t.broadcastTopViewChange(e.topFrame)
}
)),
this.view.refresh()
}
,
c.prototype.broadcastTopViewChange = function(e) {

    this.view.eventBus.emit({

        type: s.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: e
        }
})
}
,
i = c;
function c() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.InnerSashAndScreenTool = i
}
