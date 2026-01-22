/**
 * Module: module_41
 * Original ID: 41
 */

function(e, t, n) {

    var o = t[n];
    o.setState(e.tag, e.substitution.ligGlyph);
    for (var r = e.substitution.components.length, a = 0; a < r; a++)(o = t[n + a + 1]).setState("deleted", !0)
}
