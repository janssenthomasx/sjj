/**
 * Module: SpinLineCreator
 * Original ID: 181
 * Exports: SpinLineCreator
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SpinLineCreator = void 0;
var i = r(n(0));
Object.defineProperty(o, "Instance", {

    get: function() {

        return o.instance = o.instance ? o.instance : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.create = function(e, t, n, r) {

    return this.slines[e](t, n, r)
}
,
o.prototype.createPentagon = function(e, t, n) {

    for (var r = [], o = (t = t / 10 * Math.sqrt(50 + 10 * Math.sqrt(5)),
    72 * Math.PI / 180), a = (o = e   == =  i.default.ORIENTATION.CW ? -o : o,
    n.translate(i.default.vector(0, t))), s = 0; s < 5; s++) {

        var l = a.rotate(o, n);
        r.push(i.default.line(a, l)),
        a = l
    }
return r
}
,
o.prototype.createHexagon = function(e, t, n) {

    for (var r = [], o = 60 * Math.PI / 180, a = (o = e   == =  i.default.ORIENTATION.CW ? -o : o,
    n.translate(i.default.vector(t, 0))), s = 0; s < 6; s++) {

        var l = a.rotate(o, n);
        r.push(i.default.line(a, l)),
        a = l
    }
return r
}
,
o.prototype.createHeptagon = function(e, t, n) {

    for (var r = [], o = (t = t / (2 * Math.sin(Math.PI / 7)),
    360 / 7 * Math.PI / 180), a = (o = e   == =  i.default.ORIENTATION.CW ? -o : o,
    n.translate(i.default.vector(0, t))), s = 0; s < 7; s++) {

        var l = a.rotate(o, n);
        r.push(i.default.line(a, l)),
        a = l
    }
return r
}
,
o.prototype.createOctagon = function(e, t, n) {

    for (var r = [], o = (Math.sqrt(4 + 2 * Math.sqrt(2)),
    t * (1 + Math.sqrt(2))), a = 45 * Math.PI / 180, s = (a = e   == =  i.default.ORIENTATION.CW ? -a : a,
    n.translate(i.default.vector(o / 2, 0)).translate(i.default.vector(0, t / 2))), l = 0; l < 8; l++) {

        var h = s.rotate(a, n);
        r.push(i.default.line(s, h)),
        s = h
    }
return r
}
,
n = o;
function o() {

    var e = this;
    this.slines = {
    },
this.slines[5] = function(t, n, r) {

    return e.createPentagon(t, n, r)
}
,
this.slines[6] = function(t, n, r) {

    return e.createHexagon(t, n, r)
}
,
this.slines[7] = function(t, n, r) {

    return e.createHeptagon(t, n, r)
}
,
this.slines[8] = function(t, n, r) {

    return e.createOctagon(t, n, r)
}
}
t.SpinLineCreator = n
}
