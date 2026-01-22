/**
 * Module: module_339383
 * Original ID: 339383
 */

(e, n, t) => {

    "use strict";
    var r = t(295843);
    e.exports = r.isStandardBrowserEnv() ? {

        write: function(e, n, t, a, o, i) {

            var l = [];
            l.push(e + "=" + encodeURIComponent(n)),
            r.isNumber(t)  &&  l.push("expires=" + new Date(t).toGMTString()),
            r.isString(a)  &&  l.push("path=" + a),
            r.isString(o)  &&  l.push("domain=" + o),
            !0   == =  i  &&  l.push("secure"),
            document.cookie = l.join(";
            ")
        },
    read: function(e) {

        var n = document.cookie.match(new RegExp("(^|;
        \\s*)(" + e + ")=([^;
        ]*)"));
    return n ? decodeURIComponent(n[3]) : null
},
remove: function(e) {

    this.write(e, "", Date.now() - 864e5)
}
} : {

write: function() {
},
read: function() {

    return null
},
remove: function() {
}
}
}
