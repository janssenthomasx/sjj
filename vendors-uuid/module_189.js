/**
 * Module: module_189
 * Original ID: 189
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
}),
e.StoreLogger = void 0;
var i = function(t) {

    function e(e, n) {

        var o = t.call(this, e, n)  ||  this;
        return o.storeCount = null  ==  n ? void 0 : n.storeCount,
        o.logStoreList = [],
        o
    }
return r(e, t),
e.prototype.push = function(e, n, o) {

    var r = t.prototype.push.call(this, e, n, o);
    return r  &&  this.storeLog(r),
    r
},
e.prototype.storeLog = function(t) {

    this.storeCount  &&  (this.logStoreList.push(t), this.storeCount < this.logStoreList.length  &&  this.logStoreList.splice(0, this.logStoreList.length - this.storeCount))
},
e.prototype.getStoreLog = function(t) {

    t = t  ||  this.logStoreList.length;
    var e = Math.max(0, this.logStoreList.length - t);
    return this.logStoreList.slice(e, this.logStoreList.length)
},
e
}(n(183).Logger);
e.StoreLogger = i
}
