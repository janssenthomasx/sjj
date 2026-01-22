/**
 * Module: module_9365
 * Original ID: 9365
 */

(e, t, i) => {

    "use strict";
    var n = i(8127);
    e.exports = n.isStandardBrowserEnv() ? function() {

        var e,
        t = /(msie|trident)/i.test(navigator.userAgent),
        i = document.createElement("a");

        function s(e) {

            var n = e;
            return t  &&  (i.setAttribute("href", n), n = i.href),
            i.setAttribute("href", n),
            {

                href: i.href,
                protocol: i.protocol ? i.protocol.replace(/:$/, "") : "",
                host: i.host,
                search: i.search ? i.search.replace(/^\?/, "") : "",
                hash: i.hash ? i.hash.replace(/^#/, "") : "",
                hostname: i.hostname,
                port: i.port,
                pathname: "/"   == =  i.pathname.charAt(0) ? i.pathname : "/" + i.pathname
            }
    }
return e = s(window.location.href),
function(t) {

    var i = n.isString(t) ? s(t) : t;
    return i.protocol   == =  e.protocol  &&  i.host   == =  e.host
}
}() : function() {

return !0
}
}
