/**
 * Module: module_446898
 * Original ID: 446898
 */

(e, n, t) => {

    var r = t(339192),
    a = t(367794),
    o = t(791914),
    i = t(447753),
    l = t(906680),
    c = t(262889),
    s = r.Symbol,
    u = a("wks"),
    d = c ? s.for  ||  s : s  &&  s.withoutSetter  ||  i;
    e.exports = function(e) {

        return o(u, e)  ||  (u[e] = l  &&  o(s, e) ? s[e] : d("Symbol." + e)),
        u[e]
    }
}
