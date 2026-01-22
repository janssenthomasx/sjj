/**
 * Module: module__z
 * Original ID: %z
 */

A => {

    var t = A.tm_gmtoff,
    e = t  >=  0;
    return t = (t = Math.abs(t) / 60) / 60 * 100 + t % 60,
    (e ? "+" : "-") + String("0000" + t).slice(-4)
}
