/**
 * Module: module_7817
 * Original ID: 7817
 */

e => {

    e.exports = function(e, t, i, n) {

        for (var s = e.length, o = i + (n ? 1 : -1); n ? o-- : ++o < s;)
        if (t(e[o], o, e)) return o;
        return -1
    }
}
