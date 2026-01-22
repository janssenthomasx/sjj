/**
 * Module: module__U
 * Original ID: %U
 */

A => {

    var t = A.tm_yday + 7 - A.tm_wday;
    return B(Math.floor(t / 7), 2)
}
