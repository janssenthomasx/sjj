/**
 * Module: module_normalizeGeckoKeyCode
 * Original ID: normalizeGeckoKeyCode
 */

function(e) {

    switch (e) {

        case et.FF_EQUALS:
        return et.EQUALS;
        case et.FF_SEMICOLON:
        return et.SEMICOLON;
        case et.FF_DASH:
        return et.DASH;
        case et.MAC_FF_META:
        return et.META;
        case et.WIN_KEY_FF_LINUX:
        return et.WIN_KEY;
        default:
        return e
    }
}
