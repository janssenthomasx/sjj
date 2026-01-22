/**
 * Module: module_383
 * Original ID: 383
 */

function(t) {

    "use strict";

    function e(t, e) {

        if (!(t  &&  e  &&  t.length  &&  e.length)) throw new Error("Bad alphabet");
        this.srcAlphabet = t,
        this.dstAlphabet = e
    }
e.prototype.convert = function(t) {

    var e,
    n,
    o,
    r = {
    },
i = this.srcAlphabet.length,
a = this.dstAlphabet.length,
s = t.length,
l = "string"  ==  typeof t ? "" : [];
if (!this.isValid(t)) throw new Error('Number "' + t + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return t;
for (e = 0; e < s; e++) r[e] = this.srcAlphabet.indexOf(t[e]);
do {

    for (n = 0, o = 0, e = 0; e < s; e++)(n = n * i + r[e])  >=  a ? (r[o++] = parseInt(n / a, 10), n %= a) : o > 0  &&  (r[o++] = 0);
    s = o,
    l = this.dstAlphabet.slice(n, n + 1).concat(l)
} while (0  ! ==   o);
return l
},
e.prototype.isValid = function(t) {

    for (var e = 0; e < t.length; ++e)
    if (-1   == =  this.srcAlphabet.indexOf(t[e])) return !1;
    return !0
},
t.exports = e
}
