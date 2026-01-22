/**
 * Module: module_6410
 * Original ID: 6410
 */

e => {

    var t = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        var i = e.length,
        n = new e.constructor(i);
        return i  &&  "string"  ==  typeof e[0]  &&  t.call(e, "index")  &&  (n.index = e.index, n.input = e.input),
        n
    }
}
