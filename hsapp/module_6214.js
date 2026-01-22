/**
 * Module: module_6214
 * Original ID: 6214
 */

(e, t, i) => {

    var n = i(6190),
    s = i(8751),
    o = i(5490),
    r = n ? n.isConcatSpreadable : void 0;
    e.exports = function(e) {

        return o(e)  ||  s(e)  ||  !!(r  &&  e  &&  e[r])
    }
}
