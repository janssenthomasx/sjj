/**
 * Module: module_70054
 * Original ID: 70054
 */

e => {

    "use strict";
    /*
    object-assign
    (c) Sindre Sorhus
    @license MIT
    */
    var t = Object.getOwnPropertySymbols,
    n = Object.prototype.hasOwnProperty,
    r = Object.prototype.propertyIsEnumerable;
    e.exports = function() {

        try {

            if (!Object.assign) return !1;
            var e = new String("abc");
            if (e[5] = "de", "5"   == =  Object.getOwnPropertyNames(e)[0]) return !1;
            for (var t = {
            }, n = 0; n < 10; n++) t["_" + String.fromCharCode(n)] = n;
        if ("0123456789"  ! ==   Object.getOwnPropertyNames(t).map((function(e) {

            return t[e]
        })).join("")) return !1;
    var r = {
    };
return "abcdefghijklmnopqrst".split("").forEach((function(e) {

    r[e] = e
})),
"abcdefghijklmnopqrst"   == =  Object.keys(Object.assign({
}, r)).join("")
} catch (e) {

return !1
}
}() ? Object.assign : function(e, a) {

for (var i, s, o = function(e) {

    if (null  ==  e) throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(e)
}(e), d = 1; d < arguments.length; d++) {

for (var l in i = Object(arguments[d])) n.call(i, l)  &&  (o[l] = i[l]);
if (t) {

    s = t(i);
    for (var u = 0; u < s.length; u++) r.call(i, s[u])  &&  (o[s[u]] = i[s[u]])
}
}
return o
}
}
