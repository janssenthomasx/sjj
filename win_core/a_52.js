/**
 * Module: a
 * Original ID: 88
 * Exports: a, b
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
)),
n.d(t, "b", (function() {

    return b
}
));
var r,
i,
o = n(3),
a = n(21),
s = n(12),
l = (t = n(6),
n(19)),
h = n(67),
a = (i = s.a,
o.a(f, i),
f.prototype._subscribe = function(e) {

    return this.getSubject().subscribe(e)
}
,
f.prototype.getSubject = function() {

    var e = this._subject;
    return e  &&  !e.isStopped  ||  (this._subject = this.subjectFactory()),
    this._subject
}
,
f.prototype.connect = function() {

    var e = this._connection;
    return e  ||  (this._isComplete = !1,
    (e = this._connection = new l.a).add(this.source.subscribe(new p(this.getSubject(), this))),
    e.closed ? (this._connection = null,
    e = l.a.EMPTY) : this._connection = e),
    e
}
,
f.prototype.refCount = function() {

    return Object(h.a)()(this)
}
,
f),
b = (s = a.prototype,
{

    operator: {

        value: null
    },
_refCount: {

    value: 0,
    writable: !0
},
_subject: {

    value: null,
    writable: !0
},
_connection: {

    value: null,
    writable: !0
},
_subscribe: {

    value: s._subscribe
},
_isComplete: {

    value: s._isComplete,
    writable: !0
},
getSubject: {

    value: s.getSubject
},
connect: {

    value: s.connect
},
refCount: {

    value: s.refCount
}
}),
p = (r = a.b,
o.a(d, r),
d.prototype._error = function(e) {

    this._unsubscribe(),
    r.prototype._error.call(this, e)
}
,
d.prototype._complete = function() {

    this.connectable._isComplete = !0,
    this._unsubscribe(),
    r.prototype._complete.call(this)
}
,
d.prototype._unsubscribe = function() {

    var e, t = this.connectable;
    t  &&  (this.connectable = null,
    e = t._connection,
    t._refCount = 0,
    t._subject = null,
    t._connection = null,
    e  &&  e.unsubscribe())
}
,
d);
function d(e, t) {

    return e = r.call(this, e)  ||  this,
    e.connectable = t,
    e
}
function f(e, t) {

    var n = i.call(this)  ||  this;
    return n.source = e,
    n.subjectFactory = t,
    n._refCount = 0,
    n._isComplete = !1,
    n
}
t.a
}
