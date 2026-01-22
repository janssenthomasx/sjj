/**
 * Module: module_4705
 * Original ID: 4705
 */

function(e, t, n) {

    var r = n(8470);
    e.exports = function(e, t) {

        var n = this.__data__,
        i = r(n, e);
        return i < 0 ? (++this.size, n.push([e, t])) : n[i][1] = t,
        this
    }
}
