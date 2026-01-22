/**
 * Module: module_337321
 * Original ID: 337321
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = function(e, t) {

    if (e  &&  t) {

        var n = Array.isArray(t) ? t : t.split(", "),
        r = e.name  ||  "",
        a = e.type  ||  "",
        o = a.replace(/\/.*$/, "");
        return n.some((function(e) {

            var t, n, i = e.trim();
            return "."   == =  i.charAt(0) ? (t = r.toLowerCase(), n = i.toLowerCase(), -1  ! ==   t.indexOf(n, t.length - n.length)) : /\/\*$/.test(i) ? o   == =  i.replace(/\/.*$/, "") : a   == =  i
        }))
}
return !0
}
}
