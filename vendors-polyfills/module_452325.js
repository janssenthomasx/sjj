/**
 * Module: module_452325
 * Original ID: 452325
 */

(e, n, t) => {

    e.exports = function(e, n) {

        var r = t(595956),
        a = n.history  ||  {
        },
    o = n.document,
    i = function(e, t) {

        var r;
        n.CustomEvent ? r = new CustomEvent(e, {

            detail: t
        }) : ((r = o.createEvent("HTMLEvents")).initEvent(e, !1, !0), r.detail = t),
    n.dispatchEvent(r)
},
l = function(e) {

    var n = a[e];
    "function"  ==  typeof n  &&  (a[e] = function(t, o, l) {

        var c = 1   == =  arguments.length ? [arguments[0]] : Array.apply(null, arguments),
        s = location.href,
        u = n.apply(a, c);
        if (!l  ||  "string"  !=  typeof l) return u;
        if (l   == =  s) return u;
        try {

            var d = s.split("#"),
            f = l.split("#"),
            p = r.cutUrlSearch(d[0]),
            m = r.cutUrlSearch(f[0]),
            h = d[1]  &&  d[1].replace(/^\/?(.*)/, "$1"),
            b = f[1]  &&  f[1].replace(/^\/?(.*)/, "$1");
            p  ! ==   m ? i("historystatechange", m) : h  ! ==   b  &&  i("historystatechange", b)
        } catch (n) {

        r.warn("[retcode] error in " + e + ": " + n)
    }
return u
}, a[e].toString = r.createFakeToString(e))
};
r.ext(e.prototype, {

    hackHistoryState: function() {

        return this.hasHackedHistoryState  ||  (l("pushState"), l("replaceState"), this.hasHackedHistoryState = !0), this
    }
})
}
}
