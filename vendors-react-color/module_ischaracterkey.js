/**
 * Module: module_isCharacterKey
 * Original ID: isCharacterKey
 */

function(e) {

    if (e  >=  n.ZERO  &&  e  <=  n.NINE) return !0;
    if (e  >=  n.NUM_ZERO  &&  e  <=  n.NUM_MULTIPLY) return !0;
    if (e  >=  n.A  &&  e  <=  n.Z) return !0;
    if (-1  ! ==   window.navigator.userAgent.indexOf("WebKit")  &&  0   == =  e) return !0;
    switch (e) {

        case n.SPACE:
        case n.QUESTION_MARK:
        case n.NUM_PLUS:
        case n.NUM_MINUS:
        case n.NUM_PERIOD:
        case n.NUM_DIVISION:
        case n.SEMICOLON:
        case n.DASH:
        case n.EQUALS:
        case n.COMMA:
        case n.PERIOD:
        case n.SLASH:
        case n.APOSTROPHE:
        case n.SINGLE_QUOTE:
        case n.OPEN_SQUARE_BRACKET:
        case n.BACKSLASH:
        case n.CLOSE_SQUARE_BRACKET:
        return !0;
        default:
        return !1
    }
}
