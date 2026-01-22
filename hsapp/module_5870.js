/**
 * Module: module_5870
 * Original ID: 5870
 */

e => {

    var t = "\\ud800-\\udfff",
    i = "[" + t + "]",
    n = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
    s = "\\ud83c[\\udffb-\\udfff]",
    o = "[^" + t + "]",
    r = "(?:\\ud83c[\\udde6-\\uddff]){
        2
    }",
a = "[\\ud800-\\udbff][\\udc00-\\udfff]",
l = "(?:" + n + "|" + s + ")?",
c = "[\\ufe0e\\ufe0f]?",
h = c + l + "(?:\\u200d(?:" + [o,
    r,
    a].join("|") + ")" + c + l + ")*",
d = "(?:" + [o + n + "?",
    n,
    r,
    a,
    i].join("|") + ")",
u = RegExp(s + "(?=" + s + ")|" + d + h, "g");
e.exports = function(e) {

    for (var t = u.lastIndex = 0; u.test(e);) ++t;
    return t
}
}
