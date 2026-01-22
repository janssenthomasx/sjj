/**
 * Module: module_css
 * Original ID: css
 */

function(t, r) {

    return Y(this, (function(t, r, e) {

        var n, i, o = {
        },
    a = 0;
    if (Array.isArray(r)) {

        for (n = Ht(t), i = r.length; a < i; a++) o[r[a]] = b.css(t, r[a], !1, n);
        return o
    }
return void 0  ! ==   e ? b.style(t, r, e) : b.css(t, r)
}), t, r, arguments.length > 1)
}
