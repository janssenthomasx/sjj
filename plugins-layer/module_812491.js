/**
 * Module: module_812491
 * Original ID: 812491
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getScrollElement = t.getDomIndex = t.closest = void 0;
t.closest = function(e, t, n) {

    for (var i = e; i  &&  n;) {

        var a = i   == =  n  ||  i   == =  document.body;
        if (a  ||  1   == =  i.nodeType  &&  i.matches(t)) {

            a  &&  (i = null);
            break
        }
    i = i.parentNode
}
return i
},
t.getScrollElement = function(e) {

    var t = e;
    if (!t) return null;
    do {

        var n = window.getComputedStyle(t).overflow;
        if (("auto"   == =  n  ||  "scroll"   == =  n)  &&  t  &&  t.nodeType  &&  (t.offsetWidth < t.scrollWidth  ||  t.offsetHeight < t.scrollHeight)) break;
        if (!t  ||  !t.nodeType  ||  t   == =  document.body) {

            t = null;
            break
        }
    t = t.parentNode
} while (t);
return t
},
t.getDomIndex = function(e, t) {

    return e.parentNode ? Array.from(e.parentNode.children).filter((function(e) {

        return ""   == =  t  ||  !e.matches(t)
    })).indexOf(e) : -1
}
}
