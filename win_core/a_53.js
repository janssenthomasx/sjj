/**
 * Module: a
 * Original ID: 78
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    function r(e) {

        var t = s++;
        return l[t] = e,
        Promise.resolve().then((function() {

            var e;
            (e = l[t])  &&  e()
        }
)),
t
}
n.d(t, "a", (function() {

    return a
}
));
var i,
o,
a = n(3),
s = 1,
l = {
},
a = (t = (o = n(53).a,
a.a(u, o),
u.prototype.requestAsyncId = function(e, t, n) {

    return null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  0 < n ? o.prototype.requestAsyncId.call(this, e, t, n) : (e.actions.push(this),
    e.scheduled  ||  (e.scheduled = r(e.flush.bind(e, null))))
}
,
u.prototype.recycleAsyncId = function(e, t, n) {

    if (null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  0 < n  ||  null   == =  n  &&  0 < this.delay)
    return o.prototype.recycleAsyncId.call(this, e, t, n);
    0   == =  e.actions.length  &&  (delete l[t],
    e.scheduled = void 0)
}
,
u),
i = n(51).a,
a.a(c, i),
c.prototype.flush = function(e) {

    this.active = !0,
    this.scheduled = void 0;
    var t, n = this.actions, r = -1, i = n.length;
    e = e  ||  n.shift();
    do {

        if (t = e.execute(e.state, e.delay))
        break
    } while (++r < i  &&  (e = n.shift()));
if (this.active = !1,
t) {

    for (; ++r < i  &&  (e = n.shift()); )
    e.unsubscribe();
    throw t
}
}
,
new c(t));
function c() {

    return null  ! ==   i  &&  i.apply(this, arguments)  ||  this
}
function u(e, t) {

    var n = o.call(this, e, t)  ||  this;
    return n.scheduler = e,
    n.work = t,
    n
}
}
