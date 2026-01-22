/**
 * Module: module_9399
 * Original ID: 9399
 */

e => {

    "use strict";

    function t(e) {

        this.message = e
    }
t.prototype.toString = function() {

    return "Cancel" + (this.message ? ": " + this.message : "")
},
t.prototype.__CANCEL__ = !0,
e.exports = t
}
