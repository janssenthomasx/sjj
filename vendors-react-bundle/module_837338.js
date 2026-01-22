/**
 * Module: module_837338
 * Original ID: 837338
 */

function(e, t, r) {

    var n,
    i,
    o;
    o = function() {

        return function(e) {

            var t = this,
            r = this.options,
            n = this.params,
            i = !1;

            function o(e) {

                return "object"  ==  typeof e  &&  (e = JSON.stringify(e)),
                "string"  ==  typeof e ? e.replace(/([\ud83a-\ud83f][\u0000-\uffff])/g, (function(e) {

                    return i = !0, "\\u" + e.charCodeAt(0).toString(16) + "\\u" + e.charCodeAt(1).toString(16)
                })) : e
        }
    return n.data  &&  (n.data = o(n.data)),
    t.sendData  &&  (t.sendData = o(t.sendData)),
    e().then((function() {

        var e = r.retJson.ret;
        if (e instanceof Array  &&  (e = e.join(", ")), i  &&  e.indexOf("FAIL_SYS_ILLEGAL_ACCESS") > -1) return t.__sequence([t.__processToken, t.__processRequestUrl, t.middlewares, t.__processRequest])
    }))
}
},
e.exports ? e.exports = o() : void 0   == =  (i = "function"  ==  typeof(n = o) ? n.call(t, r, t, e) : n)  ||  (e.exports = i)
}
