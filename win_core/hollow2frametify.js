/**
 * Module: Hollow2Frametify
 * Original ID: 207
 * Exports: Hollow2Frametify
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
t.Hollow2Frametify = void 0;
var o;
o = n(10).Kfc4Frametify,
i(a, o),
a.prototype.innerPolygons = function(e) {

    var t = this.inner0Polygon(e)
    ,
    n = this.inner1Polygon(e);
    return n.polyId.pos = 0,
    e = this.inner2Polygon(e),
    e.polyId.pos = 1,
    this._innerPolygons = [t,
        n,
        e],
    [t,
        n,
        e]
}
,
i = a;
function a() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.Hollow2Frametify = i
}
