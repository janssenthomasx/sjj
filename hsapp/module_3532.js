/**
 * Module: module_3532
 * Original ID: 3532
 */

(e, t, i) => {

    var n = i(266),
    s = i(7909);
    e.exports = function(e, t, i, o) {

        var r = !i;
        i  ||  (i = {
        });
    for (var a = -1, l = t.length; ++a < l;) {

        var c = t[a],
        h = o ? o(i[c], e[c], c, i, e) : void 0;
        void 0   == =  h  &&  (h = e[c]),
        r ? s(i, c, h) : n(i, c, h)
    }
return i
}
}
