/**
 * Module: module_194586
 * Original ID: 194586
 */

(e, t, n) => {

    "use strict";
    var r = n(194243),
    a = {
    };
a.create = function(e, t) {

    var n = document.createElement(e);
    return n.className = t,
    n
},
a.appendTo = function(e, t) {

    return t.appendChild(e),
    e
},
a.css = function(e, t, n) {

    return "object"   == =  r(t) ? function(e, t) {

        for (var n in t) {

            var r = t[n];
            "number"  ==  typeof r  &&  (r = r.toString() + "px"),
            e.style[n] = r
        }
    return e
}(e, t) : void 0   == =  n ? function(e, t) {

return window.getComputedStyle(e)[t]
}(e, t) : function(e, t, n) {

return "number"  ==  typeof n  &&  (n = n.toString() + "px"),
e.style[t] = n,
e
}(e, t, n)
},
a.matches = function(e, t) {

    return void 0  ! ==   e.matches ? e.matches(t) : e.msMatchesSelector(t)
},
a.remove = function(e) {

    void 0  ! ==   e.remove ? e.remove() : e.parentNode  &&  e.parentNode.removeChild(e)
},
a.queryChildren = function(e, t) {

    return Array.prototype.filter.call(e.childNodes, (function(e) {

        return a.matches(e, t)
    }))
},
e.exports = a
}
