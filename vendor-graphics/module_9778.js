/**
 * Module: module_9778
 * Original ID: 9778
 */

function(t, r, e) {

    var n,
    i = e(426);
    ! function(o) {

        var a = o.Promise,
        s = a  &&  "resolve" in a  &&  "reject" in a  &&  "all" in a  &&  "race" in a  &&  function() {

            var t;
            return new a((function(r) {

                t = r
            })),
        "function"  ==  typeof t
    }();
r ? (r.Promise = s ? a : C, r.Polyfill = C) : void 0   == =  (n = function() {

    return s ? a : C
}.call(r, e, r, t))  ||  (t.exports = n);
var u = "pending",
l = "sealed",
c = "fulfilled",
h = "rejected",
d = function() {
};

function v(t) {

    return "[object Array]"   == =  Object.prototype.toString.call(t)
}
var p,
f = "undefined"  !=  typeof setImmediate ? setImmediate : setTimeout,
m = [];

function g() {

    for (var t = 0; t < m.length; t++) m[t][0](m[t][1]);
    m = [],
    p = !1
}

function x(t, r) {

    m.push([t, r]),
    p  ||  (p = !0, f(g, 0))
}

function y(t) {

    var r = t.owner,
    e = r.state_,
    n = r.data_,
    i = t[e],
    o = t.then;
    if ("function"  ==  typeof i) {

        e = c;
        try {

            n = i(n)
        } catch (t) {

        E(o, t)
    }
}
w(o, n)  ||  (e   == =  c  &&  b(o, n), e   == =  h  &&  E(o, n))
}

function w(t, r) {

    var e;
    try {

        if (t   == =  r) throw new TypeError("A promises callback cannot return that same promise.");
        if (r  &&  ("function"  ==  typeof r  ||  "object"   == =  i(r))) {

            var n = r.then;
            if ("function"  ==  typeof n) return n.call(r, (function(n) {

                e  ||  (e = !0, r  ! ==   n ? b(t, n) : _(t, n))
            }), (function(r) {

            e  ||  (e = !0, E(t, r))
        })),
    !0
}
} catch (r) {

return e  ||  E(t, r),
!0
}
return !1
}

function b(t, r) {

    t  ! ==   r  &&  w(t, r)  ||  _(t, r)
}

function _(t, r) {

    t.state_   == =  u  &&  (t.state_ = l, t.data_ = r, x(S, t))
}

function E(t, r) {

    t.state_   == =  u  &&  (t.state_ = l, t.data_ = r, x(A, t))
}

function T(t) {

    var r = t.then_;
    t.then_ = void 0;
    for (var e = 0; e < r.length; e++) y(r[e])
}

function S(t) {

    t.state_ = c,
    T(t)
}

function A(t) {

    t.state_ = h,
    T(t)
}

function C(t) {

    if ("function"  !=  typeof t) throw new TypeError("Promise constructor takes a function argument");
    if (this instanceof C  ==  0) throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");
    this.then_ = [],
    function(t, r) {

        function e(t) {

            E(r, t)
        }
    try {

        t((function(t) {

            b(r, t)
        }), e)
} catch (t) {

e(t)
}
}(t, this)
}
C.prototype = {

    constructor: C,
    state_: u,
    then_: null,
    data_: void 0,
    then: function(t, r) {

        var e = {

            owner: this,
            then: new this.constructor(d),
            fulfilled: t,
            rejected: r
        };
    return this.state_   == =  c  ||  this.state_   == =  h ? x(y, e) : this.then_.push(e),
    e.then
},
catch: function(t) {

    return this.then(null, t)
}
},
C.all = function(t) {

    if (!v(t)) throw new TypeError("You must pass an array to Promise.all().");
    return new this((function(r, e) {

        var n = [],
        i = 0;

        function o(t) {

            return i++,
            function(e) {

                n[t] = e, --i  ||  r(n)
            }
    }
for (var a, s = 0; s < t.length; s++)(a = t[s])  &&  "function"  ==  typeof a.then ? a.then(o(s), e) : n[s] = a;
i  ||  r(n)
}))
},
C.race = function(t) {

    if (!v(t)) throw new TypeError("You must pass an array to Promise.race().");
    return new this((function(r, e) {

        for (var n, i = 0; i < t.length; i++)(n = t[i])  &&  "function"  ==  typeof n.then ? n.then(r, e) : r(n)
    }))
},
C.resolve = function(t) {

    return t  &&  "object"   == =  i(t)  &&  t.constructor   == =  this ? t : new this((function(r) {

        r(t)
    }))
},
C.reject = function(t) {

    return new this((function(r, e) {

        e(t)
    }))
}
}("undefined"  !=  typeof window ? window : void 0  ! ==   e.g ? e.g : "undefined"  !=  typeof self ? self : this)
}
