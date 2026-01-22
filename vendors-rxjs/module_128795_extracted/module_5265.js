/**
 * Module: module_5265
 * Original ID: 5265
 */

function(e, t, n) {

    var r = n(5050);
    e.exports = function(e, t) {

        var n = r(this, e),
        i = n.size;
        return n.set(e, t),
        this.size  +=  n.size  ==  i ? 0 : 1,
        this
    }
}
