/**
 * Module: ExtraDimHorizontalTool
 * Original ID: 227
 * Exports: ExtraDimHorizontalTool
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
t.ExtraDimHorizontalTool = void 0;
var o,
a = n(1);
o = n(5).ExtraDimArbitraryTool,
i(s, o),
s.prototype.createDim = function(e) {

    this.extraDim = new a.ExtraDimHorizontal(e[0].clone(), e[0].clone(), e[1]),
    this.extraDim.draw(this.view)
}
,
i = s;
function s(e, t) {

    var n = o.call(this, e, t)  ||  this;
    return n.tool = e,
    n.view = t,
    n
}
t.ExtraDimHorizontalTool = i
}
