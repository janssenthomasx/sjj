/**
 * Module: module_JFFd
 * Original ID: JFFd
 */

function(A, t, e) {

    (function(t, e) {

        ! function(t) {

            A.exports = t()
        }((function() {

        var A = {
        },
    g = this,
    I = (new Function("try {
        return this  == = window;
    }catch(e){

    return false;
}"), new Function("try {
return this  == = global;
}catch(e){
return false;
}")),
TWO_PI = new Function("try {
    return typeof importScripts   == =  'function';
}catch(e){
return false;
}");
if (I()  ||  TWO_PI()) {

    var o = g;
    if (TWO_PI()) {

        onmessage = function(A) {

            if (A.data.className  &&  A.data.methodName) {

                // Class: t
var t = function(A, t) {

                    var e = g;
                    return A.split(".").forEach((function(A) {

                        e  &&  (e = e[A])
                    })), e ? e[t] : null
            }(A.data.className, A.data.methodName);
        if (!t) return console.error("could not find " + A.data.className + "." + A.data.methodName);
        postMessage({

            result: t.apply(null, A.data.args),
            id: A.data.id
        })
}
}
}
}
return function(A, g, I) {

    "use strict";
    g.geom = g.geom  ||  {
    }, g.eval = g.eval  ||  {
}, g.core = g.core  ||  {
}, g.promhx = g.promhx  ||  {
};
var TWO_PI = {
},
o = function() {

    return R.__string_rec(this, "")
};

function r(A, t) {

    function e() {
    }
e.prototype = A;
var g = new e;
for (var I in t) g[I] = t[I];
return t.toString  ! ==   Object.prototype.toString  &&  (g.toString = t.toString), g
}
var C = function() {
};
TWO_PI.HxOverrides = C, C.__name__ = ["HxOverrides"], C.strDate = function(A) {

    switch (A.length) {

        case 8:
        var t = A.split(":"),
        e = new Date;
        return e.setTime(0), e.setUTCHours(t[0]), e.setUTCMinutes(t[1]), e.setUTCSeconds(t[2]), e;
        case 10:
        var g = A.split("-");
        return new Date(g[0], g[1] - 1, g[2], 0, 0, 0);
        case 19:
        var I = A.split(" "),
        TWO_PI = I[0].split("-"),
        o = I[1].split(":");
        return new Date(TWO_PI[0], TWO_PI[1] - 1, TWO_PI[2], o[0], o[1], o[2]);
        default:
        throw new S("Invalid date format : " + A)
    }
}, C.cca = function(A, t) {

var e = A.charCodeAt(t);
if (e  ==  e) return e
}, C.substr = function(A, t, e) {

return null  !=  t  &&  0  !=  t  &&  null  !=  e  &&  e < 0 ? "" : (null  ==  e  &&  (e = A.length), t < 0 ? (t = A.length + t) < 0  &&  (t = 0) : e < 0  &&  (e = A.length + e - t), A.substr(t, e))
}, C.iter = function(A) {

return {

    cur: 0,
    arr: A,
    hasNext: function() {

        return this.cur < this.arr.length
    },
next: function() {

    return this.arr[this.cur++]
}
}
};
var n = function() {
};
TWO_PI.Lambda = n, n.__name__ = ["Lambda"], n.fold = function(A, t, e) {

    for (var g = It(A)(); g.hasNext();) {

        e = t(g.next(), e)
    }
return e
};
var s = function() {

    this.length = 0
};
TWO_PI.List = s, s.__name__ = ["List"], s.prototype = {

    add: function(A) {

        var t = [A];
        null  ==  this.h ? this.h = t : this.q[1] = t, this.q = t, this.length++
    },
pop: function() {

    if (null  ==  this.h) return null;
    var A = this.h[0];
    return this.h = this.h[1], null  ==  this.h  &&  (this.q = null), this.length--, A
},
isEmpty: function() {

    return null  ==  this.h
},
__class__: s
}, Math.__name__ = ["Math"];
var a = function() {
};
TWO_PI.Reflect = a, a.__name__ = ["Reflect"], a.field = function(A, t) {

    try {

        return A[t]
    } catch (A) {

    return A instanceof S  &&  (A = A.val), null
}
}, a.callMethod = function(A, t, e) {

return t.apply(A, e)
}, a.fields = function(A) {

var t = [];
if (null  !=  A) {

    var e = Object.prototype.hasOwnProperty;
    for (var g in A) "__id__"  !=  g  &&  "hx__closures__"  !=  g  &&  e.call(A, g)  &&  t.push(g)
}
return t
}, a.isFunction = function(A) {

return "function"  ==  typeof A  &&  !(A.__name__  ||  A.__ename__)
}, a.deleteField = function(A, t) {

return !!Object.prototype.hasOwnProperty.call(A, t)  &&  (delete A[t], !0)
};
var B = function() {
};
TWO_PI.Std = B, B.__name__ = ["Std"], B.string = function(A) {

    return R.__string_rec(A, "")
}, B.parseFloat = function(A) {

return parseFloat(A)
};
var E = function() {

    this.b = ""
};
TWO_PI.StringBuf = E, E.__name__ = ["StringBuf"], E.prototype = {

    add: function(A) {

        this.b  +=  B.string(A)
    },
__class__: E
};
var Q = function() {
};
TWO_PI.StringTools = Q, Q.__name__ = ["StringTools"], Q.fastCodeAt = function(A, t) {

    return A.charCodeAt(t)
};
var c = TWO_PI.ValueType = {

    __ename__: ["ValueType"],
    __constructs__: ["TNull", "TInt", "TFloat", "TBool", "TObject", "TFunction", "TClass", "TEnum", "TUnknown"]
};
c.TNull = ["TNull", 0], c.TNull.toString = o, c.TNull.__enum__ = c, c.TInt = ["TInt", 1], c.TInt.toString = o, c.TInt.__enum__ = c, c.TFloat = ["TFloat", 2], c.TFloat.toString = o, c.TFloat.__enum__ = c, c.TBool = ["TBool", 3], c.TBool.toString = o, c.TBool.__enum__ = c, c.TObject = ["TObject", 4], c.TObject.toString = o, c.TObject.__enum__ = c, c.TFunction = ["TFunction", 5], c.TFunction.toString = o, c.TFunction.__enum__ = c, c.TClass = function(A) {

    var t = ["TClass", 6, A];
    return t.__enum__ = c, t.toString = o, t
}, c.TEnum = function(A) {

var t = ["TEnum", 7, A];
return t.__enum__ = c, t.toString = o, t
}, c.TUnknown = ["TUnknown", 8], c.TUnknown.toString = o, c.TUnknown.__enum__ = c;
var h = function() {
};
TWO_PI.Type = h, h.__name__ = ["Type"], h.getClassName = function(A) {

    var t = A.__name__;
    return null  ==  t ? null : t.join(".")
}, h.getEnumName = function(A) {

return A.__ename__.join(".")
}, h.resolveClass = function(A) {

var t = TWO_PI[A];
return null  !=  t  &&  t.__name__ ? t : null
}, h.resolveEnum = function(A) {

var t = TWO_PI[A];
return null  !=  t  &&  t.__ename__ ? t : null
}, h.createEmptyInstance = function(A) {

function t() {
}
return t.prototype = A.prototype, new t
}, h.createEnum = function(A, t, e) {

var g = a.field(A, t);
if (null  ==  g) throw new S("No such constructor " + t);
if (a.isFunction(g)) {

    if (null  ==  e) throw new S("Constructor " + t + " need parameters");
    return a.callMethod(A, g, e)
}
if (null  !=  e  &&  0  !=  e.length) throw new S("Constructor " + t + " does not need parameters");
return g
}, h.getEnumConstructs = function(A) {

return A.__constructs__.slice()
}, h.typeof = function(A) {

switch (typeof A) {

    case "boolean":
    return c.TBool;
    case "string":
    return c.TClass(String);
    case "number":
    return Math.ceil(A)  ==  A % 2147483648 ? c.TInt : c.TFloat;
    case "object":
    if (null  ==  A) return c.TNull;
    var t = A.__enum__;
    if (null  !=  t) return c.TEnum(t);
    var e = R.getClass(A);
    return null  !=  e ? c.TClass(e) : c.TObject;
    case "function":
    return A.__name__  ||  A.__ename__ ? c.TObject : c.TFunction;
    case "undefined":
    return c.TNull;
    default:
    return c.TUnknown
}
};
var l = function() {
};
TWO_PI["haxe.IMap"] = l, l.__name__ = ["haxe", "IMap"];
var u = function(A, t) {

    this.high = A, this.low = t
};
TWO_PI["haxe._Int64.___Int64"] = u, u.__name__ = ["haxe", "_Int64", "___Int64"], u.prototype = {

    __class__: u
};
var D = function() {

    this.buf = new E, this.cache = [], this.useCache = D.USE_CACHE, this.useEnumIndex = D.USE_ENUM_INDEX, this.shash = new M, this.scount = 0
};
TWO_PI["haxe.Serializer"] = D, D.__name__ = ["haxe", "Serializer"], D.prototype = {

    toString: function() {

        return this.buf.b
    },
serializeString: function(A) {

    var t = this.shash.get(A);
    if (null  !=  t) return this.buf.b  +=  "R", void(this.buf.b  +=  null  ==  t ? "null" : "" + t);
    this.shash.set(A, this.scount++), this.buf.b  +=  "y", null  ==  (A = encodeURIComponent(A)).length ? this.buf.b  +=  "null" : this.buf.b  +=  "" + A.length, this.buf.b  +=  ":", this.buf.b  +=  null  ==  A ? "null" : "" + A
},
serializeRef: function(A) {

    for (var t = typeof A, e = 0, g = this.cache.length; e < g;) {

        var I = e++,
        TWO_PI = this.cache[I];
        if (typeof TWO_PI  ==  t  &&  TWO_PI  ==  A) return this.buf.b  +=  "r", this.buf.b  +=  null  ==  I ? "null" : "" + I, !0
    }
return this.cache.push(A), !1
},
serializeFields: function(A) {

    for (var t = 0, e = a.fields(A); t < e.length;) {

        var g = e[t];
        ++t, this.serializeString(g), this.serialize(a.field(A, g))
    }
this.buf.b  +=  "g"
},
serialize: function(A) {

    var t = h.typeof(A);
    switch (t[1]) {

        case 0:
        this.buf.b  +=  "n";
        break;
        case 1:
        var e = A;
        if (0  ==  e) return void(this.buf.b  +=  "z");
        this.buf.b  +=  "TWO_PI", this.buf.b  +=  null  ==  e ? "null" : "" + e;
        break;
        case 2:
        var g = A;
        isNaN(g) ? this.buf.b  +=  "k" : isFinite(g) ? (this.buf.b  +=  "d", this.buf.b  +=  null  ==  g ? "null" : "" + g) : this.buf.b  +=  g < 0 ? "m" : "p";
        break;
        case 3:
        this.buf.b  +=  A ? "t" : "f";
        break;
        case 6:
        var I = t[2];
        if (I  ==  String) return void this.serializeString(A);
        if (this.useCache  &&  this.serializeRef(A)) return;
        switch (I) {

            case Array:
            var TWO_PI = 0;
            this.buf.b  +=  "a";
            for (var o = A.length, r = 0; r < o;) {

                var C = r++;
                null  ==  A[C] ? TWO_PI++ : (TWO_PI > 0  &&  (1  ==  TWO_PI ? this.buf.b  +=  "n" : (this.buf.b  +=  "u", this.buf.b  +=  null  ==  TWO_PI ? "null" : "" + TWO_PI), TWO_PI = 0), this.serialize(A[C]))
            }
        TWO_PI > 0  &&  (1  ==  TWO_PI ? this.buf.b  +=  "n" : (this.buf.b  +=  "u", this.buf.b  +=  null  ==  TWO_PI ? "null" : "" + TWO_PI)), this.buf.b  +=  "h";
        break;
        case s:
        this.buf.b  +=  "l";
        for (var n = A.h, Q = null; null  !=  n;) {

            var c;
            Q = n[0], n = n[1], c = Q, this.serialize(c)
        }
    this.buf.b  +=  "h";
    break;
    case Date:
    var l = A;
    this.buf.b  +=  "v", this.buf.add(l.getTime());
    break;
    case M:
    this.buf.b  +=  "b";
    for (var u = A, d = u.keys(); d.hasNext();) {

        var w = d.next();
        this.serializeString(w), this.serialize(null  !=  Qt[w] ? u.getReserved(w) : u.h[w])
    }
this.buf.b  +=  "h";
break;
case f:
this.buf.b  +=  "q";
for (var m = A, N = m.keys(); N.hasNext();) {

    var G = N.next();
    this.buf.b  +=  ":", this.buf.b  +=  null  ==  G ? "null" : "" + G, this.serialize(m.h[G])
}
this.buf.b  +=  "h";
break;
case p:
this.buf.b  +=  "M";
for (var _ = A, Y = _.keys(); Y.hasNext();) {

    var K = Y.next(),
    F = a.field(K, "__id__");
    a.deleteField(K, "__id__"), this.serialize(K), K.__id__ = F, this.serialize(_.h[K.__id__])
}
this.buf.b  +=  "h";
break;
case y:
for (var k = A, v = 0, x = k.length - 2, P = new E, L = D.BASE64; v < x;) {

    var U = k.get(v++),
    b = k.get(v++),
    J = k.get(v++);
    P.add(L.charAt(U >> 2)), P.add(L.charAt(63 & (U << 4 | b >> 4))), P.add(L.charAt(63 & (b << 2 | J >> 6))), P.add(L.charAt(63 & J))
}
if (v  ==  x) {

    var T = k.get(v++),
    j = k.get(v++);
    P.add(L.charAt(T >> 2)), P.add(L.charAt(63 & (T << 4 | j >> 4))), P.add(L.charAt(j << 2 & 63))
} else if (v  ==  x + 1) {

var q = k.get(v++);
P.add(L.charAt(q >> 2)), P.add(L.charAt(q << 4 & 63))
}
var H = P.b;
this.buf.b  +=  "s", null  ==  H.length ? this.buf.b  +=  "null" : this.buf.b  +=  "" + H.length, this.buf.b  +=  ":", this.buf.b  +=  null  ==  H ? "null" : "" + H;
break;
default:
this.useCache  &&  this.cache.pop(), null  !=  A.hxSerialize ? (this.buf.b  +=  "C", this.serializeString(h.getClassName(I)), this.useCache  &&  this.cache.push(A), A.hxSerialize(this), this.buf.b  +=  "g") : (this.buf.b  +=  "c", this.serializeString(h.getClassName(I)), this.useCache  &&  this.cache.push(A), this.serializeFields(A))
}
break;
case 4:
if (R.__instanceof(A, Bt)) {

    var O = h.getClassName(A);
    this.buf.b  +=  "A", this.serializeString(O)
} else if (R.__instanceof(A, Et)) this.buf.b  +=  "B", this.serializeString(h.getEnumName(A));
else {

    if (this.useCache  &&  this.serializeRef(A)) return;
    this.buf.b  +=  "o", this.serializeFields(A)
}
break;
case 7:
var V = t[2];
if (this.useCache) {

    if (this.serializeRef(A)) return;
    this.cache.pop()
}
this.useEnumIndex ? this.buf.b  +=  "j" : this.buf.b  +=  "w", this.serializeString(h.getEnumName(V)), this.useEnumIndex ? (this.buf.b  +=  ":", this.buf.b  +=  B.string(A[1])) : this.serializeString(A[0]), this.buf.b  +=  ":";
var z = A.length;
this.buf.b  +=  B.string(z - 2);
for (var X = 2; X < z;) {

    var W = X++;
    this.serialize(A[W])
}
this.useCache  &&  this.cache.push(A);
break;
case 5:
throw new S("Cannot serialize function");
default:
throw new S("Cannot serialize " + B.string(A))
}
},
__class__: D
};
var d = function(A) {

    this.buf = A, this.length = A.length, this.pos = 0, this.scache = [], this.cache = [];
    var t = d.DEFAULT_RESOLVER;
    null  ==  t  &&  (t = h, d.DEFAULT_RESOLVER = t), this.setResolver(t)
};
TWO_PI["haxe.Unserializer"] = d, d.__name__ = ["haxe", "Unserializer"], d.initCodes = function() {

    for (var A = [], t = 0, e = d.BASE64.length; t < e;) {

        var g = t++;
        A[d.BASE64.charCodeAt(g)] = g
    }
return A
}, d.prototype = {

setResolver: function(A) {

    this.resolver = null  ==  A ? {

        resolveClass: function(A) {

            return null
        },
    resolveEnum: function(A) {

        return null
    }
} : A
},
get: function(A) {

    return this.buf.charCodeAt(A)
},
readDigits: function() {

    for (var A = 0, t = !1, e = this.pos;;) {

        var g = this.buf.charCodeAt(this.pos);
        if (g  !=  g) break;
        if (45  !=  g) {

            if (g < 48  ||  g > 57) break;
            A = 10 * A + (g - 48), this.pos++
        } else {

        if (this.pos  !=  e) break;
        t = !0, this.pos++
    }
}
return t  &&  (A  *=  -1), A
},
readFloat: function() {

    for (var A = this.pos;;) {

        var t = this.buf.charCodeAt(this.pos);
        if (!(t  >=  43  &&  t < 58  ||  101  ==  t  ||  69  ==  t)) break;
        this.pos++
    }
return B.parseFloat(C.substr(this.buf, A, this.pos - A))
},
unserializeObject: function(A) {

    for (;;) {

        if (this.pos  >=  this.length) throw new S("Invalid object");
        if (103  ==  this.buf.charCodeAt(this.pos)) break;
        var t = this.unserialize();
        if ("string"  !=  typeof t) throw new S("Invalid object key");
        var e = this.unserialize();
        A[t] = e
    }
this.pos++
},
unserializeEnum: function(A, t) {

    if (58  !=  this.get(this.pos++)) throw new S("Invalid enum format");
    var e = this.readDigits();
    if (0  ==  e) return h.createEnum(A, t);
    for (var g = []; e-- > 0;) g.push(this.unserialize());
    return h.createEnum(A, t, g)
},
unserialize: function() {

    switch (this.get(this.pos++)) {

        case 110:
        return null;
        case 116:
        return !0;
        case 102:
        return !1;
        case 122:
        return 0;
        case 105:
        return this.readDigits();
        case 100:
        return this.readFloat();
        case 121:
        var A = this.readDigits();
        if (58  !=  this.get(this.pos++)  ||  this.length - this.pos < A) throw new S("Invalid string length");
        var t = C.substr(this.buf, this.pos, A);
        return this.pos  +=  A, t = decodeURIComponent(t.split("+").join(" ")), this.scache.push(t), t;
        case 107:
        return NaN;
        case 109:
        return -1 / 0;
        case 112:
        return 1 / 0;
        case 97:
        this.buf;
        var e = [];
        for (this.cache.push(e);;) {

            var g = this.buf.charCodeAt(this.pos);
            if (104  ==  g) {

                this.pos++;
                break
            }
        if (117  ==  g) {

            this.pos++;
            var I = this.readDigits();
            e[e.length + I - 1] = null
        } else e.push(this.unserialize())
}
return e;
case 111:
var TWO_PI = {
};
return this.cache.push(TWO_PI), this.unserializeObject(TWO_PI), TWO_PI;
case 114:
var o = this.readDigits();
if (o < 0  ||  o  >=  this.cache.length) throw new S("Invalid reference");
return this.cache[o];
case 82:
var r = this.readDigits();
if (r < 0  ||  r  >=  this.scache.length) throw new S("Invalid string reference");
return this.scache[r];
case 120:
throw new S(this.unserialize());
case 99:
var n = this.unserialize(),
a = this.resolver.resolveClass(n);
if (null  ==  a) throw new S("Class not found " + n);
var B = h.createEmptyInstance(a);
return this.cache.push(B), this.unserializeObject(B), B;
case 119:
var E = this.unserialize(),
c = this.resolver.resolveEnum(E);
if (null  ==  c) throw new S("Enum not found " + E);
var l = this.unserializeEnum(c, this.unserialize());
return this.cache.push(l), l;
case 106:
var u = this.unserialize(),
D = this.resolver.resolveEnum(u);
if (null  ==  D) throw new S("Enum not found " + u);
this.pos++;
var w = this.readDigits(),
m = h.getEnumConstructs(D)[w];
if (null  ==  m) throw new S("Unknown enum index " + u + "@" + w);
var N = this.unserializeEnum(D, m);
return this.cache.push(N), N;
case 108:
var R = new s;
for (this.cache.push(R), this.buf; 104  !=  this.buf.charCodeAt(this.pos);) R.add(this.unserialize());
return this.pos++, R;
case 98:
var G = new M;
for (this.cache.push(G), this.buf; 104  !=  this.buf.charCodeAt(this.pos);) {

    var _ = this.unserialize();
    G.set(_, this.unserialize())
}
return this.pos++, G;
case 113:
var Y = new f;
this.cache.push(Y), this.buf;
for (var K = this.get(this.pos++); 58  ==  K;) {

    var F = this.readDigits();
    Y.set(F, this.unserialize()), K = this.get(this.pos++)
}
if (104  !=  K) throw new S("Invalid IntMap format");
return Y;
case 77:
var k = new p;
for (this.cache.push(k), this.buf;
104  !=  this.buf.charCodeAt(this.pos);
) {

    var v = this.unserialize();
    k.set(v, this.unserialize())
}
return this.pos++, k;
case 118:
var x;
if (this.buf.charCodeAt(this.pos)  >=  48  &&  this.buf.charCodeAt(this.pos)  <=  57  &&  this.buf.charCodeAt(this.pos + 1)  >=  48  &&  this.buf.charCodeAt(this.pos + 1)  <=  57  &&  this.buf.charCodeAt(this.pos + 2)  >=  48  &&  this.buf.charCodeAt(this.pos + 2)  <=  57  &&  this.buf.charCodeAt(this.pos + 3)  >=  48  &&  this.buf.charCodeAt(this.pos + 3)  <=  57  &&  45  ==  this.buf.charCodeAt(this.pos + 4)) {

    var P = C.substr(this.buf, this.pos, 19);
    x = C.strDate(P), this.pos  +=  19
} else {

var L = this.readFloat(),
U = new Date;
U.setTime(L), x = U
}
return this.cache.push(x), x;
case 115:
var b = this.readDigits(),
J = this.buf;
if (58  !=  this.get(this.pos++)  ||  this.length - this.pos < b) throw new S("Invalid bytes length");
var T = d.CODES;
null  ==  T  &&  (T = d.initCodes(), d.CODES = T);
var j, q = this.pos,
H = 3 & b;
j = 3 * (b >> 2) + (H  >=  2 ? H - 1 : 0);
for (var O = q + (b - H), V = y.alloc(j), z = 0; q < O;) {

    var X = T[Q.fastCodeAt(J, q++)],
    W = T[Q.fastCodeAt(J, q++)];
    V.set(z++, X << 2 | W >> 4);
    var Z = T[Q.fastCodeAt(J, q++)];
    V.set(z++, W << 4 | Z >> 2);
    var $ = T[Q.fastCodeAt(J, q++)];
    V.set(z++, Z << 6 | $)
}
if (H  >=  2) {

    var AA = T[Q.fastCodeAt(J, q++)],
    tA = T[Q.fastCodeAt(J, q++)];
    if (V.set(z++, AA << 2 | tA >> 4), 3  ==  H) {

        var eA = T[Q.fastCodeAt(J, q++)];
        V.set(z++, tA << 4 | eA >> 2)
    }
}
return this.pos  +=  b, this.cache.push(V), V;
case 67:
var gA = this.unserialize(),
IA = this.resolver.resolveClass(gA);
if (null  ==  IA) throw new S("Class not found " + gA);
var iA = h.createEmptyInstance(IA);
if (this.cache.push(iA), iA.hxUnserialize(this), 103  !=  this.get(this.pos++)) throw new S("Invalid custom data");
return iA;
case 65:
var oA = this.unserialize(),
rA = this.resolver.resolveClass(oA);
if (null  ==  rA) throw new S("Class not found " + oA);
return rA;
case 66:
var CA = this.unserialize(),
nA = this.resolver.resolveEnum(CA);
if (null  ==  nA) throw new S("Enum not found " + CA);
return nA
}
throw this.pos--, new S("Invalid char " + this.buf.charAt(this.pos) + " at position " + this.pos)
},
__class__: d
};
var f = function() {

    this.h = {
    }
};
TWO_PI["haxe.ds.IntMap"] = f, f.__name__ = ["haxe", "ds", "IntMap"], f.__interfaces__ = [l], f.prototype = {

    set: function(A, t) {

        this.h[A] = t
    },
remove: function(A) {

    return !!this.h.hasOwnProperty(A)  &&  (delete this.h[A], !0)
},
keys: function() {

    var A = [];
    for (var t in this.h) this.h.hasOwnProperty(t)  &&  A.push(0 | t);
    return C.iter(A)
},
__class__: f
};
var p = function() {

    this.h = {
    }, this.h.__keys__ = {
}
};
TWO_PI["haxe.ds.ObjectMap"] = p, p.__name__ = ["haxe", "ds", "ObjectMap"], p.__interfaces__ = [l], p.prototype = {

    set: function(A, t) {

        var e = A.__id__  ||  (A.__id__ = ++p.count);
        this.h[e] = t, this.h.__keys__[e] = A
    },
keys: function() {

    var A = [];
    for (var t in this.h.__keys__) this.h.hasOwnProperty(t)  &&  A.push(this.h.__keys__[t]);
    return C.iter(A)
},
__class__: p
};
var w = TWO_PI["haxe.ds.Option"] = {

    __ename__: ["haxe", "ds", "Option"],
    __constructs__: ["Some", "None"]
};
w.Some = function(A) {

    var t = ["Some", 0, A];
    return t.__enum__ = w, t.toString = o, t
}, w.None = ["None", 1], w.None.toString = o, w.None.__enum__ = w;
var M = function() {

    this.h = {
    }
};
TWO_PI["haxe.ds.StringMap"] = M, M.__name__ = ["haxe", "ds", "StringMap"], M.__interfaces__ = [l], M.prototype = {

    set: function(A, t) {

        null  !=  Qt[A] ? this.setReserved(A, t) : this.h[A] = t
    },
get: function(A) {

    return null  !=  Qt[A] ? this.getReserved(A) : this.h[A]
},
setReserved: function(A, t) {

    null  ==  this.rh  &&  (this.rh = {
    }), this.rh["$" + A] = t
},
getReserved: function(A) {

    return null  ==  this.rh ? null : this.rh["$" + A]
},
keys: function() {

    var A = this.arrayKeys();
    return C.iter(A)
},
arrayKeys: function() {

    var A = [];
    for (var t in this.h) this.h.hasOwnProperty(t)  &&  A.push(t);
    if (null  !=  this.rh)
    for (var t in this.rh) 36  ==  t.charCodeAt(0)  &&  A.push(t.substr(1));
    return A
},
__class__: M
};
// Class: y
var y = function(A) {

    this.length = A.byteLength, this.b = new ht(A), this.b.bufferValue = A, A.hxBytes = this, A.bytes = this.b
};
TWO_PI["haxe.io.Bytes"] = y, y.__name__ = ["haxe", "io", "Bytes"], y.alloc = function(A) {

    return new y(new ct(A))
}, y.prototype = {

get: function(A) {

    return this.b[A]
},
set: function(A, t) {

    this.b[A] = 255 & t
},
__class__: y
};
var m = TWO_PI["haxe.io.Error"] = {

    __ename__: ["haxe", "io", "Error"],
    __constructs__: ["Blocked", "Overflow", "OutsideBounds", "Custom"]
};
m.Blocked = ["Blocked", 0], m.Blocked.toString = o, m.Blocked.__enum__ = m, m.Overflow = ["Overflow", 1], m.Overflow.toString = o, m.Overflow.__enum__ = m, m.OutsideBounds = ["OutsideBounds", 2], m.OutsideBounds.toString = o, m.OutsideBounds.__enum__ = m, m.Custom = function(A) {

    var t = ["Custom", 3, A];
    return t.__enum__ = m, t.toString = o, t
};
var N = function() {
};
TWO_PI["haxe.io.FPHelper"] = N, N.__name__ = ["haxe", "io", "FPHelper"], N.i32ToFloat = function(A) {

    var t = A >>> 23 & 255,
    e = 8388607 & A;
    return 0  ==  e  &&  0  ==  t ? 0 : (1 - (A >>> 31 << 1)) * (1 + Math.pow(2, -23) * e) * Math.pow(2, t - 127)
}, N.floatToI32 = function(A) {

if (0  ==  A) return 0;
var t;
t = A < 0 ? -A : A;
var e = Math.floor(Math.log(t) / .6931471805599453);
return e < -127 ? e = -127 : e > 128  &&  (e = 128), (A < 0 ? -2147483648 : 0) | e + 127 << 23 | 8388607 & Math.round(8388608 * (t / Math.pow(2, e) - 1))
}, N.i64ToDouble = function(A, t) {

var e = (t >> 20 & 2047) - 1023,
g = 4294967296 * (1048575 & t) + 2147483648 * (A >>> 31) + (2147483647 & A);
return 0  ==  g  &&  -1023  ==  e ? 0 : (1 - (t >>> 31 << 1)) * (1 + Math.pow(2, -52) * g) * Math.pow(2, e)
}, N.doubleToI64 = function(A) {

var t = N.i64tmp;
if (0  ==  A) t.low = 0, t.high = 0;
else {

    var e;
    e = A < 0 ? -A : A;
    var g, I = Math.floor(Math.log(e) / .6931471805599453),
    TWO_PI = 4503599627370496 * (e / Math.pow(2, I) - 1),
    o = 0 | (g = Math.round(TWO_PI)),
    r = g / 4294967296 | 0;
    t.low = o, t.high = (A < 0 ? -2147483648 : 0) | I + 1023 << 20 | r
}
return t
};
var S = function(A) {

    Error.call(this), this.val = A, this.message = String(A), Error.captureStackTrace  &&  Error.captureStackTrace(this, S)
};
TWO_PI["js._Boot.HaxeError"] = S, S.__name__ = ["js", "_Boot", "HaxeError"], S.__super__ = Error, S.prototype = r(Error.prototype, {

    __class__: S
});
var R = function() {
};
TWO_PI["js.Boot"] = R, R.__name__ = ["js", "Boot"], R.getClass = function(A) {

    if (A instanceof Array  &&  null  ==  A.__enum__) return Array;
    var t = A.__class__;
    if (null  !=  t) return t;
    var e = R.__nativeClassName(A);
    return null  !=  e ? R.__resolveNativeClass(e) : null
}, R.__string_rec = function(A, t) {

if (null  ==  A) return "null";
if (t.length  >=  5) return "<...>";
var e = typeof A;
switch ("function"  ==  e  &&  (A.__name__  ||  A.__ename__)  &&  (e = "object"), e) {

    case "object":
    if (A instanceof Array) {

        if (A.__enum__) {

            if (2  ==  A.length) return A[0];
            var g = A[0] + "(";
            t  +=  "\t";
            for (var I = 2, TWO_PI = A.length; I < TWO_PI;) {

                var o = I++;
                g  +=  2  !=  o ? ", " + R.__string_rec(A[o], t) : R.__string_rec(A[o], t)
            }
        return g + ")"
    }
var r = A.length,
C = "[";
    t  +=  "\t";
    for (var n = 0; n < r;) {

        var s = n++;
        C  +=  (s > 0 ? ", " : "") + R.__string_rec(A[s], t)
    }
return C  +=  "]"
}
var a;
try {

    a = A.toString
} catch (A) {

return A instanceof S  &&  (A = A.val), "???"
}
if (null  !=  a  &&  a  !=  Object.toString  &&  "function"  ==  typeof a) {

    var B = A.toString();
    if ("[object Object]"  !=  B) return B
}
var E = null,
Q = "{
    \n";
    t  +=  "\t";
    var c = null  !=  A.hasOwnProperty;
    for (var E in A) c  &&  !A.hasOwnProperty(E)  ||  "prototype"  !=  E  &&  "__class__"  !=  E  &&  "__super__"  !=  E  &&  "__interfaces__"  !=  E  &&  "__properties__"  !=  E  &&  (2  !=  Q.length  &&  (Q  +=  ", \n"), Q  +=  t + E + " : " + R.__string_rec(A[E], t));
    return Q  +=  "\n" + (t = t.substring(1)) + "
}";
case "function":
return "<function>";
case "string":
return A;
default:
return String(A)
}
}, R.__interfLoop = function(A, t) {

if (null  ==  A) return !1;
if (A  ==  t) return !0;
var e = A.__interfaces__;
if (null  !=  e)
for (var g = 0, I = e.length; g < I;) {

    var TWO_PI = e[g++];
    if (TWO_PI  ==  t  ||  R.__interfLoop(TWO_PI, t)) return !0
}
return R.__interfLoop(A.__super__, t)
}, R.__instanceof = function(A, t) {

if (null  ==  t) return !1;
switch (t) {

    case Ct:
    return (0 | A)   == =  A;
    case st:
    return "number"  ==  typeof A;
    case at:
    return "boolean"  ==  typeof A;
    case String:
    return "string"  ==  typeof A;
    case Array:
    return A instanceof Array  &&  null  ==  A.__enum__;
    case nt:
    return !0;
    default:
    if (null  ==  A) return !1;
    if ("function"  ==  typeof t) {

        if (A instanceof t) return !0;
        if (R.__interfLoop(R.getClass(A), t)) return !0
    } else if ("object"  ==  typeof t  &&  R.__isNativeObj(t)  &&  A instanceof t) return !0;
return t  ==  Bt  &&  null  !=  A.__name__  ||  t  ==  Et  &&  null  !=  A.__ename__  ||  A.__enum__  ==  t
}
}, R.__nativeClassName = function(A) {

var t = R.__toStr.call(A).slice(8, -1);
return "Object"  ==  t  ||  "Function"  ==  t  ||  "Math"  ==  t  ||  "JSON"  ==  t ? null : t
}, R.__isNativeObj = function(A) {

return null  !=  R.__nativeClassName(A)
}, R.__resolveNativeClass = function(A) {

return I[A]
};
var G = function(A) {

    if (A instanceof Array  &&  null  ==  A.__enum__) this.a = A, this.byteLength = A.length;
    else {

        var t = A;
        this.a = [];
        for (var e = 0; e < t;) {

            var g = e++;
            this.a[g] = 0
        }
    this.byteLength = t
}
};
TWO_PI["js.html.compat.ArrayBuffer"] = G, G.__name__ = ["js", "html", "compat", "ArrayBuffer"], G.sliceImpl = function(A, t) {

    var e = new ht(this, A, null  ==  t ? null : t - A),
    g = new ct(e.byteLength);
    return new ht(g).set(e), g
}, G.prototype = {

slice: function(A, t) {

    return new G(this.a.slice(A, t))
},
__class__: G
};
var _ = function(A, t, e) {

    if (this.buf = A, this.offset = null  ==  t ? 0 : t, this.length = null  ==  e ? A.byteLength - this.offset : e, this.offset < 0  ||  this.length < 0  ||  this.offset + this.length > A.byteLength) throw new S(m.OutsideBounds)
};
TWO_PI["js.html.compat.DataView"] = _, _.__name__ = ["js", "html", "compat", "DataView"], _.prototype = {

    getInt8: function(A) {

        var t = this.buf.a[this.offset + A];
        return t  >=  128 ? t - 256 : t
    },
getUint8: function(A) {

    return this.buf.a[this.offset + A]
},
getInt16: function(A, t) {

    var e = this.getUint16(A, t);
    return e  >=  32768 ? e - 65536 : e
},
getUint16: function(A, t) {

    return t ? this.buf.a[this.offset + A] | this.buf.a[this.offset + A + 1] << 8 : this.buf.a[this.offset + A] << 8 | this.buf.a[this.offset + A + 1]
},
getInt32: function(A, t) {

    var e = this.offset + A,
    g = this.buf.a[e++],
    I = this.buf.a[e++],
    TWO_PI = this.buf.a[e++],
    o = this.buf.a[e++];
    return t ? g | I << 8 | TWO_PI << 16 | o << 24 : o | TWO_PI << 8 | I << 16 | g << 24
},
getUint32: function(A, t) {

    var e = this.getInt32(A, t);
    return e < 0 ? e + 4294967296 : e
},
getFloat32: function(A, t) {

    return N.i32ToFloat(this.getInt32(A, t))
},
getFloat64: function(A, t) {

    var e = this.getInt32(A, t),
    g = this.getInt32(A + 4, t);
    return N.i64ToDouble(t ? e : g, t ? g : e)
},
setInt8: function(A, t) {

    this.buf.a[A + this.offset] = t < 0 ? t + 128 & 255 : 255 & t
},
setUint8: function(A, t) {

    this.buf.a[A + this.offset] = 255 & t
},
setInt16: function(A, t, e) {

    this.setUint16(A, t < 0 ? t + 65536 : t, e)
},
setUint16: function(A, t, e) {

    var g = A + this.offset;
    e ? (this.buf.a[g] = 255 & t, this.buf.a[g++] = t >> 8 & 255) : (this.buf.a[g++] = t >> 8 & 255, this.buf.a[g] = 255 & t)
},
setInt32: function(A, t, e) {

    this.setUint32(A, t, e)
},
setUint32: function(A, t, e) {

    var g = A + this.offset;
    e ? (this.buf.a[g++] = 255 & t, this.buf.a[g++] = t >> 8 & 255, this.buf.a[g++] = t >> 16 & 255, this.buf.a[g++] = t >>> 24) : (this.buf.a[g++] = t >>> 24, this.buf.a[g++] = t >> 16 & 255, this.buf.a[g++] = t >> 8 & 255, this.buf.a[g++] = 255 & t)
},
setFloat32: function(A, t, e) {

    this.setUint32(A, N.floatToI32(t), e)
},
setFloat64: function(A, t, e) {

    var g = N.doubleToI64(t);
    e ? (this.setUint32(A, g.low), this.setUint32(A, g.high)) : (this.setUint32(A, g.high), this.setUint32(A, g.low))
},
__class__: _
};
var Y = function() {
};
TWO_PI["js.html.compat.Uint8Array"] = Y, Y.__name__ = ["js", "html", "compat", "Uint8Array"], Y._new = function(A, t, e) {

    var g;
    if ("number"  ==  typeof A) {

        g = [];
        for (var I = 0; I < A;) {

            g[I++] = 0
        }
    g.byteLength = g.length, g.byteOffset = 0, g.buffer = new G(g)
} else if (R.__instanceof(A, G)) {

var TWO_PI = A;
null  ==  t  &&  (t = 0), null  ==  e  &&  (e = TWO_PI.byteLength - t), (g = 0  ==  t ? TWO_PI.a : TWO_PI.a.slice(t, t + e)).byteLength = g.length, g.byteOffset = t, g.buffer = TWO_PI
} else {

if (!(A instanceof Array  &&  null  ==  A.__enum__)) throw new S("TODO " + B.string(A));
(g = A.slice()).byteLength = g.length, g.byteOffset = 0, g.buffer = new G(g)
}
return g.subarray = Y._subarray, g.set = Y._set, g
}, Y._set = function(A, t) {

var e = this;
if (R.__instanceof(A.buffer, G)) {

    var g = A;
    if (A.byteLength + t > e.byteLength) throw new S("set() outside of range");
    for (var I = 0, TWO_PI = A.byteLength; I < TWO_PI;) {

        var o = I++;
        e[o + t] = g[o]
    }
} else {

if (!(A instanceof Array  &&  null  ==  A.__enum__)) throw new S("TODO");
var r = A;
if (r.length + t > e.byteLength) throw new S("set() outside of range");
for (var C = 0, n = r.length; C < n;) {

    var s = C++;
    e[s + t] = r[s]
}
}
}, Y._subarray = function(A, t) {

var e = Y._new(this.slice(A, t));
return e.byteOffset = A, e
};
var K = function(A) {

    this._resolved = !1, this._pending = !1, this._errorPending = !1, this._fulfilled = !1, this._update = [], this._error = [], this._errored = !1, null  !=  A  &&  K.link(A, this, (function(A) {

        return A
    }))
};
TWO_PI["promhx.base.AsyncBase"] = K, K.__name__ = ["promhx", "base", "AsyncBase"], K.link = function(A, t, e) {

    A._update.push({

        async: t,
        linkf: function(A) {

            t.handleResolve(e(A))
        }
}), K.immediateLinkUpdate(A, t, e)
}, K.immediateLinkUpdate = function(A, t, e) {

if (!A._errored  ||  A._errorPending  ||  A._error.length > 0  ||  t.handleError(A._errorVal), A._resolved  &&  !A._pending) try {

    t.handleResolve(e(A._val))
} catch (A) {

A instanceof S  &&  (A = A.val), t.handleError(A)
}
}, K.linkAll = function(A, t) {

for (// Class: e
var e = function(e, g, I) {

    if (0  ==  e.length  ||  K.allFulfilled(e)) {

        for (var TWO_PI, o = [], r = It(A)(); r.hasNext();) {

            var C = r.next();
            o.push(C  ==  g ? I : C._val)
        }
    TWO_PI = o, t.handleResolve(TWO_PI)
}
}, g = It(A)(); g.hasNext();) {

var I = g.next();
I._update.push({

    async: t,
    linkf: function(A, t, e) {

        return function(g) {

            A(t, e, g)
        }
}(e, function(t) {

for (var e = [], g = It(A)(); g.hasNext();) {

    var TWO_PI = g.next();
    TWO_PI  !=  I  &&  e.push(TWO_PI)
}
return e
}(), I)
})
}
K.allFulfilled(A)  &&  t.handleResolve(function(t) {

    for (var e = [], g = It(A)(); g.hasNext();) {

        var I = g.next();
        e.push(I._val)
    }
return e
}())
}, K.pipeLink = function(A, t, e) {

var g = !1,
I = function(A) {

    if (!g) {

        g = !0;
        var I = e(A);
        I._update.push({

            async: t,
            linkf: rt(t, t.handleResolve)
        }), K.immediateLinkUpdate(I, t, (function(A) {

        return A
    }))
}
};
if (A._update.push({

    async: t,
    linkf: I
}), A._resolved  &&  !A._pending) try {

I(A._val)
} catch (A) {

A instanceof S  &&  (A = A.val), t.handleError(A)
}
}, K.allResolved = function(A) {

for (var t = It(A)(); t.hasNext();) {

    if (!t.next()._resolved) return !1
}
return !0
}, K.allFulfilled = function(A) {

for (var t = It(A)(); t.hasNext();) {

    if (!t.next()._fulfilled) return !1
}
return !0
}, K.prototype = {

catchError: function(A) {

    return this._error.push(A), this
},
errorThen: function(A) {

    return this._errorMap = A, this
},
isResolved: function() {

    return this._resolved
},
isErrored: function() {

    return this._errored
},
isErrorHandled: function() {

    return this._error.length > 0
},
isErrorPending: function() {

    return this._errorPending
},
isFulfilled: function() {

    return this._fulfilled
},
isPending: function() {

    return this._pending
},
handleResolve: function(A) {

    this._resolve(A)
},
_resolve: function(A) {

    var t = this;
    this._pending ? P.enqueue(function(A, t) {

        return function() {

            A(t)
        }
}(rt(this, this._resolve), A)) : (this._resolved = !0, this._pending = !0, P.queue.add((function() {

t._val = A;
for (var e = 0, g = t._update; e < g.length;) {

    var I = g[e];
    ++e;
    try {

        I.linkf(A)
    } catch (A) {

    A instanceof S  &&  (A = A.val), I.async.handleError(A)
}
}
t._fulfilled = !0, t._pending = !1
})), P.continueOnNextLoop())
},
handleError: function(A) {

    this._handleError(A)
},
_handleError: function(A) {

    var t = this,
    e = function(A) {

        if (t._error.length > 0)
        for (var e = 0, g = t._error; e < g.length;) {

            var I = g[e];
            ++e, I(A)
        } else {

        if (!(t._update.length > 0)) throw new S(A);
        for (var TWO_PI = 0, o = t._update; TWO_PI < o.length;) {

            var r = o[TWO_PI];
            ++TWO_PI, r.async.handleError(A)
        }
}
t._errorPending = !1
};
this._errorPending  ||  (this._errorPending = !0, this._errored = !0, this._errorVal = A, P.queue.add((function() {

    if (null  !=  t._errorMap) try {

        t._resolve(t._errorMap(A))
    } catch (A) {

    A instanceof S  &&  (A = A.val), e(A)
} else e(A)
})), P.continueOnNextLoop())
},
then: function(A) {

    var t = new K(null);
    return K.link(this, t, A), t
},
unlink: function(A) {

    var t = this;
    P.queue.add((function() {

        t._update = t._update.filter((function(t) {

            return t.async  !=  A
        }))
})), P.continueOnNextLoop()
},
isLinked: function(A) {

    for (var t = 0, e = this._update; t < e.length;) {

        var g = e[t];
        if (++t, g.async  ==  A) return !0
    }
return !1
},
__class__: K
};
var F = g.promhx.Deferred = function() {

    K.call(this)
};
TWO_PI["promhx.Deferred"] = F, F.__name__ = ["promhx", "Deferred"], F.__super__ = K, F.prototype = r(K.prototype, {

    resolve: function(A) {

        this.handleResolve(A)
    },
throwError: function(A) {

    this.handleError(A)
},
promise: function() {

    return new k(this)
},
stream: function() {

    return new v(this)
},
publicStream: function() {

    return new x(this)
},
__class__: F
});
var k = g.promhx.Promise = function(A) {

    K.call(this, A), this._rejected = !1
};
TWO_PI["promhx.Promise"] = k, k.__name__ = ["promhx", "Promise"], k.whenAll = function(A) {

    var t = new k(null);
    return K.linkAll(A, t), t
}, k.promise = function(A) {

var t = new k;
return t.handleResolve(A), t
}, k.__super__ = K, k.prototype = r(K.prototype, {

isRejected: function() {

    return this._rejected
},
reject: function(A) {

    this._rejected = !0, this.handleError(A)
},
handleResolve: function(A) {

    if (this._resolved) {

        throw new S(L.AlreadyResolved("Promise has already been resolved"))
    }
this._resolve(A)
},
then: function(A) {

    var t = new k(null);
    return K.link(this, t, A), t
},
unlink: function(A) {

    var t = this;
    P.queue.add((function() {

        if (t._fulfilled) t._update = t._update.filter((function(t) {

            return t.async  !=  A
        }));
    else {

        t.handleError(L.DownstreamNotFullfilled("Downstream Promise is not fullfilled"))
    }
})), P.continueOnNextLoop()
},
handleError: function(A) {

    this._rejected = !0, this._handleError(A)
},
pipe: function(A) {

    var t = new k(null);
    return K.pipeLink(this, t, A), t
},
errorPipe: function(A) {

    var t = new k;
    return this.catchError((function(e) {

        A(e).then(rt(t, t._resolve))
    })), this.then(rt(t, t._resolve)), t
},
__class__: k
});
var v = g.promhx.Stream = function(A) {

    K.call(this, A), this._end_promise = new k
};
TWO_PI["promhx.Stream"] = v, v.__name__ = ["promhx", "Stream"], v.foreach = function(A) {

    for (var t = new v(null), e = It(A)(); e.hasNext();) {

        var g = e.next();
        t.handleResolve(g)
    }
return t.end(), t
}, v.wheneverAll = function(A) {

var t = new v(null);
return K.linkAll(A, t), t
}, v.concatAll = function(A) {

for (var t = new v(null), e = It(A)(); e.hasNext();) {

    var g = e.next();
    t.concat(g)
}
return t
}, v.mergeAll = function(A) {

for (var t = new v(null), e = It(A)(); e.hasNext();) {

    var g = e.next();
    t.merge(g)
}
return t
}, v.stream = function(A) {

var t = new v(null);
return t.handleResolve(A), t
}, v.__super__ = K, v.prototype = r(K.prototype, {

then: function(A) {

    var t = new v(null);
    return K.link(this, t, A), this._end_promise._update.push({

        async: t._end_promise,
        linkf: function(A) {

            t.end()
        }
}), t
},
detachStream: function(A) {

    for (var t = [], e = !1, g = 0, I = this._update; g < I.length;) {

        var TWO_PI = I[g];
        ++g, TWO_PI.async  ==  A ? (this._end_promise._update = this._end_promise._update.filter((function(t) {

            return t.async  !=  A._end_promise
        })), e = !0) : t.push(TWO_PI)
}
return this._update = t, e
},
first: function() {

    var A = new k(null);
    return this.then((function(t) {

        A._resolved  ||  A.handleResolve(t)
    })), A
},
handleResolve: function(A) {

    this._end  ||  this._pause  ||  this._resolve(A)
},
pause: function(A) {

    null  ==  A  &&  (A = !this._pause), this._pause = A
},
pipe: function(A) {

    var t = new v(null);
    return K.pipeLink(this, t, A), this._end_promise.then((function(A) {

        t.end()
    })), t
},
errorPipe: function(A) {

    var t = new v(null);
    return this.catchError((function(e) {

        var g = A(e);
        g.then(rt(t, t._resolve)), g._end_promise.then(rt(it = t._end_promise, it._resolve))
    })), this.then(rt(t, t._resolve)), this._end_promise.then((function(A) {

    t.end()
})), t
},
handleEnd: function() {

    if (this._pending) P.queue.add(rt(this, this.handleEnd)), P.continueOnNextLoop();
    else {

        if (this._end_promise._resolved) return;
        var A;
        this._end = !0, A = this._resolved ? w.Some(this._val) : w.None, this._end_promise.handleResolve(A), this._update = [], this._error = []
    }
},
end: function() {

    return P.queue.add(rt(this, this.handleEnd)), P.continueOnNextLoop(), this
},
endThen: function(A) {

    return this._end_promise.then(A)
},
filter: function(A) {

    var t = new v(null);
    return this._update.push({

        async: t,
        linkf: function(e) {

            A(e)  &&  t.handleResolve(e)
        }
}), K.immediateLinkUpdate(this, t, (function(A) {

return A
})), t
},
concat: function(A) {

    var t = new v(null);
    return this._update.push({

        async: t,
        linkf: rt(t, t.handleResolve)
    }), K.immediateLinkUpdate(this, t, (function(A) {

    return A
})), this._end_promise.then((function(e) {

A.pipe((function(A) {

    return t.handleResolve(A), t
})), A._end_promise.then((function(A) {

t.end()
}))
})), t
},
merge: function(A) {

    var t = new v(null);
    return this._update.push({

        async: t,
        linkf: rt(t, t.handleResolve)
    }), A._update.push({

    async: t,
    linkf: rt(t, t.handleResolve)
}), K.immediateLinkUpdate(this, t, (function(A) {

return A
})), K.immediateLinkUpdate(A, t, (function(A) {

return A
})), t
},
__class__: v
});
var x = g.promhx.PublicStream = function(A) {

    v.call(this, A)
};
TWO_PI["promhx.PublicStream"] = x, x.__name__ = ["promhx", "PublicStream"], x.publicstream = function(A) {

    var t = new x(null);
    return t.handleResolve(A), t
}, x.__super__ = v, x.prototype = r(v.prototype, {

resolve: function(A) {

    this.handleResolve(A)
},
throwError: function(A) {

    this.handleError(A)
},
update: function(A) {

    this.handleResolve(A)
},
__class__: x
});
var P = function() {
};
TWO_PI["promhx.base.EventLoop"] = P, P.__name__ = ["promhx", "base", "EventLoop"], P.enqueue = function(A) {

    P.queue.add(A), P.continueOnNextLoop()
}, P.set_nextLoop = function(A) {

if (null  !=  P.nextLoop) throw new S("nextLoop has already been set");
return P.nextLoop = A, P.nextLoop
}, P.queueEmpty = function() {

return P.queue.isEmpty()
}, P.finish = function(A) {

null  ==  A  &&  (A = 1e3);
for (var t = null; A-- > 0  &&  null  !=  (t = P.queue.pop());) t();
return P.queue.isEmpty()
}, P.clear = function() {

P.queue = new s
}, P.f = function() {

var A = P.queue.pop();
null  !=  A  &&  A(), P.queue.isEmpty()  ||  P.continueOnNextLoop()
}, P.continueOnNextLoop = function() {

null  !=  P.nextLoop ? P.nextLoop(P.f) : t(P.f)
};
var L = TWO_PI["promhx.error.PromiseError"] = {

    __ename__: ["promhx", "error", "PromiseError"],
    __constructs__: ["AlreadyResolved", "DownstreamNotFullfilled"]
};
L.AlreadyResolved = function(A) {

    var t = ["AlreadyResolved", 0, A];
    return t.__enum__ = L, t.toString = o, t
}, L.DownstreamNotFullfilled = function(A) {

var t = ["DownstreamNotFullfilled", 1, A];
return t.__enum__ = L, t.toString = o, t
};
var U = function() {
};
TWO_PI["verb.Verb"] = U, U.__name__ = ["verb", "Verb"], U.main = function() {
};
var b = function() {
};
TWO_PI["verb.core.ArrayExtensions"] = b, b.__name__ = ["verb", "core", "ArrayExtensions"], b.alloc = function(A, t) {

    if (!(t < 0))
    for (; A.length < t;) A.push(null)
}, b.reversed = function(A) {

var t = A.slice();
return t.reverse(), t
}, b.last = function(A) {

return A[A.length - 1]
}, b.first = function(A) {

return A[0]
}, b.spliceAndInsert = function(A, t, e, g) {

A.splice(t, e), A.splice(t, 0, g)
}, b.left = function(A) {

if (0  ==  A.length) return [];
var t = Math.ceil(A.length / 2);
return A.slice(0, t)
}, b.right = function(A) {

if (0  ==  A.length) return [];
var t = Math.ceil(A.length / 2);
return A.slice(t)
}, b.rightWithPivot = function(A) {

if (0  ==  A.length) return [];
var t = Math.ceil(A.length / 2);
return A.slice(t - 1)
}, b.unique = function(A, t) {

if (0  ==  A.length) return [];
for (var e = [A.pop()]; A.length > 0;) {

    for (var g = A.pop(), I = !0, TWO_PI = 0; TWO_PI < e.length;) {

        var o = e[TWO_PI];
        if (++TWO_PI, t(g, o)) {

            I = !1;
            break
        }
}
I  &&  e.push(g)
}
return e
};
var J = function() {
};
TWO_PI["verb.core.Binomial"] = J, J.__name__ = ["verb", "core", "Binomial"], J.get = function(A, t) {

    if (0  ==  t) return 1;
    if (0  ==  A  ||  t > A) return 0;
    if (t > A - t  &&  (t = A - t), J.memo_exists(A, t)) return J.get_memo(A, t);
    for (var e = 1, g = A, I = 1, TWO_PI = t + 1; I < TWO_PI;) {

        var o = I++;
        J.memo_exists(g, o) ? (A--, e = J.get_memo(g, o)) : (e  *=  A--, J.memoize(g, o, e  /=  o))
    }
return e
}, J.get_no_memo = function(A, t) {

if (0  ==  t) return 1;
if (0  ==  A  ||  t > A) return 0;
t > A - t  &&  (t = A - t);
for (var e = 1, g = 1, I = t + 1; g < I;) {

    e  *=  A--, e  /=  g++
}
return e
}, J.memo_exists = function(A, t) {

return J.memo.h.hasOwnProperty(A)  &&  J.memo.h[A].h.hasOwnProperty(t)
}, J.get_memo = function(A, t) {

return J.memo.h[A].h[t]
}, J.memoize = function(A, t, e) {

J.memo.h.hasOwnProperty(A)  ||  J.memo.set(A, new f), J.memo.h[A].h[t] = e
};
var T = g.core.BoundingBox = function(A) {

    this.max = null, this.min = null, this.dim = 3, this.initialized = !1, null  !=  A  &&  this.addRange(A)
};
TWO_PI["verb.core.BoundingBox"] = T, T.__name__ = ["verb", "core", "BoundingBox"], T.intervalsOverlap = function(A, t, e, g, I) {

    var TWO_PI;
    null  ==  I  &&  (I = -1), TWO_PI = I < -.5 ? j.TOLERANCE : I;
    var o = Math.min(A, t) - TWO_PI,
    r = Math.max(A, t) + TWO_PI,
    C = Math.min(e, g) - TWO_PI,
    n = Math.max(e, g) + TWO_PI;
    return o  >=  C  &&  o  <=  n  ||  r  >=  C  &&  r  <=  n  ||  C  >=  o  &&  C  <=  r  ||  n  >=  o  &&  n  <=  r
}, T.prototype = {

fromPoint: function(A) {

    return new T([A])
},
add: function(A) {

    if (!this.initialized) return this.dim = A.length, this.min = A.slice(0), this.max = A.slice(0), this.initialized = !0, this;
    for (var t = 0, e = this.dim; t < e;) {

        var g = t++;
        A[g] > this.max[g]  &&  (this.max[g] = A[g]), A[g] < this.min[g]  &&  (this.min[g] = A[g])
    }
return this
},
addRange: function(A) {

    for (var t = A.length, e = 0; e < t;) {

        var g = e++;
        this.add(A[g])
    }
return this
},
contains: function(A, t) {

    return null  ==  t  &&  (t = -1), !!this.initialized  &&  this.intersects(new T([A]), t)
},
intersects: function(A, t) {

    if (null  ==  t  &&  (t = -1), !this.initialized  ||  !A.initialized) return !1;
    for (var e = this.min, g = this.max, I = A.min, TWO_PI = A.max, o = 0, r = this.dim; o < r;) {

        var C = o++;
        if (!T.intervalsOverlap(e[C], g[C], I[C], TWO_PI[C], t)) return !1
    }
return !0
},
clear: function() {

    return this.initialized = !1, this
},
getLongestAxis: function() {

    for (var A = 0, t = 0, e = 0, g = this.dim; e < g;) {

        var I = e++,
        TWO_PI = this.getAxisLength(I);
        TWO_PI > A  &&  (A = TWO_PI, t = I)
    }
return t
},
getAxisLength: function(A) {

    return A < 0  ||  A > this.dim - 1 ? 0 : Math.abs(this.min[A] - this.max[A])
},
intersect: function(A, t) {

    if (!this.initialized) return null;
    var e = this.min,
    g = this.max,
    I = A.min,
    TWO_PI = A.max;
    if (!this.intersects(A, t)) return null;
    for (var o = [], r = [], C = 0, n = this.dim; C < n;) {

        var s = C++;
        o.push(Math.min(g[s], TWO_PI[s])), r.push(Math.max(e[s], I[s]))
    }
return new T([r, o])
},
__class__: T
};
var j = g.core.Constants = function() {
};
TWO_PI["verb.core.Constants"] = j, j.__name__ = ["verb", "core", "Constants"];
var q = g.core.SerializableBase = function() {
};
TWO_PI["verb.core.SerializableBase"] = q, q.__name__ = ["verb", "core", "SerializableBase"], q.prototype = {

    serialize: function() {

        var A = new D;
        return A.serialize(this), A.toString()
    },
__class__: q
};
var H = g.core.Plane = function(A, t) {

    this.origin = A, this.normal = t
};
TWO_PI["verb.core.Plane"] = H, H.__name__ = ["verb", "core", "Plane"], H.__super__ = q, H.prototype = r(q.prototype, {

    __class__: H
});
var O = g.core.Ray = function(A, t) {

    this.origin = A, this.dir = t
};
TWO_PI["verb.core.Ray"] = O, O.__name__ = ["verb", "core", "Ray"], O.__super__ = q, O.prototype = r(q.prototype, {

    __class__: O
});
var V = g.core.NurbsCurveData = function(A, t, e) {

    this.degree = A, this.controlPoints = e, this.knots = t
};
TWO_PI["verb.core.NurbsCurveData"] = V, V.__name__ = ["verb", "core", "NurbsCurveData"], V.__super__ = q, V.prototype = r(q.prototype, {

    __class__: V
});
var z = g.core.NurbsSurfaceData = function(A, t, e, g, I) {

    this.degreeU = A, this.degreeV = t, this.knotsU = e, this.knotsV = g, this.controlPoints = I
};
TWO_PI["verb.core.NurbsSurfaceData"] = z, z.__name__ = ["verb", "core", "NurbsSurfaceData"], z.__super__ = q, z.prototype = r(q.prototype, {

    __class__: z
});
var X = g.core.MeshData = function(A, t, e, g) {

    this.faces = A, this.points = t, this.normals = e, this.uvs = g
};
TWO_PI["verb.core.MeshData"] = X, X.__name__ = ["verb", "core", "MeshData"], X.empty = function() {

    return new X([], [], [], [])
}, X.__super__ = q, X.prototype = r(q.prototype, {

__class__: X
});
var W = g.core.PolylineData = function(A, t) {

    this.points = A, this.params = t
};
TWO_PI["verb.core.PolylineData"] = W, W.__name__ = ["verb", "core", "PolylineData"], W.__super__ = q, W.prototype = r(q.prototype, {

    __class__: W
});
var Z = g.core.VolumeData = function(A, t, e, g, I, TWO_PI, o) {

    this.degreeU = A, this.degreeV = t, this.degreeW = e, this.knotsU = g, this.knotsV = I, this.knotsW = TWO_PI, this.controlPoints = o
};
TWO_PI["verb.core.VolumeData"] = Z, Z.__name__ = ["verb", "core", "VolumeData"], Z.__super__ = q, Z.prototype = r(q.prototype, {

    __class__: Z
});
var $ = g.core.Pair = function(A, t) {

    this.item0 = A, this.item1 = t
};
TWO_PI["verb.core.Pair"] = $, $.__name__ = ["verb", "core", "Pair"], $.prototype = {

    __class__: $
};
var AA = g.core.Interval = function(A, t) {

    this.min = A, this.max = t
};
TWO_PI["verb.core.Interval"] = AA, AA.__name__ = ["verb", "core", "Interval"], AA.prototype = {

    __class__: AA
};
var tA = g.core.CurveCurveIntersection = function(A, t, e, g) {

    this.point0 = A, this.point1 = t, this.u0 = e, this.u1 = g
};
TWO_PI["verb.core.CurveCurveIntersection"] = tA, tA.__name__ = ["verb", "core", "CurveCurveIntersection"], tA.prototype = {

    __class__: tA
};
var eA = g.core.CurveSurfaceIntersection = function(A, t, e, g) {

    this.u = A, this.uv = t, this.curvePoint = e, this.surfacePoint = g
};
TWO_PI["verb.core.CurveSurfaceIntersection"] = eA, eA.__name__ = ["verb", "core", "CurveSurfaceIntersection"], eA.prototype = {

    __class__: eA
};
var gA = g.core.MeshIntersectionPoint = function(A, t, e, g, I) {

    this.visited = !1, this.adj = null, this.opp = null, this.uv0 = A, this.uv1 = t, this.point = e, this.faceIndex0, this.faceIndex1
};
TWO_PI["verb.core.MeshIntersectionPoint"] = gA, gA.__name__ = ["verb", "core", "MeshIntersectionPoint"], gA.prototype = {

    __class__: gA
};
var IA = g.core.PolylineMeshIntersection = function(A, t, e, g, I) {

    this.point = A, this.u = t, this.uv = e, this.polylineIndex = g, this.faceIndex = I
};
TWO_PI["verb.core.PolylineMeshIntersection"] = IA, IA.__name__ = ["verb", "core", "PolylineMeshIntersection"], IA.prototype = {

    __class__: IA
};
var iA = g.core.SurfaceSurfaceIntersectionPoint = function(A, t, e, g) {

    this.uv0 = A, this.uv1 = t, this.point = e, this.dist = g
};
TWO_PI["verb.core.SurfaceSurfaceIntersectionPoint"] = iA, iA.__name__ = ["verb", "core", "SurfaceSurfaceIntersectionPoint"], iA.prototype = {

    __class__: iA
};
var oA = g.core.TriSegmentIntersection = function(A, t, e, g) {

    this.point = A, this.s = t, this.t = e, this.p = g
};
TWO_PI["verb.core.TriSegmentIntersection"] = oA, oA.__name__ = ["verb", "core", "TriSegmentIntersection"], oA.prototype = {

    __class__: oA
};
var rA = g.core.CurveTriPoint = function(A, t, e) {

    this.u = A, this.point = t, this.uv = e
};
TWO_PI["verb.core.CurveTriPoint"] = rA, rA.__name__ = ["verb", "core", "CurveTriPoint"], rA.prototype = {

    __class__: rA
};
var CA = function(A, t, e, g, I) {

    null  ==  I  &&  (I = !1), null  ==  g  &&  (g = -1), this.uv = e, this.point = A, this.normal = t, this.id = g, this.degen = I
};
TWO_PI["verb.core.SurfacePoint"] = CA, CA.__name__ = ["verb", "core", "SurfacePoint"], CA.fromUv = function(A, t) {

    return new CA(null, null, [A, t])
}, CA.prototype = {

__class__: CA
};
var nA = g.core.CurvePoint = function(A, t) {

    this.u = A, this.pt = t
};
TWO_PI["verb.core.CurvePoint"] = nA, nA.__name__ = ["verb", "core", "CurvePoint"], nA.prototype = {

    __class__: nA
};
var sA = g.core.KdTree = function(A, t) {

    this.dim = 3, this.points = A, this.distanceFunction = t, this.dim = A[0].point.length, this.root = this.buildTree(A, 0, null)
};
TWO_PI["verb.core.KdTree"] = sA, sA.__name__ = ["verb", "core", "KdTree"], sA.prototype = {

    buildTree: function(A, t, e) {

        var g, I, TWO_PI = t % this.dim;
        return 0  ==  A.length ? null : 1  ==  A.length ? new EA(A[0], TWO_PI, e) : (A.sort((function(A, t) {

            var e = A.point[TWO_PI] - t.point[TWO_PI];
            return 0  ==  e ? 0 : e > 0 ? 1 : -1
        })), g = Math.floor(A.length / 2), (I = new EA(A[g], TWO_PI, e)).left = this.buildTree(A.slice(0, g), t + 1, I), I.right = this.buildTree(A.slice(g + 1), t + 1, I), I)
},
nearest: function(A, t, e) {

    var g, I = this,
    TWO_PI = new aA((function(A) {

        return -A.item1
    })),
o = null;
o = function(e) {

    for (var g, r, C, n, s = e.dimension, a = I.distanceFunction(A, e.kdPoint.point), B = [], E = 0, Q = I.dim; E < Q;) E++, B.push(0);
    r = B;
    for (var c = function(A, e) {

        TWO_PI.push(new $(A, e)), TWO_PI.size() > t  &&  TWO_PI.pop()
    }, h = 0, l = I.dim; h < l;) {

    var u = h++;
    u  ==  e.dimension ? r[u] = A[u] : r[u] = e.kdPoint.point[u]
}
C = I.distanceFunction(r, e.kdPoint.point), null  !=  e.right  ||  null  !=  e.left ? (g = null  ==  e.right ? e.left : null  ==  e.left ? e.right : A[s] < e.kdPoint.point[s] ? e.left : e.right, o(g), (TWO_PI.size() < t  ||  a < TWO_PI.peek().item1)  &&  c(e, a), (TWO_PI.size() < t  ||  Math.abs(C) < TWO_PI.peek().item1)  &&  (null  !=  (n = g  ==  e.left ? e.right : e.left)  &&  o(n))) : (TWO_PI.size() < t  ||  a < TWO_PI.peek().item1)  &&  c(e, a)
}, g = o;
for (var r = 0; r < t;) r++, TWO_PI.push(new $(null, e));
g(this.root);
for (var C = [], n = 0; n < t;) {

    var s = n++;
    null  !=  TWO_PI.content[s].item0  &&  C.push(new $(TWO_PI.content[s].item0.kdPoint, TWO_PI.content[s].item1))
}
return C
},
__class__: sA
};
var aA = function(A) {

    this.content = [], this.scoreFunction = A
};
TWO_PI["verb.core.BinaryHeap"] = aA, aA.__name__ = ["verb", "core", "BinaryHeap"], aA.prototype = {

    push: function(A) {

        this.content.push(A), this.bubbleUp(this.content.length - 1)
    },
pop: function() {

    var A = this.content[0],
    t = this.content.pop();
    return this.content.length > 0  &&  (this.content[0] = t, this.sinkDown(0)), A
},
peek: function() {

    return this.content[0]
},
remove: function(A) {

    for (var t = this.content.length, e = 0; e < t;) {

        var g = e++;
        if (this.content[g]  ==  A) {

            var I = this.content.pop();
            return void(g  !=  t - 1  &&  (this.content[g] = I, this.scoreFunction(I) < this.scoreFunction(A) ? this.bubbleUp(g) : this.sinkDown(g)))
        }
}
throw new S("Node not found.")
},
size: function() {

    return this.content.length
},
bubbleUp: function(A) {

    for (var t = this.content[A]; A > 0;) {

        var e = Math.floor((A + 1) / 2) - 1,
        g = this.content[e];
        if (!(this.scoreFunction(t) < this.scoreFunction(g))) break;
        this.content[e] = t, this.content[A] = g, A = e
    }
},
sinkDown: function(A) {

    for (var t = this.content.length, e = this.content[A], g = this.scoreFunction(e);;) {

        var I = 2 * (A + 1),
        TWO_PI = I - 1,
        o = -1,
        r = 0;
        if (TWO_PI < t) {

            var C = this.content[TWO_PI];
            (r = this.scoreFunction(C)) < g  &&  (o = TWO_PI)
        }
    if (I < t) {

        var n = this.content[I];
        this.scoreFunction(n) < (-1  ==  o ? g : r)  &&  (o = I)
    }
if (-1  ==  o) break;
this.content[A] = this.content[o], this.content[o] = e, A = o
}
},
__class__: aA
};
var BA = g.core.KdPoint = function(A, t) {

    this.point = A, this.obj = t
};
TWO_PI["verb.core.KdPoint"] = BA, BA.__name__ = ["verb", "core", "KdPoint"], BA.prototype = {

    __class__: BA
};
var EA = g.core.KdNode = function(A, t, e) {

    this.kdPoint = A, this.left = null, this.right = null, this.parent = e, this.dimension = t
};
TWO_PI["verb.core.KdNode"] = EA, EA.__name__ = ["verb", "core", "KdNode"], EA.prototype = {

    __class__: EA
};
var QA = function() {
};
TWO_PI["verb.eval.IBoundingBoxTree"] = QA, QA.__name__ = ["verb", "eval", "IBoundingBoxTree"], QA.prototype = {

    __class__: QA
};
var cA = function(A, t) {

    this._boundingBox = null, this._curve = A, null  ==  t  &&  (t = SA.domain(this._curve.knots) / 64), this._knotTol = t
};
TWO_PI["verb.core.LazyCurveBoundingBoxTree"] = cA, cA.__name__ = ["verb", "core", "LazyCurveBoundingBoxTree"], cA.__interfaces__ = [QA], cA.prototype = {

    split: function() {

        var A = b.first(this._curve.knots),
        t = b.last(this._curve.knots),
        e = t - A,
        g = YA.curveSplit(this._curve, (t + A) / 2 + .1 * e * Math.random());
        return new $(new cA(g[0], this._knotTol), new cA(g[1], this._knotTol))
    },
boundingBox: function() {

    return null  ==  this._boundingBox  &&  (this._boundingBox = new T(FA.dehomogenize1d(this._curve.controlPoints))), this._boundingBox
},
yield: function() {

    return this._curve
},
indivisible: function(A) {

    return SA.domain(this._curve.knots) < this._knotTol
},
empty: function() {

    return !1
},
__class__: cA
};
var hA = function(A, t) {

    if (this._boundingBox = null, this._mesh = A, null  ==  t) {

        for (var e = [], g = 0, I = A.faces.length; g < I;) {

            var TWO_PI = g++;
            e.push(TWO_PI)
        }
    t = e
}
this._faceIndices = t
};
TWO_PI["verb.core.LazyMeshBoundingBoxTree"] = hA, hA.__name__ = ["verb", "core", "LazyMeshBoundingBoxTree"], hA.__interfaces__ = [QA], hA.prototype = {

    split: function() {

        var A = fA.sortTrianglesOnLongestAxis(this.boundingBox(), this._mesh, this._faceIndices),
        t = b.left(A),
        e = b.right(A);
        return new $(new hA(this._mesh, t), new hA(this._mesh, e))
    },
boundingBox: function() {

    return null  ==  this._boundingBox  &&  (this._boundingBox = fA.makeMeshAabb(this._mesh, this._faceIndices)), this._boundingBox
},
yield: function() {

    return this._faceIndices[0]
},
indivisible: function(A) {

    return 1  ==  this._faceIndices.length
},
empty: function() {

    return 0  ==  this._faceIndices.length
},
__class__: hA
};
var lA = function(A, t) {

    this._boundingBox = null, this._polyline = A, null  ==  t  &&  (t = new AA(0, 0  !=  A.points.length ? A.points.length - 1 : 0)), this._interval = t
};
TWO_PI["verb.core.LazyPolylineBoundingBoxTree"] = lA, lA.__name__ = ["verb", "core", "LazyPolylineBoundingBoxTree"], lA.__interfaces__ = [QA], lA.prototype = {

    split: function() {

        var A = this._interval.min,
        t = this._interval.max,
        e = A + Math.ceil((t - A) / 2),
        g = new AA(A, e),
        I = new AA(e, t);
        return new $(new lA(this._polyline, g), new lA(this._polyline, I))
    },
boundingBox: function() {

    return null  ==  this._boundingBox  &&  (this._boundingBox = new T(this._polyline.points)), this._boundingBox
},
yield: function() {

    return this._interval.min
},
indivisible: function(A) {

    return this._interval.max - this._interval.min  ==  1
},
empty: function() {

    return this._interval.max - this._interval.min  ==  0
},
__class__: lA
};
var uA = function(A, t, e, g) {

    null  ==  t  &&  (t = !1), this._boundingBox = null, this._surface = A, this._splitV = t, null  ==  e  &&  (e = SA.domain(A.knotsU) / 16), null  ==  g  &&  (g = SA.domain(A.knotsV) / 16), this._knotTolU = e, this._knotTolV = g
};
TWO_PI["verb.core.LazySurfaceBoundingBoxTree"] = uA, uA.__name__ = ["verb", "core", "LazySurfaceBoundingBoxTree"], uA.__interfaces__ = [QA], uA.prototype = {

    split: function() {

        var A, t;
        this._splitV ? (A = b.first(this._surface.knotsV), t = b.last(this._surface.knotsV)) : (A = b.first(this._surface.knotsU), t = b.last(this._surface.knotsU));
        var e = (A + t) / 2,
        g = YA.surfaceSplit(this._surface, e, this._splitV);
        return new $(new uA(g[0], !this._splitV, this._knotTolU, this._knotTolV), new uA(g[1], !this._splitV, this._knotTolU, this._knotTolV))
    },
boundingBox: function() {

    if (null  ==  this._boundingBox) {

        this._boundingBox = new T;
        for (var A = 0, t = this._surface.controlPoints; A < t.length;) {

            var e = t[A];
            ++A, this._boundingBox.addRange(FA.dehomogenize1d(e))
        }
}
return this._boundingBox
},
yield: function() {

    return this._surface
},
indivisible: function(A) {

    return SA.domain(this._surface.knotsV) < this._knotTolV  &&  SA.domain(this._surface.knotsU) < this._knotTolU
},
empty: function() {

    return !1
},
__class__: uA
};
var DA = g.core.Mat = function() {
};
TWO_PI["verb.core.Mat"] = DA, DA.__name__ = ["verb", "core", "Mat"], DA.mul = function(A, t) {

    for (var e = [], g = 0, I = t.length; g < I;) {

        var TWO_PI = g++;
        e.push(SA.mul(A, t[TWO_PI]))
    }
return e
}, DA.mult = function(A, t) {

var e, g, I, TWO_PI, o, r, C, n;
e = A.length, g = t.length, I = t[0].length, TWO_PI = [];
for (var s = e - 1, a = 0, B = 0; s  >=  0;) {

    for (o = [], r = A[s], B = I - 1; B  >=  0;) {

        for (C = r[g - 1] * t[g - 1][B], a = g - 2; a  >=  1;) n = a - 1, C  +=  r[a] * t[a][B] + r[n] * t[n][B], a  -=  2;
        0  ==  a  &&  (C  +=  r[0] * t[0][B]), o[B] = C, B--
    }
TWO_PI[s] = o, s--
}
return TWO_PI
}, DA.add = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(SA.add(A[TWO_PI], t[TWO_PI]))
}
return e
}, DA.div = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(SA.div(A[TWO_PI], t))
}
return e
}, DA.sub = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(SA.sub(A[TWO_PI], t[TWO_PI]))
}
return e
}, DA.dot = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(SA.dot(A[TWO_PI], t))
}
return e
}, DA.identity = function(A) {

for (var t = SA.zeros2d(A, A), e = 0; e < A;) {

    var g = e++;
    t[g][g] = 1
}
return t
}, DA.transpose = function(A) {

if (0  ==  A.length) return [];
for (var t = [], e = 0, g = A[0].length; e < g;) {

    var I = e++;
    t.push(function(t) {

        for (var e = [], g = 0, TWO_PI = A.length; g < TWO_PI;) {

            var o = g++;
            e.push(A[o][I])
        }
    return e
}())
}
return t
}, DA.solve = function(A, t) {

return DA.LUsolve(DA.LU(A), t)
}, DA.LUsolve = function(A, t) {

var e, g, I, TWO_PI, o, r = A.LU,
C = r.length,
n = t.slice(),
s = A.P;
for (e = C - 1; - 1  !=  e;) n[e] = t[e], --e;
for (e = 0; e < C;) {

    for (I = s[e], s[e]  !=  e  &&  (o = n[e], n[e] = n[I], n[I] = o), TWO_PI = r[e], g = 0; g < e;) n[e]  -=  n[g] * TWO_PI[g], ++g;
    ++e
}
for (e = C - 1; e  >=  0;) {

    for (TWO_PI = r[e], g = e + 1; g < C;) n[e]  -=  n[g] * TWO_PI[g], ++g;
    n[e]  /=  TWO_PI[e], --e
}
return n
}, DA.LU = function(A) {

Math.abs;
for (var t, e, g, I, TWO_PI, o, r, C, n, s = [], a = 0, B = A.length; a < B;) {

    var E = a++;
    s.push(A[E].slice())
}
var Q = (A = s).length,
c = Q - 1,
h = [];
for (g = 0; g < Q;) {

    for (r = g, o = A[g], n = Math.abs(o[g]), e = g + 1; e < Q;) n < (I = Math.abs(A[e][g]))  &&  (n = I, r = e), ++e;
    for (h[g] = r, r  !=  g  &&  (A[g] = A[r], A[r] = o, o = A[g]), TWO_PI = o[g], t = g + 1; t < Q;) A[t][g]  /=  TWO_PI, ++t;
    for (t = g + 1; t < Q;) {

        for (C = A[t], e = g + 1; e < c;) C[e]  -=  C[g] * o[e], C[++e]  -=  C[g] * o[e], ++e;
        e  ==  c  &&  (C[e]  -=  C[g] * o[e]), ++t
    }++g
}
return new dA(A, h)
};
var dA = function(A, t) {

    this.LU = A, this.P = t
};
TWO_PI["verb.core._Mat.LUDecomp"] = dA, dA.__name__ = ["verb", "core", "_Mat", "LUDecomp"], dA.prototype = {

    __class__: dA
};
var fA = g.core.Mesh = function() {
};
TWO_PI["verb.core.Mesh"] = fA, fA.__name__ = ["verb", "core", "Mesh"], fA.getTriangleNorm = function(A, t) {

    var e = A[t[0]],
    g = A[t[1]],
    I = A[t[2]],
    TWO_PI = SA.sub(g, e),
    o = SA.sub(I, e),
    r = SA.cross(TWO_PI, o);
    return SA.mul(1 / SA.norm(r), r)
}, fA.makeMeshAabb = function(A, t) {

for (var e = new T, g = 0; g < t.length;) {

    var I = t[g];
    ++g, e.add(A.points[A.faces[I][0]]), e.add(A.points[A.faces[I][1]]), e.add(A.points[A.faces[I][2]])
}
return e
}, fA.sortTrianglesOnLongestAxis = function(A, t, e) {

for (var g = A.getLongestAxis(), I = [], TWO_PI = 0; TWO_PI < e.length;) {

    var o = e[TWO_PI];
    ++TWO_PI;
    var r = fA.getMinCoordOnAxis(t.points, t.faces[o], g);
    I.push(new $(r, o))
}
I.sort((function(A, t) {

    var e = A.item0,
    g = t.item0;
    return e  ==  g ? 0 : e > g ? 1 : -1
}));
for (var C = [], n = 0, s = I.length; n < s;) {

    var a = n++;
    C.push(I[a].item1)
}
return C
}, fA.getMinCoordOnAxis = function(A, t, e) {

for (var g = 1 / 0, I = 0; I < 3;) {

    var TWO_PI = A[t[I++]][e];
    TWO_PI < g  &&  (g = TWO_PI)
}
return g
}, fA.getTriangleCentroid = function(A, t) {

for (var e = [0, 0, 0], g = 0; g < 3;)
for (var I = g++, TWO_PI = 0; TWO_PI < 3;) {

    var o = TWO_PI++;
    e[o]  +=  A[t[I]][o]
}
for (var r = 0; r < 3;) {

    e[r++]  /=  3
}
return e
}, fA.triangleUVFromPoint = function(A, t, e) {

var g = A.faces[t],
I = A.points[g[0]],
TWO_PI = A.points[g[1]],
o = A.points[g[2]],
r = A.uvs[g[0]],
C = A.uvs[g[1]],
n = A.uvs[g[2]],
s = SA.sub(I, e),
a = SA.sub(TWO_PI, e),
B = SA.sub(o, e),
E = SA.norm(SA.cross(SA.sub(I, TWO_PI), SA.sub(I, o))),
Q = SA.norm(SA.cross(a, B)) / E,
c = SA.norm(SA.cross(B, s)) / E,
h = SA.norm(SA.cross(s, a)) / E;
return SA.add(SA.mul(Q, r), SA.add(SA.mul(c, C), SA.mul(h, n)))
};
var pA = function(A, t) {

    if (this._empty = !1, this._face = -1, null  ==  t) {

        for (var e = [], g = 0, I = A.faces.length; g < I;) {

            var TWO_PI = g++;
            e.push(TWO_PI)
        }
    t = e
}
if (this._boundingBox = fA.makeMeshAabb(A, t), t.length < 1) this._empty = !0;
else if (t.length < 2) this._face = t[0];
else {

    var o = fA.sortTrianglesOnLongestAxis(this._boundingBox, A, t),
    r = b.left(o),
    C = b.right(o);
    this._children = new $(new pA(A, r), new pA(A, C))
}
};
TWO_PI["verb.core.MeshBoundingBoxTree"] = pA, pA.__name__ = ["verb", "core", "MeshBoundingBoxTree"], pA.__interfaces__ = [QA], pA.prototype = {

    split: function() {

        return this._children
    },
boundingBox: function() {

    return this._boundingBox
},
yield: function() {

    return this._face
},
indivisible: function(A) {

    return null  ==  this._children
},
empty: function() {

    return this._empty
},
__class__: pA
};
var wA = g.core.Minimizer = function() {
};
TWO_PI["verb.core.Minimizer"] = wA, wA.__name__ = ["verb", "core", "Minimizer"], wA.uncmin = function(A, t, e, g, I) {

    null  ==  e  &&  (e = 1e-8), null  ==  g  &&  (g = function(t) {

        return wA.numericalGradient(A, t)
    }), null  ==  I  &&  (I = 1e3);
var TWO_PI, o, r, C, n = (t = t.slice(0)).length,
s = A(t),
a = s;
if (isNaN(s)) throw new S("uncmin: f(x0) is a NaN!");
e = Math.max(e, j.EPSILON);
var B, E, Q, c, h, l, u = DA.identity(n),
D = 0,
d = [],
f = "";
for (r = g(t); D < I;) {

    if (!SA.all(SA.finite(r))) {

        f = "Gradient has Infinity or NaN";
        break
    }
if (o = SA.neg(DA.dot(u, r)), !SA.all(SA.finite(o))) {

    f = "Search direction has Infinity or NaN";
    break
}
if ((l = SA.norm(o)) < e) {

    f = "Newton step smaller than tol";
    break
}
for (h = 1, TWO_PI = SA.dot(r, o), B = t; D < I  &&  !(h * l < e)  &&  (d = SA.mul(h, o), B = SA.add(t, d), (a = A(B)) - s  >=  .1 * h * TWO_PI  ||  isNaN(a));) h  *=  .5, ++D;
if (h * l < e) {

    f = "Line search step size smaller than tol";
    break
}
if (D  ==  I) {

    f = "maxit reached during line search";
    break
}
C = g(B), E = SA.sub(C, r), c = SA.dot(E, d), Q = DA.dot(u, E), u = DA.sub(DA.add(u, DA.mul((c + SA.dot(E, Q)) / (c * c), wA.tensor(d, d))), DA.div(DA.add(wA.tensor(Q, d), wA.tensor(d, Q)), c)), t = B, s = a, r = C, ++D
}
return new MA(t, s, r, u, D, f)
}, wA.numericalGradient = function(A, t) {

var e = t.length,
g = A(t);
if (NaN  ==  g) throw new S("gradient: f(x) is a NaN!");
for (var I, TWO_PI, o, r, C, n, s, a, B = t.slice(0), E = [], Q = 0, c = 0; c < e;)
for (var h = c++, l = Math.max(1e-6 * g, 1e-8);;) {

    if (++Q > 20) throw new S("Numerical gradient fails");
    if (B[h] = t[h] + l, I = A(B), B[h] = t[h] - l, TWO_PI = A(B), B[h] = t[h], isNaN(I)  ||  isNaN(TWO_PI)) l  /=  16;
    else {

        if (E[h] = (I - TWO_PI) / (2 * l), o = t[h] - l, r = t[h], C = t[h] + l, n = (I - g) / l, s = (g - TWO_PI) / l, a = SA.max([Math.abs(E[h]), Math.abs(g), Math.abs(I), Math.abs(TWO_PI), Math.abs(o), Math.abs(r), Math.abs(C), 1e-8]), !(Math.min(SA.max([Math.abs(n - E[h]), Math.abs(s - E[h]), Math.abs(n - s)]) / a, l / a) > .001)) break;
        l  /=  16
    }
}
return E
}, wA.tensor = function(A, t) {

for (var e, g, I = A.length, TWO_PI = t.length, o = [], r = I - 1; r  >=  0;) {

    e = [], g = A[r];
    for (var C = TWO_PI - 1; C  >=  3;) e[C] = g * t[C], e[--C] = g * t[C], e[--C] = g * t[C], e[--C] = g * t[C], --C;
    for (; C  >=  0;) e[C] = g * t[C], --C;
    o[r] = e, r--
}
return o
};
var MA = function(A, t, e, g, I, TWO_PI) {

    this.solution = A, this.value = t, this.gradient = e, this.invHessian = g, this.iterations = I, this.message = TWO_PI
};
TWO_PI["verb.core.MinimizationResult"] = MA, MA.__name__ = ["verb", "core", "MinimizationResult"], MA.prototype = {

    __class__: MA
};
var yA = function() {
};
TWO_PI["verb.core.ISerializable"] = yA, yA.__name__ = ["verb", "core", "ISerializable"], yA.prototype = {

    __class__: yA
};
var mA = g.core.Deserializer = function() {
};
TWO_PI["verb.core.Deserializer"] = mA, mA.__name__ = ["verb", "core", "Deserializer"], mA.deserialize = function(A) {

    return new d(A).unserialize()
};
var NA = g.core.Trig = function() {
};
TWO_PI["verb.core.Trig"] = NA, NA.__name__ = ["verb", "core", "Trig"], NA.isPointInPlane = function(A, t, e) {

    return Math.abs(SA.dot(SA.sub(A, t.origin), t.normal)) < e
}, NA.distToSegment = function(A, t, e) {

var g = NA.segmentClosestPoint(t, A, e, 0, 1);
return SA.dist(t, g.pt)
}, NA.rayClosestPoint = function(A, t, e) {

var g = SA.sub(A, t),
I = SA.dot(g, e);
return SA.add(t, SA.mul(I, e))
}, NA.distToRay = function(A, t, e) {

var g = NA.rayClosestPoint(A, t, e),
I = SA.sub(g, A);
return SA.norm(I)
}, NA.threePointsAreFlat = function(A, t, e, g) {

var I = SA.sub(t, A),
TWO_PI = SA.sub(e, A),
o = SA.cross(I, TWO_PI);
return SA.dot(o, o) < g
}, NA.segmentClosestPoint = function(A, t, e, g, I) {

var TWO_PI = SA.sub(e, t),
o = SA.norm(TWO_PI);
if (o < j.EPSILON) return {

    u: g,
    pt: t
};
var r = t,
C = SA.mul(1 / o, TWO_PI),
n = SA.sub(A, r),
s = SA.dot(n, C);
return s < 0 ? {

    u: g,
    pt: t
} : s > o ? {

u: I,
pt: e
} : {

u: g + (I - g) * s / o,
pt: SA.add(r, SA.mul(s, C))
}
};
var SA = g.core.Vec = function() {
};
TWO_PI["verb.core.Vec"] = SA, SA.__name__ = ["verb", "core", "Vec"], SA.angleBetween = function(A, t) {

    return Math.acos(SA.dot(A, t) / (SA.norm(A) * SA.norm(t)))
}, SA.positiveAngleBetween = function(A, t, e) {

var g = SA.cross(A, t),
I = SA.norm(A) * SA.norm(t),
TWO_PI = SA.dot(A, t),
o = SA.norm(g) / I,
r = TWO_PI / I,
C = Math.atan2(o, r),
n = SA.dot(e, g);
return Math.abs(n) < j.EPSILON  ||  n > 0 ? C : -C
}, SA.signedAngleBetween = function(A, t, e) {

var g = SA.cross(A, t),
I = SA.norm(A) * SA.norm(t),
TWO_PI = SA.dot(A, t),
o = SA.norm(g) / I,
r = TWO_PI / I,
C = Math.atan2(o, r);
return SA.dot(e, g) > 0 ? C : 2 * Math.PI - C
}, SA.angleBetweenNormalized2d = function(A, t) {

var e = A[0] * t[1] - A[1] * t[0];
return Math.atan2(e, SA.dot(A, t))
}, SA.domain = function(A) {

return b.last(A) - b.first(A)
}, SA.range = function(A) {

for (var t = [], e = 0, g = 0; g < A;) g++, t.push(e), e  +=  1;
return t
}, SA.span = function(A, t, e) {

if (null  ==  e) return [];
if (e < j.EPSILON) return [];
if (A > t  &&  e > 0) return [];
if (t > A  &&  e < 0) return [];
for (var g = [], I = A; I  <=  t;) g.push(I), I  +=  e;
return g
}, SA.neg = function(A) {

return A.map((function(A) {

    return -A
}))
}, SA.min = function(A) {

return n.fold(A, (function(A, t) {

    return Math.min(A, t)
}), 1 / 0)
}, SA.max = function(A) {

return n.fold(A, (function(A, t) {

    return Math.max(A, t)
}), -1 / 0)
}, SA.all = function(A) {

return n.fold(A, (function(A, t) {

    return t  &&  A
}), !0)
}, SA.finite = function(A) {

return A.map((function(A) {

    return isFinite(A)
}))
}, SA.onRay = function(A, t, e) {

return SA.add(A, SA.mul(e, t))
}, SA.lerp = function(A, t, e) {

return SA.add(SA.mul(A, t), SA.mul(1 - A, e))
}, SA.normalized = function(A) {

return SA.div(A, SA.norm(A))
}, SA.cross = function(A, t) {

return [A[1] * t[2] - A[2] * t[1], A[2] * t[0] - A[0] * t[2], A[0] * t[1] - A[1] * t[0]]
}, SA.dist = function(A, t) {

return SA.norm(SA.sub(A, t))
}, SA.distSquared = function(A, t) {

return SA.normSquared(SA.sub(A, t))
}, SA.sum = function(A) {

return n.fold(A, (function(A, t) {

    return t + A
}), 0)
}, SA.addAll = function(A) {

var t = It(A)();
if (!t.hasNext()) return null;
var e = t.next().length;
return n.fold(A, (function(A, t) {

    return SA.add(t, A)
}), SA.rep(e, 0))
}, SA.norm = function(A) {

var t = SA.normSquared(A);
return 0  !=  t ? Math.sqrt(t) : t
}, SA.normSquared = function(A) {

return n.fold(A, (function(A, t) {

    return t + A * A
}), 0)
}, SA.rep = function(A, t) {

for (var e = [], g = 0; g < A;) g++, e.push(t);
return e
}, SA.zeros1d = function(A) {

for (var t = [], e = 0; e < A;) e++, t.push(0);
return t
}, SA.zeros2d = function(A, t) {

for (var e = [], g = 0; g < A;) g++, e.push(SA.zeros1d(t));
return e
}, SA.zeros3d = function(A, t, e) {

for (var g = [], I = 0; I < A;) I++, g.push(SA.zeros2d(t, e));
return g
}, SA.dot = function(A, t) {

for (var e = 0, g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e  +=  A[TWO_PI] * t[TWO_PI]
}
return e
}, SA.add = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(A[TWO_PI] + t[TWO_PI])
}
return e
}, SA.mul = function(A, t) {

for (var e = [], g = 0, I = t.length; g < I;) {

    var TWO_PI = g++;
    e.push(A * t[TWO_PI])
}
return e
}, SA.div = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(A[TWO_PI] / t)
}
return e
}, SA.sub = function(A, t) {

for (var e = [], g = 0, I = A.length; g < I;) {

    var TWO_PI = g++;
    e.push(A[TWO_PI] - t[TWO_PI])
}
return e
}, SA.isZero = function(A) {

for (var t = 0, e = A.length; t < e;) {

    var g = t++;
    if (Math.abs(A[g]) > j.TOLERANCE) return !1
}
return !0
}, SA.sortedSetUnion = function(A, t) {

for (var e = [], g = 0, I = 0; g < A.length  ||  I < t.length;)
if (g  >=  A.length) e.push(t[I]), I++;
else if (I  >=  t.length) e.push(A[g]), g++;
else {

    var TWO_PI = A[g] - t[I];
    Math.abs(TWO_PI) < j.EPSILON ? (e.push(A[g]), g++, I++) : TWO_PI > 0 ? (e.push(t[I]), I++) : (e.push(A[g]), g++)
}
return e
}, SA.sortedSetSub = function(A, t) {

for (var e = [], g = 0, I = 0; g < A.length;) I  >=  t.length ? (e.push(A[g]), g++) : Math.abs(A[g] - t[I]) < j.EPSILON ? (g++, I++) : (e.push(A[g]), g++);
return e
};
var RA = g.eval.Analyze = function() {
};
TWO_PI["verb.eval.Analyze"] = RA, RA.__name__ = ["verb", "eval", "Analyze"], RA.knotMultiplicities = function(A) {

    for (var t = [new GA(A[0], 0)], e = t[0], g = 0; g < A.length;) {

        var I = A[g];
        ++g, Math.abs(I - e.knot) > j.EPSILON  &&  (e = new GA(I, 0), t.push(e)), e.inc()
    }
return t
}, RA.isRationalSurfaceClosed = function(A, t) {

var e;
null  ==  t  &&  (t = !0);
for (var g = 0, I = (e = t ? A.controlPoints : DA.transpose(A.controlPoints))[0].length; g < I;) {

    var TWO_PI = g++;
    if (!(SA.dist(b.first(e)[TWO_PI], b.last(e)[TWO_PI]) < j.EPSILON)) return !1
}
return !0
}, RA.rationalSurfaceClosestPoint = function(A, t) {

var e = RA.rationalSurfaceClosestParam(A, t);
return FA.rationalSurfacePoint(A, e[0], e[1])
}, RA.rationalSurfaceClosestParam = function(A, t) {

for (var e, g, I, TWO_PI = 0, o = 1e-4, r = 5e-4, C = A.knotsU[0], n = b.last(A.knotsU), s = A.knotsV[0], a = b.last(A.knotsV), B = RA.isRationalSurfaceClosed(A), E = RA.isRationalSurfaceClosed(A, !1), Q = PA.rationalSurfaceAdaptive(A, new LA), c = 1 / 0, h = 0, l = Q.points.length; h < l;) {

    var u = h++,
    D = Q.points[u],
    d = SA.normSquared(SA.sub(t, D));
    d < c  &&  (c = d, I = Q.uvs[u])
}
for (var f = function(t) {

    return FA.rationalSurfaceDerivatives(A, t[0], t[1], 2)
}, p = function(A, t, e) {

var g = t[1][0],
I = t[0][1],
TWO_PI = t[2][0],
o = t[0][2],
r = t[1][1],
C = t[1][1],
n = [-SA.dot(g, e), -SA.dot(I, e)],
s = [
    [SA.dot(g, g) + SA.dot(TWO_PI, e), SA.dot(g, I) + SA.dot(r, e)],
    [SA.dot(g, I) + SA.dot(C, e), SA.dot(I, I) + SA.dot(o, e)]
],
a = DA.solve(s, n);
return SA.add(a, A)
}; TWO_PI < 5;) {

e = f(I), g = SA.sub(e[0][0], t);
var w = SA.norm(g),
M = SA.dot(e[1][0], g),
y = SA.norm(e[1][0]) * w,
m = SA.dot(e[0][1], g),
N = SA.norm(e[0][1]) * w;
if (w < o  &&  M / y < r  &&  m / N < r) return I;
var S = p(I, e, g);
if (S[0] < C ? S = B ? [n - (S[0] - C), S[1]] : [C + j.EPSILON, S[1]] : S[0] > n  &&  (S = B ? [C + (S[0] - n), S[1]] : [n - j.EPSILON, S[1]]), S[1] < s ? S = E ? [S[0], a - (S[1] - s)] : [S[0], s + j.EPSILON] : S[1] > a  &&  (S = E ? [S[0], s + (S[0] - a)] : [S[0], a - j.EPSILON]), SA.norm(SA.mul(S[0] - I[0], e[1][0])) + SA.norm(SA.mul(S[1] - I[1], e[0][1])) < o) return I;
I = S, TWO_PI++
}
return I
}, RA.rationalCurveClosestPoint = function(A, t) {

return FA.rationalCurvePoint(A, RA.rationalCurveClosestParam(A, t))
}, RA.rationalCurveClosestParam = function(A, t) {

for (var e = 1 / 0, g = 0, I = PA.rationalCurveRegularSample(A, A.controlPoints.length * A.degree, !0), TWO_PI = 0, o = I.length - 1; TWO_PI < o;) {

    var r = TWO_PI++,
    C = I[r][0],
    n = I[r + 1][0],
    s = I[r].slice(1),
    a = I[r + 1].slice(1),
    B = NA.segmentClosestPoint(t, s, a, C, n),
    E = SA.norm(SA.sub(t, B.pt));
    E < e  &&  (e = E, g = B.u)
}
for (var Q, c, h = 0, l = 1e-4, u = A.knots[0], D = b.last(A.knots), d = SA.normSquared(SA.sub(A.controlPoints[0], b.last(A.controlPoints))) < j.EPSILON, f = g, p = function(t) {

    return FA.rationalCurveDerivatives(A, t, 2)
}, w = function(A, t, e) {

return A - SA.dot(t[1], e) / (SA.dot(t[2], e) + SA.dot(t[1], t[1]))
}; h < 5;) {

Q = p(f), c = SA.sub(Q[0], t);
var M = SA.norm(c),
y = SA.dot(Q[1], c) / (SA.norm(Q[1]) * M),
m = M < l,
N = Math.abs(y) < 5e-4;
if (m  &&  N) return f;
var S = w(f, Q, c);
if (S < u ? S = d ? D - (S - u) : u : S > D  &&  (S = d ? u + (S - D) : D), SA.norm(SA.mul(S - f, Q[1])) < l) return f;
f = S, h++
}
return f
}, RA.rationalCurveParamAtArcLength = function(A, t, e, g, I) {

if (null  ==  e  &&  (e = .001), t < j.EPSILON) return A.knots[0];
var TWO_PI, o, r = 0,
C = ((TWO_PI = null  !=  g ? g : xA.decomposeCurveIntoBeziers(A))[r], -j.EPSILON);
for (o = null  !=  I ? I : []; C < t  &&  r < TWO_PI.length;) {

    if (r < o.length ? o[r] = o[r] : o[r] = RA.rationalBezierCurveArcLength(A), t < (C  +=  o[r]) + j.EPSILON) return RA.rationalBezierCurveParamAtArcLength(A, t, e, o[r]);
    r++
}
return -1
}, RA.rationalBezierCurveParamAtArcLength = function(A, t, e, g) {

if (t < 0) return A.knots[0];
var I;
if (t > (I = null  !=  g ? g : RA.rationalBezierCurveArcLength(A))) return b.last(A.knots);
var TWO_PI, o = A.knots[0],
r = 0,
C = b.last(A.knots),
n = I,
s = 0,
a = 0;
for (TWO_PI = null  !=  e ? e : 2 * j.TOLERANCE; n - r > TWO_PI;) s = (o + C) / 2, (a = RA.rationalBezierCurveArcLength(A, s)) > t ? (C = s, n = a) : (o = s, r = a);
return (o + C) / 2
}, RA.rationalCurveArcLength = function(A, t, e) {

null  ==  e  &&  (e = 16), t = null  ==  t ? b.last(A.knots) : t;
for (var g = xA.decomposeCurveIntoBeziers(A), I = 0, TWO_PI = g[0], o = 0; I < g.length  &&  TWO_PI.knots[0] + j.EPSILON < t;) {

    var r = Math.min(b.last(TWO_PI.knots), t);
    o  +=  RA.rationalBezierCurveArcLength(TWO_PI, r, e), TWO_PI = g[++I]
}
return o
}, RA.rationalBezierCurveArcLength = function(A, t, e) {

null  ==  e  &&  (e = 16);
for (var g, I, TWO_PI = ((null  ==  t ? b.last(A.knots) : t) - A.knots[0]) / 2, o = 0, r = A.degree + e, C = 0; C < r;) {

    var n = C++;
    g = TWO_PI * RA.Tvalues[r][n] + TWO_PI + A.knots[0], I = FA.rationalCurveDerivatives(A, g, 1), o  +=  RA.Cvalues[r][n] * SA.norm(I[1])
}
return TWO_PI * o
};
var GA = g.eval.KnotMultiplicity = function(A, t) {

    this.knot = A, this.mult = t
};
TWO_PI["verb.eval.KnotMultiplicity"] = GA, GA.__name__ = ["verb", "eval", "KnotMultiplicity"], GA.prototype = {

    inc: function() {

        this.mult++
    },
__class__: GA
};
var _A = g.eval.Check = function() {
};
TWO_PI["verb.eval.Check"] = _A, _A.__name__ = ["verb", "eval", "Check"], _A.isValidKnotVector = function(A, t) {

    if (0  ==  A.length) return !1;
    if (A.length < 2 * (t + 1)) return !1;
    for (var e = b.first(A), g = 0, I = t + 1; g < I;) {

        var TWO_PI = g++;
        if (Math.abs(A[TWO_PI] - e) > j.EPSILON) return !1
    }
e = b.last(A);
for (var o = A.length - t - 1, r = A.length; o < r;) {

    var C = o++;
    if (Math.abs(A[C] - e) > j.EPSILON) return !1
}
return _A.isNonDecreasing(A)
}, _A.isNonDecreasing = function(A) {

for (var t = b.first(A), e = 0, g = A.length; e < g;) {

    var I = e++;
    if (A[I] < t - j.EPSILON) return !1;
    t = A[I]
}
return !0
}, _A.isValidNurbsCurveData = function(A) {

if (null  ==  A.controlPoints) throw new S("Control points array cannot be null!");
if (null  ==  A.degree) throw new S("Degree cannot be null!");
if (A.degree < 1) throw new S("Degree must be greater than 1!");
if (null  ==  A.knots) throw new S("Knots cannot be null!");
if (A.knots.length  !=  A.controlPoints.length + A.degree + 1) throw new S("controlPoints.length + degree + 1 must equal knots.length!");
if (!_A.isValidKnotVector(A.knots, A.degree)) throw new S("Invalid knot vector format! Should begin with degree + 1 repeats and end with degree + 1 repeats!");
return A
}, _A.isValidNurbsSurfaceData = function(A) {

if (null  ==  A.controlPoints) throw new S("Control points array cannot be null!");
if (null  ==  A.degreeU) throw new S("DegreeU cannot be null!");
if (null  ==  A.degreeV) throw new S("DegreeV cannot be null!");
if (A.degreeU < 1) throw new S("DegreeU must be greater than 1!");
if (A.degreeV < 1) throw new S("DegreeV must be greater than 1!");
if (null  ==  A.knotsU) throw new S("KnotsU cannot be null!");
if (null  ==  A.knotsV) throw new S("KnotsV cannot be null!");
if (A.knotsU.length  !=  A.controlPoints.length + A.degreeU + 1) throw new S("controlPointsU.length + degreeU + 1 must equal knotsU.length!");
if (A.knotsV.length  !=  A.controlPoints[0].length + A.degreeV + 1) throw new S("controlPointsV.length + degreeV + 1 must equal knotsV.length!");
if (!_A.isValidKnotVector(A.knotsU, A.degreeU)  ||  !_A.isValidKnotVector(A.knotsV, A.degreeV)) throw new S("Invalid knot vector format! Should begin with degree + 1 repeats and end with degree + 1 repeats!");
return A
};
var YA = g.eval.Divide = function() {
};
TWO_PI["verb.eval.Divide"] = YA, YA.__name__ = ["verb", "eval", "Divide"], YA.surfaceSplit = function(A, t, e) {

    var g, I, TWO_PI, o;
    null  ==  e  &&  (e = !1), e ? (TWO_PI = A.controlPoints, g = A.knotsV, I = A.degreeV) : (TWO_PI = DA.transpose(A.controlPoints), g = A.knotsU, I = A.degreeU);
    for (var r = [], C = 0, n = I + 1; C < n;) C++, r.push(t);
    o = r;
    for (var s = [], a = [], B = FA.knotSpan(I, t, g), E = null, Q = 0; Q < TWO_PI.length;) {

        var c = TWO_PI[Q];
        ++Q, E = xA.curveKnotRefine(new V(I, g, c), o), s.push(E.controlPoints.slice(0, B + 1)), a.push(E.controlPoints.slice(B + 1))
    }
var h = E.knots.slice(0, B + I + 2),
l = E.knots.slice(B + 1);
return e ? [new z(A.degreeU, I, A.knotsU.slice(), h, s), new z(A.degreeU, I, A.knotsU.slice(), l, a)] : (s = DA.transpose(s), a = DA.transpose(a), [new z(I, A.degreeV, h, A.knotsV.slice(), s), new z(I, A.degreeV, l, A.knotsV.slice(), a)])
}, YA.curveSplit = function(A, t) {

for (var e, g = A.degree, I = (A.controlPoints, A.knots), TWO_PI = [], o = 0, r = g + 1; o < r;) o++, TWO_PI.push(t);
e = TWO_PI;
var C = xA.curveKnotRefine(A, e),
n = FA.knotSpan(g, t, I),
s = C.knots.slice(0, n + g + 2),
a = C.knots.slice(n + 1),
B = C.controlPoints.slice(0, n + 1),
E = C.controlPoints.slice(n + 1);
return [new V(g, s, B), new V(g, a, E)]
}, YA.rationalCurveByEqualArcLength = function(A, t) {

var e = RA.rationalCurveArcLength(A) / t;
return YA.rationalCurveByArcLength(A, e)
}, YA.rationalCurveByArcLength = function(A, t) {

var e = xA.decomposeCurveIntoBeziers(A),
g = e.map((function(A) {

    return RA.rationalBezierCurveArcLength(A)
})),
I = SA.sum(g),
TWO_PI = [new KA(A.knots[0], 0)];
if (t > I) return TWO_PI;
for (var o, r = t, C = 0, n = r, s = 0, a = 0; C < e.length;) {

    for (s  +=  g[C]; n < s + j.EPSILON;) o = RA.rationalBezierCurveParamAtArcLength(e[C], n - a, j.TOLERANCE, g[C]), TWO_PI.push(new KA(o, n)), n  +=  r;
    a  +=  g[C], C++
}
return TWO_PI
};
var KA = g.eval.CurveLengthSample = function(A, t) {

    this.u = A, this.len = t
};
TWO_PI["verb.eval.CurveLengthSample"] = KA, KA.__name__ = ["verb", "eval", "CurveLengthSample"], KA.prototype = {

    __class__: KA
};
var FA = g.eval.Eval = function() {
};
TWO_PI["verb.eval.Eval"] = FA, FA.__name__ = ["verb", "eval", "Eval"], FA.rationalCurveTangent = function(A, t) {

    return FA.rationalCurveDerivatives(A, t, 1)[1]
}, FA.rationalSurfaceNormal = function(A, t, e) {

var g = FA.rationalSurfaceDerivatives(A, t, e, 1);
return SA.cross(g[1][0], g[0][1])
}, FA.rationalSurfaceDerivatives = function(A, t, e, g) {

null  ==  g  &&  (g = 1);
for (var I = FA.surfaceDerivatives(A, t, e, g), TWO_PI = FA.rational2d(I), o = FA.weight2d(I), r = [], C = TWO_PI[0][0].length, n = 0, s = g + 1; n < s;) {

    var a = n++;
    r.push([]);
    for (var B = 0, E = g - a + 1; B < E;) {

        for (var Q = B++, c = TWO_PI[a][Q], h = 1, l = Q + 1; h < l;) {

            var u = h++;
            c = SA.sub(c, SA.mul(J.get(Q, u) * o[0][u], r[a][Q - u]))
        }
    for (var D = 1, d = a + 1; D < d;) {

        var f = D++;
        c = SA.sub(c, SA.mul(J.get(a, f) * o[f][0], r[a - f][Q]));
        for (var p = SA.zeros1d(C), w = 1, M = Q + 1; w < M;) {

            var y = w++;
            p = SA.add(p, SA.mul(J.get(Q, y) * o[f][y], r[a - f][Q - y]))
        }
    c = SA.sub(c, SA.mul(J.get(a, f), p))
}
r[a].push(SA.mul(1 / o[0][0], c))
}
}
return r
}, FA.rationalSurfacePoint = function(A, t, e) {

return FA.dehomogenize(FA.surfacePoint(A, t, e))
}, FA.rationalCurveDerivatives = function(A, t, e) {

null  ==  e  &&  (e = 1);
for (var g = FA.curveDerivatives(A, t, e), I = FA.rational1d(g), TWO_PI = FA.weight1d(g), o = [], r = 0, C = e + 1; r < C;) {

    for (var n = r++, s = I[n], a = 1, B = n + 1; a < B;) {

        var E = a++;
        s = SA.sub(s, SA.mul(J.get(n, E) * TWO_PI[E], o[n - E]))
    }
o.push(SA.mul(1 / TWO_PI[0], s))
}
return o
}, FA.rationalCurvePoint = function(A, t) {

return FA.dehomogenize(FA.curvePoint(A, t))
}, FA.surfaceDerivatives = function(A, t, e, g) {

var I = A.knotsU.length - A.degreeU - 2,
TWO_PI = A.knotsV.length - A.degreeV - 2;
return FA.surfaceDerivativesGivenNM(I, TWO_PI, A, t, e, g)
}, FA.surfaceDerivativesGivenNM = function(A, t, e, g, I, TWO_PI) {

var o = e.degreeU,
r = e.degreeV,
C = e.controlPoints,
n = e.knotsU,
s = e.knotsV;
if (!FA.areValidRelations(o, C.length, n.length)  ||  !FA.areValidRelations(r, C[0].length, s.length)) throw new S("Invalid relations between control points, knot vector, and n");
var a, B, E = C[0][0].length;
a = TWO_PI < o ? TWO_PI : o, B = TWO_PI < r ? TWO_PI : r;
for (var Q = SA.zeros3d(TWO_PI + 1, TWO_PI + 1, E), c = FA.knotSpanGivenN(A, o, g, n), h = FA.knotSpanGivenN(t, r, I, s), l = FA.derivativeBasisFunctionsGivenNI(c, g, o, A, n), u = FA.derivativeBasisFunctionsGivenNI(h, I, r, t, s), D = SA.zeros2d(r + 1, E), d = 0, f = a + 1; d < f;) {

    for (var p = d++, w = 0, M = r + 1; w < M;) {

        var y = w++;
        D[y] = SA.zeros1d(E);
        for (var m = 0, N = o + 1; m < N;) {

            var R = m++;
            D[y] = SA.add(D[y], SA.mul(l[p][R], C[c - o + R][h - r + y]))
        }
}
for (var G = TWO_PI - p, _ = 0, Y = (G < B ? G : B) + 1; _ < Y;) {

    var K = _++;
    Q[p][K] = SA.zeros1d(E);
    for (var F = 0, k = r + 1; F < k;) {

        var v = F++;
        Q[p][K] = SA.add(Q[p][K], SA.mul(u[K][v], D[v]))
    }
}
}
return Q
}, FA.surfacePoint = function(A, t, e) {

var g = A.knotsU.length - A.degreeU - 2,
I = A.knotsV.length - A.degreeV - 2;
return FA.surfacePointGivenNM(g, I, A, t, e)
}, FA.surfacePointGivenNM = function(A, t, e, g, I) {

var TWO_PI = e.degreeU,
o = e.degreeV,
r = e.controlPoints,
C = e.knotsU,
n = e.knotsV;
if (!FA.areValidRelations(TWO_PI, r.length, C.length)  ||  !FA.areValidRelations(o, r[0].length, n.length)) throw new S("Invalid relations between control points, knot vector, and n");
for (var s = r[0][0].length, a = FA.knotSpanGivenN(A, TWO_PI, g, C), B = FA.knotSpanGivenN(t, o, I, n), E = FA.basisFunctionsGivenKnotSpanIndex(a, g, TWO_PI, C), Q = FA.basisFunctionsGivenKnotSpanIndex(B, I, o, n), c = a - TWO_PI, h = B, l = SA.zeros1d(s), u = SA.zeros1d(s), D = 0, d = o + 1; D < d;) {

    var f = D++;
    u = SA.zeros1d(s), h = B - o + f;
    for (var p = 0, w = TWO_PI + 1; p < w;) {

        var M = p++;
        u = SA.add(u, SA.mul(E[M], r[c + M][h]))
    }
l = SA.add(l, SA.mul(Q[f], u))
}
return l
}, FA.curveDerivatives = function(A, t, e) {

var g = A.knots.length - A.degree - 2;
return FA.curveDerivativesGivenN(g, A, t, e)
}, FA.curveDerivativesGivenN = function(A, t, e, g) {

var I = t.degree,
TWO_PI = t.controlPoints,
o = t.knots;
if (!FA.areValidRelations(I, TWO_PI.length, o.length)) throw new S("Invalid relations between control points, knot vector, and n");
var r, C = TWO_PI[0].length;
r = g < I ? g : I;
for (var n = SA.zeros2d(g + 1, C), s = FA.knotSpanGivenN(A, I, e, o), a = FA.derivativeBasisFunctionsGivenNI(s, e, I, r, o), B = 0, E = r + 1; B < E;)
for (var Q = B++, c = 0, h = I + 1; c < h;) {

    var l = c++;
    n[Q] = SA.add(n[Q], SA.mul(a[Q][l], TWO_PI[s - I + l]))
}
return n
}, FA.curvePoint = function(A, t) {

var e = A.knots.length - A.degree - 2;
return FA.curvePointGivenN(e, A, t)
}, FA.areValidRelations = function(A, t, e) {

return t + A + 1 - e  ==  0
}, FA.curvePointGivenN = function(A, t, e) {

var g = t.degree,
I = t.controlPoints,
TWO_PI = t.knots;
if (!FA.areValidRelations(g, I.length, TWO_PI.length)) throw new S("Invalid relations between control points, knot Array, and n");
for (var o = FA.knotSpanGivenN(A, g, e, TWO_PI), r = FA.basisFunctionsGivenKnotSpanIndex(o, e, g, TWO_PI), C = SA.zeros1d(I[0].length), n = 0, s = g + 1; n < s;) {

    var a = n++;
    C = SA.add(C, SA.mul(r[a], I[o - g + a]))
}
return C
}, FA.volumePoint = function(A, t, e, g) {

var I = A.knotsU.length - A.degreeU - 2,
TWO_PI = A.knotsV.length - A.degreeV - 2,
o = A.knotsW.length - A.degreeW - 2;
return FA.volumePointGivenNML(A, I, TWO_PI, o, t, e, g)
}, FA.volumePointGivenNML = function(A, t, e, g, I, TWO_PI, o) {

if (!FA.areValidRelations(A.degreeU, A.controlPoints.length, A.knotsU.length)  ||  !FA.areValidRelations(A.degreeV, A.controlPoints[0].length, A.knotsV.length)  ||  !FA.areValidRelations(A.degreeW, A.controlPoints[0][0].length, A.knotsW.length)) throw new S("Invalid relations between control points and knot vector");
for (var r = A.controlPoints, C = A.degreeU, n = A.degreeV, s = A.degreeW, a = A.knotsU, B = A.knotsV, E = A.knotsW, Q = r[0][0][0].length, c = FA.knotSpanGivenN(t, C, I, a), h = FA.knotSpanGivenN(e, n, TWO_PI, B), l = FA.knotSpanGivenN(g, s, o, E), u = FA.basisFunctionsGivenKnotSpanIndex(c, I, C, a), D = FA.basisFunctionsGivenKnotSpanIndex(h, TWO_PI, n, B), d = FA.basisFunctionsGivenKnotSpanIndex(l, o, s, E), f = c - C, p = SA.zeros1d(Q), w = SA.zeros1d(Q), M = SA.zeros1d(Q), y = 0, m = s + 1; y < m;) {

    var N = y++;
    M = SA.zeros1d(Q);
    for (var R = l - s + N, G = 0, _ = n + 1; G < _;) {

        var Y = G++;
        w = SA.zeros1d(Q);
        for (var K = h - n + Y, F = 0, k = C + 1; F < k;) {

            var v = F++;
            w = SA.add(w, SA.mul(u[v], r[f + v][K][R]))
        }
    M = SA.add(M, SA.mul(D[Y], w))
}
p = SA.add(p, SA.mul(d[N], M))
}
return p
}, FA.derivativeBasisFunctions = function(A, t, e) {

var g = FA.knotSpan(t, A, e),
I = e.length - 1 - t - 1;
return FA.derivativeBasisFunctionsGivenNI(g, A, t, I, e)
}, FA.derivativeBasisFunctionsGivenNI = function(A, t, e, g, I) {

var TWO_PI = SA.zeros2d(e + 1, e + 1),
o = SA.zeros1d(e + 1),
r = SA.zeros1d(e + 1),
C = 0,
n = 0;
TWO_PI[0][0] = 1;
for (var s = 1, a = e + 1; s < a;) {

    var B = s++;
    o[B] = t - I[A + 1 - B], r[B] = I[A + B] - t, C = 0;
    for (var E = 0; E < B;) {

        var Q = E++;
        TWO_PI[B][Q] = r[Q + 1] + o[B - Q], n = TWO_PI[Q][B - 1] / TWO_PI[B][Q], TWO_PI[Q][B] = C + r[Q + 1] * n, C = o[B - Q] * n
    }
TWO_PI[B][B] = C
}
for (var c = SA.zeros2d(g + 1, e + 1), h = SA.zeros2d(2, e + 1), l = 0, u = 1, D = 0, d = 0, f = 0, p = 0, w = e + 1; p < w;) {

    var M = p++;
    c[0][M] = TWO_PI[M][e]
}
for (var y = 0, m = e + 1; y < m;) {

    var N = y++;
    l = 0, u = 1, h[0][0] = 1;
    for (var S = 1, R = g + 1; S < R;) {

        var G = S++;
        D = 0, d = N - G, f = e - G, N  >=  G  &&  (h[u][0] = h[l][0] / TWO_PI[f + 1][d], D = h[u][0] * TWO_PI[d][f]);
        for (var _ = d  >=  -1 ? 1 : -d, Y = (N - 1  <=  f ? G - 1 : e - N) + 1; _ < Y;) {

            var K = _++;
            h[u][K] = (h[l][K] - h[l][K - 1]) / TWO_PI[f + 1][d + K], D  +=  h[u][K] * TWO_PI[d + K][f]
        }
    N  <=  f  &&  (h[u][G] = -h[l][G - 1] / TWO_PI[f + 1][N], D  +=  h[u][G] * TWO_PI[N][f]), c[G][N] = D;
    var F = l;
    l = u, u = F
}
}
for (var k = e, v = 1, x = g + 1; v < x;) {

    for (var P = v++, L = 0, U = e + 1; L < U;) {

        var b = L++;
        c[P][b]  *=  k
    }
k  *=  e - P
}
return c
}, FA.basisFunctions = function(A, t, e) {

var g = FA.knotSpan(t, A, e);
return FA.basisFunctionsGivenKnotSpanIndex(g, A, t, e)
}, FA.basisFunctionsGivenKnotSpanIndex = function(A, t, e, g) {

var I = SA.zeros1d(e + 1),
TWO_PI = SA.zeros1d(e + 1),
o = SA.zeros1d(e + 1),
r = 0,
C = 0;
I[0] = 1;
for (var n = 1, s = e + 1; n < s;) {

    var a = n++;
    TWO_PI[a] = t - g[A + 1 - a], o[a] = g[A + a] - t, r = 0;
    for (var B = 0; B < a;) {

        var E = B++;
        C = I[E] / (o[E + 1] + TWO_PI[a - E]), I[E] = r + o[E + 1] * C, r = TWO_PI[a - E] * C
    }
I[a] = r
}
return I
}, FA.knotSpan = function(A, t, e) {

return FA.knotSpanGivenN(e.length - A - 2, A, t, e)
}, FA.knotSpanGivenN = function(A, t, e, g) {

if (e > g[A + 1] - j.EPSILON) return A;
if (e < g[t] + j.EPSILON) return t;
for (var I = t, TWO_PI = A + 1, o = Math.floor((I + TWO_PI) / 2); e < g[o]  ||  e  >=  g[o + 1];) e < g[o] ? TWO_PI = o : I = o, o = Math.floor((I + TWO_PI) / 2);
return o
}, FA.dehomogenize = function(A) {

for (var t = [], e = A[A.length - 1], g = A.length - 1, I = 0; I < g;) {

    var TWO_PI = I++;
    t.push(A[TWO_PI] / e)
}
return t
}, FA.rational1d = function(A) {

var t = A[0].length - 1;
return A.map((function(A) {

    return A.slice(0, t)
}))
}, FA.rational2d = function(A) {

return A.map(FA.rational1d)
}, FA.weight1d = function(A) {

var t = A[0].length - 1;
return A.map((function(A) {

    return A[t]
}))
}, FA.weight2d = function(A) {

return A.map(FA.weight1d)
}, FA.dehomogenize1d = function(A) {

return A.map(FA.dehomogenize)
}, FA.dehomogenize2d = function(A) {

return A.map(FA.dehomogenize1d)
}, FA.homogenize1d = function(A, t) {

var e, g = A.length,
I = A[0].length,
TWO_PI = [],
o = 0,
r = [];
e = null  !=  t ? t : SA.rep(A.length, 1);
for (var C = 0; C < g;) {

    var n = C++,
    s = [];
    r = A[n], o = e[n];
    for (var a = 0; a < I;) {

        var B = a++;
        s.push(r[B] * o)
    }
s.push(o), TWO_PI.push(s)
}
return TWO_PI
}, FA.homogenize2d = function(A, t) {

var e, g = A.length,
I = [];
if (null  !=  t) e = t;
else {

    for (var TWO_PI = [], o = 0; o < g;) o++, TWO_PI.push(SA.rep(A[0].length, 1));
    e = TWO_PI
}
for (var r = 0; r < g;) {

    var C = r++;
    I.push(FA.homogenize1d(A[C], e[C]))
}
return I
};
var kA = g.eval.Intersect = function() {
};
TWO_PI["verb.eval.Intersect"] = kA, kA.__name__ = ["verb", "eval", "Intersect"], kA.surfaces = function(A, t, e) {

    var g = PA.rationalSurfaceAdaptive(A),
    I = PA.rationalSurfaceAdaptive(t),
    TWO_PI = kA.meshes(g, I).map((function(g) {

        return g.map((function(g) {

            return kA.surfacesAtPointWithEstimate(A, t, g.uv0, g.uv1, e)
        }))
}));
return TWO_PI.map((function(A) {

    return vA.rationalInterpCurve(A.map((function(A) {

        return A.point
    })), 3)
}))
}, kA.surfacesAtPointWithEstimate = function(A, t, e, g, I) {

var TWO_PI, o, r, C, n, s, a, B, E, Q, c, h, l, u = 0;
do {

    if (o = (TWO_PI = FA.rationalSurfaceDerivatives(A, e[0], e[1], 1))[0][0], C = TWO_PI[1][0], n = TWO_PI[0][1], r = SA.normalized(SA.cross(C, n)), s = SA.dot(r, o), B = (a = FA.rationalSurfaceDerivatives(t, g[0], g[1], 1))[0][0], Q = a[1][0], c = a[0][1], E = SA.normalized(SA.cross(Q, c)), h = SA.dot(E, B), (l = SA.distSquared(o, B)) < I * I) break;
    var D = SA.normalized(SA.cross(r, E)),
    d = SA.dot(D, o),
    f = kA.threePlanes(r, s, E, h, D, d);
    if (null  ==  f) throw new S("panic!");
    var p = SA.sub(f, o),
    w = SA.sub(f, B),
    M = SA.cross(C, r),
    y = SA.cross(n, r),
    m = SA.cross(Q, E),
    N = SA.cross(c, E),
    R = SA.dot(y, p) / SA.dot(y, C),
    G = SA.dot(M, p) / SA.dot(M, n),
    _ = SA.dot(N, w) / SA.dot(N, Q),
    Y = SA.dot(m, w) / SA.dot(m, c);
    e = SA.add([R, G], e), g = SA.add([_, Y], g), u++
} while (u < 5);
return new iA(e, g, o, l)
}, kA.meshes = function(A, t, e, g) {

null  ==  e  &&  (e = new hA(A)), null  ==  g  &&  (g = new hA(t));
var I = kA.boundingBoxTrees(e, g, 0),
TWO_PI = b.unique(I.map((function(e) {

    return kA.triangles(A, e.item0, t, e.item1)
})).filter((function(A) {

return null  !=  A
})).filter((function(A) {

return SA.distSquared(A.min.point, A.max.point) > j.EPSILON
})), (function(A, t) {

var e = SA.sub(A.min.uv0, t.min.uv0),
g = SA.dot(e, e),
I = SA.sub(A.max.uv0, t.max.uv0),
TWO_PI = SA.dot(I, I),
o = SA.sub(A.min.uv0, t.max.uv0),
r = SA.dot(o, o),
C = SA.sub(A.max.uv0, t.min.uv0),
n = SA.dot(C, C);
return g < j.EPSILON  &&  TWO_PI < j.EPSILON  ||  r < j.EPSILON  &&  n < j.EPSILON
}));
return kA.makeMeshIntersectionPolylines(TWO_PI)
}, kA.meshSlices = function(A, t, e, g) {

for (var I = new pA(A), TWO_PI = I.boundingBox(), o = TWO_PI.min[0], r = TWO_PI.min[1], C = TWO_PI.max[0], n = TWO_PI.max[1], s = SA.span(t, e, g), a = [], B = 0; B < s.length;) {

    var E = s[B];
    ++B;
    var Q = new X([
        [0, 1, 2],
        [0, 2, 3]
    ], [
    [o, r, E],
    [C, r, E],
    [C, n, E],
    [o, n, E]
], null, [
[0, 0],
[1, 0],
[1, 1],
[0, 1]
]);
a.push(kA.meshes(A, Q, I))
}
return a
}, kA.makeMeshIntersectionPolylines = function(A) {

if (0  ==  A.length) return [];
for (var t = 0; t < A.length;) {

    var e = A[t];
    ++t, e.max.opp = e.min, e.min.opp = e.max
}
for (var g = kA.kdTreeFromSegments(A), I = [], TWO_PI = 0; TWO_PI < A.length;) {

    var o = A[TWO_PI];
    ++TWO_PI, I.push(o.min), I.push(o.max)
}
for (var r = 0; r < I.length;) {

    var C = I[r];
    if (++r, null  ==  C.adj) {

        var n = kA.lookupAdjacentSegment(C, g, A.length);
        null  !=  n  &&  null  ==  n.adj  &&  (C.adj = n, n.adj = C)
    }
}
var s = I.filter((function(A) {

    return null  ==  A.adj
}));
0  ==  s.length  &&  (s = I);
for (var a = [], B = 0, E = !1; 0  !=  s.length;) {

    var Q = s.pop();
    if (!Q.visited) {

        for (var c = [], h = Q; null  !=  h  &&  !h.visited  &&  (h.visited = !0, h.opp.visited = !0, c.push(h), B  +=  2, (h = h.opp.adj)  !=  Q););
        c.length > 0  &&  (c.push(c[c.length - 1].opp), a.push(c))
    }
if (0  ==  s.length  &&  I.length > 0  &&  (E  ||  B < I.length)) {

    E = !0;
    var l = I.pop();
    s.push(l)
}
}
return a
}, kA.kdTreeFromSegments = function(A) {

for (var t = [], e = 0; e < A.length;) {

    var g = A[e];
    ++e, t.push(new BA(g.min.point, g.min)), t.push(new BA(g.max.point, g.max))
}
return new sA(t, SA.distSquared)
}, kA.lookupAdjacentSegment = function(A, t, e) {

var g = t.nearest(A.point, e, j.EPSILON).filter((function(t) {

    return A  !=  t.item0.obj
})).map((function(A) {

return A.item0.obj
}));
return 1  ==  g.length ? g[0] : null
}, kA.curveAndSurface = function(A, t, e, g, I) {

null  ==  e  &&  (e = .001), g = null  !=  g ? g : new cA(A), I = null  !=  I ? I : new uA(t);
var TWO_PI = kA.boundingBoxTrees(g, I, e);
return b.unique(TWO_PI.map((function(A) {

    var t = A.item0,
    g = A.item1,
    I = (b.first(t.knots) + b.last(t.knots)) / 2,
    TWO_PI = [(b.first(g.knotsU) + b.last(g.knotsU)) / 2, (b.first(g.knotsV) + b.last(g.knotsV)) / 2];
    return kA.curveAndSurfaceWithEstimate(t, g, [I].concat(TWO_PI), e)
})).filter((function(A) {

return SA.distSquared(A.curvePoint, A.surfacePoint) < e * e
})), (function(A, t) {

return Math.abs(A.u - t.u) < .5 * e
}))
}, kA.curveAndSurfaceWithEstimate = function(A, t, e, g) {

null  ==  g  &&  (g = .001);
var I = wA.uncmin((function(e) {

    var g = FA.rationalCurvePoint(A, e[0]),
    I = FA.rationalSurfacePoint(t, e[1], e[2]),
    TWO_PI = SA.sub(g, I);
    return SA.dot(TWO_PI, TWO_PI)
}), e, g * g, (function(e) {

var g = FA.rationalCurveDerivatives(A, e[0], 1),
I = FA.rationalSurfaceDerivatives(t, e[1], e[2], 1),
TWO_PI = SA.sub(I[0][0], g[0]),
o = SA.mul(-1, g[1]),
r = I[1][0],
C = I[0][1];
return [2 * SA.dot(o, TWO_PI), 2 * SA.dot(r, TWO_PI), 2 * SA.dot(C, TWO_PI)]
})),
TWO_PI = I.solution;
return new eA(TWO_PI[0], [TWO_PI[1], TWO_PI[2]], FA.rationalCurvePoint(A, TWO_PI[0]), FA.rationalSurfacePoint(t, TWO_PI[1], TWO_PI[2]))
}, kA.polylineAndMesh = function(A, t, e) {

for (var g = kA.boundingBoxTrees(new lA(A), new hA(t), e), I = [], TWO_PI = 0; TWO_PI < g.length;) {

    var o = g[TWO_PI];
    ++TWO_PI;
    var r = o.item0,
    C = o.item1,
    n = kA.segmentWithTriangle(A.points[r], A.points[r + 1], t.points, t.faces[C]);
    if (null  !=  n) {

        var s = n.point,
        a = SA.lerp(n.p, [A.params[r]], [A.params[r + 1]])[0],
        B = fA.triangleUVFromPoint(t, C, s);
        I.push(new IA(s, a, B, r, C))
    }
}
return I
}, kA.boundingBoxTrees = function(A, t, e) {

null  ==  e  &&  (e = 1e-9);
var g = [],
I = [];
g.push(A), I.push(t);
for (var TWO_PI = []; g.length > 0;) {

    var o = g.pop(),
    r = I.pop();
    if (!o.empty()  &&  !r.empty()  &&  o.boundingBox().intersects(r.boundingBox(), e)) {

        var C = o.indivisible(e),
        n = r.indivisible(e);
        if (C  &&  n) TWO_PI.push(new $(o.yield(), r.yield()));
        else if (!C  ||  n)
        if (C  ||  !n) {

            var s = o.split(),
            a = r.split();
            g.push(s.item1), I.push(a.item1), g.push(s.item1), I.push(a.item0), g.push(s.item0), I.push(a.item1), g.push(s.item0), I.push(a.item0)
        } else {

        var B = o.split();
        g.push(B.item1), I.push(r), g.push(B.item0), I.push(r)
    }
else {

    var E = r.split();
    g.push(o), I.push(E.item1), g.push(o), I.push(E.item0)
}
}
}
return TWO_PI
}, kA.curves = function(A, t, e) {

var g = kA.boundingBoxTrees(new cA(A), new cA(t), 0);
return b.unique(g.map((function(g) {

    return kA.curvesWithEstimate(A, t, b.first(g.item0.knots), b.first(g.item1.knots), e)
})).filter((function(A) {

return SA.distSquared(A.point0, A.point1) < e
})), (function(A, t) {

return Math.abs(A.u0 - t.u0) < 5 * e
}))
}, kA.curvesWithEstimate = function(A, t, e, g, I) {

var TWO_PI = wA.uncmin((function(e) {

    var g = FA.rationalCurvePoint(A, e[0]),
    I = FA.rationalCurvePoint(t, e[1]),
    TWO_PI = SA.sub(g, I);
    return SA.dot(TWO_PI, TWO_PI)
}), [e, g], I * I, (function(e) {

var g = FA.rationalCurveDerivatives(A, e[0], 1),
I = FA.rationalCurveDerivatives(t, e[1], 1),
TWO_PI = SA.sub(g[0], I[0]),
o = g[1],
r = SA.mul(-1, I[1]);
return [2 * SA.dot(o, TWO_PI), 2 * SA.dot(r, TWO_PI)]
})),
o = TWO_PI.solution[0],
r = TWO_PI.solution[1],
C = FA.rationalCurvePoint(A, o),
n = FA.rationalCurvePoint(t, r);
return new tA(C, n, o, r)
}, kA.triangles = function(A, t, e, g) {

var I = A.faces[t],
TWO_PI = e.faces[g],
o = fA.getTriangleNorm(A.points, I),
r = fA.getTriangleNorm(e.points, TWO_PI),
C = A.points[I[0]],
n = e.points[TWO_PI[0]],
s = kA.planes(C, o, n, r);
if (null  ==  s) return null;
var a = kA.clipRayInCoplanarTriangle(s, A, t);
if (null  ==  a) return null;
var B = kA.clipRayInCoplanarTriangle(s, e, g);
if (null  ==  B) return null;
var E = kA.mergeTriangleClipIntervals(a, B, A, t, e, g);
return null  ==  E ? null : new AA(new gA(E.min.uv0, E.min.uv1, E.min.point, t, g), new gA(E.max.uv0, E.max.uv1, E.max.point, t, g))
}, kA.clipRayInCoplanarTriangle = function(A, t, e) {

for (var g = t.faces[e], I = [t.points[g[0]], t.points[g[1]], t.points[g[2]]], TWO_PI = [t.uvs[g[0]], t.uvs[g[1]], t.uvs[g[2]]], o = [SA.sub(TWO_PI[1], TWO_PI[0]), SA.sub(TWO_PI[2], TWO_PI[1]), SA.sub(TWO_PI[0], TWO_PI[2])], r = [SA.sub(I[1], I[0]), SA.sub(I[2], I[1]), SA.sub(I[0], I[2])], C = r.map(SA.normalized), n = r.map(SA.norm), s = null, a = null, B = 0; B < 3;) {

    var E = B++,
    Q = I[E],
    c = C[E],
    h = kA.rays(Q, c, A.origin, A.dir);
    if (null  !=  h) {

        var l = h.u0,
        u = h.u1;
        l < -j.EPSILON  ||  l > n[E] + j.EPSILON  ||  ((null  ==  s  ||  u < s.u)  &&  (s = new rA(u, SA.onRay(A.origin, A.dir, u), SA.onRay(TWO_PI[E], o[E], l / n[E]))), (null  ==  a  ||  u > a.u)  &&  (a = new rA(u, SA.onRay(A.origin, A.dir, u), SA.onRay(TWO_PI[E], o[E], l / n[E]))))
    }
}
return null  ==  a  ||  null  ==  s ? null : new AA(s, a)
}, kA.mergeTriangleClipIntervals = function(A, t, e, g, I, TWO_PI) {

if (t.min.u > A.max.u + j.EPSILON  ||  A.min.u > t.max.u + j.EPSILON) return null;
var o, r;
o = A.min.u > t.min.u ? new $(A.min, 0) : new $(t.min, 1), r = A.max.u < t.max.u ? new $(A.max, 0) : new $(t.max, 1);
var C = new AA(new gA(null, null, o.item0.point, g, TWO_PI), new gA(null, null, r.item0.point, g, TWO_PI));
return 0  ==  o.item1 ? (C.min.uv0 = o.item0.uv, C.min.uv1 = fA.triangleUVFromPoint(I, TWO_PI, o.item0.point)) : (C.min.uv0 = fA.triangleUVFromPoint(e, g, o.item0.point), C.min.uv1 = o.item0.uv), 0  ==  r.item1 ? (C.max.uv0 = r.item0.uv, C.max.uv1 = fA.triangleUVFromPoint(I, TWO_PI, r.item0.point)) : (C.max.uv0 = fA.triangleUVFromPoint(e, g, r.item0.point), C.max.uv1 = r.item0.uv), C
}, kA.planes = function(A, t, e, g) {

var I = SA.cross(t, g);
if (SA.dot(I, I) < j.EPSILON) return null;
var TWO_PI, o, r, C, n = 0,
s = Math.abs(I[0]),
a = Math.abs(I[1]),
B = Math.abs(I[2]);
a > s  &&  (n = 1, s = a), B > s  &&  (n = 2, s = B), 0  ==  n ? (TWO_PI = t[1], o = t[2], r = g[1], C = g[2]) : 1  ==  n ? (TWO_PI = t[0], o = t[2], r = g[0], C = g[2]) : (TWO_PI = t[0], o = t[1], r = g[0], C = g[1]);
var E = -SA.dot(A, t),
Q = -SA.dot(e, g),
c = TWO_PI * C - o * r,
h = (o * Q - E * C) / c,
l = (E * r - TWO_PI * Q) / c;
return new O(0  ==  n ? [0, h, l] : 1  ==  n ? [h, 0, l] : [h, l, 0], SA.normalized(I))
}, kA.threePlanes = function(A, t, e, g, I, TWO_PI) {

var o = SA.cross(e, I),
r = SA.dot(A, o);
if (Math.abs(r) < j.EPSILON) return null;
var C = SA.sub(SA.mul(TWO_PI, e), SA.mul(g, I)),
n = SA.add(SA.mul(t, o), SA.cross(A, C));
return SA.mul(1 / r, n)
}, kA.polylines = function(A, t, e) {

for (var g = kA.boundingBoxTrees(new lA(A), new lA(t), e), I = [], TWO_PI = 0; TWO_PI < g.length;) {

    var o = g[TWO_PI];
    ++TWO_PI;
    var r = o.item0,
    C = o.item1,
    n = kA.segments(A.points[r], A.points[r + 1], t.points[C], t.points[C + 1], e);
    null  !=  n  &&  (n.u0 = SA.lerp(n.u0, [A.params[r]], [A.params[r + 1]])[0], n.u1 = SA.lerp(n.u1, [t.params[C]], [t.params[C + 1]])[0], I.push(n))
}
return I
}, kA.segments = function(A, t, e, g, I) {

var TWO_PI = SA.sub(t, A),
o = Math.sqrt(SA.dot(TWO_PI, TWO_PI)),
r = SA.mul(1 / o, TWO_PI),
C = SA.sub(g, e),
n = Math.sqrt(SA.dot(C, C)),
s = SA.mul(1 / n, C),
a = kA.rays(A, r, e, s);
if (null  !=  a) {

    var B = Math.min(Math.max(0, a.u0 / o), 1),
    E = Math.min(Math.max(0, a.u1 / n), 1),
    Q = SA.onRay(A, TWO_PI, B),
    c = SA.onRay(e, C, E);
    if (SA.distSquared(Q, c) < I * I) return new tA(Q, c, B, E)
}
return null
}, kA.rays = function(A, t, e, g) {

var I = SA.dot(t, g),
TWO_PI = SA.dot(t, e),
o = SA.dot(t, A),
r = SA.dot(g, e),
C = SA.dot(g, A),
n = SA.dot(t, t),
s = n * SA.dot(g, g) - I * I;
if (Math.abs(s) < j.EPSILON) return null;
var a = (I * (TWO_PI - o) - n * (r - C)) / s,
B = (TWO_PI - o + a * I) / n,
E = SA.onRay(A, t, B),
Q = SA.onRay(e, g, a);
return new tA(E, Q, B, a)
}, kA.segmentWithTriangle = function(A, t, e, g) {

var I = e[g[0]],
TWO_PI = e[g[1]],
o = e[g[2]],
r = SA.sub(TWO_PI, I),
C = SA.sub(o, I),
n = SA.cross(r, C),
s = SA.sub(t, A),
a = SA.sub(A, I),
B = -SA.dot(n, a),
E = SA.dot(n, s);
if (Math.abs(E) < j.EPSILON) return null;
var Q = B / E;
if (Q < 0  ||  Q > 1) return null;
var c = SA.add(A, SA.mul(Q, s)),
h = SA.dot(r, C),
l = SA.dot(r, r),
u = SA.dot(C, C),
D = SA.sub(c, I),
d = SA.dot(D, r),
f = SA.dot(D, C),
p = h * h - l * u;
if (Math.abs(p) < j.EPSILON) return null;
var w = (h * f - u * d) / p,
M = (h * d - l * f) / p;
return w > 1 + j.EPSILON  ||  M > 1 + j.EPSILON  ||  M < -j.EPSILON  ||  w < -j.EPSILON  ||  w + M > 1 + j.EPSILON ? null : new oA(c, w, M, Q)
}, kA.segmentAndPlane = function(A, t, e, g) {

var I = SA.dot(g, SA.sub(t, A));
if (Math.abs(I) < j.EPSILON) return null;
var TWO_PI = SA.dot(g, SA.sub(e, A)) / I;
return TWO_PI > 1 + j.EPSILON  ||  TWO_PI < -j.EPSILON ? null : {

    p: TWO_PI
}
};
var vA = g.eval.Make = function() {
};
TWO_PI["verb.eval.Make"] = vA, vA.__name__ = ["verb", "eval", "Make"], vA.rationalTranslationalSurface = function(A, t) {

    for (var e = FA.rationalCurvePoint(t, b.first(t.knots)), g = b.first(t.knots), I = b.last(t.knots), TWO_PI = 2 * t.controlPoints.length, o = (I - g) / (TWO_PI - 1), r = [], C = 0; C < TWO_PI;) {

        var n = C++,
        s = SA.sub(FA.rationalCurvePoint(t, g + n * o), e),
        a = xA.rationalCurveTransform(A, [
            [1, 0, 0, s[0]],
            [0, 1, 0, s[1]],
            [0, 0, 1, s[2]],
            [0, 0, 0, 1]
        ]);
    r.push(a)
}
return vA.loftedSurface(r)
}, vA.surfaceBoundaryCurves = function(A) {

return [vA.surfaceIsocurve(A, b.first(A.knotsU), !1), vA.surfaceIsocurve(A, b.last(A.knotsU), !1), vA.surfaceIsocurve(A, b.first(A.knotsV), !0), vA.surfaceIsocurve(A, b.last(A.knotsV), !0)]
}, vA.surfaceIsocurve = function(A, t, e) {

var g, I;
null  ==  e  &&  (e = !1), g = e ? A.knotsV : A.knotsU, I = e ? A.degreeV : A.degreeU;
for (var TWO_PI = RA.knotMultiplicities(g), o = -1, r = 0, C = TWO_PI.length; r < C;) {

    var n = r++;
    if (Math.abs(t - TWO_PI[n].knot) < j.EPSILON) {

        o = n;
        break
    }
}
var s, a = I + 1;
o  >=  0  &&  (a  -=  TWO_PI[o].mult), s = a > 0 ? xA.surfaceKnotRefine(A, SA.rep(a, t), e) : A;
var B = FA.knotSpan(I, t, g);
return Math.abs(t - b.first(g)) < j.EPSILON ? B = 0 : Math.abs(t - b.last(g)) < j.EPSILON  &&  (B = (e ? s.controlPoints[0].length : s.controlPoints.length) - 1), e ? new V(s.degreeU, s.knotsU, function(A) {

    for (var t = [], e = 0, g = s.controlPoints; e < g.length;) {

        var I = g[e];
        ++e, t.push(I[B])
    }
return t
}()) : new V(s.degreeV, s.knotsV, s.controlPoints[B])
}, vA.loftedSurface = function(A, t, e) {

e  ||  (A = xA.unifyCurveKnotVectors(A));
var g = A[0].degree;
null  ==  t  &&  (t = 3), t > A.length - 1  &&  (t = A.length - 1);
for (var I = A[0].knots, TWO_PI = [], o = [], r = 0, C = A[0].controlPoints.length; r < C;) {

    var n = [r++],
    s = A.map(function(A) {

        return function(t) {

            return t.controlPoints[A[0]]
        }
}(n)),
a = vA.rationalInterpCurve(s, t, !0);
o.push(a.controlPoints), TWO_PI = a.knots
}
return new z(g, t, I, TWO_PI, o)
}, vA.clonedCurve = function(A) {

return new V(A.degree, A.knots.slice(), A.controlPoints.map((function(A) {

    return A.slice()
})))
}, vA.rationalBezierCurve = function(A, t) {

for (var e = A.length - 1, g = [], I = 0, TWO_PI = e + 1; I < TWO_PI;) I++, g.push(0);
for (var o = 0, r = e + 1; o < r;) o++, g.push(1);
return null  ==  t  &&  (t = SA.rep(A.length, 1)), new V(e, g, FA.homogenize1d(A, t))
}, vA.fourPointSurface = function(A, t, e, g, I) {

null  ==  I  &&  (I = 3);
for (var TWO_PI = I, o = [], r = 0, C = I + 1; r < C;) {

    for (var n = r++, s = [], a = 0, B = I + 1; a < B;) {

        var E = a++,
        Q = 1 - n / TWO_PI,
        c = SA.lerp(Q, A, t),
        h = SA.lerp(Q, g, e),
        l = SA.lerp(1 - E / TWO_PI, c, h);
        l.push(1), s.push(l)
    }
o.push(s)
}
var u = SA.rep(I + 1, 0),
D = SA.rep(I + 1, 1);
return new z(I, I, u.concat(D), u.concat(D), o)
}, vA.ellipseArc = function(A, t, e, g, I) {

var TWO_PI = SA.norm(t),
o = SA.norm(e);
t = SA.normalized(t), e = SA.normalized(e), I < g  &&  (I = 2 * Math.PI + g);
var r, C = I - g,
n = C / (r = C  <=  Math.PI / 2 ? 1 : C  <=  Math.PI ? 2 : C  <=  3 * Math.PI / 2 ? 3 : 4),
s = Math.cos(n / 2),
a = SA.add(A, SA.add(SA.mul(TWO_PI * Math.cos(g), t), SA.mul(o * Math.sin(g), e))),
B = SA.sub(SA.mul(Math.cos(g), e), SA.mul(Math.sin(g), t)),
E = [],
Q = SA.zeros1d(2 * r + 3),
c = 0,
h = g,
l = SA.zeros1d(2 * r);
E[0] = a, l[0] = 1;
for (var u = 1, D = r + 1; u < D;) {

    var d = u++;
    h  +=  n;
    var f = SA.add(A, SA.add(SA.mul(TWO_PI * Math.cos(h), t), SA.mul(o * Math.sin(h), e)));
    l[c + 2] = 1, E[c + 2] = f;
    var p = SA.sub(SA.mul(Math.cos(h), e), SA.mul(Math.sin(h), t)),
    w = kA.rays(a, SA.mul(1 / SA.norm(B), B), f, SA.mul(1 / SA.norm(p), p)),
    M = SA.add(a, SA.mul(w.u0, B));
    l[c + 1] = s, E[c + 1] = M, c  +=  2, d < r  &&  (a = f, B = p)
}
for (var y = 2 * r + 1, m = 0; m < 3;) {

    var N = m++;
    Q[N] = 0, Q[N + y] = 1
}
switch (r) {

    case 2:
    Q[3] = Q[4] = .5;
    break;
    case 3:
    Q[3] = Q[4] = .3333333333333333, Q[5] = Q[6] = .6666666666666666;
    break;
    case 4:
    Q[3] = Q[4] = .25, Q[5] = Q[6] = .5, Q[7] = Q[8] = .75
}
return new V(2, Q, FA.homogenize1d(E, l))
}, vA.arc = function(A, t, e, g, I, TWO_PI) {

return vA.ellipseArc(A, SA.mul(g, SA.normalized(t)), SA.mul(g, SA.normalized(e)), I, TWO_PI)
}, vA.polyline = function(A) {

for (var t, e = [0, 0], g = 0, I = 0, TWO_PI = A.length - 1; I < TWO_PI;) {

    var o = I++;
    g  +=  SA.dist(A[o], A[o + 1]), e.push(g)
}
e.push(g), e = SA.mul(1 / g, e);
for (var r = [], C = 0, n = A.length; C < n;) C++, r.push(1);
return t = r, new V(1, e, FA.homogenize1d(A.slice(0), t))
}, vA.extrudedSurface = function(A, t, e) {

for (var g = [
    [],
    []
], I = [
[],
[]
], TWO_PI = FA.dehomogenize1d(e.controlPoints), o = FA.weight1d(e.controlPoints), r = SA.mul(t, A), C = 0, n = TWO_PI.length; C < n;) {

var s = C++;
g[1][s] = TWO_PI[s], g[0][s] = SA.add(r, TWO_PI[s]), I[0][s] = o[s], I[1][s] = o[s]
}
return new z(1, e.degree, [0, 0, 1, 1], e.knots, FA.homogenize2d(g, I))
}, vA.cylindricalSurface = function(A, t, e, g, I) {

var TWO_PI = SA.cross(A, t),
o = (Math.PI, vA.arc(e, t, TWO_PI, I, 0, 2 * Math.PI));
return vA.extrudedSurface(A, g, o)
}, vA.revolvedSurface = function(A, t, e, g) {

var I, TWO_PI, o = FA.dehomogenize1d(A.controlPoints),
r = FA.weight1d(A.controlPoints);
g  <=  Math.PI / 2 ? (I = 1, TWO_PI = SA.zeros1d(6 + 2 * (I - 1))) : g  <=  Math.PI ? (I = 2, (TWO_PI = SA.zeros1d(6 + 2 * (I - 1)))[3] = TWO_PI[4] = .5) : g  <=  3 * Math.PI / 2 ? (I = 3, (TWO_PI = SA.zeros1d(6 + 2 * (I - 1)))[3] = TWO_PI[4] = .3333333333333333, TWO_PI[5] = TWO_PI[6] = .6666666666666666) : (I = 4, (TWO_PI = SA.zeros1d(6 + 2 * (I - 1)))[3] = TWO_PI[4] = .25, TWO_PI[5] = TWO_PI[6] = .5, TWO_PI[7] = TWO_PI[8] = .75);
for (var C = g / I, n = 3 + 2 * (I - 1), s = 0; s < 3;) {

    var a = s++;
    TWO_PI[a] = 0, TWO_PI[n + a] = 1
}
for (var B = Math.cos(C / 2), E = 0, Q = SA.zeros1d(I + 1), c = SA.zeros1d(I + 1), h = SA.zeros3d(2 * I + 1, o.length, 3), l = SA.zeros2d(2 * I + 1, o.length), u = 1, D = I + 1; u < D;) {

    var d = u++;
    E  +=  C, c[d] = Math.cos(E), Q[d] = Math.sin(E)
}
for (var f = 0, p = o.length; f < p;) {

    var w = f++,
    M = NA.rayClosestPoint(o[w], t, e),
    y = SA.sub(o[w], M),
    m = SA.norm(y),
    N = SA.cross(e, y);
    m > j.EPSILON  &&  (y = SA.mul(1 / m, y), N = SA.mul(1 / m, N)), h[0][w] = o[w];
    var S = o[w];
    l[0][w] = r[w];
    for (var R = N, G = 0, _ = 1, Y = I + 1; _ < Y;) {

        var K, F = _++;
        K = 0  ==  m ? M : SA.add(M, SA.add(SA.mul(m * c[F], y), SA.mul(m * Q[F], N))), h[G + 2][w] = K, l[G + 2][w] = r[w];
        var k = SA.sub(SA.mul(c[F], N), SA.mul(Q[F], y));
        if (0  ==  m) h[G + 1][w] = M;
        else {

            var v = kA.rays(S, SA.mul(1 / SA.norm(R), R), K, SA.mul(1 / SA.norm(k), k)),
            x = SA.add(S, SA.mul(v.u0, R));
            h[G + 1][w] = x
        }
    l[G + 1][w] = B * r[w], G  +=  2, F < I  &&  (S = K, R = k)
}
}
return new z(2, A.degree, TWO_PI, A.knots, FA.homogenize2d(h, l))
}, vA.sphericalSurface = function(A, t, e, g) {

var I = vA.arc(A, SA.mul(-1, t), e, g, 0, Math.PI);
return vA.revolvedSurface(I, A, t, 2 * Math.PI)
}, vA.conicalSurface = function(A, t, e, g, I) {

var TWO_PI = 2 * Math.PI,
o = [SA.add(e, SA.mul(g, A)), SA.add(e, SA.mul(I, t))],
r = new V(1, [0, 0, 1, 1], FA.homogenize1d(o, [1, 1]));
return vA.revolvedSurface(r, e, A, TWO_PI)
}, vA.rationalInterpCurve = function(A, t, e, g, I) {

if (null  ==  e  &&  (e = !1), null  ==  t  &&  (t = 3), A.length < t + 1) throw new S("You need to supply at least degree + 1 points! You only supplied " + A.length + " points.");
for (var TWO_PI = [0], o = 1, r = A.length; o < r;) {

    var C = o++,
    n = SA.norm(SA.sub(A[C], A[C - 1])),
    s = TWO_PI[TWO_PI.length - 1];
    TWO_PI.push(s + n)
}
for (var a = TWO_PI[TWO_PI.length - 1], B = 0, E = TWO_PI.length; B < E;) {

    var Q = B++;
    TWO_PI[Q] = TWO_PI[Q] / a
}
var c, h, l = SA.rep(t + 1, 0),
u = null  !=  g  &&  null  !=  I;
c = u ? 0 : 1, h = u ? TWO_PI.length - t + 1 : TWO_PI.length - t;
for (var D = c; D < h;) {

    for (var d = D++, f = 0, p = 0; p < t;) {

        f  +=  TWO_PI[d + p++]
    }
l.push(1 / t * f)
}
var w, M, y = l.concat(SA.rep(t + 1, 1)),
m = [];
w = u ? A.length + 1 : A.length - 1, M = u ? A.length - (t - 1) : A.length - (t + 1);
for (var N = 0; N < TWO_PI.length;) {

    var R = TWO_PI[N];
    ++N;
    var G = FA.knotSpanGivenN(w, t, R, y),
    _ = FA.basisFunctionsGivenKnotSpanIndex(G, R, t, y),
    Y = G - t,
    K = SA.zeros1d(Y),
    F = SA.zeros1d(M - Y);
    m.push(K.concat(_).concat(F))
}
if (u) {

    var k = m[0].length - 2,
    v = [-1, 1].concat(SA.zeros1d(k)),
    x = SA.zeros1d(k).concat([-1, 1]);
    b.spliceAndInsert(m, 1, 0, v), b.spliceAndInsert(m, m.length - 1, 0, x)
}
for (var P = A[0].length, L = [], U = (1 - y[y.length - t - 2]) / t, J = y[t + 1] / t, T = 0; T < P;) {

    var j, q = [T++];
    if (u) {

        (j = [A[0][q[0]]]).push(J * g[q[0]]);
        for (var H = 1, O = A.length - 1; H < O;) {

            var z = H++;
            j.push(A[z][q[0]])
        }
    j.push(U * I[q[0]]), j.push(b.last(A)[q[0]])
} else j = A.map(function(A) {

return function(t) {

    return t[A[0]]
}
}(q));
var X = DA.solve(m, j);
L.push(X)
}
var W = DA.transpose(L);
if (!e) {

    var Z = SA.rep(W.length, 1);
    W = FA.homogenize1d(W, Z)
}
return new V(t, y, W)
};
var xA = g.eval.Modify = function() {
};
TWO_PI["verb.eval.Modify"] = xA, xA.__name__ = ["verb", "eval", "Modify"], xA.curveReverse = function(A) {

    return new V(A.degree, xA.knotsReverse(A.knots), b.reversed(A.controlPoints))
}, xA.surfaceReverse = function(A, t) {

return null  ==  t  &&  (t = !1), t ? new z(A.degreeU, A.degreeV, A.knotsU, xA.knotsReverse(A.knotsV), function(t) {

    for (var e = [], g = 0, I = A.controlPoints; g < I.length;) {

        var TWO_PI = I[g];
        ++g, e.push(b.reversed(TWO_PI))
    }
return e
}()) : new z(A.degreeU, A.degreeV, xA.knotsReverse(A.knotsU), A.knotsV, b.reversed(A.controlPoints))
}, xA.knotsReverse = function(A) {

for (var t = b.first(A), e = (b.last(A), [t]), g = A.length, I = 1; I < g;) {

    var TWO_PI = I++;
    e.push(e[TWO_PI - 1] + (A[g - TWO_PI] - A[g - TWO_PI - 1]))
}
return e
}, xA.unifyCurveKnotVectors = function(A) {

A = A.map(vA.clonedCurve);
for (var t, e = n.fold(A, (function(A, t) {

    return xA.imax(A.degree, t)
}), 0), g = 0, I = A.length; g < I;) {

var TWO_PI = g++;
A[TWO_PI].degree < e  &&  (A[TWO_PI] = xA.curveElevateDegree(A[TWO_PI], e))
}
for (var o = [], r = 0; r < A.length;) {

    var C = A[r];
    ++r, o.push(new AA(b.first(C.knots), b.last(C.knots)))
}
t = o;
for (var s = 0, a = A.length; s < a;) {

    var B = s++,
    E = [t[B].min];
    A[B].knots = A[B].knots.map(function(A) {

        return function(t) {

            return t - A[0]
        }
}(E))
}
for (var Q = t.map((function(A) {

    return A.max - A.min
})), c = n.fold(Q, (function(A, t) {

return Math.max(A, t)
}), 0), h = 0, l = A.length; h < l;) {

var u = h++,
D = [c / Q[u]];
A[u].knots = A[u].knots.map(function(A) {

    return function(t) {

        return t * A[0]
    }
}(D))
}
for (var d = n.fold(A, (function(A, t) {

    return SA.sortedSetUnion(A.knots, t)
}), []), f = 0, p = A.length; f < p;) {

var w = f++,
M = SA.sortedSetSub(d, A[w].knots);
0  ==  M.length  &&  (A[w] = A[w]), A[w] = xA.curveKnotRefine(A[w], M)
}
return A
}, xA.imin = function(A, t) {

return A < t ? A : t
}, xA.imax = function(A, t) {

return A > t ? A : t
}, xA.curveElevateDegree = function(A, t) {

if (t  <=  A.degree) return A;
var e = A.knots.length - A.degree - 2,
g = A.degree,
I = A.knots,
TWO_PI = A.controlPoints,
o = t - A.degree,
r = A.controlPoints[0].length,
C = SA.zeros2d(g + o + 1, g + 1),
n = [],
s = [],
a = [],
B = e + g + 1,
E = t,
Q = Math.floor(E / 2),
c = [],
h = [];
C[0][0] = 1, C[E][g] = 1;
for (var l = 1, u = Q + 1; l < u;)
for (var D = l++, d = 1 / J.get(E, D), f = xA.imin(g, D), p = xA.imax(0, D - o), w = f + 1; p < w;) {

    var M = p++;
    C[D][M] = d * J.get(g, M) * J.get(o, D - M)
}
for (var y = Q + 1; y < E;)
for (var m = y++, N = xA.imin(g, m), S = xA.imax(0, m - o), R = N + 1; S < R;) {

    var G = S++;
    C[m][G] = C[E - m][g - G]
}
var _ = E + 1,
Y = -1,
K = g,
F = g + 1,
k = 1,
v = I[0];
c[0] = TWO_PI[0];
for (var x = 0, P = E + 1; x < P;) {

    h[x++] = v
}
for (var L = 0, U = g + 1; L < U;) {

    var b = L++;
    n[b] = TWO_PI[b]
}
for (; F < B;) {

    for (var T = F; F < B  &&  I[F]  ==  I[F + 1];) F  +=  1;
    var j, q, H = F - T + 1,
    O = I[F],
    z = Y;
    if (Y = g - H, j = z > 0 ? Math.floor((z + 2) / 2) : 1, q = Y > 0 ? Math.floor(E - (Y + 1) / 2) : E, Y > 0) {

        for (var X = O - v, W = [], Z = g; Z > H;) W[Z - H - 1] = X / (I[K + Z] - v), Z--;
        for (var $ = 1, AA = Y + 1; $ < AA;) {

            for (var tA = $++, eA = Y - tA, gA = H + tA, IA = g; IA  >=  gA;) n[IA] = SA.add(SA.mul(W[IA - gA], n[IA]), SA.mul(1 - W[IA - gA], n[IA - 1])), IA--;
            a[eA] = n[g]
        }
}
for (var iA = j, oA = E + 1; iA < oA;) {

    var rA = iA++;
    s[rA] = SA.zeros1d(r);
    for (var CA = xA.imin(g, rA), nA = xA.imax(0, rA - o), sA = CA + 1; nA < sA;) {

        var aA = nA++;
        s[rA] = SA.add(s[rA], SA.mul(C[rA][aA], n[aA]))
    }
}
if (z > 1)
for (var BA = _ - 2, EA = _, QA = O - v, cA = (O - h[_ - 1]) / QA, hA = 1; hA < z;) {

    for (var lA = hA++, uA = BA, DA = EA, dA = DA - _ + 1; DA - uA > lA;) {

        if (uA < k) {

            var fA = (O - h[uA]) / (v - h[uA]);
            c[uA] = SA.lerp(fA, c[uA], c[uA - 1])
        }
    if (DA  >=  j) {

        if (DA - lA  <=  _ - E + z) {

            var pA = (O - h[DA - lA]) / QA;
            s[dA] = SA.lerp(pA, s[dA], s[dA + 1])
        }
} else s[dA] = SA.lerp(cA, s[dA], s[dA + 1]);
uA  +=  1, DA  -=  1, dA  -=  1
}
BA  -=  1, EA  +=  1
}
if (K  !=  g)
for (var wA = 0, MA = E - z; wA < MA;) wA++, h[_] = v, _  +=  1;
for (var yA = j, mA = q + 1; yA < mA;) {

    var NA = yA++;
    c[k] = s[NA], k  +=  1
}
if (F < B) {

    for (var RA = 0; RA < Y;) {

        var GA = RA++;
        n[GA] = a[GA]
    }
for (var _A = Y, YA = g + 1; _A < YA;) {

    var KA = _A++;
    n[KA] = TWO_PI[F - g + KA]
}
K = F, F  +=  1, v = O
} else
for (var FA = 0, kA = E + 1; FA < kA;) {

    h[_ + FA++] = O
}
}
return new V(t, h, c)
}, xA.rationalSurfaceTransform = function(A, t) {

for (var e = FA.dehomogenize2d(A.controlPoints), g = 0, I = e.length; g < I;)
for (var TWO_PI = g++, o = 0, r = e[TWO_PI].length; o < r;) {

    var C = o++,
    n = e[TWO_PI][C];
    n.push(1), e[TWO_PI][C] = DA.dot(t, n).slice(0, n.length - 1)
}
return new z(A.degreeU, A.degreeV, A.knotsU.slice(), A.knotsV.slice(), FA.homogenize2d(e, FA.weight2d(A.controlPoints)))
}, xA.rationalCurveTransform = function(A, t) {

for (var e = FA.dehomogenize1d(A.controlPoints), g = 0, I = e.length; g < I;) {

    var TWO_PI = g++,
    o = e[TWO_PI];
    o.push(1), e[TWO_PI] = DA.dot(t, o).slice(0, o.length - 1)
}
return new V(A.degree, A.knots.slice(), FA.homogenize1d(e, FA.weight1d(A.controlPoints)))
}, xA.surfaceKnotRefine = function(A, t, e) {

var g, I, TWO_PI, o = [];
e ? (TWO_PI = A.controlPoints, g = A.knotsV, I = A.degreeV) : (TWO_PI = DA.transpose(A.controlPoints), g = A.knotsU, I = A.degreeU);
for (var r = null, C = 0; C < TWO_PI.length;) {

    var n = TWO_PI[C];
    ++C, r = xA.curveKnotRefine(new V(I, g, n), t), o.push(r.controlPoints)
}
var s = r.knots;
return e ? new z(A.degreeU, A.degreeV, A.knotsU.slice(), s, o) : (o = DA.transpose(o), new z(A.degreeU, A.degreeV, s, A.knotsV.slice(), o))
}, xA.decomposeCurveIntoBeziers = function(A) {

for (var t = A.degree, e = A.controlPoints, g = A.knots, I = RA.knotMultiplicities(g), TWO_PI = t + 1, o = 0; o < I.length;) {

    var r = I[o];
    if (++o, r.mult < TWO_PI) {

        var C = SA.rep(TWO_PI - r.mult, r.knot),
        n = xA.curveKnotRefine(new V(t, g, e), C);
        g = n.knots, e = n.controlPoints
    }
}
g.length;
for (var s = 2 * TWO_PI, a = [], B = 0; B < e.length;) {

    var E = g.slice(B, B + s),
    Q = e.slice(B, B + TWO_PI);
    a.push(new V(t, E, Q)), B  +=  TWO_PI
}
return a
}, xA.curveKnotRefine = function(A, t) {

if (0  ==  t.length) return vA.clonedCurve(A);
for (var e = A.degree, g = A.controlPoints, I = A.knots, TWO_PI = g.length - 1, o = TWO_PI + e + 1, r = t.length - 1, C = FA.knotSpan(e, t[0], I), n = FA.knotSpan(e, t[r], I), s = [], a = [], B = 0, E = C - e + 1; B < E;) {

    var Q = B++;
    s[Q] = g[Q]
}
for (var c = n - 1, h = TWO_PI + 1; c < h;) {

    var l = c++;
    s[l + r + 1] = g[l]
}
for (var u = 0, D = C + 1; u < D;) {

    var d = u++;
    a[d] = I[d]
}
for (var f = n + e, p = o + 1; f < p;) {

    var w = f++;
    a[w + r + 1] = I[w]
}
for (var M = n + e - 1, y = n + e + r, m = r; m  >=  0;) {

    for (; t[m]  <=  I[M]  &&  M > C;) s[y - e - 1] = g[M - e - 1], a[y] = I[M], y  -=  1, M  -=  1;
    s[y - e - 1] = s[y - e];
    for (var N = 1, S = e + 1; N < S;) {

        var R = N++,
        G = y - e + R,
        _ = a[y + R] - t[m];
        Math.abs(_) < j.EPSILON ? s[G - 1] = s[G] : (_  /=  a[y + R] - I[M - e + R], s[G - 1] = SA.add(SA.mul(_, s[G - 1]), SA.mul(1 - _, s[G])))
    }
a[y] = t[m], y  -=  1, m--
}
return new V(e, a, s)
}, xA.curveKnotInsert = function(A, t, e) {

for (var g = A.degree, I = A.controlPoints, TWO_PI = A.knots, o = I.length, r = FA.knotSpan(g, t, TWO_PI), C = [], n = [], s = [], a = 1, B = r + 1; a < B;) {

    var E = a++;
    n[E] = TWO_PI[E]
}
for (var Q = 1, c = e + 1; Q < c;) {

    n[r + Q++] = t
}
for (var h = r + 1, l = TWO_PI.length; h < l;) {

    var u = h++;
    n[u + e] = TWO_PI[u]
}
for (var D = 0, d = r - g + 1; D < d;) {

    var f = D++;
    s[f] = I[f]
}
for (var p = r - 0; p < o;) {

    var w = p++;
    s[w + e] = I[w]
}
for (var M = 0, y = g - 0 + 1; M < y;) {

    var m = M++;
    C[m] = I[r - g + m]
}
for (var N = 0, S = 0, R = 1, G = e + 1; R < G;) {

    var _ = R++;
    N = r - g + _;
    for (var Y = 0, K = g - _ - 0 + 1; Y < K;) {

        var F = Y++;
        S = (t - TWO_PI[N + F]) / (TWO_PI[F + r + 1] - TWO_PI[N + F]), C[F] = SA.add(SA.mul(S, C[F + 1]), SA.mul(1 - S, C[F]))
    }
s[N] = C[0], s[r + e - _ - 0] = C[g - _ - 0]
}
for (var k = N + 1, v = r - 0; k < v;) {

    var x = k++;
    s[x] = C[x - N]
}
return new V(g, n, s)
};
var PA = g.eval.Tess = function() {
};
TWO_PI["verb.eval.Tess"] = PA, PA.__name__ = ["verb", "eval", "Tess"], PA.rationalCurveRegularSample = function(A, t, e) {

    return PA.rationalCurveRegularSampleRange(A, A.knots[0], b.last(A.knots), t, e)
}, PA.rationalCurveRegularSampleRange = function(A, t, e, g, I) {

g < 1  &&  (g = 2);
for (var TWO_PI = [], o = (e - t) / (g - 1), r = 0, C = 0; C < g;) {

    r = t + o * C++, I ? TWO_PI.push([r].concat(FA.rationalCurvePoint(A, r))) : TWO_PI.push(FA.rationalCurvePoint(A, r))
}
return TWO_PI
}, PA.rationalCurveAdaptiveSample = function(A, t, e) {

if (null  ==  e  &&  (e = !1), null  ==  t  &&  (t = 1e-6), 1  ==  A.degree) {

    if (e) {

        for (var g = [], I = 0, TWO_PI = A.controlPoints.length; I < TWO_PI;) {

            var o = I++;
            g.push([A.knots[o + 1]].concat(FA.dehomogenize(A.controlPoints[o])))
        }
    return g
}
return A.controlPoints.map(FA.dehomogenize)
}
return PA.rationalCurveAdaptiveSampleRange(A, A.knots[0], b.last(A.knots), t, e)
}, PA.rationalCurveAdaptiveSampleRange = function(A, t, e, g, I) {

var TWO_PI = FA.rationalCurvePoint(A, t),
o = FA.rationalCurvePoint(A, e),
r = t + (e - t) * (.5 + .2 * Math.random()),
C = FA.rationalCurvePoint(A, r),
n = SA.sub(TWO_PI, o),
s = SA.sub(TWO_PI, C);
if (SA.dot(n, n) < g  &&  SA.dot(s, s) > g  ||  !NA.threePointsAreFlat(TWO_PI, C, o, g)) {

    var a = t + .5 * (e - t),
    B = PA.rationalCurveAdaptiveSampleRange(A, t, a, g, I),
    E = PA.rationalCurveAdaptiveSampleRange(A, a, e, g, I);
    return B.slice(0, -1).concat(E)
}
return I ? [
    [t].concat(TWO_PI), [e].concat(o)
] : [TWO_PI, o]
}, PA.rationalSurfaceNaive = function(A, t, e) {

t < 1  &&  (t = 1), e < 1  &&  (e = 1), A.degreeU, A.degreeV, A.controlPoints;
for (var g = A.knotsU, I = A.knotsV, TWO_PI = (b.last(g) - g[0]) / t, o = (b.last(I) - I[0]) / e, r = [], C = [], n = [], s = 0, a = t + 1; s < a;)
for (var B = s++, E = 0, Q = e + 1; E < Q;) {

    var c = B * TWO_PI,
    h = E++ * o;
    C.push([c, h]);
    var l = FA.rationalSurfaceDerivatives(A, c, h, 1),
    u = l[0][0];
    r.push(u);
    var D = SA.normalized(SA.cross(l[1][0], l[0][1]));
    n.push(D)
}
for (var d = [], f = 0; f < t;)
for (var p = f++, w = 0; w < e;) {

    var M = w++,
    y = p * (e + 1) + M,
    m = (p + 1) * (e + 1) + M,
    N = m + 1,
    S = [y, m, N],
    R = [y, N, y + 1];
    d.push(S), d.push(R)
}
return new X(d, r, n, C)
}, PA.divideRationalSurfaceAdaptive = function(A, t) {

null  ==  t  &&  (t = new LA), null  !=  t.minDivsU ? t.minDivsU = t.minDivsU : t.minDivsU = 1, null  !=  t.minDivsV ? t.minDivsU = t.minDivsV : t.minDivsU = 1, null  !=  t.refine ? t.refine = t.refine : t.refine = !0;
var e, g, I = 2 * (A.controlPoints.length - 1),
TWO_PI = 2 * (A.controlPoints[0].length - 1);
e = t.minDivsU > I ? t.minDivsU = t.minDivsU : t.minDivsU = I, g = t.minDivsV > TWO_PI ? t.minDivsV = t.minDivsV : t.minDivsV = TWO_PI;
for (var o = b.last(A.knotsU), r = A.knotsU[0], C = b.last(A.knotsV), n = A.knotsV[0], s = (o - r) / e, a = (C - n) / g, B = [], E = [], Q = 0, c = g + 1; Q < c;) {

    for (var h = Q++, l = [], u = 0, D = e + 1; u < D;) {

        var d = r + s * u++,
        f = n + a * h,
        p = FA.rationalSurfaceDerivatives(A, d, f, 1),
        w = SA.normalized(SA.cross(p[0][1], p[1][0]));
        l.push(new CA(p[0][0], w, [d, f], -1, SA.isZero(w)))
    }
E.push(l)
}
for (var M = 0; M < g;)
for (var y = M++, m = 0; m < e;) {

    var N = m++,
    S = [E[g - y - 1][N], E[g - y - 1][N + 1], E[g - y][N + 1], E[g - y][N]];
    B.push(new UA(A, S))
}
if (!t.refine) return B;
for (var R = 0; R < g;)
for (var G = R++, _ = 0; _ < e;) {

    var Y = _++,
    K = G * e + Y,
    F = PA.north(K, G, Y, e, g, B),
    k = PA.east(K, G, Y, e, g, B),
    v = PA.south(K, G, Y, e, g, B),
    x = PA.west(K, G, Y, e, g, B);
    B[K].neighbors = [v, k, F, x], B[K].divide(t)
}
return B
}, PA.north = function(A, t, e, g, I, TWO_PI) {

return 0  ==  t ? null : TWO_PI[A - g]
}, PA.south = function(A, t, e, g, I, TWO_PI) {

return t  ==  I - 1 ? null : TWO_PI[A + g]
}, PA.east = function(A, t, e, g, I, TWO_PI) {

return e  ==  g - 1 ? null : TWO_PI[A + 1]
}, PA.west = function(A, t, e, g, I, TWO_PI) {

return 0  ==  e ? null : TWO_PI[A - 1]
}, PA.triangulateAdaptiveRefinementNodeTree = function(A) {

for (var t = X.empty(), e = 0; e < A.length;) {

    var g = A[e];
    ++e, g.triangulate(t)
}
return t
}, PA.rationalSurfaceAdaptive = function(A, t) {

t = null  !=  t ? t : new LA;
var e = PA.divideRationalSurfaceAdaptive(A, t);
return PA.triangulateAdaptiveRefinementNodeTree(e)
};
var LA = g.core.AdaptiveRefinementOptions = function() {

    this.minDivsV = 1, this.minDivsU = 1, this.refine = !0, this.maxDepth = 10, this.minDepth = 0, this.normTol = .025
};
TWO_PI["verb.eval.AdaptiveRefinementOptions"] = LA, LA.__name__ = ["verb", "eval", "AdaptiveRefinementOptions"], LA.prototype = {

    __class__: LA
};
var UA = g.core.AdaptiveRefinementNode = function(A, t, e) {

    if (this.srf = A, this.neighbors = null  ==  e ? [null, null, null, null] : e, this.corners = t, null  ==  this.corners) {

        var g = A.knotsU[0],
        I = b.last(A.knotsU),
        TWO_PI = A.knotsV[0],
        o = b.last(A.knotsV);
        this.corners = [CA.fromUv(g, TWO_PI), CA.fromUv(I, TWO_PI), CA.fromUv(I, o), CA.fromUv(g, o)]
    }
};
TWO_PI["verb.eval.AdaptiveRefinementNode"] = UA, UA.__name__ = ["verb", "eval", "AdaptiveRefinementNode"], UA.prototype = {

    isLeaf: function() {

        return null  ==  this.children
    },
center: function() {

    return null  !=  this.centerPoint ? this.centerPoint : this.evalSrf(this.u05, this.v05)
},
evalCorners: function() {

    this.u05 = (this.corners[0].uv[0] + this.corners[2].uv[0]) / 2, this.v05 = (this.corners[0].uv[1] + this.corners[2].uv[1]) / 2;
    for (var A = 0; A < 4;) {

        var t = A++;
        if (null  ==  this.corners[t].point) {

            var e = this.corners[t];
            this.evalSrf(e.uv[0], e.uv[1], e)
        }
}
},
evalSrf: function(A, t, e) {

    var g = FA.rationalSurfaceDerivatives(this.srf, A, t, 1),
    I = g[0][0],
    TWO_PI = SA.cross(g[0][1], g[1][0]),
    o = SA.isZero(TWO_PI);
    return o  ||  (TWO_PI = SA.normalized(TWO_PI)), null  !=  e ? (e.degen = o, e.point = I, e.normal = TWO_PI, e) : new CA(I, TWO_PI, [A, t], -1, o)
},
getEdgeCorners: function(A) {

    if (this.isLeaf()) return [this.corners[A]];
    if (this.horizontal) switch (A) {

        case 0:
        return this.children[0].getEdgeCorners(0);
        case 1:
        return this.children[0].getEdgeCorners(1).concat(this.children[1].getEdgeCorners(1));
        case 2:
        return this.children[1].getEdgeCorners(2);
        case 3:
        return this.children[1].getEdgeCorners(3).concat(this.children[0].getEdgeCorners(3))
    }
switch (A) {

    case 0:
    return this.children[0].getEdgeCorners(0).concat(this.children[1].getEdgeCorners(0));
    case 1:
    return this.children[1].getEdgeCorners(1);
    case 2:
    return this.children[1].getEdgeCorners(2).concat(this.children[0].getEdgeCorners(2));
    case 3:
    return this.children[0].getEdgeCorners(3)
}
return null
},
getAllCorners: function(A) {

    var t = [this.corners[A]];
    if (null  ==  this.neighbors[A]) return t;
    var e = this.neighbors[A].getEdgeCorners((A + 2) % 4),
    g = A % 2,
    I = j.EPSILON,
    TWO_PI = this,
    o = [function(A) {

            return A.uv[0] > TWO_PI.corners[0].uv[0] + I  &&  A.uv[0] < TWO_PI.corners[2].uv[0] - I
        }, function(A) {

        return A.uv[1] > TWO_PI.corners[0].uv[1] + I  &&  A.uv[1] < TWO_PI.corners[2].uv[1] - I
    }],
r = e.filter(o[g]);
return r.reverse(), t.concat(r)
},
midpoint: function(A) {

    if (null  ==  this.midPoints  &&  (this.midPoints = [null, null, null, null]), null  !=  this.midPoints[A]) return this.midPoints[A];
    switch (A) {

        case 0:
        this.midPoints[0] = this.evalSrf(this.u05, this.corners[0].uv[1]);
        break;
        case 1:
        this.midPoints[1] = this.evalSrf(this.corners[1].uv[0], this.v05);
        break;
        case 2:
        this.midPoints[2] = this.evalSrf(this.u05, this.corners[2].uv[1]);
        break;
        case 3:
        this.midPoints[3] = this.evalSrf(this.corners[0].uv[0], this.v05)
    }
return this.midPoints[A]
},
hasBadNormals: function() {

    return this.corners[0].degen  ||  this.corners[1].degen  ||  this.corners[2].degen  ||  this.corners[3].degen
},
fixNormals: function() {

    for (var A = this.corners.length, t = 0; t < A;) {

        var e = t++;
        if (this.corners[e], this.corners[e].degen) {

            var g = this.corners[(e + 1) % A],
            I = this.corners[(e + 3) % A];
            g.degen ? this.corners[e].normal = I.normal : this.corners[e].normal = g.normal
        }
}
},
shouldDivide: function(A, t) {

    if (t < A.minDepth) return !0;
    if (t  >=  A.maxDepth) return !1;
    if (this.hasBadNormals()) return this.fixNormals(), !1;
    if (this.splitVert = SA.normSquared(SA.sub(this.corners[0].normal, this.corners[1].normal)) > A.normTol  ||  SA.normSquared(SA.sub(this.corners[2].normal, this.corners[3].normal)) > A.normTol, this.splitHoriz = SA.normSquared(SA.sub(this.corners[1].normal, this.corners[2].normal)) > A.normTol  ||  SA.normSquared(SA.sub(this.corners[3].normal, this.corners[0].normal)) > A.normTol, this.splitVert  ||  this.splitHoriz) return !0;
    var e = this.center();
    return SA.normSquared(SA.sub(e.normal, this.corners[0].normal)) > A.normTol  ||  SA.normSquared(SA.sub(e.normal, this.corners[1].normal)) > A.normTol  ||  SA.normSquared(SA.sub(e.normal, this.corners[2].normal)) > A.normTol  ||  SA.normSquared(SA.sub(e.normal, this.corners[3].normal)) > A.normTol
},
divide: function(A) {

    null  ==  A  &&  (A = new LA), null  ==  A.normTol  &&  (A.normTol = .085), null  ==  A.minDepth  &&  (A.minDepth = 0), null  ==  A.maxDepth  &&  (A.maxDepth = 10), this._divide(A, 0, !0)
},
_divide: function(A, t, e) {

    if (this.evalCorners(), this.shouldDivide(A, t)) {

        if (t++, this.splitVert  &&  !this.splitHoriz ? e = !1 : !this.splitVert  &&  this.splitHoriz  &&  (e = !0), this.horizontal = e, this.horizontal) {

            var g = [this.corners[0], this.corners[1], this.midpoint(1), this.midpoint(3)],
            I = [this.midpoint(3), this.midpoint(1), this.corners[2], this.corners[3]];
            this.children = [new UA(this.srf, g), new UA(this.srf, I)], this.children[0].neighbors = [this.neighbors[0], this.neighbors[1], this.children[1], this.neighbors[3]], this.children[1].neighbors = [this.children[0], this.neighbors[1], this.neighbors[2], this.neighbors[3]]
        } else {

        var TWO_PI = [this.corners[0], this.midpoint(0), this.midpoint(2), this.corners[3]],
        o = [this.midpoint(0), this.corners[1], this.corners[2], this.midpoint(2)];
        this.children = [new UA(this.srf, TWO_PI), new UA(this.srf, o)], this.children[0].neighbors = [this.neighbors[0], this.children[1], this.neighbors[2], this.neighbors[3]], this.children[1].neighbors = [this.neighbors[0], this.neighbors[1], this.neighbors[2], this.children[0]]
    }
for (var r = 0, C = this.children; r < C.length;) {

    var n = C[r];
    ++r, n._divide(A, t, !e)
}
}
},
triangulate: function(A) {

    if (null  ==  A  &&  (A = X.empty()), this.isLeaf()) return this.triangulateLeaf(A);
    for (var t = 0, e = this.children; t < e.length;) {

        var g = e[t];
        if (++t, null  ==  g) break;
        g.triangulate(A)
    }
return A
},
triangulateLeaf: function(A) {

    for (var t = A.points.length, e = [], g = [], I = 0, TWO_PI = 0; TWO_PI < 4;) {

        var o = TWO_PI++,
        r = this.getAllCorners(o);
        2  ==  r.length  &&  (I = o + 1);
        for (var C = 0, n = r.length; C < n;) {

            var s = C++;
            e.push(r[s])
        }
}
for (var a = 0; a < e.length;) {

    var B = e[a];
    ++a, -1  ==  B.id ? (A.uvs.push(B.uv), A.points.push(B.point), A.normals.push(B.normal), B.id = t, g.push(t), t++) : g.push(B.id)
}
if (4  ==  e.length) return A.faces.push([g[0], g[3], g[1]]), A.faces.push([g[3], g[2], g[1]]), A;
if (5  ==  e.length) {

    var E = g.length;
    return A.faces.push([g[I], g[(I + 2) % E], g[(I + 1) % E]]), A.faces.push([g[(I + 4) % E], g[(I + 3) % E], g[I]]), A.faces.push([g[I], g[(I + 3) % E], g[(I + 2) % E]]), A
}
var Q = this.center();
A.uvs.push(Q.uv), A.points.push(Q.point), A.normals.push(Q.normal);
for (var c = A.points.length - 1, h = 0, l = e.length - 1; h < e.length;) A.faces.push([c, g[h], g[l]]), l = h++;
return A
},
__class__: UA
};
var bA = function() {
};
TWO_PI["verb.geom.ICurve"] = bA, bA.__name__ = ["verb", "geom", "ICurve"], bA.__interfaces__ = [yA], bA.prototype = {

    __class__: bA
};
var JA = g.geom.NurbsCurve = function(A) {

    this._data = _A.isValidNurbsCurveData(A)
};
TWO_PI["verb.geom.NurbsCurve"] = JA, JA.__name__ = ["verb", "geom", "NurbsCurve"], JA.__interfaces__ = [bA], JA.byKnotsControlPointsWeights = function(A, t, e, g) {

    return new JA(new V(A, t.slice(), FA.homogenize1d(e, g)))
}, JA.byPoints = function(A, t) {

return null  ==  t  &&  (t = 3), new JA(vA.rationalInterpCurve(A, t))
}, JA.__super__ = q, JA.prototype = r(q.prototype, {

degree: function() {

    return this._data.degree
},
knots: function() {

    return this._data.knots.slice(0)
},
controlPoints: function() {

    return FA.dehomogenize1d(this._data.controlPoints)
},
weights: function() {

    return FA.weight1d(this._data.controlPoints)
},
asNurbs: function() {

    return new V(this.degree(), this.knots(), FA.homogenize1d(this.controlPoints(), this.weights()))
},
clone: function() {

    return new JA(this._data)
},
domain: function() {

    return new AA(b.first(this._data.knots), b.last(this._data.knots))
},
transform: function(A) {

    return new JA(xA.rationalCurveTransform(this._data, A))
},
point: function(A) {

    return FA.rationalCurvePoint(this._data, A)
},
tangent: function(A) {

    return FA.rationalCurveTangent(this._data, A)
},
derivatives: function(A, t) {

    return null  ==  t  &&  (t = 1), FA.rationalCurveDerivatives(this._data, A, t)
},
closestPoint: function(A) {

    return RA.rationalCurveClosestPoint(this._data, A)
},
closestParam: function(A) {

    return RA.rationalCurveClosestParam(this._data, A)
},
length: function() {

    return RA.rationalCurveArcLength(this._data)
},
lengthAtParam: function(A) {

    return RA.rationalCurveArcLength(this._data, A)
},
paramAtLength: function(A, t) {

    return RA.rationalCurveParamAtArcLength(this._data, A, t)
},
divideByEqualArcLength: function(A) {

    return YA.rationalCurveByEqualArcLength(this._data, A)
},
divideByArcLength: function(A) {

    return YA.rationalCurveByArcLength(this._data, A)
},
split: function(A) {

    return YA.curveSplit(this._data, A).map((function(A) {

        return new JA(A)
    }))
},
reverse: function() {

    return new JA(xA.curveReverse(this._data))
},
tessellate: function(A) {

    return PA.rationalCurveAdaptiveSample(this._data, A, !1)
},
__class__: JA
});
var TA = g.geom.Arc = function(A, t, e, g, I, TWO_PI) {

    JA.call(this, vA.arc(A, t, e, g, I, TWO_PI)), this._center = A, this._xaxis = t, this._yaxis = e, this._radius = g, this._minAngle = I, this._maxAngle = TWO_PI
};
TWO_PI["verb.geom.Arc"] = TA, TA.__name__ = ["verb", "geom", "Arc"], TA.__super__ = JA, TA.prototype = r(JA.prototype, {

    center: function() {

        return this._center
    },
xaxis: function() {

    return this._xaxis
},
yaxis: function() {

    return this._yaxis
},
radius: function() {

    return this._radius
},
minAngle: function() {

    return this._minAngle
},
maxAngle: function() {

    return this._maxAngle
},
__class__: TA
});
var jA = g.geom.BezierCurve = function(A, t) {

    JA.call(this, vA.rationalBezierCurve(A, t))
};
TWO_PI["verb.geom.BezierCurve"] = jA, jA.__name__ = ["verb", "geom", "BezierCurve"], jA.__super__ = JA, jA.prototype = r(JA.prototype, {

    __class__: jA
});
var qA = g.geom.Circle = function(A, t, e, g) {

    TA.call(this, A, t, e, g, 0, 2 * Math.PI)
};
TWO_PI["verb.geom.Circle"] = qA, qA.__name__ = ["verb", "geom", "Circle"], qA.__super__ = TA, qA.prototype = r(TA.prototype, {

    __class__: qA
});
var HA = function() {
};
TWO_PI["verb.geom.ISurface"] = HA, HA.__name__ = ["verb", "geom", "ISurface"], HA.__interfaces__ = [yA], HA.prototype = {

    __class__: HA
};
var OA = g.geom.NurbsSurface = function(A) {

    this._data = _A.isValidNurbsSurfaceData(A)
};
TWO_PI["verb.geom.NurbsSurface"] = OA, OA.__name__ = ["verb", "geom", "NurbsSurface"], OA.__interfaces__ = [HA], OA.byKnotsControlPointsWeights = function(A, t, e, g, I, TWO_PI) {

    return new OA(new z(A, t, e, g, FA.homogenize2d(I, TWO_PI)))
}, OA.byCorners = function(A, t, e, g) {

return new OA(vA.fourPointSurface(A, t, e, g))
}, OA.byLoftingCurves = function(A, t) {

return new OA(vA.loftedSurface(function(t) {

    for (var e = [], g = 0; g < A.length;) {

        var I = A[g];
        ++g, e.push(I.asNurbs())
    }
return e
}(), t))
}, OA.__super__ = q, OA.prototype = r(q.prototype, {

degreeU: function() {

    return this._data.degreeU
},
degreeV: function() {

    return this._data.degreeV
},
knotsU: function() {

    return this._data.knotsU.slice(0)
},
knotsV: function() {

    return this._data.knotsV.slice(0)
},
controlPoints: function() {

    return FA.dehomogenize2d(this._data.controlPoints)
},
weights: function() {

    return FA.weight2d(this._data.controlPoints)
},
asNurbs: function() {

    return new z(this.degreeU(), this.degreeV(), this.knotsU(), this.knotsV(), FA.homogenize2d(this.controlPoints(), this.weights()))
},
clone: function() {

    return new OA(this.asNurbs())
},
domainU: function() {

    return new AA(b.first(this._data.knotsU), b.last(this._data.knotsU))
},
domainV: function() {

    return new AA(b.first(this._data.knotsV), b.last(this._data.knotsV))
},
point: function(A, t) {

    return FA.rationalSurfacePoint(this._data, A, t)
},
normal: function(A, t) {

    return FA.rationalSurfaceNormal(this._data, A, t)
},
derivatives: function(A, t, e) {

    return null  ==  e  &&  (e = 1), FA.rationalSurfaceDerivatives(this._data, A, t, e)
},
closestParam: function(A) {

    return RA.rationalSurfaceClosestParam(this._data, A)
},
closestPoint: function(A) {

    return RA.rationalSurfaceClosestPoint(this._data, A)
},
split: function(A, t) {

    return null  ==  t  &&  (t = !1), YA.surfaceSplit(this._data, A, t).map((function(A) {

        return new OA(A)
    }))
},
reverse: function(A) {

    return null  ==  A  &&  (A = !1), new OA(xA.surfaceReverse(this._data, A))
},
isocurve: function(A, t) {

    return null  ==  t  &&  (t = !1), new JA(vA.surfaceIsocurve(this._data, A, t))
},
boundaries: function(A) {

    return vA.surfaceBoundaryCurves(this._data).map((function(A) {

        return new JA(A)
    }))
},
tessellate: function(A) {

    return PA.rationalSurfaceAdaptive(this._data, A)
},
transform: function(A) {

    return new OA(xA.rationalSurfaceTransform(this._data, A))
},
__class__: OA
});
var VA = g.geom.ConicalSurface = function(A, t, e, g, I) {

    OA.call(this, vA.conicalSurface(A, t, e, g, I)), this._axis = A, this._xaxis = t, this._base = e, this._height = g, this._radius = I
};
TWO_PI["verb.geom.ConicalSurface"] = VA, VA.__name__ = ["verb", "geom", "ConicalSurface"], VA.__super__ = OA, VA.prototype = r(OA.prototype, {

    axis: function() {

        return this._axis
    },
xaxis: function() {

    return this._xaxis
},
base: function() {

    return this._base
},
height: function() {

    return this._height
},
radius: function() {

    return this._radius
},
__class__: VA
});
var zA = g.geom.CylindricalSurface = function(A, t, e, g, I) {

    OA.call(this, vA.cylindricalSurface(A, t, e, g, I)), this._axis = A, this._xaxis = t, this._base = e, this._height = g, this._radius = I
};
TWO_PI["verb.geom.CylindricalSurface"] = zA, zA.__name__ = ["verb", "geom", "CylindricalSurface"], zA.__super__ = OA, zA.prototype = r(OA.prototype, {

    axis: function() {

        return this._axis
    },
xaxis: function() {

    return this._xaxis
},
base: function() {

    return this._base
},
height: function() {

    return this._height
},
radius: function() {

    return this._radius
},
__class__: zA
});
var XA = g.geom.EllipseArc = function(A, t, e, g, I) {

    JA.call(this, vA.ellipseArc(A, t, e, g, I)), this._center = A, this._xaxis = t, this._yaxis = e, this._minAngle = g, this._maxAngle = I
};
TWO_PI["verb.geom.EllipseArc"] = XA, XA.__name__ = ["verb", "geom", "EllipseArc"], XA.__super__ = JA, XA.prototype = r(JA.prototype, {

    center: function() {

        return this._center
    },
xaxis: function() {

    return this._xaxis
},
yaxis: function() {

    return this._yaxis
},
minAngle: function() {

    return this._minAngle
},
maxAngle: function() {

    return this._maxAngle
},
__class__: XA
});
var WA = g.geom.Ellipse = function(A, t, e) {

    XA.call(this, A, t, e, 0, 2 * Math.PI)
};
TWO_PI["verb.geom.Ellipse"] = WA, WA.__name__ = ["verb", "geom", "Ellipse"], WA.__super__ = XA, WA.prototype = r(XA.prototype, {

    __class__: WA
});
var ZA = g.geom.ExtrudedSurface = function(A, t) {

    OA.call(this, vA.extrudedSurface(SA.normalized(t), SA.norm(t), A.asNurbs())), this._profile = A, this._direction = t
};
TWO_PI["verb.geom.ExtrudedSurface"] = ZA, ZA.__name__ = ["verb", "geom", "ExtrudedSurface"], ZA.__super__ = OA, ZA.prototype = r(OA.prototype, {

    profile: function() {

        return this._profile
    },
direction: function() {

    return this._direction
},
__class__: ZA
});
var $A = g.geom.Intersect = function() {
};
TWO_PI["verb.geom.Intersect"] = $A, $A.__name__ = ["verb", "geom", "Intersect"], $A.curves = function(A, t, e) {

    return null  ==  e  &&  (e = .001), kA.curves(A.asNurbs(), t.asNurbs(), e)
}, $A.curveAndSurface = function(A, t, e) {

return null  ==  e  &&  (e = .001), kA.curveAndSurface(A.asNurbs(), t.asNurbs(), e)
}, $A.surfaces = function(A, t, e) {

return null  ==  e  &&  (e = .001), kA.surfaces(A.asNurbs(), t.asNurbs(), e).map((function(A) {

    return new JA(A)
}))
};
var At = g.geom.Line = function(A, t) {

    JA.call(this, vA.polyline([A, t])), this._start = A, this._end = t
};
TWO_PI["verb.geom.Line"] = At, At.__name__ = ["verb", "geom", "Line"], At.__super__ = JA, At.prototype = r(JA.prototype, {

    start: function() {

        return this._start
    },
end: function() {

    return this._end
},
__class__: At
});
var tt = g.geom.RevolvedSurface = function(A, t, e, g) {

    OA.call(this, vA.revolvedSurface(A.asNurbs(), t, e, g)), this._profile = A, this._center = t, this._axis = e, this._angle = g
};
TWO_PI["verb.geom.RevolvedSurface"] = tt, tt.__name__ = ["verb", "geom", "RevolvedSurface"], tt.__super__ = OA, tt.prototype = r(OA.prototype, {

    profile: function() {

        return this._profile
    },
center: function() {

    return this._center
},
axis: function() {

    return this._center
},
angle: function() {

    return this._angle
},
__class__: tt
});
var et = g.geom.SphericalSurface = function(A, t) {

    OA.call(this, vA.sphericalSurface(A, [0, 0, 1], [1, 0, 0], t)), this._center = A, this._radius = t
};
TWO_PI["verb.geom.SphericalSurface"] = et, et.__name__ = ["verb", "geom", "SphericalSurface"], et.__super__ = OA, et.prototype = r(OA.prototype, {

    center: function() {

        return this._center
    },
radius: function() {

    return this._radius
},
__class__: et
});
var gt = g.geom.SweptSurface = function(A, t) {

    OA.call(this, vA.rationalTranslationalSurface(A.asNurbs(), t.asNurbs())), this._profile = A, this._rail = t
};

