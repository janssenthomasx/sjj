/**
 * Module: DoorPolygon
 * Original ID: 328
 * Exports: DoorPolygon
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
t.DoorPolygon = void 0;
var o,
a = n(11),
s = n(17);
o = s.SingleTrackPolygon,
i(l, o),
l.prototype.toJSON = function() {

    var e = o.prototype.toJSON.call(this);
    return e.type = s.PolyType.door,
    e
}
,
l.prototype._clone = function() {

    var e = new l(this.position);
    return e.pullingHeight = this.pullingHeight,
    e
}
,
i = l;
function l() {

    var e = null  ! ==   o  &&  o.apply(this, arguments)  ||  this;
    return e.hidden = [a.Direction.Down],
    e
}
t.DoorPolygon = i
}
