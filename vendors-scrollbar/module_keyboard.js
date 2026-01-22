/**
 * Module: module_keyboard
 * Original ID: keyboard
 */

function(e) {

    var t = e.element;
    e.event.bind(e.ownerDocument, "keydown", (function(n) {

        if (!(n.isDefaultPrevented  &&  n.isDefaultPrevented()  ||  n.defaultPrevented)  &&  (s(t, ":hover")  ||  s(e.scrollbarX, ":focus")  ||  s(e.scrollbarY, ":focus"))) {

            var r, a = document.activeElement ? document.activeElement : e.ownerDocument.activeElement;
            if (a) {

                if ("IFRAME"   == =  a.tagName) a = a.contentDocument.activeElement;
                else
                for (; a.shadowRoot;) a = a.shadowRoot.activeElement;
                if (s(r = a, "input, [contenteditable]")  ||  s(r, "select, [contenteditable]")  ||  s(r, "textarea, [contenteditable]")  ||  s(r, "button, [contenteditable]")) return
            }
        var i = 0,
        o = 0;
        switch (n.which) {

            case 37:
            i = n.metaKey ? -e.contentWidth : n.altKey ? -e.containerWidth : -30;
            break;
            case 38:
            o = n.metaKey ? e.contentHeight : n.altKey ? e.containerHeight : 30;
            break;
            case 39:
            i = n.metaKey ? e.contentWidth : n.altKey ? e.containerWidth : 30;
            break;
            case 40:
            o = n.metaKey ? -e.contentHeight : n.altKey ? -e.containerHeight : -30;
            break;
            case 32:
            o = n.shiftKey ? e.containerHeight : -e.containerHeight;
            break;
            case 33:
            o = e.containerHeight;
            break;
            case 34:
            o = -e.containerHeight;
            break;
            case 36:
            o = e.contentHeight;
            break;
            case 35:
            o = -e.contentHeight;
            break;
            default:
            return
        }
    e.settings.suppressScrollX  &&  0  ! ==   i  ||  e.settings.suppressScrollY  &&  0  ! ==   o  ||  (t.scrollTop  -=  o, t.scrollLeft  +=  i, g(e), function(n, r) {

        var a = Math.floor(t.scrollTop);
        if (0   == =  n) {

            if (!e.scrollbarYActive) return !1;
            if (0   == =  a  &&  r > 0  ||  a  >=  e.contentHeight - e.containerHeight  &&  r < 0) return !e.settings.wheelPropagation
        }
    var i = t.scrollLeft;
    if (0   == =  r) {

        if (!e.scrollbarXActive) return !1;
        if (0   == =  i  &&  n < 0  ||  i  >=  e.contentWidth - e.containerWidth  &&  n > 0) return !e.settings.wheelPropagation
    }
return !0
}(i, o)  &&  n.preventDefault())
}
}))
}
