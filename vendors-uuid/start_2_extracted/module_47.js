/**
 * Module: module_47
 * Original ID: 47
 */

function(t, e, n) {

    "use strict";
    var o,
    r = this  &&  this.__extends  ||  (o = function(t, e) {

        return o = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(t, e) {

        t.__proto__ = e
    }  ||  function(t, e) {

    for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n])
}, o(t, e)
}, function(t, e) {

if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

function n() {

    this.constructor = t
}
o(t, e), t.prototype = null   == =  e ? Object.create(e) : (n.prototype = e.prototype, new n)
}),
i = this  &&  this.__rest  ||  function(t, e) {

    var n = {
    };
for (var o in t) Object.prototype.hasOwnProperty.call(t, o)  &&  e.indexOf(o) < 0  &&  (n[o] = t[o]);
if (null  !=  t  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var r = 0;
    for (o = Object.getOwnPropertySymbols(t); r < o.length; r++) e.indexOf(o[r]) < 0  &&  Object.prototype.propertyIsEnumerable.call(t, o[r])  &&  (n[o[r]] = t[o[r]])
}
return n
},
a = this  &&  this.__read  ||  function(t, e) {

    var n = "function"  ==  typeof Symbol  &&  t[Symbol.iterator];
    if (!n) return t;
    var o,
    r,
    i = n.call(t),
    a = [];
    try {

        for (;
        (void 0   == =  e  ||  e-- > 0)  &&  !(o = i.next()).done;) a.push(o.value)
    } catch (t) {

    r = {

        error: t
    }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (r) throw r.error
}
}
return a
},
s = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.ExtendLogger = void 0;
var l = n(189),
c = function(t) {

    function e(e, n) {

        var o = t.call(this, e, n)  ||  this;
        return o.extendLogger = o.getExtendLogger(n.extendLogger),
        o
    }
return r(e, t),
e.prototype.push = function(e, n, o) {

    var r = o  ||  {
    },
a = r.pushExtendLog,
s = i(r, ["pushExtendLog"]),
l = t.prototype.push.call(this, e, n, s);
return a  &&  this.pushExtendLogger(a, {

    id: e,
    params: n,
    options: s
}),
l
},
e.prototype.pushExtendLogger = function(t, e) {

    for (var n in t) {

        var o = this.extendLogger[n],
        r = t[n];
        o  &&  !1  ! ==   r  &&  (!0   == =  r ? this.pushLog(o, e.id, e.params, e.options) : Array.isArray(r) ? this.pushLog.apply(this, s([o], a(r), !1)) : this.pushLog(o, r.id, r.params, r.options))
    }
},
e.prototype.pushLog = function(t, e, n, o) {

    return t.push(e, n, o  ||  {
    })
},
e.prototype.getExtendLogger = function(t) {

    if (!t) return {
    };
var e = {
};
for (var n in t) {

    var o = t[n];
    o instanceof l.StoreLogger  &&  (e[n] = o)
}
return e
},
e
}(l.StoreLogger);
e.ExtendLogger = c
}
