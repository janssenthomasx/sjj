/**
 * Module: module_807263
 * Original ID: 807263
 */

e => {

    "use strict";

    function n(e, n) {

        return e.replace(new RegExp("(^|\\s)" + n + "(?:\\s|$)", "g"), "$1").replace(/\s+/g, " ").replace(/^\s*|\s*$/g, "")
    }
e.exports = function(e, t) {

    e.classList ? e.classList.remove(t) : "string"  ==  typeof e.className ? e.className = n(e.className, t) : e.setAttribute("class", n(e.className  &&  e.className.baseVal  ||  "", t))
}
}
