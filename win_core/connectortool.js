/**
 * Module: ConnectorTool
 * Original ID: 236
 * Exports: ConnectorTool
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
t.ConnectorTool = void 0;
var o;
o = n(45).DragDrawTool,
i(a, o),
a.prototype.restart = function() {

    o.prototype.restart.call(this),
    this.view.toolManager.releaseTool()
}
,
a.prototype.finishDrag = function(e) {

    this.view.shapeManager.addConnector(this.curPt)
}
,
i = a;
function a(e, t) {

    return e = o.call(this, e, t)  ||  this,
    e.view = t,
    e
}
t.ConnectorTool = i
}
