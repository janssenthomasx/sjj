/**
 * Module: module_326845
 * Original ID: 326845
 */

function(A, t, e) {

    var r,
    n,
    i,
    o = e(194243);
    i = function() {

        "use strict";
        var A = Array.prototype.slice;

        function t(A, t) {

            t  &&  (A.prototype = Object.create(t.prototype)),
            A.prototype.constructor = A
        }

    function e(A) {

        return a(A) ? A : W(A)
    }

function r(A) {

    return g(A) ? A : Z(A)
}

function n(A) {

    return I(A) ? A : z(A)
}

function i(A) {

    return a(A)  &&  !s(A) ? A : X(A)
}

function a(A) {

    return !(!A  ||  !A[C])
}

function g(A) {

    return !(!A  ||  !A[f])
}

function I(A) {

    return !(!A  ||  !A[c])
}

function s(A) {

    return g(A)  ||  I(A)
}

function u(A) {

    return !(!A  ||  !A[l])
}
t(r, e),
t(n, e),
t(i, e),
e.isIterable = a,
e.isKeyed = g,
e.isIndexed = I,
e.isAssociative = s,
e.isOrdered = u,
e.Keyed = r,
e.Indexed = n,
e.Set = i;
var C = "@@__IMMUTABLE_ITERABLE__@@",
f = "@@__IMMUTABLE_KEYED__@@",
c = "@@__IMMUTABLE_INDEXED__@@",
l = "@@__IMMUTABLE_ORDERED__@@",
B = "delete",
Q = 5,
E = 1 << Q,
h = E - 1,
p = {
},
d = {

    value: !1
},
y = {

    value: !1
};

function w(A) {

    return A.value = !1,
    A
}

function D(A) {

    A  &&  (A.value = !0)
}

function v() {
}

function b(A, t) {

    t = t  ||  0;
    for (var e = Math.max(0, A.length - t), r = new Array(e), n = 0; n < e; n++) r[n] = A[n + t];
    return r
}

function k(A) {

    return void 0   == =  A.size  &&  (A.size = A.__iterate(M)),
    A.size
}

function N(A, t) {

    if ("number"  !=  typeof t) {

        var e = t >>> 0;
        if ("" + e  ! ==   t  ||  4294967295   == =  e) return NaN;
        t = e
    }
return t < 0 ? k(A) + t : t
}

function M() {

    return !0
}

function R(A, t, e) {

    return (0   == =  A  ||  void 0  ! ==   e  &&  A  <=  -e)  &&  (void 0   == =  t  ||  void 0  ! ==   e  &&  t  >=  e)
}

function F(A, t) {

    return m(A, t, 0)
}

function S(A, t) {

    return m(A, t, t)
}

function m(A, t, e) {

    return void 0   == =  A ? e : A < 0 ? Math.max(0, t + A) : void 0   == =  t ? A : Math.min(t, A)
}
var G = 0,
U = 1,
K = 2,
x = "function"  ==  typeof Symbol  &&  Symbol.iterator,
_ = "@@iterator",
Y = x  ||  _;

function L(A) {

    this.next = A
}

function J(A, t, e, r) {

    var n = 0   == =  A ? t : 1   == =  A ? e : [t,
        e];
    return r ? r.value = n : r = {

        value: n,
        done: !1
    },
r
}

function T() {

    return {

        value: void 0,
        done: !0
    }
}

function O(A) {

    return !!P(A)
}

function H(A) {

    return A  &&  "function"  ==  typeof A.next
}

function j(A) {

    var t = P(A);
    return t  &&  t.call(A)
}

function P(A) {

    var t = A  &&  (x  &&  A[x]  ||  A[_]);
    if ("function"  ==  typeof t) return t
}

function V(A) {

    return A  &&  "number"  ==  typeof A.length
}

function W(A) {

    return null  ==  A ? aA() : a(A) ? A.toSeq() : function(A) {

        var t = sA(A)  ||  "object"   == =  o(A)  &&  new rA(A);
        if (!t) throw new TypeError("Expected Array or iterable object of values, or keyed object: " + A);
        return t
    }(A)
}

function Z(A) {

    return null  ==  A ? aA().toKeyedSeq() : a(A) ? g(A) ? A.toSeq() : A.fromEntrySeq() : gA(A)
}

function z(A) {

    return null  ==  A ? aA() : a(A) ? g(A) ? A.entrySeq() : A.toIndexedSeq() : IA(A)
}

function X(A) {

    return (null  ==  A ? aA() : a(A) ? g(A) ? A.entrySeq() : A : IA(A)).toSetSeq()
}
L.prototype.toString = function() {

    return "[Iterator]"
},
L.KEYS = G,
L.VALUES = U,
L.ENTRIES = K,
L.prototype.inspect = L.prototype.toSource = function() {

    return this.toString()
},
L.prototype[Y] = function() {

    return this
},
t(W, e),
W.of = function() {

    return W(arguments)
},
W.prototype.toSeq = function() {

    return this
},
W.prototype.toString = function() {

    return this.__toString("Seq {
        ", "
    }")
},
W.prototype.cacheResult = function() {

    return !this._cache  &&  this.__iterateUncached  &&  (this._cache = this.entrySeq().toArray(), this.size = this._cache.length),
    this
},
W.prototype.__iterate = function(A, t) {

    return uA(this, A, t, !0)
},
W.prototype.__iterator = function(A, t) {

    return CA(this, A, t, !0)
},
t(Z, W),
Z.prototype.toKeyedSeq = function() {

    return this
},
t(z, W),
z.of = function() {

    return z(arguments)
},
z.prototype.toIndexedSeq = function() {

    return this
},
z.prototype.toString = function() {

    return this.__toString("Seq [", "]")
},
z.prototype.__iterate = function(A, t) {

    return uA(this, A, t, !1)
},
z.prototype.__iterator = function(A, t) {

    return CA(this, A, t, !1)
},
t(X, W),
X.of = function() {

    return X(arguments)
},
X.prototype.toSetSeq = function() {

    return this
},
W.isSeq = oA,
W.Keyed = Z,
W.Set = X,
W.Indexed = z;
var q,
$,
AA,
tA = "@@__IMMUTABLE_SEQ__@@";

function eA(A) {

    this._array = A,
    this.size = A.length
}

function rA(A) {

    var t = Object.keys(A);
    this._object = A,
    this._keys = t,
    this.size = t.length
}

function nA(A) {

    this._iterable = A,
    this.size = A.length  ||  A.size
}

function iA(A) {

    this._iterator = A,
    this._iteratorCache = []
}

function oA(A) {

    return !(!A  ||  !A[tA])
}

function aA() {

    return q  ||  (q = new eA([]))
}

function gA(A) {

    var t = Array.isArray(A) ? new eA(A).fromEntrySeq() : H(A) ? new iA(A).fromEntrySeq() : O(A) ? new nA(A).fromEntrySeq() : "object"   == =  o(A) ? new rA(A) : void 0;
    if (!t) throw new TypeError("Expected Array or iterable object of [k, v] entries, or keyed object: " + A);
    return t
}

function IA(A) {

    var t = sA(A);
    if (!t) throw new TypeError("Expected Array or iterable object of values: " + A);
    return t
}

function sA(A) {

    return V(A) ? new eA(A) : H(A) ? new iA(A) : O(A) ? new nA(A) : void 0
}

function uA(A, t, e, r) {

    var n = A._cache;
    if (n) {

        for (var i = n.length - 1, o = 0; o  <=  i; o++) {

            var a = n[e ? i - o : o];
            if (!1   == =  t(a[1], r ? a[0] : o, A)) return o + 1
        }
    return o
}
return A.__iterateUncached(t, e)
}

function CA(A, t, e, r) {

    var n = A._cache;
    if (n) {

        var i = n.length - 1,
        o = 0;
        return new L((function() {

            var A = n[e ? i - o : o];
            return o++ > i ? {

                value: void 0,
                done: !0
            } : J(t, r ? A[0] : o - 1, A[1])
    }))
}
return A.__iteratorUncached(t, e)
}

function fA(A, t) {

    return t ? cA(t, A, "", {

        "": A
    }) : lA(A)
}

function cA(A, t, e, r) {

    return Array.isArray(t) ? A.call(r, e, z(t).map((function(e, r) {

        return cA(A, e, r, t)
    }))) : BA(t) ? A.call(r, e, Z(t).map((function(e, r) {

    return cA(A, e, r, t)
}))) : t
}

function lA(A) {

    return Array.isArray(A) ? z(A).map(lA).toList() : BA(A) ? Z(A).map(lA).toMap() : A
}

function BA(A) {

    return A  &&  (A.constructor   == =  Object  ||  void 0   == =  A.constructor)
}

function QA(A, t) {

    if (A   == =  t  ||  A  !=  A  &&  t  !=  t) return !0;
    if (!A  ||  !t) return !1;
    if ("function"  ==  typeof A.valueOf  &&  "function"  ==  typeof t.valueOf) {

        if ((A = A.valueOf())   == =  (t = t.valueOf())  ||  A  !=  A  &&  t  !=  t) return !0;
        if (!A  ||  !t) return !1
    }
return !("function"  !=  typeof A.equals  ||  "function"  !=  typeof t.equals  ||  !A.equals(t))
}

function EA(A, t) {

    if (A   == =  t) return !0;
    if (!a(t)  ||  void 0  ! ==   A.size  &&  void 0  ! ==   t.size  &&  A.size  ! ==   t.size  ||  void 0  ! ==   A.__hash  &&  void 0  ! ==   t.__hash  &&  A.__hash  ! ==   t.__hash  ||  g(A)  ! ==   g(t)  ||  I(A)  ! ==   I(t)  ||  u(A)  ! ==   u(t)) return !1;
    if (0   == =  A.size  &&  0   == =  t.size) return !0;
    var e = !s(A);
    if (u(A)) {

        var r = A.entries();
        return t.every((function(A, t) {

            var n = r.next().value;
            return n  &&  QA(n[1], A)  &&  (e  ||  QA(n[0], t))
        }))  &&  r.next().done
}
var n = !1;
if (void 0   == =  A.size)
if (void 0   == =  t.size) "function"  ==  typeof A.cacheResult  &&  A.cacheResult();
else {

    n = !0;
    var i = A;
    A = t,
    t = i
}
var o = !0,
C = t.__iterate((function(t, r) {

    if (e ? !A.has(t) : n ? !QA(t, A.get(r, p)) : !QA(A.get(r, p), t)) return o = !1, !1
}));
return o  &&  A.size   == =  C
}

function hA(A, t) {

    if (!(this instanceof hA)) return new hA(A, t);
    if (this._value = A, this.size = void 0   == =  t ? 1 / 0 : Math.max(0, t), 0   == =  this.size) {

        if ($) return $;
        $ = this
    }
}

function pA(A, t) {

    if (!A) throw new Error(t)
}

function dA(A, t, e) {

    if (!(this instanceof dA)) return new dA(A, t, e);
    if (pA(0  ! ==   e, "Cannot step a Range by 0"), A = A  ||  0, void 0   == =  t  &&  (t = 1 / 0), e = void 0   == =  e ? 1 : Math.abs(e), t < A  &&  (e = -e), this._start = A, this._end = t, this._step = e, this.size = Math.max(0, Math.ceil((t - A) / e - 1) + 1), 0   == =  this.size) {

        if (AA) return AA;
        AA = this
    }
}

function yA() {

    throw TypeError("Abstract")
}

function wA() {
}

function DA() {
}

function vA() {
}
W.prototype[tA] = !0,
t(eA, z),
eA.prototype.get = function(A, t) {

    return this.has(A) ? this._array[N(this, A)] : t
},
eA.prototype.__iterate = function(A, t) {

    for (var e = this._array, r = e.length - 1, n = 0; n  <=  r; n++)
    if (!1   == =  A(e[t ? r - n : n], n, this)) return n + 1;
    return n
},
eA.prototype.__iterator = function(A, t) {

    var e = this._array,
    r = e.length - 1,
    n = 0;
    return new L((function() {

        return n > r ? {

            value: void 0,
            done: !0
        } : J(A, n, e[t ? r - n++ : n++])
}))
},
t(rA, Z),
rA.prototype.get = function(A, t) {

    return void 0   == =  t  ||  this.has(A) ? this._object[A] : t
},
rA.prototype.has = function(A) {

    return this._object.hasOwnProperty(A)
},
rA.prototype.__iterate = function(A, t) {

    for (var e = this._object, r = this._keys, n = r.length - 1, i = 0; i  <=  n; i++) {

        var o = r[t ? n - i : i];
        if (!1   == =  A(e[o], o, this)) return i + 1
    }
return i
},
rA.prototype.__iterator = function(A, t) {

    var e = this._object,
    r = this._keys,
    n = r.length - 1,
    i = 0;
    return new L((function() {

        var o = r[t ? n - i : i];
        return i++ > n ? {

            value: void 0,
            done: !0
        } : J(A, o, e[o])
}))
},
rA.prototype[l] = !0,
t(nA, z),
nA.prototype.__iterateUncached = function(A, t) {

    if (t) return this.cacheResult().__iterate(A, t);
    var e = j(this._iterable),
    r = 0;
    if (H(e))
    for (var n; !(n = e.next()).done  &&  !1  ! ==   A(n.value, r++, this););
    return r
},
nA.prototype.__iteratorUncached = function(A, t) {

    if (t) return this.cacheResult().__iterator(A, t);
    var e = j(this._iterable);
    if (!H(e)) return new L(T);
    var r = 0;
    return new L((function() {

        var t = e.next();
        return t.done ? t : J(A, r++, t.value)
    }))
},
t(iA, z),
iA.prototype.__iterateUncached = function(A, t) {

    if (t) return this.cacheResult().__iterate(A, t);
    for (var e, r = this._iterator, n = this._iteratorCache, i = 0; i < n.length;)
    if (!1   == =  A(n[i], i++, this)) return i;
    for (; !(e = r.next()).done;) {

        var o = e.value;
        if (n[i] = o, !1   == =  A(o, i++, this)) break
    }
return i
},
iA.prototype.__iteratorUncached = function(A, t) {

    if (t) return this.cacheResult().__iterator(A, t);
    var e = this._iterator,
    r = this._iteratorCache,
    n = 0;
    return new L((function() {

        if (n  >=  r.length) {

            var t = e.next();
            if (t.done) return t;
            r[n] = t.value
        }
    return J(A, n, r[n++])
}))
},
t(hA, z),
hA.prototype.toString = function() {

    return 0   == =  this.size ? "Repeat []" : "Repeat [ " + this._value + " " + this.size + " times ]"
},
hA.prototype.get = function(A, t) {

    return this.has(A) ? this._value : t
},
hA.prototype.includes = function(A) {

    return QA(this._value, A)
},
hA.prototype.slice = function(A, t) {

    var e = this.size;
    return R(A, t, e) ? this : new hA(this._value, S(t, e) - F(A, e))
},
hA.prototype.reverse = function() {

    return this
},
hA.prototype.indexOf = function(A) {

    return QA(this._value, A) ? 0 : -1
},
hA.prototype.lastIndexOf = function(A) {

    return QA(this._value, A) ? this.size : -1
},
hA.prototype.__iterate = function(A, t) {

    for (var e = 0; e < this.size; e++)
    if (!1   == =  A(this._value, e, this)) return e + 1;
    return e
},
hA.prototype.__iterator = function(A, t) {

    var e = this,
    r = 0;
    return new L((function() {

        return r < e.size ? J(A, r++, e._value) : {

            value: void 0,
            done: !0
        }
}))
},
hA.prototype.equals = function(A) {

    return A instanceof hA ? QA(this._value, A._value) : EA(A)
},
t(dA, z),
dA.prototype.toString = function() {

    return 0   == =  this.size ? "Range []" : "Range [ " + this._start + "..." + this._end + (1  ! ==   this._step ? " by " + this._step : "") + " ]"
},
dA.prototype.get = function(A, t) {

    return this.has(A) ? this._start + N(this, A) * this._step : t
},
dA.prototype.includes = function(A) {

    var t = (A - this._start) / this._step;
    return t  >=  0  &&  t < this.size  &&  t   == =  Math.floor(t)
},
dA.prototype.slice = function(A, t) {

    return R(A, t, this.size) ? this : (A = F(A, this.size), (t = S(t, this.size))  <=  A ? new dA(0, 0) : new dA(this.get(A, this._end), this.get(t, this._end), this._step))
},
dA.prototype.indexOf = function(A) {

    var t = A - this._start;
    if (t % this._step  ==  0) {

        var e = t / this._step;
        if (e  >=  0  &&  e < this.size) return e
    }
return -1
},
dA.prototype.lastIndexOf = function(A) {

    return this.indexOf(A)
},
dA.prototype.__iterate = function(A, t) {

    for (var e = this.size - 1, r = this._step, n = t ? this._start + e * r : this._start, i = 0; i  <=  e; i++) {

        if (!1   == =  A(n, i, this)) return i + 1;
        n  +=  t ? -r : r
    }
return i
},
dA.prototype.__iterator = function(A, t) {

    var e = this.size - 1,
    r = this._step,
    n = t ? this._start + e * r : this._start,
    i = 0;
    return new L((function() {

        var o = n;
        return n  +=  t ? -r : r, i > e ? {

            value: void 0,
            done: !0
        } : J(A, i++, o)
}))
},
dA.prototype.equals = function(A) {

    return A instanceof dA ? this._start   == =  A._start  &&  this._end   == =  A._end  &&  this._step   == =  A._step : EA(this, A)
},
t(yA, e),
t(wA, yA),
t(DA, yA),
t(vA, yA),
yA.Keyed = wA,
yA.Indexed = DA,
yA.Set = vA;
var bA = "function"  ==  typeof Math.imul  &&  -2   == =  Math.imul(4294967295, 2) ? Math.imul : function(A, t) {

    var e = 65535 & (A |= 0),
    r = 65535 & (t |= 0);
    return e * r + ((A >>> 16) * r + e * (t >>> 16) << 16 >>> 0) | 0
};

function kA(A) {

    return A >>> 1 & 1073741824 | 3221225471 & A
}

function NA(A) {

    if (!1   == =  A  ||  null  ==  A) return 0;
    if ("function"  ==  typeof A.valueOf  &&  (!1   == =  (A = A.valueOf())  ||  null  ==  A)) return 0;
    if (!0   == =  A) return 1;
    var t = o(A);
    if ("number"   == =  t) {

        if (A  !=  A  ||  A   == =  1 / 0) return 0;
        var e = 0 | A;
        for (e  ! ==   A  &&  (e ^= 4294967295 * A); A > 4294967295;) e ^= A  /=  4294967295;
        return kA(e)
    }
if ("string"   == =  t) return A.length > KA ? function(A) {

    var t = YA[A];
    return void 0   == =  t  &&  (t = MA(A), _A   == =  xA  &&  (_A = 0, YA = {
    }), _A++, YA[A] = t),
t
}(A) : MA(A);
if ("function"  ==  typeof A.hashCode) return A.hashCode();
if ("object"   == =  t) return function(A) {

    var t;
    if (mA  &&  void 0  ! ==   (t = RA.get(A))) return t;
    if (void 0  ! ==   (t = A[UA])) return t;
    if (!SA) {

        if (void 0  ! ==   (t = A.propertyIsEnumerable  &&  A.propertyIsEnumerable[UA])) return t;
        if (void 0  ! ==   (t = function(A) {

            if (A  &&  A.nodeType > 0) switch (A.nodeType) {

                case 1:
                return A.uniqueID;
                case 9:
                return A.documentElement  &&  A.documentElement.uniqueID
            }
    }(A))) return t
}
if (t = ++GA, 1073741824 & GA  &&  (GA = 0), mA) RA.set(A, t);
else {

    if (void 0  ! ==   FA  &&  !1   == =  FA(A)) throw new Error("Non-extensible objects are not allowed as keys.");
    if (SA) Object.defineProperty(A, UA, {

        enumerable: !1,
        configurable: !1,
        writable: !1,
        value: t
    });
else if (void 0  ! ==   A.propertyIsEnumerable  &&  A.propertyIsEnumerable   == =  A.constructor.prototype.propertyIsEnumerable) A.propertyIsEnumerable = function() {

    return this.constructor.prototype.propertyIsEnumerable.apply(this, arguments)
},
A.propertyIsEnumerable[UA] = t;
else {

    if (void 0   == =  A.nodeType) throw new Error("Unable to set a non-enumerable property on object.");
    A[UA] = t
}
}
return t
}(A);
if ("function"  ==  typeof A.toString) return MA(A.toString());
throw new Error("Value type " + t + " cannot be hashed.")
}

function MA(A) {

    for (var t = 0, e = 0; e < A.length; e++) t = 31 * t + A.charCodeAt(e) | 0;
    return kA(t)
}
var RA,
FA = Object.isExtensible,
SA = function() {

    try {

        return Object.defineProperty({
        }, "@", {
    }),
!0
} catch (A) {

return !1
}
}(),
mA = "function"  ==  typeof WeakMap;
mA  &&  (RA = new WeakMap);
var GA = 0,
UA = "__immutablehash__";
"function"  ==  typeof Symbol  &&  (UA = Symbol(UA));
var KA = 16,
xA = 255,
_A = 0,
YA = {
};

function LA(A) {

    pA(A  ! ==   1 / 0, "Cannot perform this action with an infinite size.")
}

function JA(A) {

    return null  ==  A ? tt() : TA(A)  &&  !u(A) ? A : tt().withMutations((function(t) {

        var e = r(A);
        LA(e.size), e.forEach((function(A, e) {

            return t.set(e, A)
        }))
}))
}

function TA(A) {

    return !(!A  ||  !A[HA])
}
t(JA, wA),
JA.of = function() {

    var t = A.call(arguments, 0);
    return tt().withMutations((function(A) {

        for (var e = 0; e < t.length; e  +=  2) {

            if (e + 1  >=  t.length) throw new Error("Missing value for key: " + t[e]);
            A.set(t[e], t[e + 1])
        }
}))
},
JA.prototype.toString = function() {

    return this.__toString("Map {
        ", "
    }")
},
JA.prototype.get = function(A, t) {

    return this._root ? this._root.get(0, void 0, A, t) : t
},
JA.prototype.set = function(A, t) {

    return et(this, A, t)
},
JA.prototype.setIn = function(A, t) {

    return this.updateIn(A, p, (function() {

        return t
    }))
},
JA.prototype.remove = function(A) {

    return et(this, A, p)
},
JA.prototype.deleteIn = function(A) {

    return this.updateIn(A, (function() {

        return p
    }))
},
JA.prototype.update = function(A, t, e) {

    return 1   == =  arguments.length ? A(this) : this.updateIn([A], t, e)
},
JA.prototype.updateIn = function(A, t, e) {

    e  ||  (e = t, t = void 0);
    var r = st(this, oe(A), t, e);
    return r   == =  p ? void 0 : r
},
JA.prototype.clear = function() {

    return 0   == =  this.size ? this : this.__ownerID ? (this.size = 0, this._root = null, this.__hash = void 0, this.__altered = !0, this) : tt()
},
JA.prototype.merge = function() {

    return ot(this, void 0, arguments)
},
JA.prototype.mergeWith = function(t) {

    return ot(this, t, A.call(arguments, 1))
},
JA.prototype.mergeIn = function(t) {

    var e = A.call(arguments, 1);
    return this.updateIn(t, tt(), (function(A) {

        return "function"  ==  typeof A.merge ? A.merge.apply(A, e) : e[e.length - 1]
    }))
},
JA.prototype.mergeDeep = function() {

    return ot(this, at, arguments)
},
JA.prototype.mergeDeepWith = function(t) {

    var e = A.call(arguments, 1);
    return ot(this, gt(t), e)
},
JA.prototype.mergeDeepIn = function(t) {

    var e = A.call(arguments, 1);
    return this.updateIn(t, tt(), (function(A) {

        return "function"  ==  typeof A.mergeDeep ? A.mergeDeep.apply(A, e) : e[e.length - 1]
    }))
},
JA.prototype.sort = function(A) {

    return mt(Zt(this, A))
},
JA.prototype.sortBy = function(A, t) {

    return mt(Zt(this, t, A))
},
JA.prototype.withMutations = function(A) {

    var t = this.asMutable();
    return A(t),
    t.wasAltered() ? t.__ensureOwner(this.__ownerID) : this
},
JA.prototype.asMutable = function() {

    return this.__ownerID ? this : this.__ensureOwner(new v)
},
JA.prototype.asImmutable = function() {

    return this.__ensureOwner()
},
JA.prototype.wasAltered = function() {

    return this.__altered
},
JA.prototype.__iterator = function(A, t) {

    return new XA(this, A, t)
},
JA.prototype.__iterate = function(A, t) {

    var e = this,
    r = 0;
    return this._root  &&  this._root.iterate((function(t) {

        return r++, A(t[1], t[0], e)
    }), t),
r
},
JA.prototype.__ensureOwner = function(A) {

    return A   == =  this.__ownerID ? this : A ? At(this.size, this._root, A, this.__hash) : (this.__ownerID = A, this.__altered = !1, this)
},
JA.isMap = TA;
var OA,
HA = "@@__IMMUTABLE_MAP__@@",
jA = JA.prototype;

function PA(A, t) {

    this.ownerID = A,
    this.entries = t
}

function VA(A, t, e) {

    this.ownerID = A,
    this.bitmap = t,
    this.nodes = e
}

function WA(A, t, e) {

    this.ownerID = A,
    this.count = t,
    this.nodes = e
}

function ZA(A, t, e) {

    this.ownerID = A,
    this.keyHash = t,
    this.entries = e
}

function zA(A, t, e) {

    this.ownerID = A,
    this.keyHash = t,
    this.entry = e
}

function XA(A, t, e) {

    this._type = t,
    this._reverse = e,
    this._stack = A._root  &&  $A(A._root)
}

function qA(A, t) {

    return J(A, t[0], t[1])
}

function $A(A, t) {

    return {

        node: A,
        index: 0,
        __prev: t
    }
}

function At(A, t, e, r) {

    var n = Object.create(jA);
    return n.size = A,
    n._root = t,
    n.__ownerID = e,
    n.__hash = r,
    n.__altered = !1,
    n
}

function tt() {

    return OA  ||  (OA = At(0))
}

function et(A, t, e) {

    var r,
    n;
    if (A._root) {

        var i = w(d),
        o = w(y);
        if (r = rt(A._root, A.__ownerID, 0, void 0, t, e, i, o), !o.value) return A;
        n = A.size + (i.value ? e   == =  p ? -1 : 1 : 0)
    } else {

    if (e   == =  p) return A;
    n = 1,
    r = new PA(A.__ownerID, [
        [t, e]
    ])
}
return A.__ownerID ? (A.size = n, A._root = r, A.__hash = void 0, A.__altered = !0, A) : r ? At(n, r) : tt()
}

function rt(A, t, e, r, n, i, o, a) {

    return A ? A.update(t, e, r, n, i, o, a) : i   == =  p ? A : (D(a), D(o), new zA(t, r, [n, i]))
}

function nt(A) {

    return A.constructor   == =  zA  ||  A.constructor   == =  ZA
}

function it(A, t, e, r, n) {

    if (A.keyHash   == =  r) return new ZA(t, r, [A.entry, n]);
    var i,
    o = (0   == =  e ? A.keyHash : A.keyHash >>> e) & h,
    a = (0   == =  e ? r : r >>> e) & h;
    return new VA(t, 1 << o | 1 << a, o   == =  a ? [it(A, t, e + Q, r, n)] : (i = new zA(t, r, n), o < a ? [A, i] : [i, A]))
}

function ot(A, t, e) {

    for (var n = [], i = 0; i < e.length; i++) {

        var o = e[i],
        g = r(o);
        a(o)  ||  (g = g.map((function(A) {

            return fA(A)
        }))),
    n.push(g)
}
return It(A, t, n)
}

function at(A, t, e) {

    return A  &&  A.mergeDeep  &&  a(t) ? A.mergeDeep(t) : QA(A, t) ? A : t
}

function gt(A) {

    return function(t, e, r) {

        if (t  &&  t.mergeDeepWith  &&  a(e)) return t.mergeDeepWith(A, e);
        var n = A(t, e, r);
        return QA(t, n) ? t : n
    }
}

function It(A, t, e) {

    return 0   == =  (e = e.filter((function(A) {

        return 0  ! ==   A.size
    }))).length ? A : 0  ! ==   A.size  ||  A.__ownerID  ||  1  ! ==   e.length ? A.withMutations((function(A) {

    for (var r = t ? function(e, r) {

        A.update(r, p, (function(A) {

            return A   == =  p ? e : t(A, e, r)
        }))
} : function(t, e) {

A.set(e, t)
}, n = 0; n < e.length; n++) e[n].forEach(r)
})) : A.constructor(e[0])
}

function st(A, t, e, r) {

    var n = A   == =  p,
    i = t.next();
    if (i.done) {

        var o = n ? e : A,
        a = r(o);
        return a   == =  o ? A : a
    }
pA(n  ||  A  &&  A.set, "invalid keyPath");
var g = i.value,
I = n ? p : A.get(g, p),
s = st(I, t, e, r);
return s   == =  I ? A : s   == =  p ? A.remove(g) : (n ? tt() : A).set(g, s)
}

function ut(A) {

    return A = (A = (858993459 & (A  -=  A >> 1 & 1431655765)) + (A >> 2 & 858993459)) + (A >> 4) & 252645135,
    A  +=  A >> 8,
    127 & (A  +=  A >> 16)
}

function Ct(A, t, e, r) {

    var n = r ? A : b(A);
    return n[t] = e,
    n
}
jA[HA] = !0,
jA[B] = jA.remove,
jA.removeIn = jA.deleteIn,
PA.prototype.get = function(A, t, e, r) {

    for (var n = this.entries, i = 0, o = n.length; i < o; i++)
    if (QA(e, n[i][0])) return n[i][1];
    return r
},
PA.prototype.update = function(A, t, e, r, n, i, o) {

    for (var a = n   == =  p, g = this.entries, I = 0, s = g.length; I < s  &&  !QA(r, g[I][0]); I++);
    var u = I < s;
    if (u ? g[I][1]   == =  n : a) return this;
    if (D(o), (a  ||  !u)  &&  D(i), !a  ||  1  ! ==   g.length) {

        if (!u  &&  !a  &&  g.length  >=  ft) return function(A, t, e, r) {

            A  ||  (A = new v);
            for (var n = new zA(A, NA(e), [e, r]), i = 0; i < t.length; i++) {

                var o = t[i];
                n = n.update(A, 0, void 0, o[0], o[1])
            }
        return n
    }(A, g, r, n);
var C = A  &&  A   == =  this.ownerID,
f = C ? g : b(g);
return u ? a ? I   == =  s - 1 ? f.pop() : f[I] = f.pop() : f[I] = [r,
    n] : f.push([r, n]),
C ? (this.entries = f, this) : new PA(A, f)
}
},
VA.prototype.get = function(A, t, e, r) {

    void 0   == =  t  &&  (t = NA(e));
    var n = 1 << ((0   == =  A ? t : t >>> A) & h),
    i = this.bitmap;
    return 0  ==  (i & n) ? r : this.nodes[ut(i & n - 1)].get(A + Q, t, e, r)
},
VA.prototype.update = function(A, t, e, r, n, i, o) {

    void 0   == =  e  &&  (e = NA(r));
    var a = (0   == =  t ? e : e >>> t) & h,
    g = 1 << a,
    I = this.bitmap,
    s = 0  !=  (I & g);
    if (!s  &&  n   == =  p) return this;
    var u = ut(I & g - 1),
    C = this.nodes,
    f = s ? C[u] : void 0,
    c = rt(f, A, t + Q, e, r, n, i, o);
    if (c   == =  f) return this;
    if (!s  &&  c  &&  C.length  >=  ct) return function(A, t, e, r, n) {

        for (var i = 0, o = new Array(E), a = 0; 0  ! ==   e; a++, e >> >=  1) o[a] = 1 & e ? t[i++] : void 0;
        return o[r] = n,
        new WA(A, i + 1, o)
    }(A, C, I, a, c);
if (s  &&  !c  &&  2   == =  C.length  &&  nt(C[1 ^ u])) return C[1 ^ u];
if (s  &&  c  &&  1   == =  C.length  &&  nt(c)) return c;
var l = A  &&  A   == =  this.ownerID,
B = s ? c ? I : I ^ g : I | g,
d = s ? c ? Ct(C, u, c, l) : function(A, t, e) {

    var r = A.length - 1;
    if (e  &&  t   == =  r) return A.pop(),
    A;
    for (var n = new Array(r), i = 0, o = 0; o < r; o++) o   == =  t  &&  (i = 1),
    n[o] = A[o + i];
    return n
}(C, u, l) : function(A, t, e, r) {

var n = A.length + 1;
if (r  &&  t + 1   == =  n) return A[t] = e,
A;
for (var i = new Array(n), o = 0, a = 0; a < n; a++) a   == =  t ? (i[a] = e, o = -1) : i[a] = A[a + o];
return i
}(C, u, c, l);
return l ? (this.bitmap = B, this.nodes = d, this) : new VA(A, B, d)
},
WA.prototype.get = function(A, t, e, r) {

    void 0   == =  t  &&  (t = NA(e));
    var n = (0   == =  A ? t : t >>> A) & h,
    i = this.nodes[n];
    return i ? i.get(A + Q, t, e, r) : r
},
WA.prototype.update = function(A, t, e, r, n, i, o) {

    void 0   == =  e  &&  (e = NA(r));
    var a = (0   == =  t ? e : e >>> t) & h,
    g = n   == =  p,
    I = this.nodes,
    s = I[a];
    if (g  &&  !s) return this;
    var u = rt(s, A, t + Q, e, r, n, i, o);
    if (u   == =  s) return this;
    var C = this.count;
    if (s) {

        if (!u  &&  --C < lt) return function(A, t, e, r) {

            for (var n = 0, i = 0, o = new Array(e), a = 0, g = 1, I = t.length; a < I; a++, g < <=  1) {

                var s = t[a];
                void 0  ! ==   s  &&  a  ! ==   r  &&  (n |= g, o[i++] = s)
            }
        return new VA(A, n, o)
    }(A, I, C, a)
} else C++;
var f = A  &&  A   == =  this.ownerID,
c = Ct(I, a, u, f);
return f ? (this.count = C, this.nodes = c, this) : new WA(A, C, c)
},
ZA.prototype.get = function(A, t, e, r) {

    for (var n = this.entries, i = 0, o = n.length; i < o; i++)
    if (QA(e, n[i][0])) return n[i][1];
    return r
},
ZA.prototype.update = function(A, t, e, r, n, i, o) {

    void 0   == =  e  &&  (e = NA(r));
    var a = n   == =  p;
    if (e  ! ==   this.keyHash) return a ? this : (D(o), D(i), it(this, A, t, e, [r, n]));
    for (var g = this.entries, I = 0, s = g.length; I < s  &&  !QA(r, g[I][0]); I++);
    var u = I < s;
    if (u ? g[I][1]   == =  n : a) return this;
    if (D(o), (a  ||  !u)  &&  D(i), a  &&  2   == =  s) return new zA(A, this.keyHash, g[1 ^ I]);
    var C = A  &&  A   == =  this.ownerID,
    f = C ? g : b(g);
    return u ? a ? I   == =  s - 1 ? f.pop() : f[I] = f.pop() : f[I] = [r,
        n] : f.push([r, n]),
    C ? (this.entries = f, this) : new ZA(A, this.keyHash, f)
},
zA.prototype.get = function(A, t, e, r) {

    return QA(e, this.entry[0]) ? this.entry[1] : r
},
zA.prototype.update = function(A, t, e, r, n, i, o) {

    var a = n   == =  p,
    g = QA(r, this.entry[0]);
    return (g ? n   == =  this.entry[1] : a) ? this : (D(o), a ? void D(i) : g ? A  &&  A   == =  this.ownerID ? (this.entry[1] = n, this) : new zA(A, this.keyHash, [r, n]) : (D(i), it(this, A, t, NA(r), [r, n])))
},
PA.prototype.iterate = ZA.prototype.iterate = function(A, t) {

    for (var e = this.entries, r = 0, n = e.length - 1; r  <=  n; r++)
    if (!1   == =  A(e[t ? n - r : r])) return !1
},
VA.prototype.iterate = WA.prototype.iterate = function(A, t) {

    for (var e = this.nodes, r = 0, n = e.length - 1; r  <=  n; r++) {

        var i = e[t ? n - r : r];
        if (i  &&  !1   == =  i.iterate(A, t)) return !1
    }
},
zA.prototype.iterate = function(A, t) {

    return A(this.entry)
},
t(XA, L),
XA.prototype.next = function() {

    for (var A = this._type, t = this._stack; t;) {

        var e,
        r = t.node,
        n = t.index++;
        if (r.entry) {

            if (0   == =  n) return qA(A, r.entry)
        } else if (r.entries) {

        if (n  <=  (e = r.entries.length - 1)) return qA(A, r.entries[this._reverse ? e - n : n])
    } else if (n  <=  (e = r.nodes.length - 1)) {

    var i = r.nodes[this._reverse ? e - n : n];
    if (i) {

        if (i.entry) return qA(A, i.entry);
        t = this._stack = $A(i, t)
    }
continue
}
t = this._stack = this._stack.__prev
}
return {

    value: void 0,
    done: !0
}
};
var ft = E / 4,
ct = E / 2,
lt = E / 4;

function Bt(A) {

    var t = bt();
    if (null  ==  A) return t;
    if (Qt(A)) return A;
    var e = n(A),
    r = e.size;
    return 0   == =  r ? t : (LA(r), r > 0  &&  r < E ? vt(0, r, Q, null, new pt(e.toArray())) : t.withMutations((function(A) {

        A.setSize(r), e.forEach((function(t, e) {

            return A.set(e, t)
        }))
})))
}

function Qt(A) {

    return !(!A  ||  !A[Et])
}
t(Bt, DA),
Bt.of = function() {

    return this(arguments)
},
Bt.prototype.toString = function() {

    return this.__toString("List [", "]")
},
Bt.prototype.get = function(A, t) {

    if ((A = N(this, A))  >=  0  &&  A < this.size) {

        var e = Mt(this, A  +=  this._origin);
        return e  &&  e.array[A & h]
    }
return t
},
Bt.prototype.set = function(A, t) {

    return function(A, t, e) {

        if ((t = N(A, t))  !=  t) return A;
        if (t  >=  A.size  ||  t < 0) return A.withMutations((function(A) {

            t < 0 ? Rt(A, t).set(0, e) : Rt(A, 0, t + 1).set(t, e)
        }));
    t  +=  A._origin;
    var r = A._tail,
    n = A._root,
    i = w(y);
    return t  >=  St(A._capacity) ? r = kt(r, A.__ownerID, 0, t, e, i) : n = kt(n, A.__ownerID, A._level, t, e, i),
    i.value ? A.__ownerID ? (A._root = n, A._tail = r, A.__hash = void 0, A.__altered = !0, A) : vt(A._origin, A._capacity, A._level, n, r) : A
}(this, A, t)
},
Bt.prototype.remove = function(A) {

    return this.has(A) ? 0   == =  A ? this.shift() : A   == =  this.size - 1 ? this.pop() : this.splice(A, 1) : this
},
Bt.prototype.insert = function(A, t) {

    return this.splice(A, 0, t)
},
Bt.prototype.clear = function() {

    return 0   == =  this.size ? this : this.__ownerID ? (this.size = this._origin = this._capacity = 0, this._level = Q, this._root = this._tail = null, this.__hash = void 0, this.__altered = !0, this) : bt()
},
Bt.prototype.push = function() {

    var A = arguments,
    t = this.size;
    return this.withMutations((function(e) {

        Rt(e, 0, t + A.length);
        for (var r = 0; r < A.length; r++) e.set(t + r, A[r])
    }))
},
Bt.prototype.pop = function() {

    return Rt(this, 0, -1)
},
Bt.prototype.unshift = function() {

    var A = arguments;
    return this.withMutations((function(t) {

        Rt(t, -A.length);
        for (var e = 0; e < A.length; e++) t.set(e, A[e])
    }))
},
Bt.prototype.shift = function() {

    return Rt(this, 1)
},
Bt.prototype.merge = function() {

    return Ft(this, void 0, arguments)
},
Bt.prototype.mergeWith = function(t) {

    return Ft(this, t, A.call(arguments, 1))
},
Bt.prototype.mergeDeep = function() {

    return Ft(this, at, arguments)
},
Bt.prototype.mergeDeepWith = function(t) {

    var e = A.call(arguments, 1);
    return Ft(this, gt(t), e)
},
Bt.prototype.setSize = function(A) {

    return Rt(this, 0, A)
},
Bt.prototype.slice = function(A, t) {

    var e = this.size;
    return R(A, t, e) ? this : Rt(this, F(A, e), S(t, e))
},
Bt.prototype.__iterator = function(A, t) {

    var e = 0,
    r = Dt(this, t);
    return new L((function() {

        var t = r();
        return t   == =  wt ? {

            value: void 0,
            done: !0
        } : J(A, e++, t)
}))
},
Bt.prototype.__iterate = function(A, t) {

    for (var e, r = 0, n = Dt(this, t);
    (e = n())  ! ==   wt  &&  !1  ! ==   A(e, r++, this););
    return r
},
Bt.prototype.__ensureOwner = function(A) {

    return A   == =  this.__ownerID ? this : A ? vt(this._origin, this._capacity, this._level, this._root, this._tail, A, this.__hash) : (this.__ownerID = A, this)
},
Bt.isList = Qt;
var Et = "@@__IMMUTABLE_LIST__@@",
ht = Bt.prototype;

function pt(A, t) {

    this.array = A,
    this.ownerID = t
}
ht[Et] = !0,
ht[B] = ht.remove,
ht.setIn = jA.setIn,
ht.deleteIn = ht.removeIn = jA.removeIn,
ht.update = jA.update,
ht.updateIn = jA.updateIn,
ht.mergeIn = jA.mergeIn,
ht.mergeDeepIn = jA.mergeDeepIn,
ht.withMutations = jA.withMutations,
ht.asMutable = jA.asMutable,
ht.asImmutable = jA.asImmutable,
ht.wasAltered = jA.wasAltered,
pt.prototype.removeBefore = function(A, t, e) {

    if (e   == =  t ? 1 << t : 0   == =  this.array.length) return this;
    var r = e >>> t & h;
    if (r  >=  this.array.length) return new pt([], A);
    var n,
    i = 0   == =  r;
    if (t > 0) {

        var o = this.array[r];
        if ((n = o  &&  o.removeBefore(A, t - Q, e))   == =  o  &&  i) return this
    }
if (i  &&  !n) return this;
var a = Nt(this, A);
if (!i)
for (var g = 0; g < r; g++) a.array[g] = void 0;
return n  &&  (a.array[r] = n),
a
},
pt.prototype.removeAfter = function(A, t, e) {

    if (e   == =  (t ? 1 << t : 0)  ||  0   == =  this.array.length) return this;
    var r,
    n = e - 1 >>> t & h;
    if (n  >=  this.array.length) return this;
    if (t > 0) {

        var i = this.array[n];
        if ((r = i  &&  i.removeAfter(A, t - Q, e))   == =  i  &&  n   == =  this.array.length - 1) return this
    }
var o = Nt(this, A);
return o.array.splice(n + 1),
r  &&  (o.array[n] = r),
o
};
var dt,
yt,
wt = {
};

function Dt(A, t) {

    var e = A._origin,
    r = A._capacity,
    n = St(r),
    i = A._tail;
    return o(A._root, A._level, 0);

    function o(A, a, g) {

        return 0   == =  a ? function(A, o) {

            var a = o   == =  n ? i  &&  i.array : A  &&  A.array,
            g = o > e ? 0 : e - o,
            I = r - o;
            return I > E  &&  (I = E),
            function() {

                if (g   == =  I) return wt;
                var A = t ? --I : g++;
                return a  &&  a[A]
            }
    }(A, g) : function(A, n, i) {

    var a,
    g = A  &&  A.array,
    I = i > e ? 0 : e - i >> n,
    s = 1 + (r - i >> n);
    return s > E  &&  (s = E),
    function() {

        for (;;) {

            if (a) {

                var A = a();
                if (A  ! ==   wt) return A;
                a = null
            }
        if (I   == =  s) return wt;
        var e = t ? --s : I++;
        a = o(g  &&  g[e], n - Q, i + (e << n))
    }
}
}(A, a, g)
}
}

function vt(A, t, e, r, n, i, o) {

    var a = Object.create(ht);
    return a.size = t - A,
    a._origin = A,
    a._capacity = t,
    a._level = e,
    a._root = r,
    a._tail = n,
    a.__ownerID = i,
    a.__hash = o,
    a.__altered = !1,
    a
}

function bt() {

    return dt  ||  (dt = vt(0, 0, Q))
}

function kt(A, t, e, r, n, i) {

    var o,
    a = r >>> e & h,
    g = A  &&  a < A.array.length;
    if (!g  &&  void 0   == =  n) return A;
    if (e > 0) {

        var I = A  &&  A.array[a],
        s = kt(I, t, e - Q, r, n, i);
        return s   == =  I ? A : ((o = Nt(A, t)).array[a] = s, o)
    }
return g  &&  A.array[a]   == =  n ? A : (D(i), o = Nt(A, t), void 0   == =  n  &&  a   == =  o.array.length - 1 ? o.array.pop() : o.array[a] = n, o)
}

function Nt(A, t) {

    return t  &&  A  &&  t   == =  A.ownerID ? A : new pt(A ? A.array.slice() : [], t)
}

function Mt(A, t) {

    if (t  >=  St(A._capacity)) return A._tail;
    if (t < 1 << A._level + Q) {

        for (var e = A._root, r = A._level; e  &&  r > 0;) e = e.array[t >>> r & h],
        r  -=  Q;
        return e
    }
}

function Rt(A, t, e) {

    void 0  ! ==   t  &&  (t |= 0),
    void 0  ! ==   e  &&  (e |= 0);
    var r = A.__ownerID  ||  new v,
    n = A._origin,
    i = A._capacity,
    o = n + t,
    a = void 0   == =  e ? i : e < 0 ? i + e : n + e;
    if (o   == =  n  &&  a   == =  i) return A;
    if (o  >=  a) return A.clear();
    for (var g = A._level, I = A._root, s = 0; o + s < 0;) I = new pt(I  &&  I.array.length ? [void 0, I] : [], r),
    s  +=  1 << (g  +=  Q);
    s  &&  (o  +=  s, n  +=  s, a  +=  s, i  +=  s);
    for (var u = St(i), C = St(a); C  >=  1 << g + Q;) I = new pt(I  &&  I.array.length ? [I] : [], r),
    g  +=  Q;
    var f = A._tail,
    c = C < u ? Mt(A, a - 1) : C > u ? new pt([], r) : f;
    if (f  &&  C > u  &&  o < i  &&  f.array.length) {

        for (var l = I = Nt(I, r), B = g; B > Q; B  -=  Q) {

            var E = u >>> B & h;
            l = l.array[E] = Nt(l.array[E], r)
        }
    l.array[u >>> Q & h] = f
}
if (a < i  &&  (c = c  &&  c.removeAfter(r, 0, a)), o  >=  C) o  -=  C,
a  -=  C,
g = Q,
I = null,
c = c  &&  c.removeBefore(r, 0, o);
else if (o > n  ||  C < u) {

    for (s = 0; I;) {

        var p = o >>> g & h;
        if (p  ! ==   C >>> g & h) break;
        p  &&  (s  +=  (1 << g) * p),
        g  -=  Q,
        I = I.array[p]
    }
I  &&  o > n  &&  (I = I.removeBefore(r, g, o - s)),
I  &&  C < u  &&  (I = I.removeAfter(r, g, C - s)),
s  &&  (o  -=  s, a  -=  s)
}
return A.__ownerID ? (A.size = a - o, A._origin = o, A._capacity = a, A._level = g, A._root = I, A._tail = c, A.__hash = void 0, A.__altered = !0, A) : vt(o, a, g, I, c)
}

function Ft(A, t, e) {

    for (var r = [], i = 0, o = 0; o < e.length; o++) {

        var g = e[o],
        I = n(g);
        I.size > i  &&  (i = I.size),
        a(g)  ||  (I = I.map((function(A) {

            return fA(A)
        }))),
    r.push(I)
}
return i > A.size  &&  (A = A.setSize(i)),
It(A, t, r)
}

function St(A) {

    return A < E ? 0 : A - 1 >>> Q << Q
}

function mt(A) {

    return null  ==  A ? Kt() : Gt(A) ? A : Kt().withMutations((function(t) {

        var e = r(A);
        LA(e.size), e.forEach((function(A, e) {

            return t.set(e, A)
        }))
}))
}

function Gt(A) {

    return TA(A)  &&  u(A)
}

function Ut(A, t, e, r) {

    var n = Object.create(mt.prototype);
    return n.size = A ? A.size : 0,
    n._map = A,
    n._list = t,
    n.__ownerID = e,
    n.__hash = r,
    n
}

function Kt() {

    return yt  ||  (yt = Ut(tt(), bt()))
}

function xt(A, t, e) {

    var r,
    n,
    i = A._map,
    o = A._list,
    a = i.get(t),
    g = void 0  ! ==   a;
    if (e   == =  p) {

        if (!g) return A;
        o.size  >=  E  &&  o.size  >=  2 * i.size ? (r = (n = o.filter((function(A, t) {

            return void 0  ! ==   A  &&  a  ! ==   t
        }))).toKeyedSeq().map((function(A) {

        return A[0]
    })).flip().toMap(), A.__ownerID  &&  (r.__ownerID = n.__ownerID = A.__ownerID)) : (r = i.remove(t), n = a   == =  o.size - 1 ? o.pop() : o.set(a, void 0))
} else if (g) {

if (e   == =  o.get(a)[1]) return A;
r = i,
n = o.set(a, [t, e])
} else r = i.set(t, o.size),
n = o.set(o.size, [t, e]);
return A.__ownerID ? (A.size = r.size, A._map = r, A._list = n, A.__hash = void 0, A) : Ut(r, n)
}

function _t(A, t) {

    this._iter = A,
    this._useKeys = t,
    this.size = A.size
}

function Yt(A) {

    this._iter = A,
    this.size = A.size
}

function Lt(A) {

    this._iter = A,
    this.size = A.size
}

function Jt(A) {

    this._iter = A,
    this.size = A.size
}

function Tt(A) {

    var t = re(A);
    return t._iter = A,
    t.size = A.size,
    t.flip = function() {

        return A
    },
t.reverse = function() {

    var t = A.reverse.apply(this);
    return t.flip = function() {

        return A.reverse()
    },
t
},
t.has = function(t) {

    return A.includes(t)
},
t.includes = function(t) {

    return A.has(t)
},
t.cacheResult = ne,
t.__iterateUncached = function(t, e) {

    var r = this;
    return A.__iterate((function(A, e) {

        return !1  ! ==   t(e, A, r)
    }), e)
},
t.__iteratorUncached = function(t, e) {

    if (t   == =  K) {

        var r = A.__iterator(t, e);
        return new L((function() {

            var A = r.next();
            if (!A.done) {

                var t = A.value[0];
                A.value[0] = A.value[1], A.value[1] = t
            }
        return A
    }))
}
return A.__iterator(t   == =  U ? G : U, e)
},
t
}

function Ot(A, t, e) {

    var r = re(A);
    return r.size = A.size,
    r.has = function(t) {

        return A.has(t)
    },
r.get = function(r, n) {

    var i = A.get(r, p);
    return i   == =  p ? n : t.call(e, i, r, A)
},
r.__iterateUncached = function(r, n) {

    var i = this;
    return A.__iterate((function(A, n, o) {

        return !1  ! ==   r(t.call(e, A, n, o), n, i)
    }), n)
},
r.__iteratorUncached = function(r, n) {

    var i = A.__iterator(K, n);
    return new L((function() {

        var n = i.next();
        if (n.done) return n;
        var o = n.value,
        a = o[0];
        return J(r, a, t.call(e, o[1], a, A), n)
    }))
},
r
}

function Ht(A, t) {

    var e = re(A);
    return e._iter = A,
    e.size = A.size,
    e.reverse = function() {

        return A
    },
A.flip  &&  (e.flip = function() {

    var t = Tt(A);
    return t.reverse = function() {

        return A.flip()
    }, t
}),
e.get = function(e, r) {

    return A.get(t ? e : -1 - e, r)
},
e.has = function(e) {

    return A.has(t ? e : -1 - e)
},
e.includes = function(t) {

    return A.includes(t)
},
e.cacheResult = ne,
e.__iterate = function(t, e) {

    var r = this;
    return A.__iterate((function(A, e) {

        return t(A, e, r)
    }), !e)
},
e.__iterator = function(t, e) {

    return A.__iterator(t, !e)
},
e
}

function jt(A, t, e, r) {

    var n = re(A);
    return r  &&  (n.has = function(r) {

        var n = A.get(r, p);
        return n  ! ==   p  &&  !!t.call(e, n, r, A)
    }, n.get = function(r, n) {

    var i = A.get(r, p);
    return i  ! ==   p  &&  t.call(e, i, r, A) ? i : n
}),
n.__iterateUncached = function(n, i) {

    var o = this,
    a = 0;
    return A.__iterate((function(A, i, g) {

        if (t.call(e, A, i, g)) return a++, n(A, r ? i : a - 1, o)
    }), i),
a
},
n.__iteratorUncached = function(n, i) {

    var o = A.__iterator(K, i),
    a = 0;
    return new L((function() {

        for (;;) {

            var i = o.next();
            if (i.done) return i;
            var g = i.value,
            I = g[0],
            s = g[1];
            if (t.call(e, s, I, A)) return J(n, r ? I : a++, s, i)
        }
}))
},
n
}

function Pt(A, t, e, r) {

    var n = A.size;
    if (void 0  ! ==   t  &&  (t |= 0), void 0  ! ==   e  &&  (e   == =  1 / 0 ? e = n : e |= 0), R(t, e, n)) return A;
    var i = F(t, n),
    o = S(e, n);
    if (i  !=  i  ||  o  !=  o) return Pt(A.toSeq().cacheResult(), t, e, r);
    var a,
    g = o - i;
    g  ==  g  &&  (a = g < 0 ? 0 : g);
    var I = re(A);
    return I.size = 0   == =  a ? a : A.size  &&  a  ||  void 0,
    !r  &&  oA(A)  &&  a  >=  0  &&  (I.get = function(t, e) {

        return (t = N(this, t))  >=  0  &&  t < a ? A.get(t + i, e) : e
    }),
I.__iterateUncached = function(t, e) {

    var n = this;
    if (0   == =  a) return 0;
    if (e) return this.cacheResult().__iterate(t, e);
    var o = 0,
    g = !0,
    I = 0;
    return A.__iterate((function(A, e) {

        if (!g  ||  !(g = o++ < i)) return I++, !1  ! ==   t(A, r ? e : I - 1, n)  &&  I  ! ==   a
    })),
I
},
I.__iteratorUncached = function(t, e) {

    if (0  ! ==   a  &&  e) return this.cacheResult().__iterator(t, e);
    var n = 0  ! ==   a  &&  A.__iterator(t, e),
    o = 0,
    g = 0;
    return new L((function() {

        for (; o++ < i;) n.next();
        if (++g > a) return {

            value: void 0,
            done: !0
        };
    var A = n.next();
    return r  ||  t   == =  U ? A : J(t, g - 1, t   == =  G ? void 0 : A.value[1], A)
}))
},
I
}

function Vt(A, t, e, r) {

    var n = re(A);
    return n.__iterateUncached = function(n, i) {

        var o = this;
        if (i) return this.cacheResult().__iterate(n, i);
        var a = !0,
        g = 0;
        return A.__iterate((function(A, i, I) {

            if (!a  ||  !(a = t.call(e, A, i, I))) return g++, n(A, r ? i : g - 1, o)
        })),
    g
},
n.__iteratorUncached = function(n, i) {

    var o = this;
    if (i) return this.cacheResult().__iterator(n, i);
    var a = A.__iterator(K, i),
    g = !0,
    I = 0;
    return new L((function() {

        var A, i, s;
        do {

            if ((A = a.next()).done) return r  ||  n   == =  U ? A : J(n, I++, n   == =  G ? void 0 : A.value[1], A);
            var u = A.value;
            i = u[0], s = u[1], g  &&  (g = t.call(e, s, i, o))
        } while (g);
    return n   == =  K ? A : J(n, i, s, A)
}))
},
n
}

function Wt(A, t, e) {

    var r = re(A);
    return r.__iterateUncached = function(r, n) {

        var i = 0,
        o = !1;
        return function A(g, I) {

            var s = this;
            g.__iterate((function(n, g) {

                return (!t  ||  I < t)  &&  a(n) ? A(n, I + 1) : !1   == =  r(n, e ? g : i++, s)  &&  (o = !0), !o
            }), n)
    }(A, 0),
i
},
r.__iteratorUncached = function(r, n) {

    var i = A.__iterator(r, n),
    o = [],
    g = 0;
    return new L((function() {

        for (; i;) {

            var A = i.next();
            if (!1   == =  A.done) {

                var I = A.value;
                if (r   == =  K  &&  (I = I[1]), t  &&  !(o.length < t)  ||  !a(I)) return e ? A : J(r, g++, I, A);
                o.push(i), i = I.__iterator(r, n)
            } else i = o.pop()
    }
return {

    value: void 0,
    done: !0
}
}))
},
r
}

function Zt(A, t, e) {

    t  ||  (t = ie);
    var r = g(A),
    n = 0,
    i = A.toSeq().map((function(t, r) {

        return [r, t, n++, e ? e(t, r, A) : t]
    })).toArray();
return i.sort((function(A, e) {

    return t(A[3], e[3])  ||  A[2] - e[2]
})).forEach(r ? function(A, t) {

i[t].length = 2
} : function(A, t) {

i[t] = A[1]
}),
r ? Z(i) : I(A) ? z(i) : X(i)
}

function zt(A, t, e) {

    if (t  ||  (t = ie), e) {

        var r = A.toSeq().map((function(t, r) {

            return [t, e(t, r, A)]
        })).reduce((function(A, e) {

        return Xt(t, A[1], e[1]) ? e : A
    }));
return r  &&  r[0]
}
return A.reduce((function(A, e) {

    return Xt(t, A, e) ? e : A
}))
}

function Xt(A, t, e) {

    var r = A(e, t);
    return 0   == =  r  &&  e  ! ==   t  &&  (null  ==  e  ||  e  !=  e)  ||  r > 0
}

function qt(A, t, r) {

    var n = re(A);
    return n.size = new eA(r).map((function(A) {

        return A.size
    })).min(),
n.__iterate = function(A, t) {

    for (var e, r = this.__iterator(U, t), n = 0; !(e = r.next()).done  &&  !1  ! ==   A(e.value, n++, this););
    return n
},
n.__iteratorUncached = function(A, n) {

    var i = r.map((function(A) {

        return A = e(A), j(n ? A.reverse() : A)
    })),
o = 0,
a = !1;
return new L((function() {

    var e;
    return a  ||  (e = i.map((function(A) {

        return A.next()
    })), a = e.some((function(A) {

    return A.done
}))), a ? {

value: void 0,
done: !0
} : J(A, o++, t.apply(null, e.map((function(A) {

return A.value
}))))
}))
},
n
}

function $t(A, t) {

    return oA(A) ? t : A.constructor(t)
}

function Ae(A) {

    if (A  ! ==   Object(A)) throw new TypeError("Expected [K, V] tuple: " + A)
}

function te(A) {

    return LA(A.size),
    k(A)
}

function ee(A) {

    return g(A) ? r : I(A) ? n : i
}

function re(A) {

    return Object.create((g(A) ? Z : I(A) ? z : X).prototype)
}

function ne() {

    return this._iter.cacheResult ? (this._iter.cacheResult(), this.size = this._iter.size, this) : W.prototype.cacheResult.call(this)
}

function ie(A, t) {

    return A > t ? 1 : A < t ? -1 : 0
}

function oe(A) {

    var t = j(A);
    if (!t) {

        if (!V(A)) throw new TypeError("Expected iterable or array-like: " + A);
        t = j(e(A))
    }
return t
}

function ae(A, t) {

    var e,
    r = function(i) {

        if (i instanceof r) return i;
        if (!(this instanceof r)) return new r(i);
        if (!e) {

            e = !0;
            var o = Object.keys(A);
            ! function(A, t) {

                try {

                    t.forEach(ue.bind(void 0, A))
                } catch (A) {
            }
    }(n, o),
n.size = o.length,
n._name = t,
n._keys = o,
n._defaultValues = A
}
this._map = JA(i)
},
n = r.prototype = Object.create(ge);
return n.constructor = r,
r
}
t(mt, JA),
mt.of = function() {

    return this(arguments)
},
mt.prototype.toString = function() {

    return this.__toString("OrderedMap {
        ", "
    }")
},
mt.prototype.get = function(A, t) {

    var e = this._map.get(A);
    return void 0  ! ==   e ? this._list.get(e)[1] : t
},
mt.prototype.clear = function() {

    return 0   == =  this.size ? this : this.__ownerID ? (this.size = 0, this._map.clear(), this._list.clear(), this) : Kt()
},
mt.prototype.set = function(A, t) {

    return xt(this, A, t)
},
mt.prototype.remove = function(A) {

    return xt(this, A, p)
},
mt.prototype.wasAltered = function() {

    return this._map.wasAltered()  ||  this._list.wasAltered()
},
mt.prototype.__iterate = function(A, t) {

    var e = this;
    return this._list.__iterate((function(t) {

        return t  &&  A(t[1], t[0], e)
    }), t)
},
mt.prototype.__iterator = function(A, t) {

    return this._list.fromEntrySeq().__iterator(A, t)
},
mt.prototype.__ensureOwner = function(A) {

    if (A   == =  this.__ownerID) return this;
    var t = this._map.__ensureOwner(A),
    e = this._list.__ensureOwner(A);
    return A ? Ut(t, e, A, this.__hash) : (this.__ownerID = A, this._map = t, this._list = e, this)
},
mt.isOrderedMap = Gt,
mt.prototype[l] = !0,
mt.prototype[B] = mt.prototype.remove,
t(_t, Z),
_t.prototype.get = function(A, t) {

    return this._iter.get(A, t)
},
_t.prototype.has = function(A) {

    return this._iter.has(A)
},
_t.prototype.valueSeq = function() {

    return this._iter.valueSeq()
},
_t.prototype.reverse = function() {

    var A = this,
    t = Ht(this, !0);
    return this._useKeys  ||  (t.valueSeq = function() {

        return A._iter.toSeq().reverse()
    }),
t
},
_t.prototype.map = function(A, t) {

    var e = this,
    r = Ot(this, A, t);
    return this._useKeys  ||  (r.valueSeq = function() {

        return e._iter.toSeq().map(A, t)
    }),
r
},
_t.prototype.__iterate = function(A, t) {

    var e,
    r = this;
    return this._iter.__iterate(this._useKeys ? function(t, e) {

        return A(t, e, r)
    } : (e = t ? te(this) : 0, function(n) {

    return A(n, t ? --e : e++, r)
}), t)
},
_t.prototype.__iterator = function(A, t) {

    if (this._useKeys) return this._iter.__iterator(A, t);
    var e = this._iter.__iterator(U, t),
    r = t ? te(this) : 0;
    return new L((function() {

        var n = e.next();
        return n.done ? n : J(A, t ? --r : r++, n.value, n)
    }))
},
_t.prototype[l] = !0,
t(Yt, z),
Yt.prototype.includes = function(A) {

    return this._iter.includes(A)
},
Yt.prototype.__iterate = function(A, t) {

    var e = this,
    r = 0;
    return this._iter.__iterate((function(t) {

        return A(t, r++, e)
    }), t)
},
Yt.prototype.__iterator = function(A, t) {

    var e = this._iter.__iterator(U, t),
    r = 0;
    return new L((function() {

        var t = e.next();
        return t.done ? t : J(A, r++, t.value, t)
    }))
},
t(Lt, X),
Lt.prototype.has = function(A) {

    return this._iter.includes(A)
},
Lt.prototype.__iterate = function(A, t) {

    var e = this;
    return this._iter.__iterate((function(t) {

        return A(t, t, e)
    }), t)
},
Lt.prototype.__iterator = function(A, t) {

    var e = this._iter.__iterator(U, t);
    return new L((function() {

        var t = e.next();
        return t.done ? t : J(A, t.value, t.value, t)
    }))
},
t(Jt, Z),
Jt.prototype.entrySeq = function() {

    return this._iter.toSeq()
},
Jt.prototype.__iterate = function(A, t) {

    var e = this;
    return this._iter.__iterate((function(t) {

        if (t) {

            Ae(t);
            var r = a(t);
            return A(r ? t.get(1) : t[1], r ? t.get(0) : t[0], e)
        }
}), t)
},
Jt.prototype.__iterator = function(A, t) {

    var e = this._iter.__iterator(U, t);
    return new L((function() {

        for (;;) {

            var t = e.next();
            if (t.done) return t;
            var r = t.value;
            if (r) {

                Ae(r);
                var n = a(r);
                return J(A, n ? r.get(0) : r[0], n ? r.get(1) : r[1], t)
            }
    }
}))
},
Yt.prototype.cacheResult = _t.prototype.cacheResult = Lt.prototype.cacheResult = Jt.prototype.cacheResult = ne,
t(ae, wA),
ae.prototype.toString = function() {

    return this.__toString(se(this) + " {
        ", "
    }")
},
ae.prototype.has = function(A) {

    return this._defaultValues.hasOwnProperty(A)
},
ae.prototype.get = function(A, t) {

    if (!this.has(A)) return t;
    var e = this._defaultValues[A];
    return this._map ? this._map.get(A, e) : e
},
ae.prototype.clear = function() {

    if (this.__ownerID) return this._map  &&  this._map.clear(),
    this;
    var A = this.constructor;
    return A._empty  ||  (A._empty = Ie(this, tt()))
},
ae.prototype.set = function(A, t) {

    if (!this.has(A)) throw new Error('Cannot set unknown key "' + A + '" on ' + se(this));
    if (this._map  &&  !this._map.has(A)  &&  t   == =  this._defaultValues[A]) return this;
    var e = this._map  &&  this._map.set(A, t);
    return this.__ownerID  ||  e   == =  this._map ? this : Ie(this, e)
},
ae.prototype.remove = function(A) {

    if (!this.has(A)) return this;
    var t = this._map  &&  this._map.remove(A);
    return this.__ownerID  ||  t   == =  this._map ? this : Ie(this, t)
},
ae.prototype.wasAltered = function() {

    return this._map.wasAltered()
},
ae.prototype.__iterator = function(A, t) {

    var e = this;
    return r(this._defaultValues).map((function(A, t) {

        return e.get(t)
    })).__iterator(A, t)
},
ae.prototype.__iterate = function(A, t) {

    var e = this;
    return r(this._defaultValues).map((function(A, t) {

        return e.get(t)
    })).__iterate(A, t)
},
ae.prototype.__ensureOwner = function(A) {

    if (A   == =  this.__ownerID) return this;
    var t = this._map  &&  this._map.__ensureOwner(A);
    return A ? Ie(this, t, A) : (this.__ownerID = A, this._map = t, this)
};
var ge = ae.prototype;

function Ie(A, t, e) {

    var r = Object.create(Object.getPrototypeOf(A));
    return r._map = t,
    r.__ownerID = e,
    r
}

function se(A) {

    return A._name  ||  A.constructor.name  ||  "Record"
}

function ue(A, t) {

    Object.defineProperty(A, t, {

        get: function() {

            return this.get(t)
        },
    set: function(A) {

        pA(this.__ownerID, "Cannot set on an immutable record."), this.set(t, A)
    }
})
}

function Ce(A) {

    return null  ==  A ? he() : fe(A)  &&  !u(A) ? A : he().withMutations((function(t) {

        var e = i(A);
        LA(e.size), e.forEach((function(A) {

            return t.add(A)
        }))
}))
}

function fe(A) {

    return !(!A  ||  !A[le])
}
ge[B] = ge.remove,
ge.deleteIn = ge.removeIn = jA.removeIn,
ge.merge = jA.merge,
ge.mergeWith = jA.mergeWith,
ge.mergeIn = jA.mergeIn,
ge.mergeDeep = jA.mergeDeep,
ge.mergeDeepWith = jA.mergeDeepWith,
ge.mergeDeepIn = jA.mergeDeepIn,
ge.setIn = jA.setIn,
ge.update = jA.update,
ge.updateIn = jA.updateIn,
ge.withMutations = jA.withMutations,
ge.asMutable = jA.asMutable,
ge.asImmutable = jA.asImmutable,
t(Ce, vA),
Ce.of = function() {

    return this(arguments)
},
Ce.fromKeys = function(A) {

    return this(r(A).keySeq())
},
Ce.prototype.toString = function() {

    return this.__toString("Set {
        ", "
    }")
},
Ce.prototype.has = function(A) {

    return this._map.has(A)
},
Ce.prototype.add = function(A) {

    return Qe(this, this._map.set(A, !0))
},
Ce.prototype.remove = function(A) {

    return Qe(this, this._map.remove(A))
},
Ce.prototype.clear = function() {

    return Qe(this, this._map.clear())
},
Ce.prototype.union = function() {

    var t = A.call(arguments, 0);
    return 0   == =  (t = t.filter((function(A) {

        return 0  ! ==   A.size
    }))).length ? this : 0  ! ==   this.size  ||  this.__ownerID  ||  1  ! ==   t.length ? this.withMutations((function(A) {

    for (var e = 0; e < t.length; e++) i(t[e]).forEach((function(t) {

        return A.add(t)
    }))
})) : this.constructor(t[0])
},
Ce.prototype.intersect = function() {

    var t = A.call(arguments, 0);
    if (0   == =  t.length) return this;
    t = t.map((function(A) {

        return i(A)
    }));
var e = this;
return this.withMutations((function(A) {

    e.forEach((function(e) {

        t.every((function(A) {

            return A.includes(e)
        }))  ||  A.remove(e)
}))
}))
},
Ce.prototype.subtract = function() {

    var t = A.call(arguments, 0);
    if (0   == =  t.length) return this;
    t = t.map((function(A) {

        return i(A)
    }));
var e = this;
return this.withMutations((function(A) {

    e.forEach((function(e) {

        t.some((function(A) {

            return A.includes(e)
        }))  &&  A.remove(e)
}))
}))
},
Ce.prototype.merge = function() {

    return this.union.apply(this, arguments)
},
Ce.prototype.mergeWith = function(t) {

    var e = A.call(arguments, 1);
    return this.union.apply(this, e)
},
Ce.prototype.sort = function(A) {

    return pe(Zt(this, A))
},
Ce.prototype.sortBy = function(A, t) {

    return pe(Zt(this, t, A))
},
Ce.prototype.wasAltered = function() {

    return this._map.wasAltered()
},
Ce.prototype.__iterate = function(A, t) {

    var e = this;
    return this._map.__iterate((function(t, r) {

        return A(r, r, e)
    }), t)
},
Ce.prototype.__iterator = function(A, t) {

    return this._map.map((function(A, t) {

        return t
    })).__iterator(A, t)
},
Ce.prototype.__ensureOwner = function(A) {

    if (A   == =  this.__ownerID) return this;
    var t = this._map.__ensureOwner(A);
    return A ? this.__make(t, A) : (this.__ownerID = A, this._map = t, this)
},
Ce.isSet = fe;
var ce,
le = "@@__IMMUTABLE_SET__@@",
Be = Ce.prototype;

function Qe(A, t) {

    return A.__ownerID ? (A.size = t.size, A._map = t, A) : t   == =  A._map ? A : 0   == =  t.size ? A.__empty() : A.__make(t)
}

function Ee(A, t) {

    var e = Object.create(Be);
    return e.size = A ? A.size : 0,
    e._map = A,
    e.__ownerID = t,
    e
}

function he() {

    return ce  ||  (ce = Ee(tt()))
}

function pe(A) {

    return null  ==  A ? ve() : de(A) ? A : ve().withMutations((function(t) {

        var e = i(A);
        LA(e.size), e.forEach((function(A) {

            return t.add(A)
        }))
}))
}

function de(A) {

    return fe(A)  &&  u(A)
}
Be[le] = !0,
Be[B] = Be.remove,
Be.mergeDeep = Be.merge,
Be.mergeDeepWith = Be.mergeWith,
Be.withMutations = jA.withMutations,
Be.asMutable = jA.asMutable,
Be.asImmutable = jA.asImmutable,
Be.__empty = he,
Be.__make = Ee,
t(pe, Ce),
pe.of = function() {

    return this(arguments)
},
pe.fromKeys = function(A) {

    return this(r(A).keySeq())
},
pe.prototype.toString = function() {

    return this.__toString("OrderedSet {
        ", "
    }")
},
pe.isOrderedSet = de;
var ye,
we = pe.prototype;

function De(A, t) {

    var e = Object.create(we);
    return e.size = A ? A.size : 0,
    e._map = A,
    e.__ownerID = t,
    e
}

function ve() {

    return ye  ||  (ye = De(Kt()))
}

function be(A) {

    return null  ==  A ? Se() : ke(A) ? A : Se().unshiftAll(A)
}

function ke(A) {

    return !(!A  ||  !A[Me])
}
we[l] = !0,
we.__empty = ve,
we.__make = De,
t(be, DA),
be.of = function() {

    return this(arguments)
},
be.prototype.toString = function() {

    return this.__toString("Stack [", "]")
},
be.prototype.get = function(A, t) {

    var e = this._head;
    for (A = N(this, A); e  &&  A--;) e = e.next;
    return e ? e.value : t
},
be.prototype.peek = function() {

    return this._head  &&  this._head.value
},
be.prototype.push = function() {

    if (0   == =  arguments.length) return this;
    for (var A = this.size + arguments.length, t = this._head, e = arguments.length - 1; e  >=  0; e--) t = {

        value: arguments[e],
        next: t
    };
return this.__ownerID ? (this.size = A, this._head = t, this.__hash = void 0, this.__altered = !0, this) : Fe(A, t)
},
be.prototype.pushAll = function(A) {

    if (0   == =  (A = n(A)).size) return this;
    LA(A.size);
    var t = this.size,
    e = this._head;
    return A.reverse().forEach((function(A) {

        t++, e = {

            value: A,
            next: e
        }
})),
this.__ownerID ? (this.size = t, this._head = e, this.__hash = void 0, this.__altered = !0, this) : Fe(t, e)
},
be.prototype.pop = function() {

    return this.slice(1)
},
be.prototype.unshift = function() {

    return this.push.apply(this, arguments)
},
be.prototype.unshiftAll = function(A) {

    return this.pushAll(A)
},
be.prototype.shift = function() {

    return this.pop.apply(this, arguments)
},
be.prototype.clear = function() {

    return 0   == =  this.size ? this : this.__ownerID ? (this.size = 0, this._head = void 0, this.__hash = void 0, this.__altered = !0, this) : Se()
},
be.prototype.slice = function(A, t) {

    if (R(A, t, this.size)) return this;
    var e = F(A, this.size);
    if (S(t, this.size)  ! ==   this.size) return DA.prototype.slice.call(this, A, t);
    for (var r = this.size - e, n = this._head; e--;) n = n.next;
    return this.__ownerID ? (this.size = r, this._head = n, this.__hash = void 0, this.__altered = !0, this) : Fe(r, n)
},
be.prototype.__ensureOwner = function(A) {

    return A   == =  this.__ownerID ? this : A ? Fe(this.size, this._head, A, this.__hash) : (this.__ownerID = A, this.__altered = !1, this)
},
be.prototype.__iterate = function(A, t) {

    if (t) return this.reverse().__iterate(A);
    for (var e = 0, r = this._head; r  &&  !1  ! ==   A(r.value, e++, this);) r = r.next;
    return e
},
be.prototype.__iterator = function(A, t) {

    if (t) return this.reverse().__iterator(A);
    var e = 0,
    r = this._head;
    return new L((function() {

        if (r) {

            var t = r.value;
            return r = r.next, J(A, e++, t)
        }
    return {

        value: void 0,
        done: !0
    }
}))
},
be.isStack = ke;
var Ne,
Me = "@@__IMMUTABLE_STACK__@@",
Re = be.prototype;

function Fe(A, t, e, r) {

    var n = Object.create(Re);
    return n.size = A,
    n._head = t,
    n.__ownerID = e,
    n.__hash = r,
    n.__altered = !1,
    n
}

function Se() {

    return Ne  ||  (Ne = Fe(0))
}

function me(A, t) {

    // Class: e
var e = function(e) {

        A.prototype[e] = t[e]
    };
return Object.keys(t).forEach(e),
Object.getOwnPropertySymbols  &&  Object.getOwnPropertySymbols(t).forEach(e),
A
}
Re[Me] = !0,
Re.withMutations = jA.withMutations,
Re.asMutable = jA.asMutable,
Re.asImmutable = jA.asImmutable,
Re.wasAltered = jA.wasAltered,
e.Iterator = L,
me(e, {

    toArray: function() {

        LA(this.size);
        var A = new Array(this.size  ||  0);
        return this.valueSeq().__iterate((function(t, e) {

            A[e] = t
        })), A
},
toIndexedSeq: function() {

    return new Yt(this)
},
toJS: function() {

    return this.toSeq().map((function(A) {

        return A  &&  "function"  ==  typeof A.toJS ? A.toJS() : A
    })).__toJS()
},
toJSON: function() {

    return this.toSeq().map((function(A) {

        return A  &&  "function"  ==  typeof A.toJSON ? A.toJSON() : A
    })).__toJS()
},
toKeyedSeq: function() {

    return new _t(this, !0)
},
toMap: function() {

    return JA(this.toKeyedSeq())
},
toObject: function() {

    LA(this.size);
    var A = {
    };
return this.__iterate((function(t, e) {

    A[e] = t
})), A
},
toOrderedMap: function() {

    return mt(this.toKeyedSeq())
},
toOrderedSet: function() {

    return pe(g(this) ? this.valueSeq() : this)
},
toSet: function() {

    return Ce(g(this) ? this.valueSeq() : this)
},
toSetSeq: function() {

    return new Lt(this)
},
toSeq: function() {

    return I(this) ? this.toIndexedSeq() : g(this) ? this.toKeyedSeq() : this.toSetSeq()
},
toStack: function() {

    return be(g(this) ? this.valueSeq() : this)
},
toList: function() {

    return Bt(g(this) ? this.valueSeq() : this)
},
toString: function() {

    return "[Iterable]"
},
__toString: function(A, t) {

    return 0   == =  this.size ? A + t : A + " " + this.toSeq().map(this.__toStringMapper).join(", ") + " " + t
},
concat: function() {

    return $t(this, function(A, t) {

        var e = g(A),
        n = [A].concat(t).map((function(A) {

            return a(A) ? e  &&  (A = r(A)) : A = e ? gA(A) : IA(Array.isArray(A) ? A : [A]), A
        })).filter((function(A) {

        return 0  ! ==   A.size
    }));
if (0   == =  n.length) return A;
if (1   == =  n.length) {

    var i = n[0];
    if (i   == =  A  ||  e  &&  g(i)  ||  I(A)  &&  I(i)) return i
}
var o = new eA(n);
return e ? o = o.toKeyedSeq() : I(A)  ||  (o = o.toSetSeq()), (o = o.flatten(!0)).size = n.reduce((function(A, t) {

    if (void 0  ! ==   A) {

        var e = t.size;
        if (void 0  ! ==   e) return A + e
    }
}), 0), o
}(this, A.call(arguments, 0)))
},
includes: function(A) {

    return this.some((function(t) {

        return QA(t, A)
    }))
},
entries: function() {

    return this.__iterator(K)
},
every: function(A, t) {

    LA(this.size);
    var e = !0;
    return this.__iterate((function(r, n, i) {

        if (!A.call(t, r, n, i)) return e = !1, !1
    })), e
},
filter: function(A, t) {

    return $t(this, jt(this, A, t, !0))
},
find: function(A, t, e) {

    var r = this.findEntry(A, t);
    return r ? r[1] : e
},
forEach: function(A, t) {

    return LA(this.size), this.__iterate(t ? A.bind(t) : A)
},
join: function(A) {

    LA(this.size), A = void 0  ! ==   A ? "" + A : ", ";
    var t = "",
    e = !0;
    return this.__iterate((function(r) {

        e ? e = !1 : t  +=  A, t  +=  null  !=  r ? r.toString() : ""
    })), t
},
keys: function() {

    return this.__iterator(G)
},
map: function(A, t) {

    return $t(this, Ot(this, A, t))
},
reduce: function(A, t, e) {

    var r, n;
    return LA(this.size), arguments.length < 2 ? n = !0 : r = t, this.__iterate((function(t, i, o) {

        n ? (n = !1, r = t) : r = A.call(e, r, t, i, o)
    })), r
},
reduceRight: function(A, t, e) {

    var r = this.toKeyedSeq().reverse();
    return r.reduce.apply(r, arguments)
},
reverse: function() {

    return $t(this, Ht(this, !0))
},
slice: function(A, t) {

    return $t(this, Pt(this, A, t, !0))
},
some: function(A, t) {

    return !this.every(_e(A), t)
},
sort: function(A) {

    return $t(this, Zt(this, A))
},
values: function() {

    return this.__iterator(U)
},
butLast: function() {

    return this.slice(0, -1)
},
isEmpty: function() {

    return void 0  ! ==   this.size ? 0   == =  this.size : !this.some((function() {

        return !0
    }))
},
count: function(A, t) {

    return k(A ? this.toSeq().filter(A, t) : this)
},
countBy: function(A, t) {

    return function(A, t, e) {

        var r = JA().asMutable();
        return A.__iterate((function(n, i) {

            r.update(t.call(e, n, i, A), 0, (function(A) {

                return A + 1
            }))
    })), r.asImmutable()
}(this, A, t)
},
equals: function(A) {

    return EA(this, A)
},
entrySeq: function() {

    var A = this;
    if (A._cache) return new eA(A._cache);
    var t = A.toSeq().map(xe).toIndexedSeq();
    return t.fromEntrySeq = function() {

        return A.toSeq()
    }, t
},
filterNot: function(A, t) {

    return this.filter(_e(A), t)
},
findEntry: function(A, t, e) {

    var r = e;
    return this.__iterate((function(e, n, i) {

        if (A.call(t, e, n, i)) return r = [n, e], !1
    })), r
},
findKey: function(A, t) {

    var e = this.findEntry(A, t);
    return e  &&  e[0]
},
findLast: function(A, t, e) {

    return this.toKeyedSeq().reverse().find(A, t, e)
},
findLastEntry: function(A, t, e) {

    return this.toKeyedSeq().reverse().findEntry(A, t, e)
},
findLastKey: function(A, t) {

    return this.toKeyedSeq().reverse().findKey(A, t)
},
first: function() {

    return this.find(M)
},
flatMap: function(A, t) {

    return $t(this, function(A, t, e) {

        var r = ee(A);
        return A.toSeq().map((function(n, i) {

            return r(t.call(e, n, i, A))
        })).flatten(!0)
}(this, A, t))
},
flatten: function(A) {

    return $t(this, Wt(this, A, !0))
},
fromEntrySeq: function() {

    return new Jt(this)
},
get: function(A, t) {

    return this.find((function(t, e) {

        return QA(e, A)
    }), void 0, t)
},
getIn: function(A, t) {

    for (var e, r = this, n = oe(A); !(e = n.next()).done;) {

        var i = e.value;
        if ((r = r  &&  r.get ? r.get(i, p) : p)   == =  p) return t
    }
return r
},
groupBy: function(A, t) {

    return function(A, t, e) {

        var r = g(A),
        n = (u(A) ? mt() : JA()).asMutable();
        A.__iterate((function(i, o) {

            n.update(t.call(e, i, o, A), (function(A) {

                return (A = A  ||  []).push(r ? [o, i] : i), A
            }))
    }));
var i = ee(A);
return n.map((function(t) {

    return $t(A, i(t))
}))
}(this, A, t)
},
has: function(A) {

    return this.get(A, p)  ! ==   p
},
hasIn: function(A) {

    return this.getIn(A, p)  ! ==   p
},
isSubset: function(A) {

    return A = "function"  ==  typeof A.includes ? A : e(A), this.every((function(t) {

        return A.includes(t)
    }))
},
isSuperset: function(A) {

    return (A = "function"  ==  typeof A.isSubset ? A : e(A)).isSubset(this)
},
keyOf: function(A) {

    return this.findKey((function(t) {

        return QA(t, A)
    }))
},
keySeq: function() {

    return this.toSeq().map(Ke).toIndexedSeq()
},
last: function() {

    return this.toSeq().reverse().first()
},
lastKeyOf: function(A) {

    return this.toKeyedSeq().reverse().keyOf(A)
},
max: function(A) {

    return zt(this, A)
},
maxBy: function(A, t) {

    return zt(this, t, A)
},
min: function(A) {

    return zt(this, A ? Ye(A) : Te)
},
minBy: function(A, t) {

    return zt(this, t ? Ye(t) : Te, A)
},
rest: function() {

    return this.slice(1)
},
skip: function(A) {

    return this.slice(Math.max(0, A))
},
skipLast: function(A) {

    return $t(this, this.toSeq().reverse().skip(A).reverse())
},
skipWhile: function(A, t) {

    return $t(this, Vt(this, A, t, !0))
},
skipUntil: function(A, t) {

    return this.skipWhile(_e(A), t)
},
sortBy: function(A, t) {

    return $t(this, Zt(this, t, A))
},
take: function(A) {

    return this.slice(0, Math.max(0, A))
},
takeLast: function(A) {

    return $t(this, this.toSeq().reverse().take(A).reverse())
},
takeWhile: function(A, t) {

    return $t(this, function(A, t, e) {

        var r = re(A);
        return r.__iterateUncached = function(r, n) {

            var i = this;
            if (n) return this.cacheResult().__iterate(r, n);
            var o = 0;
            return A.__iterate((function(A, n, a) {

                return t.call(e, A, n, a)  &&  ++o  &&  r(A, n, i)
            })), o
    }, r.__iteratorUncached = function(r, n) {

    var i = this;
    if (n) return this.cacheResult().__iterator(r, n);
    var o = A.__iterator(K, n),
    a = !0;
    return new L((function() {

        if (!a) return {

            value: void 0,
            done: !0
        };
    var A = o.next();
    if (A.done) return A;
    var n = A.value,
    g = n[0],
    I = n[1];
    return t.call(e, I, g, i) ? r   == =  K ? A : J(r, g, I, A) : (a = !1, {

        value: void 0,
        done: !0
    })
}))
}, r
}(this, A, t))
},
takeUntil: function(A, t) {

    return this.takeWhile(_e(A), t)
},
valueSeq: function() {

    return this.toIndexedSeq()
},
hashCode: function() {

    return this.__hash  ||  (this.__hash = function(A) {

        if (A.size   == =  1 / 0) return 0;
        var t = u(A),
        e = g(A),
        r = t ? 1 : 0;
        return function(A, t) {

            return t = bA(t, 3432918353), t = bA(t << 15 | t >>> -15, 461845907), t = bA(t << 13 | t >>> -13, 5), t = bA((t = (t + 3864292196 | 0) ^ A) ^ t >>> 16, 2246822507), t = kA((t = bA(t ^ t >>> 13, 3266489909)) ^ t >>> 16)
        }(A.__iterate(e ? t ? function(A, t) {

        r = 31 * r + Oe(NA(A), NA(t)) | 0
    } : function(A, t) {

    r = r + Oe(NA(A), NA(t)) | 0
} : t ? function(A) {

r = 31 * r + NA(A) | 0
} : function(A) {

r = r + NA(A) | 0
}), r)
}(this))
}
});
var Ge = e.prototype;
Ge[C] = !0,
Ge[Y] = Ge.values,
Ge.__toJS = Ge.toArray,
Ge.__toStringMapper = Le,
Ge.inspect = Ge.toSource = function() {

    return this.toString()
},
Ge.chain = Ge.flatMap,
Ge.contains = Ge.includes,
me(r, {

    flip: function() {

        return $t(this, Tt(this))
    },
mapEntries: function(A, t) {

    var e = this,
    r = 0;
    return $t(this, this.toSeq().map((function(n, i) {

        return A.call(t, [i, n], r++, e)
    })).fromEntrySeq())
},
mapKeys: function(A, t) {

    var e = this;
    return $t(this, this.toSeq().flip().map((function(r, n) {

        return A.call(t, r, n, e)
    })).flip())
}
});
var Ue = r.prototype;

function Ke(A, t) {

    return t
}

function xe(A, t) {

    return [t,
        A]
}

function _e(A) {

    return function() {

        return !A.apply(this, arguments)
    }
}

function Ye(A) {

    return function() {

        return -A.apply(this, arguments)
    }
}

function Le(A) {

    return "string"  ==  typeof A ? JSON.stringify(A) : String(A)
}

function Je() {

    return b(arguments)
}

function Te(A, t) {

    return A < t ? 1 : A > t ? -1 : 0
}

function Oe(A, t) {

    return A ^ t + 2654435769 + (A << 6) + (A >> 2) | 0
}
return Ue[f] = !0,
Ue[Y] = Ge.entries,
Ue.__toJS = Ge.toObject,
Ue.__toStringMapper = function(A, t) {

    return JSON.stringify(t) + ": " + Le(A)
},
me(n, {

    toKeyedSeq: function() {

        return new _t(this, !1)
    },
filter: function(A, t) {

    return $t(this, jt(this, A, t, !1))
},
findIndex: function(A, t) {

    var e = this.findEntry(A, t);
    return e ? e[0] : -1
},
indexOf: function(A) {

    var t = this.keyOf(A);
    return void 0   == =  t ? -1 : t
},
lastIndexOf: function(A) {

    var t = this.lastKeyOf(A);
    return void 0   == =  t ? -1 : t
},
reverse: function() {

    return $t(this, Ht(this, !1))
},
slice: function(A, t) {

    return $t(this, Pt(this, A, t, !1))
},
splice: function(A, t) {

    var e = arguments.length;
    if (t = Math.max(0 | t, 0), 0   == =  e  ||  2   == =  e  &&  !t) return this;
    A = F(A, A < 0 ? this.count() : this.size);
    var r = this.slice(0, A);
    return $t(this, 1   == =  e ? r : r.concat(b(arguments, 2), this.slice(A + t)))
},
findLastIndex: function(A, t) {

    var e = this.findLastEntry(A, t);
    return e ? e[0] : -1
},
first: function() {

    return this.get(0)
},
flatten: function(A) {

    return $t(this, Wt(this, A, !1))
},
get: function(A, t) {

    return (A = N(this, A)) < 0  ||  this.size   == =  1 / 0  ||  void 0  ! ==   this.size  &&  A > this.size ? t : this.find((function(t, e) {

        return e   == =  A
    }), void 0, t)
},
has: function(A) {

    return (A = N(this, A))  >=  0  &&  (void 0  ! ==   this.size ? this.size   == =  1 / 0  ||  A < this.size : -1  ! ==   this.indexOf(A))
},
interpose: function(A) {

    return $t(this, function(A, t) {

        var e = re(A);
        return e.size = A.size  &&  2 * A.size - 1, e.__iterateUncached = function(e, r) {

            var n = this,
            i = 0;
            return A.__iterate((function(A, r) {

                return (!i  ||  !1  ! ==   e(t, i++, n))  &&  !1  ! ==   e(A, i++, n)
            }), r), i
    }, e.__iteratorUncached = function(e, r) {

    var n, i = A.__iterator(U, r),
    o = 0;
    return new L((function() {

        return (!n  ||  o % 2)  &&  (n = i.next()).done ? n : o % 2 ? J(e, o++, t) : J(e, o++, n.value, n)
    }))
}, e
}(this, A))
},
interleave: function() {

    var A = [this].concat(b(arguments)),
    t = qt(this.toSeq(), z.of, A),
    e = t.flatten(!0);
    return t.size  &&  (e.size = t.size * A.length), $t(this, e)
},
keySeq: function() {

    return dA(0, this.size)
},
last: function() {

    return this.get(-1)
},
skipWhile: function(A, t) {

    return $t(this, Vt(this, A, t, !1))
},
zip: function() {

    return $t(this, qt(this, Je, [this].concat(b(arguments))))
},
zipWith: function(A) {

    var t = b(arguments);
    return t[0] = this, $t(this, qt(this, A, t))
}
}),
n.prototype[c] = !0,
n.prototype[l] = !0,
me(i, {

    get: function(A, t) {

        return this.has(A) ? A : t
    },
includes: function(A) {

    return this.has(A)
},
keySeq: function() {

    return this.valueSeq()
}
}),
i.prototype.has = Ge.includes,
i.prototype.contains = i.prototype.includes,
me(Z, r.prototype),
me(z, n.prototype),
me(X, i.prototype),
me(wA, r.prototype),
me(DA, n.prototype),
me(vA, i.prototype),
{

    Iterable: e,
    Seq: W,
    Collection: yA,
    Map: JA,
    OrderedMap: mt,
    List: Bt,
    Stack: be,
    Set: Ce,
    OrderedSet: pe,
    Record: ae,
    Range: dA,
    Repeat: hA,
    is: QA,
    fromJS: fA
}
},
"object"   == =  o(t) ? A.exports = i() : void 0   == =  (n = "function"  ==  typeof(r = i) ? r.call(t, e, t, A) : r)  ||  (A.exports = n)
}
