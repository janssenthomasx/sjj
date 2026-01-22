/**
 * Module: module_489
 * Original ID: 489
 */

function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.getQueryStrings = void 0,
e.getQueryStrings = function(t) {

    var e = {
    };
return t.replace("?", "").split("&").forEach((function(t) {

    var n = t.split("=");
    2   == =  n.length  &&  (e[n[0]] = decodeURIComponent(n[1].replace(/\+/g, "%20")))
})),
e
}
}
