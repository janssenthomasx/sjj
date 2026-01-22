/**
 * Module: module_3688
 * Original ID: 3688
 */

(e, t, i) => {

    var n = i(3806);
    e.exports = function(e, t) {

        var i = this.__data__,
        s = n(i, e);
        return s < 0 ? (++this.size, i.push([e, t])) : i[s][1] = t,
        this
    }
}
