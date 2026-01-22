/**
 * Module: EditHandleTool
 * Original ID: 217
 * Exports: EditHandleTool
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
t.EditHandleTool = void 0;
var o,
a = n(7),
s = n(1),
l = n(5),
h = n(13);
o = l.EditHardwareOnFrameTool,
i(c, o),
c.prototype.onHardwareEdited = function(e, t) {

    var n,
    r = this;
    o.prototype.onHardwareEdited.call(this, e, t),
    this.sash.isStandalone  &&  this.sash instanceof s.PushSash  &&  this.sash.slide   == =  h.OpenDirection.None  &&  (e = this.sash.hardwareManager,
    n = e.properHingeIndexByHandle(t),
    e.hinges.forEach((function(e) {

        e.edgeIndex = n,
        e.updatePoly(),
        e.draw(r.view)
    }
)),
e.indicator.updatePoly(),
e.indicator.draw(this.view),
this.sash.topFrame.sashManager.sashes.filter((function(e) {

    return e  ! ==   r.sash
}
)).filter((function(e) {

    return e.polyId.equalTo(r.sash.polyId)
}
)).filter((function(e) {

    return e instanceof s.PushSash
}
)).forEach((function(e) {

    e = e.hardwareManager,
    e.handle instanceof s.Handle  &&  (e.handle.alignTo(r.hardware, !0),
    e.handle.updatePoly(),
    e.handle.draw(r.view),
    e.hinges.forEach((function(e) {

        e.edgeIndex = n,
        e.updatePoly(),
        e.draw(r.view)
    }
)),
e.indicator.updatePoly(),
e.indicator.draw(r.view),
e.matchOpenDirection())
}
))),
this.broadcastHandleChange(),
this.broadcastTopViewChange()
}
,
c.prototype.broadcastHandleChange = function() {

    this.view.eventBus.emit({

        type: a.EventType.handle_position_change,
        payload: {

            pid: this.sash.polyId,
            view: this.view
        }
})
}
,
i = c;
function c(e) {

    var t = o.call(this, l.ToolType.editHandle, e)  ||  this;
    return t.view = e,
    t
}
t.EditHandleTool = i
}
