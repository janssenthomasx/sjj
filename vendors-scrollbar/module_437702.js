/**
 * Module: module_437702
 * Original ID: 437702
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(194586),
    i = n(436476),
    s = n(391564),
    o = n(289929);

    function d(e, t) {

        var n = !1;
        t.event.bind(e, "mouseenter", (function() {

            n = !0
        })),
    t.event.bind(e, "mouseleave", (function() {

        n = !1
    }));
var i = !1;
t.event.bind(t.ownerDocument, "keydown", (function(d) {

    if (!(d.isDefaultPrevented  &&  d.isDefaultPrevented()  ||  d.defaultPrevented)) {

        var l = a.matches(t.scrollbarX, ":focus")  ||  a.matches(t.scrollbarY, ":focus");
        if (n  ||  l) {

            var u = document.activeElement ? document.activeElement : t.ownerDocument.activeElement;
            if (u) {

                if ("IFRAME"   == =  u.tagName) u = u.contentDocument.activeElement;
                else
                for (; u.shadowRoot;) u = u.shadowRoot.activeElement;
                if (r.isEditable(u)) return
            }
        var _ = 0,
        c = 0;
        switch (d.which) {

            case 37:
            _ = d.metaKey ? -t.contentWidth : d.altKey ? -t.containerWidth : -30;
            break;
            case 38:
            c = d.metaKey ? t.contentHeight : d.altKey ? t.containerHeight : 30;
            break;
            case 39:
            _ = d.metaKey ? t.contentWidth : d.altKey ? t.containerWidth : 30;
            break;
            case 40:
            c = d.metaKey ? -t.contentHeight : d.altKey ? -t.containerHeight : -30;
            break;
            case 33:
            c = 90;
            break;
            case 32:
            c = d.shiftKey ? 90 : -90;
            break;
            case 34:
            c = -90;
            break;
            case 35:
            c = d.ctrlKey ? -t.contentHeight : -t.containerHeight;
            break;
            case 36:
            c = d.ctrlKey ? e.scrollTop : t.containerHeight;
            break;
            default:
            return
        }
    o(e, "top", e.scrollTop - c), o(e, "left", e.scrollLeft + _), s(e), i = function(n, r) {

        var a = e.scrollTop;
        if (0   == =  n) {

            if (!t.scrollbarYActive) return !1;
            if (0   == =  a  &&  r > 0  ||  a  >=  t.contentHeight - t.containerHeight  &&  r < 0) return !t.settings.wheelPropagation
        }
    var i = e.scrollLeft;
    if (0   == =  r) {

        if (!t.scrollbarXActive) return !1;
        if (0   == =  i  &&  n < 0  ||  i  >=  t.contentWidth - t.containerWidth  &&  n > 0) return !t.settings.wheelPropagation
    }
return !0
}(_, c), i  &&  d.preventDefault()
}
}
}))
}
e.exports = function(e) {

    d(e, i.get(e))
}
}
