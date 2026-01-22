/**
 * Module: module_3395
 * Original ID: 3395
 */

(e, t, i) => {

    "use strict";
    var n = i(8127);
    e.exports = n.isStandardBrowserEnv() ? {

        write: function(e, t, i, s, o, r) {

            var a = [];
            a.push(e + "=" + encodeURIComponent(t)),
            n.isNumber(i)  &&  a.push("expires=" + new Date(i).toGMTString()),
            n.isString(s)  &&  a.push("path=" + s),
            n.isString(o)  &&  a.push("domain=" + o),
            !0   == =  r  &&  a.push("secure"),
            document.cookie = a.join(";
            ")
        },
    read: function(e) {

        var t = document.cookie.match(new RegExp("(^|;
        \\s*)(" + e + ")=([^;
        ]*)"));
    return t ? decodeURIComponent(t[3]) : null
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
