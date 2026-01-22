/**
 * Module: module_3589
 * Original ID: 3589
 */

e => {

    e.exports = function(e, t) {

        for (var i = -1, n = null  ==  e ? 0 : e.length; ++i < n;)
        if (t(e[i], i, e)) return !0;
        return !1
    }
}
