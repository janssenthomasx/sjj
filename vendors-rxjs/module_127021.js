/**
 * Module: module_127021
 * Original ID: 127021
 */

e => {

    "use strict";
    e.exports = function(e, t) {

        if (t.styleSheet) t.styleSheet.cssText = e;
        else {

            for (; t.firstChild;) t.removeChild(t.firstChild);
            t.appendChild(document.createTextNode(e))
        }
}
}
