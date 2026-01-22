/**
 * Module: module__Qos
 * Original ID: /Qos
 */

function(A, t, e) {

    (function(A) {

        var g = void 0  ! ==   A  &&  A  ||  "undefined"  !=  typeof self  &&  self  ||  window,
        I = Function.prototype.apply;

        function i(A, t) {

            this._id = A, this._clearFn = t
        }
    t.setTimeout = function() {

        return new i(I.call(setTimeout, g, arguments), clearTimeout)
    }, t.setInterval = function() {

    return new i(I.call(setInterval, g, arguments), clearInterval)
}, t.clearTimeout = t.clearInterval = function(A) {

A  &&  A.close()
}, i.prototype.unref = i.prototype.ref = function() {
}, i.prototype.close = function() {

this._clearFn.call(g, this._id)
}, t.enroll = function(A, t) {

clearTimeout(A._idleTimeoutId), A._idleTimeout = t
}, t.unenroll = function(A) {

clearTimeout(A._idleTimeoutId), A._idleTimeout = -1
}, t._unrefActive = t.active = function(A) {

clearTimeout(A._idleTimeoutId);
var t = A._idleTimeout;
t  >=  0  &&  (A._idleTimeoutId = setTimeout((function() {

    A._onTimeout  &&  A._onTimeout()
}), t))
}, e("gIIS"), t.setImmediate = "undefined"  !=  typeof self  &&  self.setImmediate  ||  void 0  ! ==   A  &&  A.setImmediate  ||  this  &&  this.setImmediate, t.clearImmediate = "undefined"  !=  typeof self  &&  self.clearImmediate  ||  void 0  ! ==   A  &&  A.clearImmediate  ||  this  &&  this.clearImmediate
}).call(this, e("fRV1"))
}
