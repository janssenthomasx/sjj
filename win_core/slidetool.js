/**
 * Module: SlideTool
 * Original ID: 222
 * Exports: SlideTool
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
t.SlideTool = void 0;
var o,
a = n(60);
o = n(57).FenesTool,
i(s, o),
s.prototype.addFenes = function(e) {

    var t = this.name   == =  a.ToolType.shadeSlide ? 26 : void 0;
    this.view.shapeManager.addSlide(e, t),
    this.view.toolManager.releaseTool()
}
,
i = s;
function s() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.SlideTool = i
}
