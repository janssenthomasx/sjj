/**
 * Module: NoteTool
 * Original ID: 234
 * Exports: NoteTool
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
t.NoteTool = void 0;
var o,
a = n(5);
o = a.Tool,
i(s, o),
s.prototype.mouseup = function(e) {

    var t,
    n = this;
    o.prototype.mouseup.call(this, e),
    e = void 0   == =  window.TouchEvent ? (t = (e instanceof MouseEvent ? e : e.changedTouches[0]).pageX,
    (e instanceof MouseEvent ? e : e.changedTouches[0]).pageY) : (t = (e instanceof TouchEvent ? e.changedTouches[0] : e).pageX,
    (e instanceof TouchEvent ? e.changedTouches[0] : e).pageY),
    this.showEditor(t, e, "", (function(e) {

        n.view.shapeManager.addNote(e, n.curPt),
        n.view.mometoManager.checkPoint(),
        n.view.toolManager.releaseTool()
    }
))
}
,
i = s;
function s(e) {

    var t = o.call(this, a.ToolType.note, e)  ||  this;
    return t.view = e,
    t
}
t.NoteTool = i
}
