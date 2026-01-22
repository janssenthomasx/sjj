/**
 * Module: module_7319
 * Original ID: 7319
 */

(e, t, i) => {

    var n = i(9414),
    s = i(7544);
    e.exports = function(e) {

        return n.filter(s(e), (function(t) {

            return t.length > 1  ||  1   == =  t.length  &&  e.hasEdge(t[0], t[0])
        }))
}
}
