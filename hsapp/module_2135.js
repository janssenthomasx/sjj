/**
 * Module: module_2135
 * Original ID: 2135
 */

(e, t, i) => {

    var n = i(8518),
    s = i(9813),
    o = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        if (!n(e)) return s(e);
        var t = [];
        for (var i in Object(e)) o.call(e, i)  &&  "constructor"  !=  i  &&  t.push(i);
        return t
    }
}
