/**
 * Module: module_317
 * Original ID: 317
 */

e => {

    var n = {
    };
e.exports = function(e, t) {

    var o = function(e) {

        if (void 0   == =  n[e]) {

            var t = document.querySelector(e);
            if (window.HTMLIFrameElement  &&  t instanceof window.HTMLIFrameElement) try {

                t = t.contentDocument.head
            } catch (e) {

            t = null
        }
    n[e] = t
}
return n[e]
}(e);
if (!o) throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
o.appendChild(t)
}
}
