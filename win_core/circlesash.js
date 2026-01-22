/**
 * Module: CircleSash
 * Original ID: 392
 * Exports: CircleSash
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
t.CircleSash = void 0;
var o,
a = n(13),
s = n(1);
o = s.Sash,
i(l, o),
i = l;
function l(e, t, n) {

    return n = o.call(this, e, t, n, s.ShapeType.CircleSash)  ||  this,
    n.hardwareManager = new a.CirclePushSashHardwareManager(n).create(),
    n
}
t.CircleSash = i
}
