/**
 * Module: module_isCharacterKey
 * Original ID: isCharacterKey
 */

function(e) {

    if (e  >=  et.ZERO  &&  e  <=  et.NINE) return !0;
    if (e  >=  et.NUM_ZERO  &&  e  <=  et.NUM_MULTIPLY) return !0;
    if (e  >=  et.A  &&  e  <=  et.Z) return !0;
    if ((Qe.isWEBKIT()  ||  Qe.isEDGE())  &&  0  ==  e) return !0;
    switch (e) {

        case et.SPACE:
        case et.PLUS_SIGN:
        case et.QUESTION_MARK:
        case et.AT_SIGN:
        case et.NUM_PLUS:
        case et.NUM_MINUS:
        case et.NUM_PERIOD:
        case et.NUM_DIVISION:
        case et.SEMICOLON:
        case et.FF_SEMICOLON:
        case et.DASH:
        case et.EQUALS:
        case et.FF_EQUALS:
        case et.COMMA:
        case et.PERIOD:
        case et.SLASH:
        case et.APOSTROPHE:
        case et.SINGLE_QUOTE:
        case et.OPEN_SQUARE_BRACKET:
        case et.BACKSLASH:
        case et.CLOSE_SQUARE_BRACKET:
        return !0;
        default:
        return !1
    }
}
