/**
 * Module: module__W
 * Original ID: %W
 */

A => {

    var t = A.tm_yday + 7 - (A.tm_wday + 6) % 7;
    return B(Math.floor(t / 7), 2)
}
