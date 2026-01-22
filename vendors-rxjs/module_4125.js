/**
 * Module: module_4125
 * Original ID: 4125
 */

function(e, t, n) {

    var r = n(8470),
    i = Array.prototype.splice;
    e.exports = function(e) {

        var t = this.__data__,
        n = r(t, e);
        return !(n < 0  ||  (n  ==  t.length - 1 ? t.pop() : i.call(t, n, 1), --this.size, 0))
    }
}
