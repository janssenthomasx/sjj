/**
 * Module: module_35710
 * Original ID: 35710
 */

(e, t, o) => {

    "use strict";
    var i = o(77064);
    e.exports = function () {

        var e = i(this),
        t = "";
        return e.hasIndices  &&  (t  +=  "d"),
        e.global  &&  (t  +=  "g"),
        e.ignoreCase  &&  (t  +=  "i"),
        e.multiline  &&  (t  +=  "m"),
        e.dotAll  &&  (t  +=  "s"),
        e.unicode  &&  (t  +=  "u"),
        e.unicodeSets  &&  (t  +=  "v"),
        e.sticky  &&  (t  +=  "y"),
        t
    }
}
