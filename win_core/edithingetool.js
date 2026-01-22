/**
 * Module: EditHingeTool
 * Original ID: 216
 * Exports: EditHingeTool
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
t.EditHingeTool = void 0;
var o,
a = n(1),
s = n(5),
l = n(13);
o = s.EditHardwareOnFrameTool,
i(h, o),
h.prototype.onHardwareEdited = function(e, t) {

    var n,
    r,
    i = this;
    this.sash.isStandalone  &&  this.sash instanceof a.PushSash  &&  ((n = this.sash.hardwareManager).hinges.forEach((function(e) {

        e.edgeIndex = t,
        e.updatePoly(),
        e.draw(i.view)
    }
)),
n.handle instanceof a.Handle  &&  (r = n.properHandleIndexByHinge(t),
n.handle.edgeIndex = r,
n.handle.updatePoly(),
n.handle.draw(this.view)),
n.indicator.updatePoly(),
n.indicator.draw(this.view),
this.sash.topFrame.sashManager.sashes.filter((function(e) {

    return e  ! ==   i.sash
}
)).filter((function(e) {

    return e.polyId.equalTo(i.sash.polyId)
}
)).filter((function(e) {

    return e instanceof a.PushSash
}
)).forEach((function(e) {

    e = e.hardwareManager,
    e.handle instanceof a.Handle  &&  (e.handle.alignTo(i.hardware, !0),
    e.handle.updatePoly(),
    e.handle.draw(i.view),
    e.hinges.forEach((function(e, t) {

        e.alignTo(n.hinges[t]),
        e.updatePoly(),
        e.draw(i.view)
    }
)),
e.indicator.updatePoly(),
e.indicator.draw(i.view),
e.matchOpenDirection())
}
))),
this.sash.topFrame.sashManager.allSashes.filter((function(e) {

    return e  ! ==   i.sash
}
)).filter((function(e) {

    return e.polyId.equalTo(i.sash.polyId)
}
)).map((function(e) {

    return e.hardwareManager
}
)).filter((function(e) {

    return e instanceof l.PushSashHardwareManager  ||  e instanceof l.FoldHardwareManager
}
)).forEach((function(e) {

    var t = i.sash.hardwareManager;
    e.hinges.forEach((function(e, n) {

        e.alignTo(t.hinges[n]),
        e.updatePoly(),
        e.draw(i.view)
    }
))
}
)),
this.broadcastTopViewChange()
}
,
i = h;
function h(e) {

    var t = o.call(this, s.ToolType.editHinge, e)  ||  this;
    return t.view = e,
    t
}
t.EditHingeTool = i
}
