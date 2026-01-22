/**
 * Module: module_5954
 * Original ID: 5954
 */

t => {

    "use strict";
    var r = Object.prototype.hasOwnProperty,
    e = "~";

    function n() {
    }

function i(t, r, e) {

    this.fn = t,
    this.context = r,
    this.once = e  ||  !1
}

function o(t, r, n, o, a) {

    if ("function"  !=  typeof n) throw new TypeError("The listener must be a function");
    var s = new i(n, o  ||  t, a),
    u = e ? e + r : r;
    return t._events[u] ? t._events[u].fn ? t._events[u] = [t._events[u],
        s] : t._events[u].push(s) : (t._events[u] = s, t._eventsCount++),
    t
}

function a(t, r) {

    0  ==  --t._eventsCount ? t._events = new n : delete t._events[r]
}

function s() {

    this._events = new n,
    this._eventsCount = 0
}
Object.create  &&  (n.prototype = Object.create(null), (new n).__proto__  ||  (e = !1)),
s.prototype.eventNames = function() {

    var t,
    n,
    i = [];
    if (0   == =  this._eventsCount) return i;
    for (n in t = this._events) r.call(t, n)  &&  i.push(e ? n.slice(1) : n);
    return Object.getOwnPropertySymbols ? i.concat(Object.getOwnPropertySymbols(t)) : i
},
s.prototype.listeners = function(t) {

    var r = e ? e + t : t,
    n = this._events[r];
    if (!n) return [];
    if (n.fn) return [n.fn];
    for (var i = 0, o = n.length, a = new Array(o); i < o; i++) a[i] = n[i].fn;
    return a
},
s.prototype.listenerCount = function(t) {

    var r = e ? e + t : t,
    n = this._events[r];
    return n ? n.fn ? 1 : n.length : 0
},
s.prototype.emit = function(t, r, n, i, o, a) {

    var s = e ? e + t : t;
    if (!this._events[s]) return !1;
    var u,
    l,
    c = this._events[s],
    h = arguments.length;
    if (c.fn) {

        switch (c.once  &&  this.removeListener(t, c.fn, void 0, !0), h) {

            case 1:
            return c.fn.call(c.context),
            !0;
            case 2:
            return c.fn.call(c.context, r),
            !0;
            case 3:
            return c.fn.call(c.context, r, n),
            !0;
            case 4:
            return c.fn.call(c.context, r, n, i),
            !0;
            case 5:
            return c.fn.call(c.context, r, n, i, o),
            !0;
            case 6:
            return c.fn.call(c.context, r, n, i, o, a),
            !0
        }
    for (l = 1, u = new Array(h - 1); l < h; l++) u[l - 1] = arguments[l];
    c.fn.apply(c.context, u)
} else {

var d,
v = c.length;
for (l = 0; l < v; l++) switch (c[l].once  &&  this.removeListener(t, c[l].fn, void 0, !0), h) {

    case 1:
    c[l].fn.call(c[l].context);
    break;
    case 2:
    c[l].fn.call(c[l].context, r);
    break;
    case 3:
    c[l].fn.call(c[l].context, r, n);
    break;
    case 4:
    c[l].fn.call(c[l].context, r, n, i);
    break;
    default:
    if (!u)
    for (d = 1, u = new Array(h - 1); d < h; d++) u[d - 1] = arguments[d];
    c[l].fn.apply(c[l].context, u)
}
}
return !0
},
s.prototype.on = function(t, r, e) {

    return o(this, t, r, e, !1)
},
s.prototype.once = function(t, r, e) {

    return o(this, t, r, e, !0)
},
s.prototype.removeListener = function(t, r, n, i) {

    var o = e ? e + t : t;
    if (!this._events[o]) return this;
    if (!r) return a(this, o),
    this;
    var s = this._events[o];
    if (s.fn) s.fn  ! ==   r  ||  i  &&  !s.once  ||  n  &&  s.context  ! ==   n  ||  a(this, o);
    else {

        for (var u = 0, l = [], c = s.length; u < c; u++)(s[u].fn  ! ==   r  ||  i  &&  !s[u].once  ||  n  &&  s[u].context  ! ==   n)  &&  l.push(s[u]);
        l.length ? this._events[o] = 1   == =  l.length ? l[0] : l : a(this, o)
    }
return this
},
s.prototype.removeAllListeners = function(t) {

    var r;
    return t ? (r = e ? e + t : t, this._events[r]  &&  a(this, r)) : (this._events = new n, this._eventsCount = 0),
    this
},
s.prototype.off = s.prototype.removeListener,
s.prototype.addListener = s.prototype.on,
s.prefixed = e,
s.EventEmitter = s,
t.exports = s
}
