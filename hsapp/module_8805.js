/**
 * Module: module_8805
 * Original ID: 8805
 */

(e, t, i) => {

    var n = i(3806),
    s = Array.prototype.splice;
    e.exports = function(e) {

        var t = this.__data__,
        i = n(t, e);
        return !(i < 0  ||  (i  ==  t.length - 1 ? t.pop() : s.call(t, i, 1), --this.size, 0))
    }
}
