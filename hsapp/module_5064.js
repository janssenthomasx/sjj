/**
 * Module: module_5064
 * Original ID: 5064
 */

(e, t, i) => {

    var n = i(3872);
    e.exports = function(e, t) {

        var i = n(this, e),
        s = i.size;
        return i.set(e, t),
        this.size  +=  i.size  ==  s ? 0 : 1,
        this
    }
}
