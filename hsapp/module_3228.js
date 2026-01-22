/**
 * Module: module_3228
 * Original ID: 3228
 */

(e, t, i) => {

    "use strict";
    var n = i(8127);

    function s() {

        this.handlers = []
    }
s.prototype.use = function(e, t) {

    return this.handlers.push({

        fulfilled: e,
        rejected: t
    }),
this.handlers.length - 1
},
s.prototype.eject = function(e) {

    this.handlers[e]  &&  (this.handlers[e] = null)
},
s.prototype.forEach = function(e) {

    n.forEach(this.handlers, (function(t) {

        null  ! ==   t  &&  e(t)
    }))
},
e.exports = s
}
