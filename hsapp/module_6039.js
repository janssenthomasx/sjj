/**
 * Module: module_6039
 * Original ID: 6039
 */

e => {

    e.exports = function(e, t, i, n) {

        var s = -1,
        o = null  ==  e ? 0 : e.length;
        for (n  &&  o  &&  (i = e[++s]); ++s < o;) i = t(i, e[s], s, e);
        return i
    }
}
