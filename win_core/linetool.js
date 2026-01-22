/**
 * Module: LineTool
 * Original ID: 144
 * Exports: LineTool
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
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.LineTool = void 0;
var a,
s = o(n(0)),
l = n(5);
a = l.Tool,
i(h, a),
h.prototype.mouseup = function(e) {

    var t = this.curPt;
    this.view.shapeManager.addMullion(new s.default.Line(t, this.norm)),
    this.view.mometoManager.checkPoint()
}
,
i = h;
function h(e, t) {

    var n = a.call(this, l.ToolType.mullion_horizontal, e)  ||  this;
    return n.view = e,
    n.norm = t,
    n
}
t.LineTool = i
}
