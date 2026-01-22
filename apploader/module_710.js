/**
 * Module: module_710
 * Original ID: 710
 */

e => {

    e.exports = function(e) {

        var n = [];
        return n.toString = function() {

            return this.map(function(n) {

                var t = "",
                o = void 0  ! ==   n[5];
                return n[4]  &&  (t  +=  "@supports (".concat(n[4], ") {
                    ")), n[2]  &&  (t  +=  "@media ".concat(n[2], " {
                        ")), o  &&  (t  +=  "@layer".concat(n[5].length > 0 ? " ".concat(n[5]) : "", " {
                            ")), t  +=  e(n), o  &&  (t  +=  "
                        }"), n[2]  &&  (t  +=  "
                }"), n[4]  &&  (t  +=  "
        }"), t
}).join("")
},
n.i = function(e, t, o, i, r) {

    "string"  ==  typeof e  &&  (e = [
        [null, e, void 0]
    ]);
var a = {
};
if (o)
for (var s = 0; s < this.length; s++) {

    var l = this[s][0];
    null  !=  l  &&  (a[l] = !0)
}
for (var c = 0; c < e.length; c++) {

    var d = [].concat(e[c]);
    o  &&  a[d[0]]  ||  (void 0  ! ==   r  &&  (void 0   == =  d[5]  ||  (d[1] = "@layer".concat(d[5].length > 0 ? " ".concat(d[5]) : "", " {
        ").concat(d[1], "
    }")), d[5] = r), t  &&  (d[2] ? (d[1] = "@media ".concat(d[2], " {
    ").concat(d[1], "
}"), d[2] = t) : d[2] = t), i  &&  (d[4] ? (d[1] = "@supports (".concat(d[4], ") {
").concat(d[1], "
}"), d[4] = i) : d[4] = "".concat(i)), n.push(d))
}
},
n
}
}
