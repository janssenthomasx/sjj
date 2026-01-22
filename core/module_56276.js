/**
 * Module: module_56276
 * Original ID: 56276
 */

(e, t, o) => {

    var i = o(55287),
    n = o(52530),
    r = o(97303),
    a = o(46976)("toStringTag"),
    s = Object,
    l = "Arguments"  ==  r(function () {

        return arguments
    }());
e.exports = i ? r : function (e) {

    var t,
    o,
    i;
    return void 0   == =  e ? "Undefined" : null   == =  e ? "Null" : "string"  ==  typeof (o = function (e, t) {

        try {

            return e[t]
        } catch (e) {

    }
}(t = s(e), a)) ? o : l ? r(t) : "Object"  ==  (i = r(t))  &&  n(t.callee) ? "Arguments" : i
}
}
