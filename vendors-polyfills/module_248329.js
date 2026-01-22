/**
 * Module: module_248329
 * Original ID: 248329
 */

(e, n, t) => {

    "use strict";
    var r = t(295843);
    e.exports = r.isStandardBrowserEnv() ? function() {

        var e,
        n = /(msie|trident)/i.test(navigator.userAgent),
        t = document.createElement("a");

        function a(e) {

            var r = e;
            return n  &&  (t.setAttribute("href", r), r = t.href),
            t.setAttribute("href", r),
            {

                href: t.href,
                protocol: t.protocol ? t.protocol.replace(/:$/, "") : "",
                host: t.host,
                search: t.search ? t.search.replace(/^\?/, "") : "",
                hash: t.hash ? t.hash.replace(/^#/, "") : "",
                hostname: t.hostname,
                port: t.port,
                pathname: "/"   == =  t.pathname.charAt(0) ? t.pathname : "/" + t.pathname
            }
    }
return e = a(window.location.href),
function(n) {

    var t = r.isString(n) ? a(n) : n;
    return t.protocol   == =  e.protocol  &&  t.host   == =  e.host
}
}() : function() {

return !0
}
}
