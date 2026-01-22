/**
 * Module: module__I
 * Original ID: %I
 */

A => {

    var t = A.tm_hour;
    return 0  ==  t ? t = 12 : t > 12  &&  (t  -=  12),
    B(t, 2)
}
