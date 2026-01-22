/**
 * Module: ShadePushSashTool
 * Original ID: 241
 * Exports: ShadePushSashTool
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
t.ShadePushSashTool = void 0;
var o,
a = n(5);
o = n(57).FenesTool,
i(s, o),
s.prototype.addFenes = function(e) {

    this.name   == =  a.ToolType.doubleShadePushSash ? this.view.shapeManager.addDoubleShadePushSash(e) : this.view.shapeManager.addShadePushSash(e)
}
,
i = s;
function s() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.ShadePushSashTool = i
}
