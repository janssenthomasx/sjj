/**
 * Module: module_903984
 * Original ID: 903984
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.get = function(e, t) {

    var i = arguments.length,
    l = o(e);
    return t = a[t] ? "cssFloat" in e.style ? "cssFloat" : "styleFloat" : t,
    1   == =  i ? l : function(e, t, a) {

        if (t = t.toLowerCase(), "auto"   == =  a) {

            if ("height"   == =  t) return e.offsetHeight;
            if ("width"   == =  t) return e.offsetWidth
        }
    t in r  ||  (r[t] = n.test(t));
    return r[t] ? parseFloat(a)  ||  0 : a
}(e, t, l[t]  ||  e.style[t])
},
t.getClientSize = function() {

    var e = document.documentElement.clientWidth,
    t = window.innerHeight  ||  document.documentElement.clientHeight;
    return {

        width: e,
        height: t
    }
},
t.getDocSize = function() {

    var e = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
    t = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    return {

        width: e,
        height: t
    }
},
t.getOffset = function(e) {

    var t = e.getBoundingClientRect(),
    n = document.documentElement;
    return {

        left: t.left + (window.pageXOffset  ||  n.scrollLeft) - (n.clientLeft  ||  document.body.clientLeft  ||  0),
        top: t.top + (window.pageYOffset  ||  n.scrollTop) - (n.clientTop  ||  document.body.clientTop  ||  0)
    }
},
t.getOuterHeight = function(e) {

    if (e   == =  document.body) return window.innerHeight  ||  document.documentElement.clientHeight;
    return e.offsetHeight
},
t.getOuterWidth = function(e) {

    if (e   == =  document.body) return document.documentElement.clientWidth;
    return e.offsetWidth
},
t.getScroll = function() {

    return {

        scrollLeft: Math.max(document.documentElement.scrollLeft, document.body.scrollLeft),
        scrollTop: Math.max(document.documentElement.scrollTop, document.body.scrollTop)
    }
},
t.set = function e(t, r, i) {

    var l = arguments.length;
    if (r = a[r] ? "cssFloat" in t.style ? "cssFloat" : "styleFloat" : r, 3   == =  l) return "number"  ==  typeof i  &&  n.test(r)  &&  (i = "".concat(i, "px")),
    t.style[r] = i,
    i;
    for (var u in r) r.hasOwnProperty(u)  &&  e(t, u, r[u]);
    return o(t)
};
var n = /margin|padding|width|height|max|min|offset/,
r = {

    left: !0,
    top: !0
},
a = {

    cssFloat: 1,
    styleFloat: 1,
    float: 1
};

function o(e) {

    return 1   == =  e.nodeType ? e.ownerDocument.defaultView.getComputedStyle(e, null) : {
    }
}
}
