/**
 * Module: module_6935
 * Original ID: 6935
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
