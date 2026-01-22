/**
 * Module: module_2652
 * Original ID: 2652
 */

(e, t, i) => {

    var n = i(8847);
    e.exports = function(e) {

        if ("string"  ==  typeof e  ||  n(e)) return e;
        var t = e + "";
        return "0"  ==  t  &&  1 / e  ==  -1 / 0 ? "-0" : t
    }
}
