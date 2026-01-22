/**
 * Module: Empty
 * Original ID: 360
 * Exports: Empty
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
t.Empty = void 0;
var o,
a = n(1);
o = a.Filler,
i(s, o),
s.prototype.toJSON = function() {

    return {

        type: this.type,
        pid: this.polygon.polyId.toJSON()
    }
}
,
s.prototype.deserialize = function(e) {
}
,
i = s;
function s(e, t) {

    return t = o.call(this, e, t, a.ShapeType.None, e.type)  ||  this,
    t.host = e,
    t
}
t.Empty = i
}
