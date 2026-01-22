/**
 * Module: module_833588
 * Original ID: 833588
 */

(e, t, n) => {

    "use strict";
    var r = n(194586),
    a = t.toInt = function(e) {

        return parseInt(e, 10)  ||  0
    };

function i(e) {

    return ["ps--in-scrolling"].concat(void 0   == =  e ? ["ps--x", "ps--y"] : ["ps--" + e])
}
t.isEditable = function(e) {

    return r.matches(e, "input, [contenteditable]")  ||  r.matches(e, "select, [contenteditable]")  ||  r.matches(e, "textarea, [contenteditable]")  ||  r.matches(e, "button, [contenteditable]")
},
t.removePsClasses = function(e) {

    for (var t = 0; t < e.classList.length; t++) {

        var n = e.classList[t];
        0   == =  n.indexOf("ps-")  &&  e.classList.remove(n)
    }
},
t.outerWidth = function(e) {

    return a(r.css(e, "width")) + a(r.css(e, "paddingLeft")) + a(r.css(e, "paddingRight")) + a(r.css(e, "borderLeftWidth")) + a(r.css(e, "borderRightWidth"))
},
t.startScrolling = function(e, t) {

    for (var n = i(t), r = 0; r < n.length; r++) e.classList.add(n[r])
},
t.stopScrolling = function(e, t) {

    for (var n = i(t), r = 0; r < n.length; r++) e.classList.remove(n[r])
},
t.env = {

    isWebKit: "undefined"  !=  typeof document  &&  "WebkitAppearance" in document.documentElement.style,
    supportsTouch: "undefined"  !=  typeof window  &&  ("ontouchstart" in window  ||  window.DocumentTouch  &&  document instanceof window.DocumentTouch),
    supportsIePointer: "undefined"  !=  typeof window  &&  null  ! ==   window.navigator.msMaxTouchPoints
}
}
