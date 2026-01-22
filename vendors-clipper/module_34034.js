/**
 * Module: module_34034
 * Original ID: 34034
 */

A => {

    var t = "\\ud800-\\udfff",
    e = "[" + t + "]",
    r = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
    n = "\\ud83c[\\udffb-\\udfff]",
    i = "[^" + t + "]",
    o = "(?:\\ud83c[\\udde6-\\uddff]){
        2
    }",
a = "[\\ud800-\\udbff][\\udc00-\\udfff]",
g = "(?:" + r + "|" + n + ")" + "?",
I = "[\\ufe0e\\ufe0f]?",
s = I + g + ("(?:\\u200d(?:" + [i, o, a].join("|") + ")" + I + g + ")*"),
u = "(?:" + [i + r + "?",
    r,
    o,
    a,
    e].join("|") + ")",
C = RegExp(n + "(?=" + n + ")|" + u + s, "g");
A.exports = function(A) {

    for (var t = C.lastIndex = 0; C.test(A);) ++t;
    return t
}
}
