/**
 * Module: module_7052
 * Original ID: 7052
 */

(e, t, i) => {

    var n = i(5464),
    s = i(8518),
    o = i(2678),
    r = Object.prototype.hasOwnProperty;
    e.exports = function(e) {

        if (!n(e)) return o(e);
        var t = s(e),
        i = [];
        for (var a in e)("constructor"  !=  a  ||  !t  &&  r.call(e, a))  &&  i.push(a);
        return i
    }
}
