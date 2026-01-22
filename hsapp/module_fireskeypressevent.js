/**
 * Module: module_firesKeyPressEvent
 * Original ID: firesKeyPressEvent
 */

function(e, t, i, n, s, o) {

    if (!(Qe.isIE()  ||  Qe.isEDGE()  ||  Qe.isWEBKIT()  &&  Qe.isVersionOrHigher("525"))) return !0;
    if (Qe.isMAC()  &&  s) return et.isCharacterKey(e);
    if (s  &&  !n) return !1;
    Number.isInteger(t)  &&  (t = et.normalizeKeyCode(t));
    const r = t  ==  et.CTRL  ||  t  ==  et.ALT  ||  Qe.isMAC()  &&  t  ==  et.META,
    a = t  ==  et.SHIFT  &&  (n  ||  o);
    if ((!i  ||  Qe.isMAC())  &&  r  ||  Qe.isMAC()  &&  a) return !1;
    if ((Qe.isWEBKIT()  ||  Qe.isEDGE())  &&  n  &&  i) switch (e) {

        case et.BACKSLASH:
        case et.OPEN_SQUARE_BRACKET:
        case et.CLOSE_SQUARE_BRACKET:
        case et.TILDE:
        case et.SEMICOLON:
        case et.DASH:
        case et.EQUALS:
        case et.COMMA:
        case et.PERIOD:
        case et.SLASH:
        case et.APOSTROPHE:
        case et.SINGLE_QUOTE:
        return !1
    }
if (Qe.isIE()  &&  n  &&  t   == =  e) return !1;
switch (e) {

    case et.ENTER:
    return !0;
    case et.ESC:
    return !(Qe.isWEBKIT()  ||  Qe.isEDGE())
}
return et.isCharacterKey(e)
}
