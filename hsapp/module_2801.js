/**
 * Module: module_2801
 * Original ID: 2801
 */

(e, t, i) => {

    var n = i(3337),
    s = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    o = /\\(\\)?/g,
    r = n((function(e) {

        var t = [];
        return 46   == =  e.charCodeAt(0)  &&  t.push(""), e.replace(s, (function(e, i, n, s) {

            t.push(n ? s.replace(o, "$1") : i  ||  e)
        })), t
}));
e.exports = r
}
