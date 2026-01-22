/**
 * Module: EditCommercialHandleTool
 * Original ID: 218
 * Exports: EditCommercialHandleTool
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
t.EditCommercialHandleTool = void 0;
var o,
a = n(5);
o = a.EditHardwareOnFrameTool,
i(s, o),
s.prototype.onHardwareEdited = function(e, t) {

    o.prototype.onHardwareEdited.call(this, e, t),
    t = this.sash.hardwareManager,
    t.indicator.updatePoly(),
    t.indicator.draw(this.view)
}
,
i = s;
function s(e) {

    var t = o.call(this, a.ToolType.editCommercialHandle, e)  ||  this;
    return t.view = e,
    t
}
t.EditCommercialHandleTool = i
}
