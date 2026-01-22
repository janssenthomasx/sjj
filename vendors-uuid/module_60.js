/**
 * Module: module_60
 * Original ID: 60
 */

function(t, e, n) {

    "use strict";
    var o,
    r = this  &&  this.__extends  ||  (o = function(t, e) {

        return o = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(t, e) {

        t.__proto__ = e
    }  ||  function(t, e) {

    for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n])
}, o(t, e)
}, function(t, e) {

if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

function n() {

    this.constructor = t
}
o(t, e), t.prototype = null   == =  e ? Object.create(e) : (n.prototype = e.prototype, new n)
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(695),
s = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.lastTraceId = "",
        n
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t = a.uuid(),
    e = this.lastTraceId;
    return this.lastTraceId = t,
    {

        traceId: t,
        lastTraceId: e
    }
},
e.collecterName = "traceId",
e.dataExtend = !0,
e
}(i.default);
e.default = s
}
