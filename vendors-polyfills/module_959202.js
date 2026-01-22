/**
 * Module: module_959202
 * Original ID: 959202
 */

(e, n, t) => {

    var r = t(595956),
    a = "object"  ==  typeof window ? window : {
    },
o = a.__oXMLHttpRequest_  ||  a.XMLHttpRequest;
o = "function"  ==  typeof o ? o : void 0,
e.exports = function(e, n) {

    try {

        var t = new o;
        t.open("POST", n, !0),
        t.setRequestHeader("Content-Type", "text/plain"),
        t.send(JSON.stringify(e))
    } catch (e) {

    r.warn("[retcode] Failed to log, exception is :\n" + e)
}
}
}
