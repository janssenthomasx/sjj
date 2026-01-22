/**
 * Module: module_986380
 * Original ID: 986380
 */

e => {

    "use strict";
    e.exports = function(e) {

        var n = [];
        return n.toString = function() {

            return this.map((function(n) {

                var t = function(e, n) {

                    var t = e[1]  ||  "",
                    r = e[3];
                    if (!r) return t;
                    if (n  &&  "function"  ==  typeof btoa) {

                        var a = (i = r, "/*# sourceMappingURL=data:application/json;
                        charset=utf-8;
                        base64, " + btoa(unescape(encodeURIComponent(JSON.stringify(i)))) + " */"),
                        o = r.sources.map((function(e) {

                            return "/*# sourceURL=" + r.sourceRoot + e + " */"
                        }));
                    return [t].concat(o).concat([a]).join("\n")
                }
            var i;
            return [t].join("\n")
        }(n, e);
    return n[2] ? "@media " + n[2] + "{
        " + t + "
    }" : t
})).join("")
},
n.i = function(e, t) {

    "string"  ==  typeof e  &&  (e = [
        [null, e, ""]
    ]);
for (var r = {
}, a = 0; a < this.length; a++) {

var o = this[a][0];
"number"  ==  typeof o  &&  (r[o] = !0)
}
for (a = 0; a < e.length; a++) {

    var i = e[a];
    "number"  ==  typeof i[0]  &&  r[i[0]]  ||  (t  &&  !i[2] ? i[2] = t : t  &&  (i[2] = "(" + i[2] + ") and (" + t + ")"), n.push(i))
}
},
n
}
}
