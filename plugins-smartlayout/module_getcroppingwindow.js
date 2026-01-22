/**
 * Module: module_getCroppingWindow
 * Original ID: getCroppingWindow
 */

function(e) {

    var t,
    n,
    o = $(window).height() - 82;
    return [t = (n = .7 * o) * e,
        n,
        $(window).width() / 2 - t / 2,
        o / 2 - n / 2]
}
