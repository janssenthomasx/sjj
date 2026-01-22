/**
 * Module: module_309308
 * Original ID: 309308
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n) return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (;
            (void 0   == =  t  ||  t-- > 0)  &&  !(r = o.next()).done;) a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i) throw i.error
}
}
return a
},
i = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.share = void 0;
var o = n(267411),
a = n(546745),
u = n(684755),
s = n(371241);

function l(e, t) {

    for (var n = [], a = 2; a < arguments.length; a++) n[a - 2] = arguments[a];
    if (!0  ! ==   t) {

        if (!1  ! ==   t) {

            var s = new u.SafeSubscriber({

                next: function() {

                    s.unsubscribe(), e()
                }
        });
    return o.innerFrom(t.apply(void 0, i([], r(n)))).subscribe(s)
}
} else e()
}
t.share = function(e) {

    void 0   == =  e  &&  (e = {
    });
var t = e.connector,
n = void 0   == =  t ? function() {

    return new a.Subject
} : t,
r = e.resetOnError,
i = void 0   == =  r  ||  r,
c = e.resetOnComplete,
f = void 0   == =  c  ||  c,
d = e.resetOnRefCountZero,
p = void 0   == =  d  ||  d;
return function(e) {

    var t,
    r,
    a,
    c = 0,
    d = !1,
    h = !1,
    v = function() {

        null  ==  r  ||  r.unsubscribe(),
        r = void 0
    },
m = function() {

    v(),
    t = a = void 0,
    d = h = !1
},
g = function() {

    var e = t;
    m(),
    null  ==  e  ||  e.unsubscribe()
};
return s.operate((function(e, s) {

    c++, h  ||  d  ||  v();
    var b = a = null  !=  a ? a : n();
    s.add((function() {

        0  ! ==   --c  ||  h  ||  d  ||  (r = l(g, p))
    })), b.subscribe(s), !t  &&  c > 0  &&  (t = new u.SafeSubscriber({

    next: function(e) {

        return b.next(e)
    },
error: function(e) {

    h = !0, v(), r = l(m, i, e), b.error(e)
},
complete: function() {

    d = !0, v(), r = l(m, f), b.complete()
}
}), o.innerFrom(e).subscribe(t))
}))(e)
}
}
}
