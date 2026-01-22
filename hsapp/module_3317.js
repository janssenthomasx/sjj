/**
 * Module: module_3317
 * Original ID: 3317
 */

e => {

    "use strict";
    var t = {
    };
e.exports = function(e, i) {

    var n = function(e) {

        if (void 0   == =  t[e]) {

            var i = document.querySelector(e);
            if (window.HTMLIFrameElement  &&  i instanceof window.HTMLIFrameElement) try {

                i = i.contentDocument.head
            } catch (e) {

            i = null
        }
    t[e] = i
}
return t[e]
}(e);
if (!n) throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
n.appendChild(i)
}
}
