/**
 * Module: PanTool
 * Original ID: 138
 * Exports: PanTool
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
t.PanTool = void 0;
var o,
a = n(5);
o = a.Tool,
i(s, o),
i = s;
function s(e) {

    var t = o.call(this, a.ToolType.pan, e)  ||  this;
    return t.view = e,
    t.view.canvas.draggable(!0),
    t
}
t.PanTool = i
}
