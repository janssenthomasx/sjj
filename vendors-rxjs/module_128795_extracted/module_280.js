/**
 * Module: module_280
 * Original ID: 280
 */

function(e, t, n) {

    var r = n(5726),
    i = n(6916),
    o = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        if (!r(e)) return i(e);
        var t = [];
        for (var n in Object(e)) o.call(e, n)  &&  "constructor"  !=  n  &&  t.push(n);
        return t
    }
}
