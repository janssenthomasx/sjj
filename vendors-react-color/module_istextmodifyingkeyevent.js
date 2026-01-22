/**
 * Module: module_isTextModifyingKeyEvent
 * Original ID: isTextModifyingKeyEvent
 */

function(e) {

    var t = e.keyCode;
    if (e.altKey  &&  !e.ctrlKey  ||  e.metaKey  ||  t  >=  n.F1  &&  t  <=  n.F12) return !1;
    switch (t) {

        case n.ALT:
        case n.CAPS_LOCK:
        case n.CONTEXT_MENU:
        case n.CTRL:
        case n.DOWN:
        case n.END:
        case n.ESC:
        case n.HOME:
        case n.INSERT:
        case n.LEFT:
        case n.MAC_FF_META:
        case n.META:
        case n.NUMLOCK:
        case n.NUM_CENTER:
        case n.PAGE_DOWN:
        case n.PAGE_UP:
        case n.PAUSE:
        case n.PRINT_SCREEN:
        case n.RIGHT:
        case n.SHIFT:
        case n.UP:
        case n.WIN_KEY:
        case n.WIN_KEY_RIGHT:
        return !1;
        default:
        return !0
    }
}
