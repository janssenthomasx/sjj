/**
 * Module: KfcSashTool
 * Original ID: 159
 * Exports: KfcSashTool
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
t.KfcSashTool = void 0;
var o,
a = n(57),
s = n(1);
o = a.FenesTool,
i(l, o),
l.prototype.addFenes = function(e) {

    this.view.shapeManager.addKfcSash(e, s.ShapeType.KfcSash)
}
,
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.KfcSashTool = i
}
