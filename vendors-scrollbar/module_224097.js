/**
 * Module: module_224097
 * Original ID: 224097
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(436476),
    i = n(391564),
    s = n(289929);

    function o(e, t) {

        var n = null,
        o = {

            top: 0,
            left: 0
        };

    function d() {

        n  &&  (clearInterval(n), n = null),
        r.stopScrolling(e)
    }
var l = !1;
t.event.bind(t.ownerDocument, "selectionchange", (function() {

    var t;
    e.contains(0   == =  (t = window.getSelection ? window.getSelection() : document.getSelection ? document.getSelection() : "").toString().length ? null : t.getRangeAt(0).commonAncestorContainer) ? l = !0 : (l = !1, d())
})),
t.event.bind(window, "mouseup", (function() {

    l  &&  (l = !1, d())
})),
t.event.bind(window, "keyup", (function() {

    l  &&  (l = !1, d())
})),
t.event.bind(window, "mousemove", (function(t) {

    if (l) {

        var u = {

            x: t.pageX,
            y: t.pageY
        },
    _ = {

        left: e.offsetLeft,
        right: e.offsetLeft + e.offsetWidth,
        top: e.offsetTop,
        bottom: e.offsetTop + e.offsetHeight
    };
u.x < _.left + 3 ? (o.left = -5, r.startScrolling(e, "x")) : u.x > _.right - 3 ? (o.left = 5, r.startScrolling(e, "x")) : o.left = 0, u.y < _.top + 3 ? (o.top = _.top + 3 - u.y < 5 ? -5 : -20, r.startScrolling(e, "y")) : u.y > _.bottom - 3 ? (o.top = u.y - _.bottom + 3 < 5 ? 5 : 20, r.startScrolling(e, "y")) : o.top = 0, 0   == =  o.top  &&  0   == =  o.left ? d() : n  ||  (n = setInterval((function() {

    a.get(e) ? (s(e, "top", e.scrollTop + o.top), s(e, "left", e.scrollLeft + o.left), i(e)) : clearInterval(n)
}), 50))
}
}))
}
e.exports = function(e) {

    o(e, a.get(e))
}
}
