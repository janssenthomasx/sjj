/**
 * Module: module_870661
 * Original ID: 870661
 */

e => {

    "use strict";
    e.exports = function(e, n) {

        return function() {

            for (var t = new Array(arguments.length), r = 0; r < t.length; r++) t[r] = arguments[r];
            return e.apply(n, t)
        }
}
}
