/**
 * Module: module_1635
 * Original ID: 1635
 */

e => {

    e.exports = function(e, t) {

        for (var i = -1, n = null  ==  e ? 0 : e.length, s = Array(n); ++i < n;) s[i] = t(e[i], i, e);
        return s
    }
}
