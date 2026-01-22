/**
 * Module: module_69278
 * Original ID: 69278
 */

(e, t, o) => {

    var i = o(87524),
    n = o(81482).RegExp,
    r = i((function () {

        var e = n("a", "y");
        return e.lastIndex = 2, null  !=  e.exec("abcd")
    })),
a = r  ||  i((function () {

    return !n("a", "y").sticky
})),
s = r  ||  i((function () {

    var e = n("^r", "gy");
    return e.lastIndex = 2, null  !=  e.exec("str")
}));
e.exports = {

    BROKEN_CARET: s,
    MISSED_STICKY: a,
    UNSUPPORTED_Y: r
}
}
