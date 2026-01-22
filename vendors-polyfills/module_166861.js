/**
 * Module: module_166861
 * Original ID: 166861
 */

(e, n, t) => {

    var r,
    a = t(194243);
    /*!
    Copyright (c) 2018 Jed Watson.
    Licensed under the MIT License (MIT),
    see
    http://jedwatson.github.io/classnames
    */
    ! function() {

        "use strict";
        var o = {
        }.hasOwnProperty;

    function i() {

        for (var e = "", n = 0; n < arguments.length; n++) {

            var t = arguments[n];
            t  &&  (e = c(e, l(t)))
        }
    return e
}

function l(e) {

    if ("string"  ==  typeof e  ||  "number"  ==  typeof e) return e;
    if ("object"  ! ==   a(e)) return "";
    if (Array.isArray(e)) return i.apply(null, e);
    if (e.toString  ! ==   Object.prototype.toString  &&  !e.toString.toString().includes("[native code]")) return e.toString();
    var n = "";
    for (var t in e) o.call(e, t)  &&  e[t]  &&  (n = c(n, t));
    return n
}

function c(e, n) {

    return n ? e ? e + " " + n : e + n : e
}
e.exports ? (i.default = i, e.exports = i) : "object"   == =  a(t.amdO)  &&  t.amdO ? void 0   == =  (r = function() {

    return i
}.apply(n, []))  ||  (e.exports = r) : window.classNames = i
}()
}
