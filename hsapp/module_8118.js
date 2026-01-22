/**
 * Module: module_8118
 * Original ID: 8118
 */

(e, t, i) => {

    "use strict";
    var n = i(9399);

    function s(e) {

        if ("function"  !=  typeof e) throw new TypeError("executor must be a function.");
        var t;
        this.promise = new Promise((function(e) {

            t = e
        }));
    var i = this;
    e((function(e) {

        i.reason  ||  (i.reason = new n(e), t(i.reason))
    }))
}
s.prototype.throwIfRequested = function() {

    if (this.reason) throw this.reason
},
s.source = function() {

    var e;
    return {

        token: new s((function(t) {

            e = t
        })),
    cancel: e
}
},
e.exports = s
}
