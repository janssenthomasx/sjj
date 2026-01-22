/**
 * Module: module_25994
 * Original ID: 25994
 */

(e, t, o) => {

    "use strict";
    var i = o(53250),
    n = o(24200),
    r = o(39943),
    a = RangeError;
    e.exports = function (e) {

        var t = n(r(this)),
        o = "",
        s = i(e);
        if (s < 0  ||  s  ==  1 / 0) throw a("Wrong number of repetitions");
        for (; s > 0;
        (s >> >=  1)  &&  (t  +=  t)) 1 & s  &&  (o  +=  t);
        return o
    }
}
