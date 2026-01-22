/**
 * Module: module_1693
 * Original ID: 1693
 */

t => {

    "use strict";

    function r(t, r) {

        if (!(t  &&  r  &&  t.length  &&  r.length)) throw new Error("Bad alphabet");
        this.srcAlphabet = t,
        this.dstAlphabet = r
    }
r.prototype.convert = function(t) {

    var r,
    e,
    n,
    i = {
    },
o = this.srcAlphabet.length,
a = this.dstAlphabet.length,
s = t.length,
u = "string"  ==  typeof t ? "" : [];
if (!this.isValid(t)) throw new Error('Number "' + t + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return t;
for (r = 0; r < s; r++) i[r] = this.srcAlphabet.indexOf(t[r]);
do {

    for (e = 0, n = 0, r = 0; r < s; r++)(e = e * o + i[r])  >=  a ? (i[n++] = parseInt(e / a, 10), e %= a) : n > 0  &&  (i[n++] = 0);
    s = n,
    u = this.dstAlphabet.slice(e, e + 1).concat(u)
} while (0  ! ==   n);
return u
},
r.prototype.isValid = function(t) {

    for (var r = 0; r < t.length; ++r)
    if (-1   == =  this.srcAlphabet.indexOf(t[r])) return !1;
    return !0
},
t.exports = r
}
