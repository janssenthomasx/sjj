/**
 * Module: b
 * Original ID: 71
 * Exports: b, a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "b", (function() {

        return b
    }
)),
n.d(t, "a", (function() {

    return a
}
));
var r = n(3)
,
i = n(25)
,
o = n(24)
,
a = (t = n(16),
n(15))
,
s = n(32)
,
l = {
};
function b() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
    var n = null
    ,
    r = null;
    return Object(i.a)(e[e.length - 1])  &&  (r = e.pop()),
    "function"  ==  typeof e[e.length - 1]  &&  (n = e.pop()),
    1   == =  e.length  &&  Object(o.a)(e[0])  &&  (e = e[0]),
    Object(s.a)(e, r).lift(new a(n))
}
var c,
a = (f.prototype.call = function(e, t) {

    return t.subscribe(new p(e, this.resultSelector))
}
,
f),
p = (c = t.a,
r.a(d, c),
d.prototype._next = function(e) {

    this.values.push(l),
    this.observables.push(e)
}
,
d.prototype._complete = function() {

    var e = this.observables
    , t = e.length;
    if (0   == =  t)
    this.destination.complete();
    else {

        this.active = t,
        this.toRespond = t;
        for (var n = 0; n < t; n++) {

            var r = e[n];
            this.add(Object(a.a)(this, r, r, n))
        }
}
}
,
d.prototype.notifyComplete = function(e) {

    0  ==  --this.active  &&  this.destination.complete()
}
,
d.prototype.notifyNext = function(e, t, n, r, i) {

    var o = this.values
    , a = o[n];
    a = this.toRespond ? a   == =  l ? --this.toRespond : this.toRespond : 0;
    o[n] = t,
    0   == =  a  &&  (this.resultSelector ? this._tryResultSelector(o) : this.destination.next(o.slice()))
}
,
d.prototype._tryResultSelector = function(e) {

    var t;
    try {

        t = this.resultSelector.apply(this, e)
    } catch (e) {

    return void this.destination.error(e)
}
this.destination.next(t)
}
,
d);
function d(e, t) {

    return e = c.call(this, e)  ||  this,
    e.resultSelector = t,
    e.active = 0,
    e.values = [],
    e.observables = [],
    e
}
function f(e) {

    this.resultSelector = e
}
}
