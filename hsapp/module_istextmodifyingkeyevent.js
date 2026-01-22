/**
 * Module: module_isTextModifyingKeyEvent
 * Original ID: isTextModifyingKeyEvent
 */

function(e) {

    if (e.altKey  &&  !e.ctrlKey  ||  e.metaKey  ||  e.keyCode  >=  et.F1  &&  e.keyCode  <=  et.F12) return !1;
    switch (e.keyCode) {

        case et.ALT:
        case et.CAPS_LOCK:
        case et.CONTEXT_MENU:
        case et.CTRL:
        case et.DOWN:
        case et.END:
        case et.ESC:
        case et.HOME:
        case et.INSERT:
        case et.LEFT:
        case et.MAC_FF_META:
        case et.META:
        case et.NUMLOCK:
        case et.NUM_CENTER:
        case et.PAGE_DOWN:
        case et.PAGE_UP:
        case et.PAUSE:
        case et.PHANTOM:
        case et.PRINT_SCREEN:
        case et.RIGHT:
        case et.SCROLL_LOCK:
        case et.SHIFT:
        case et.UP:
        case et.VK_NONAME:
        case et.WIN_KEY:
        case et.WIN_KEY_RIGHT:
        return !1;
        case et.WIN_KEY_FF_LINUX:
        return !Qe.isGECKO();
        default:
        return e.keyCode < et.FIRST_MEDIA_KEY  ||  e.keyCode > et.LAST_MEDIA_KEY
    }
}