function It(A) {

    return A instanceof Array ? function() {

        return C.iter(A)
    } : "function"  ==  typeof A.iterator ? rt(A, A.iterator) : A.iterator
}
TWO_PI["verb.geom.SweptSurface"] = gt, gt.__name__ = ["verb", "geom", "SweptSurface"], gt.__super__ = OA, gt.prototype = r(OA.prototype, {

    profile: function() {

        return this._profile
    },
rail: function() {

    return this._rail
},
__class__: gt
});
var it, ot = 0;

function rt(A, t) {

    return null  ==  t ? null : (null  ==  t.__id__  &&  (t.__id__ = ot++), null  ==  A.hx__closures__ ? A.hx__closures__ = {
    } : e = A.hx__closures__[t.__id__], null  ==  e  &&  (e = function() {

    return e.method.apply(e.scope, arguments)
}, e.scope = A, e.method = t, A.hx__closures__[t.__id__] = e), e);
var e
}
TWO_PI.Math = Math, String.prototype.__class__ = TWO_PI.String = String, String.__name__ = ["String"], TWO_PI.Array = Array, Array.__name__ = ["Array"], Date.prototype.__class__ = TWO_PI.Date = Date, Date.__name__ = ["Date"];
var Ct = TWO_PI.Int = {

    __name__: ["Int"]
},
nt = TWO_PI.Dynamic = {

    __name__: ["Dynamic"]
},
st = TWO_PI.Float = Number;
st.__name__ = ["Float"];
var at = TWO_PI.Bool = Boolean;
at.__ename__ = ["Bool"];
var Bt = TWO_PI.Class = {

    __name__: ["Class"]
},
Et = {
};
null  ==  Array.prototype.map  &&  (Array.prototype.map = function(A) {

    for (var t = [], e = 0, g = this.length; e < g;) {

        var I = e++;
        t[I] = A(this[I])
    }
return t
}), null  ==  Array.prototype.filter  &&  (Array.prototype.filter = function(A) {

for (var t = [], e = 0, g = this.length; e < g;) {

    var I = this[e++];
    A(I)  &&  t.push(I)
}
return t
});
var Qt = {
},
ct = I.ArrayBuffer  ||  G;
null  ==  ct.prototype.slice  &&  (ct.prototype.slice = G.sliceImpl), I.DataView;
var ht = I.Uint8Array  ||  Y._new;
(function(A, t) {

    if (!A.setImmediate) {

        var g, I = 1,
        TWO_PI = {
        },
    o = !1,
    r = A.document,
    C = Object.getPrototypeOf  &&  Object.getPrototypeOf(A);
    C = C  &&  C.setTimeout ? C : A, "[object process]"   == =  {
    }.toString.call(A.process) ? g = function() {

    var A = n(arguments);
    return e.nextTick(s(a, A)), A
} : function() {

if (A.postMessage  &&  !A.importScripts) {

    var t = !0,
    e = A.onmessage;
    return A.onmessage = function() {

        t = !1
    }, A.postMessage("", "*"), A.onmessage = e, t
}
}() ? function() {

var t = "setImmediate$" + Math.random() + "$",
e = function(e) {

    e.source   == =  A  &&  "string"  ==  typeof e.data  &&  0   == =  e.data.indexOf(t)  &&  a(+e.data.slice(t.length))
};
A.addEventListener ? A.addEventListener("message", e, !1) : A.attachEvent("onmessage", e), g = function() {

    var e = n(arguments);
    return A.postMessage(t + e, "*"), e
}
}() : A.MessageChannel ? function() {

var A = new MessageChannel;
A.port1.onmessage = function(A) {

    a(A.data)
}, g = function() {

var t = n(arguments);
return A.port2.postMessage(t), t
}
}() : r  &&  "onreadystatechange" in r.createElement("script") ? function() {

var A = r.documentElement;
g = function() {

    var t = n(arguments),
    e = r.createElement("script");
    return e.onreadystatechange = function() {

        a(t), e.onreadystatechange = null, A.removeChild(e), e = null
    }, A.appendChild(e), t
}
}() : g = function() {

var A = n(arguments);
return setTimeout(s(a, A), 0), A
}, C.setImmediate = g, C.clearImmediate = B
}

function n(A) {

    return TWO_PI[I] = s.apply(t, A), I++
}

function s(A) {

    var e = [].slice.call(arguments, 1);
    return function() {

        "function"  ==  typeof A ? A.apply(t, e) : new Function("" + A)()
    }
}

function a(A) {

    if (o) setTimeout(s(a, A), 0);
    else {

        var t = TWO_PI[A];
        if (t) {

            o = !0;
            try {

                t()
            } finally {

            B(A), o = !1
        }
}
}
}

function B(A) {

    delete TWO_PI[A]
}
})(new Function("return this")()), D.USE_CACHE = !1, D.USE_ENUM_INDEX = !1, D.BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%:", d.DEFAULT_RESOLVER = h, d.BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%:", p.count = 0, N.i64tmp = new u(0, 0), R.__toStr = {
}.toString, Y.BYTES_PER_ELEMENT = 1, P.queue = new s, J.memo = new f, j.TOLERANCE = 1e-6, j.EPSILON = 1e-10, j.VERSION = "2.0.0", RA.Tvalues = [
[],
[],
[-.5773502691896257, .5773502691896257],
[0, -.7745966692414834, .7745966692414834],
[-.33998104358485626, .33998104358485626, -.8611363115940526, .8611363115940526],
[0, -.5384693101056831, .5384693101056831, -.906179845938664, .906179845938664],
[.6612093864662645, -.6612093864662645, -.2386191860831969, .2386191860831969, -.932469514203152, .932469514203152],
[0, .4058451513773972, -.4058451513773972, -.7415311855993945, .7415311855993945, -.9491079123427585, .9491079123427585],
[-.1834346424956498, .1834346424956498, -.525532409916329, .525532409916329, -.7966664774136267, .7966664774136267, -.9602898564975363, .9602898564975363],
[0, -.8360311073266358, .8360311073266358, -.9681602395076261, .9681602395076261, -.3242534234038089, .3242534234038089, -.6133714327005904, .6133714327005904],
[-.14887433898163122, .14887433898163122, -.4333953941292472, .4333953941292472, -.6794095682990244, .6794095682990244, -.8650633666889845, .8650633666889845, -.9739065285171717, .9739065285171717],
[0, -.26954315595234496, .26954315595234496, -.5190961292068118, .5190961292068118, -.7301520055740494, .7301520055740494, -.8870625997680953, .8870625997680953, -.978228658146057, .978228658146057],
[-.1252334085114689, .1252334085114689, -.3678314989981802, .3678314989981802, -.5873179542866175, .5873179542866175, -.7699026741943047, .7699026741943047, -.9041172563704749, .9041172563704749, -.9815606342467192, .9815606342467192],
[0, -.2304583159551348, .2304583159551348, -.44849275103644687, .44849275103644687, -.6423493394403402, .6423493394403402, -.8015780907333099, .8015780907333099, -.9175983992229779, .9175983992229779, -.9841830547185881, .9841830547185881],
[-.10805494870734367, .10805494870734367, -.31911236892788974, .31911236892788974, -.5152486363581541, .5152486363581541, -.6872929048116855, .6872929048116855, -.827201315069765, .827201315069765, -.9284348836635735, .9284348836635735, -.9862838086968123, .9862838086968123],
[0, -.20119409399743451, .20119409399743451, -.3941513470775634, .3941513470775634, -.5709721726085388, .5709721726085388, -.7244177313601701, .7244177313601701, -.8482065834104272, .8482065834104272, -.937273392400706, .937273392400706, -.9879925180204854, .9879925180204854],
[-.09501250983763744, .09501250983763744, -.2816035507792589, .2816035507792589, -.45801677765722737, .45801677765722737, -.6178762444026438, .6178762444026438, -.755404408355003, .755404408355003, -.8656312023878318, .8656312023878318, -.9445750230732326, .9445750230732326, -.9894009349916499, .9894009349916499],
[0, -.17848418149584785, .17848418149584785, -.3512317634538763, .3512317634538763, -.5126905370864769, .5126905370864769, -.6576711592166907, .6576711592166907, -.7815140038968014, .7815140038968014, -.8802391537269859, .8802391537269859, -.9506755217687678, .9506755217687678, -.9905754753144174, .9905754753144174],
[-.0847750130417353, .0847750130417353, -.2518862256915055, .2518862256915055, -.41175116146284263, .41175116146284263, -.5597708310739475, .5597708310739475, -.6916870430603532, .6916870430603532, -.8037049589725231, .8037049589725231, -.8926024664975557, .8926024664975557, -.9558239495713977, .9558239495713977, -.9915651684209309, .9915651684209309],
[0, -.16035864564022537, .16035864564022537, -.31656409996362983, .31656409996362983, -.46457074137596094, .46457074137596094, -.600545304661681, .600545304661681, -.7209661773352294, .7209661773352294, -.8227146565371428, .8227146565371428, -.9031559036148179, .9031559036148179, -.96020815213483, .96020815213483, -.9924068438435844, .9924068438435844],
[-.07652652113349734, .07652652113349734, -.22778585114164507, .22778585114164507, -.37370608871541955, .37370608871541955, -.5108670019508271, .5108670019508271, -.636053680726515, .636053680726515, -.7463319064601508, .7463319064601508, -.8391169718222188, .8391169718222188, -.912234428251326, .912234428251326, -.9639719272779138, .9639719272779138, -.9931285991850949, .9931285991850949],
[0, -.1455618541608951, .1455618541608951, -.2880213168024011, .2880213168024011, -.4243421202074388, .4243421202074388, -.5516188358872198, .5516188358872198, -.6671388041974123, .6671388041974123, -.7684399634756779, .7684399634756779, -.8533633645833173, .8533633645833173, -.9200993341504008, .9200993341504008, -.9672268385663063, .9672268385663063, -.9937521706203895, .9937521706203895],
[-.06973927331972223, .06973927331972223, -.20786042668822127, .20786042668822127, -.34193582089208424, .34193582089208424, -.469355837986757, .469355837986757, -.5876404035069116, .5876404035069116, -.6944872631866827, .6944872631866827, -.7878168059792081, .7878168059792081, -.8658125777203002, .8658125777203002, -.926956772187174, .926956772187174, -.9700604978354287, .9700604978354287, -.9942945854823992, .9942945854823992],
[0, -.1332568242984661, .1332568242984661, -.26413568097034495, .26413568097034495, -.3903010380302908, .3903010380302908, -.5095014778460075, .5095014778460075, -.6196098757636461, .6196098757636461, -.7186613631319502, .7186613631319502, -.8048884016188399, .8048884016188399, -.8767523582704416, .8767523582704416, -.9329710868260161, .9329710868260161, -.9725424712181152, .9725424712181152, -.9947693349975522, .9947693349975522],
[-.06405689286260563, .06405689286260563, -.1911188674736163, .1911188674736163, -.3150426796961634, .3150426796961634, -.4337935076260451, .4337935076260451, -.5454214713888396, .5454214713888396, -.6480936519369755, .6480936519369755, -.7401241915785544, .7401241915785544, -.820001985973903, .820001985973903, -.8864155270044011, .8864155270044011, -.9382745520027328, .9382745520027328, -.9747285559713095, .9747285559713095, -.9951872199970213, .9951872199970213]
], RA.Cvalues = [
[],
[],
[1, 1],
[.8888888888888888, .5555555555555556, .5555555555555556],
[.6521451548625461, .6521451548625461, .34785484513745385, .34785484513745385],
[.5688888888888889, .47862867049936647, .47862867049936647, .23692688505618908, .23692688505618908],
[.3607615730481386, .3607615730481386, .46791393457269104, .46791393457269104, .17132449237917036, .17132449237917036],
[.4179591836734694, .3818300505051189, .3818300505051189, .27970539148927664, .27970539148927664, .1294849661688697, .1294849661688697],
[.362683783378362, .362683783378362, .31370664587788727, .31370664587788727, .22238103445337448, .22238103445337448, .10122853629037626, .10122853629037626],
[.3302393550012598, .1806481606948574, .1806481606948574, .08127438836157441, .08127438836157441, .31234707704000286, .31234707704000286, .26061069640293544, .26061069640293544],
[.29552422471475287, .29552422471475287, .26926671930999635, .26926671930999635, .21908636251598204, .21908636251598204, .1494513491505806, .1494513491505806, .06667134430868814, .06667134430868814],
[.2729250867779006, .26280454451024665, .26280454451024665, .23319376459199048, .23319376459199048, .18629021092773426, .18629021092773426, .1255803694649046, .1255803694649046, .05566856711617366, .05566856711617366],
[.24914704581340277, .24914704581340277, .2334925365383548, .2334925365383548, .20316742672306592, .20316742672306592, .16007832854334622, .16007832854334622, .10693932599531843, .10693932599531843, .04717533638651183, .04717533638651183],
[.2325515532308739, .22628318026289723, .22628318026289723, .2078160475368885, .2078160475368885, .17814598076194574, .17814598076194574, .13887351021978725, .13887351021978725, .09212149983772845, .09212149983772845, .04048400476531588, .04048400476531588],
[.2152638534631578, .2152638534631578, .2051984637212956, .2051984637212956, .18553839747793782, .18553839747793782, .15720316715819355, .15720316715819355, .12151857068790319, .12151857068790319, .08015808715976021, .08015808715976021, .03511946033175186, .03511946033175186],
[.2025782419255613, .19843148532711158, .19843148532711158, .1861610000155622, .1861610000155622, .16626920581699392, .16626920581699392, .13957067792615432, .13957067792615432, .10715922046717194, .10715922046717194, .07036604748810812, .07036604748810812, .03075324199611727, .03075324199611727],
[.1894506104550685, .1894506104550685, .18260341504492358, .18260341504492358, .16915651939500254, .16915651939500254, .14959598881657674, .14959598881657674, .12462897125553388, .12462897125553388, .09515851168249279, .09515851168249279, .062253523938647894, .062253523938647894, .027152459411754096, .027152459411754096],
[.17944647035620653, .17656270536699264, .17656270536699264, .16800410215645004, .16800410215645004, .15404576107681028, .15404576107681028, .13513636846852548, .13513636846852548, .11188384719340397, .11188384719340397, .08503614831717918, .08503614831717918, .0554595293739872, .0554595293739872, .02414830286854793, .02414830286854793],
[.1691423829631436, .1691423829631436, .16427648374583273, .16427648374583273, .15468467512626524, .15468467512626524, .14064291467065065, .14064291467065065, .12255520671147846, .12255520671147846, .10094204410628717, .10094204410628717, .07642573025488905, .07642573025488905, .0497145488949698, .0497145488949698, .02161601352648331, .02161601352648331],
[.1610544498487837, .15896884339395434, .15896884339395434, .15276604206585967, .15276604206585967, .1426067021736066, .1426067021736066, .12875396253933621, .12875396253933621, .11156664554733399, .11156664554733399, .09149002162245, .09149002162245, .06904454273764123, .06904454273764123, .0448142267656996, .0448142267656996, .019461788229726478, .019461788229726478],
[.15275338713072584, .15275338713072584, .14917298647260374, .14917298647260374, .14209610931838204, .14209610931838204, .13168863844917664, .13168863844917664, .11819453196151841, .11819453196151841, .10193011981724044, .10193011981724044, .08327674157670475, .08327674157670475, .06267204833410907, .06267204833410907, .04060142980038694, .04060142980038694, .017614007139152118, .017614007139152118],
[.14608113364969041, .14452440398997005, .14452440398997005, .13988739479107315, .13988739479107315, .13226893863333747, .13226893863333747, .12183141605372853, .12183141605372853, .10879729916714838, .10879729916714838, .09344442345603386, .09344442345603386, .0761001136283793, .0761001136283793, .057134425426857205, .057134425426857205, .036953789770852494, .036953789770852494, .016017228257774335, .016017228257774335],
[.13925187285563198, .13925187285563198, .13654149834601517, .13654149834601517, .13117350478706238, .13117350478706238, .12325237681051242, .12325237681051242, .11293229608053922, .11293229608053922, .10041414444288096, .10041414444288096, .08594160621706773, .08594160621706773, .06979646842452049, .06979646842452049, .052293335152683286, .052293335152683286, .03377490158481415, .03377490158481415, .0146279952982722, .0146279952982722],
[.13365457218610619, .1324620394046966, .1324620394046966, .12890572218808216, .12890572218808216, .12304908430672953, .12304908430672953, .11499664022241136, .11499664022241136, .10489209146454141, .10489209146454141, .09291576606003515, .09291576606003515, .07928141177671895, .07928141177671895, .06423242140852585, .06423242140852585, .04803767173108467, .04803767173108467, .030988005856979445, .030988005856979445, .013411859487141771, .013411859487141771],
[.12793819534675216, .12793819534675216, .1258374563468283, .1258374563468283, .12167047292780339, .12167047292780339, .1155056680537256, .1155056680537256, .10744427011596563, .10744427011596563, .09761865210411388, .09761865210411388, .08619016153195327, .08619016153195327, .0733464814110803, .0733464814110803, .05929858491543678, .05929858491543678, .04427743881741981, .04427743881741981, .028531388628933663, .028531388628933663, .0123412297999872, .0123412297999872]
], U.main()
}("undefined"  !=  typeof console  &&  console, A, void 0  ! ==   o ? o : void 0  ! ==   g ? g : "undefined"  !=  typeof self ? self : this), A
}))
}).call(this, e("/Qos").setImmediate, e("F63i"))
}
