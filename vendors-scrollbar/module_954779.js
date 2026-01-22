/**
 * Module: module_954779
 * Original ID: 954779
 */

e => {

    "use strict";
    var t = String.prototype.replace,
    n = /%20/g,
    r = "RFC1738",
    a = "RFC3986";
    e.exports = {

        default: a,
        formatters: {

            RFC1738: function(e) {

                return t.call(e, n, "+")
            },
        RFC3986: function(e) {

            return String(e)
        }
},
RFC1738: r,
RFC3986: a
}
}
