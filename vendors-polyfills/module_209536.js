/**
 * Module: module_209536
 * Original ID: 209536
 */

(e, n, t) => {

    "use strict";
    var r = t(295843);

    function a() {

        this.handlers = []
    }
a.prototype.use = function(e, n) {

    return this.handlers.push({

        fulfilled: e,
        rejected: n
    }),
this.handlers.length - 1
},
a.prototype.eject = function(e) {

    this.handlers[e]  &&  (this.handlers[e] = null)
},
a.prototype.forEach = function(e) {

    r.forEach(this.handlers, (function(n) {

        null  ! ==   n  &&  e(n)
    }))
},
e.exports = a
}
