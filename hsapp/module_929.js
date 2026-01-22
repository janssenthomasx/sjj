/**
 * Module: module_929
 * Original ID: 929
 */

e => {

    "use strict";
    e.exports = function(e, t) {

        return function() {

            for (var i = new Array(arguments.length), n = 0; n < i.length; n++) i[n] = arguments[n];
            return e.apply(t, i)
        }
}
}
