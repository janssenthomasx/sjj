/**
 * Module: module_578338
 * Original ID: 578338
 */

(e, n, t) => {

    "use strict";
    var r = t(582459);

    function a(e) {

        if ("function"  !=  typeof e) throw new TypeError("executor must be a function.");
        var n;
        this.promise = new Promise((function(e) {

            n = e
        }));
    var t = this;
    e((function(e) {

        t.reason  ||  (t.reason = new r(e), n(t.reason))
    }))
}
a.prototype.throwIfRequested = function() {

    if (this.reason) throw this.reason
},
a.source = function() {

    var e;
    return {

        token: new a((function(n) {

            e = n
        })),
    cancel: e
}
},
e.exports = a
}
