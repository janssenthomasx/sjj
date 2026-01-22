/**
 * Module: module_704
 * Original ID: 704
 */

function(t, e) {

    "use strict";
    var n = this  &&  this.__read  ||  function(t, e) {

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
o = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
});
var r = function() {

    function t() {

        this.events = {
        }
}
return t.prototype.on = function(t, e) {

    this.events[t]  ||  (this.events[t] = []),
    this.events[t].push(e)
},
t.prototype.emit = function(t) {

    for (var e = this, r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i];
    this.events[t]  &&  o([], n(this.events[t]), !1).forEach((function(t) {

        t.call.apply(t, o([e], n(r), !1))
    }))
},
t.prototype.once = function(t, e) {

    var r = this;
    r.on(t, (function i() {

        for (var a = [], s = 0; s < arguments.length; s++) a[s] = arguments[s];
        e.call.apply(e, o([this], n(a), !1)), r.off(t, i)
    }))
},
t.prototype.off = function(t, e) {

    if (this.events[t]) {

        var n = this.events[t].indexOf(e);
        this.events[t].splice(n, 1)
    }
},
t
}();
e.default = r
}
