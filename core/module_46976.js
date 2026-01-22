/**
 * Module: module_46976
 * Original ID: 46976
 * Dependencies: wks
 */

(e, t, o) => {

    var i = o(81482),
    n = o(80880),
    r = o(98324),
    a = o(38251),
    s = o(98126),
    l = o(20479),
    c = i.Symbol,
    d = n("wks"),
    h = l ? c.for  ||  c : c  &&  c.withoutSetter  ||  a;
    e.exports = function (e) {

        return r(d, e)  ||  (d[e] = s  &&  r(c, e) ? c[e] : h("Symbol." + e)),
        d[e]
    }
}
