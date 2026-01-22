/**
 * Module: module_4997
 * Original ID: 4997
 */

e => {

    e.exports = function(e) {

        var t = this.has(e)  &&  delete this.__data__[e];
        return this.size  -=  t ? 1 : 0,
        t
    }
}
