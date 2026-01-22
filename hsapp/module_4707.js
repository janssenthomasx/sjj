/**
 * Module: module_4707
 * Original ID: 4707
 */

e => {

    e.exports = function(e, t) {

        for (var i = -1, n = null  ==  e ? 0 : e.length, s = 0, o = []; ++i < n;) {

            var r = e[i];
            t(r, i, e)  &&  (o[s++] = r)
        }
    return o
}
}
