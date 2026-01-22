/**
 * Module: START
 * Original ID: 985785
 * Exports: START, END, TRIGGER
 */

t => {

    /*! For license information please see index.js.LICENSE.txt */
    self,
    t.exports = function() {

        var t = {

            83: function(t, e, n) {

                var o = n(383);

                function r(t, e) {

                    var n = new o(t, e);
                    return function(t) {

                        return n.convert(t)
                    }
            }
        r.BIN = "01",
        r.OCT = "01234567",
        r.DEC = "0123456789",
        r.HEX = "0123456789abcdef",
        t.exports = r
    },
383: function(t) {

    "use strict";

    function e(t, e) {

        if (!(t  &&  e  &&  t.length  &&  e.length)) throw new Error("Bad alphabet");
        this.srcAlphabet = t,
        this.dstAlphabet = e
    }
e.prototype.convert = function(t) {

    var e,
    n,
    o,
    r = {
    },
i = this.srcAlphabet.length,
a = this.dstAlphabet.length,
s = t.length,
l = "string"  ==  typeof t ? "" : [];
if (!this.isValid(t)) throw new Error('Number "' + t + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return t;
for (e = 0; e < s; e++) r[e] = this.srcAlphabet.indexOf(t[e]);
do {

    for (n = 0, o = 0, e = 0; e < s; e++)(n = n * i + r[e])  >=  a ? (r[o++] = parseInt(n / a, 10), n %= a) : o > 0  &&  (r[o++] = 0);
    s = o,
    l = this.dstAlphabet.slice(n, n + 1).concat(l)
} while (0  ! ==   o);
return l
},
e.prototype.isValid = function(t) {

    for (var e = 0; e < t.length; ++e)
    if (-1   == =  this.srcAlphabet.indexOf(t[e])) return !1;
    return !0
},
t.exports = e
},
371: function(t, e, n) {

    "use strict";
    n.r(e),
    e.default = {

        freeTimeThreshold: 12e4,
        customizedName: "customizedInfo",
        sendingQueueSize: 250,
        maxSendTimeThreshold: 3e5
    }
},
402: function(t, e, n) {

    t.exports = function t(e, n, o) {

        function r(a, s) {

            if (!n[a]) {

                if (!e[a]) {

                    if (i) return i(a, !0);
                    var l = new Error("Cannot find module '" + a + "'");
                    throw l.code = "MODULE_NOT_FOUND",
                    l
                }
            var c = n[a] = {

                exports: {
                }
        };
    e[a][0].call(c.exports, (function(t) {

        return r(e[a][1][t]  ||  t)
    }), c, c.exports, t, e, n, o)
}
return n[a].exports
}
for (var i = void 0, a = 0; a < o.length; a++) r(o[a]);
return r
}({

1: [function(t, e, o) {

        (function(t) {

            "use strict";
            var n, o, r = t.MutationObserver  ||  t.WebKitMutationObserver;
            if (r) {

                var i = 0,
                a = new r(u),
                s = t.document.createTextNode("");
                a.observe(s, {

                    characterData: !0
                }), n = function() {

                s.data = i = ++i % 2
            }
    } else if (t.setImmediate  ||  void 0   == =  t.MessageChannel) n = "document" in t  &&  "onreadystatechange" in t.document.createElement("script") ? function() {

    var e = t.document.createElement("script");
    e.onreadystatechange = function() {

        u(), e.onreadystatechange = null, e.parentNode.removeChild(e), e = null
    }, t.document.documentElement.appendChild(e)
} : function() {

setTimeout(u, 0)
};
else {

    var l = new t.MessageChannel;
    l.port1.onmessage = u, n = function() {

        l.port2.postMessage(0)
    }
}
var c = [];

function u() {

    var t, e;
    o = !0;
    for (var n = c.length; n;) {

        for (e = c, c = [], t = -1; ++t < n;) e[t]();
        n = c.length
    }
o = !1
}
e.exports = function(t) {

    1  ! ==   c.push(t)  ||  o  ||  n()
}
}).call(this, void 0  ! ==   n.g ? n.g : "undefined"  !=  typeof self ? self : "undefined"  !=  typeof window ? window : {
})
}, {
}],
2: [function(t, e, n) {

        "use strict";
        var o = t(1);

        function r() {
        }
    var i = {
    },
a = ["REJECTED"],
s = ["FULFILLED"],
l = ["PENDING"];

function c(t) {

    if ("function"  !=  typeof t) throw new TypeError("resolver must be a function");
    this.state = l, this.queue = [], this.outcome = void 0, t  ! ==   r  &&  d(this, t)
}

function u(t, e, n) {

    this.promise = t, "function"  ==  typeof e  &&  (this.onFulfilled = e, this.callFulfilled = this.otherCallFulfilled), "function"  ==  typeof n  &&  (this.onRejected = n, this.callRejected = this.otherCallRejected)
}

function h(t, e, n) {

    o((function() {

        var o;
        try {

            o = e(n)
        } catch (e) {

        return i.reject(t, e)
    }
o   == =  t ? i.reject(t, new TypeError("Cannot resolve promise with itself")) : i.resolve(t, o)
}))
}

function p(t) {

    var e = t  &&  t.then;
    if (t  &&  ("object"  ==  typeof t  ||  "function"  ==  typeof t)  &&  "function"  ==  typeof e) return function() {

        e.apply(t, arguments)
    }
}

function d(t, e) {

    var n = !1;

    function o(e) {

        n  ||  (n = !0, i.reject(t, e))
    }

function r(e) {

    n  ||  (n = !0, i.resolve(t, e))
}
var a = f((function() {

    e(r, o)
}));
"error"   == =  a.status  &&  o(a.value)
}

function f(t, e) {

    var n = {
    };
try {

    n.value = t(e), n.status = "success"
} catch (t) {

n.status = "error", n.value = t
}
return n
}
e.exports = c, c.prototype.catch = function(t) {

    return this.then(null, t)
}, c.prototype.then = function(t, e) {

if ("function"  !=  typeof t  &&  this.state   == =  s  ||  "function"  !=  typeof e  &&  this.state   == =  a) return this;
var n = new this.constructor(r);
return this.state  ! ==   l ? h(n, this.state   == =  s ? t : e, this.outcome) : this.queue.push(new u(n, t, e)), n
}, u.prototype.callFulfilled = function(t) {

i.resolve(this.promise, t)
}, u.prototype.otherCallFulfilled = function(t) {

h(this.promise, this.onFulfilled, t)
}, u.prototype.callRejected = function(t) {

i.reject(this.promise, t)
}, u.prototype.otherCallRejected = function(t) {

h(this.promise, this.onRejected, t)
}, i.resolve = function(t, e) {

var n = f(p, e);
if ("error"   == =  n.status) return i.reject(t, n.value);
var o = n.value;
if (o) d(t, o);
else {

    t.state = s, t.outcome = e;
    for (var r = -1, a = t.queue.length; ++r < a;) t.queue[r].callFulfilled(e)
}
return t
}, i.reject = function(t, e) {

t.state = a, t.outcome = e;
for (var n = -1, o = t.queue.length; ++n < o;) t.queue[n].callRejected(e);
return t
}, c.resolve = function(t) {

return t instanceof this ? t : i.resolve(new this(r), t)
}, c.reject = function(t) {

var e = new this(r);
return i.reject(e, t)
}, c.all = function(t) {

var e = this;
if ("[object Array]"  ! ==   Object.prototype.toString.call(t)) return this.reject(new TypeError("must be an array"));
var n = t.length,
o = !1;
if (!n) return this.resolve([]);
for (var a = new Array(n), s = 0, l = -1, c = new this(r); ++l < n;) u(t[l], l);
return c;

function u(t, r) {

    e.resolve(t).then((function(t) {

        a[r] = t, ++s  ! ==   n  ||  o  ||  (o = !0, i.resolve(c, a))
    }), (function(t) {

    o  ||  (o = !0, i.reject(c, t))
}))
}
}, c.race = function(t) {

var e = this;
if ("[object Array]"  ! ==   Object.prototype.toString.call(t)) return this.reject(new TypeError("must be an array"));
var n, o = t.length,
a = !1;
if (!o) return this.resolve([]);
for (var s = -1, l = new this(r); ++s < o;) n = t[s], e.resolve(n).then((function(t) {

    a  ||  (a = !0, i.resolve(l, t))
}), (function(t) {

a  ||  (a = !0, i.reject(l, t))
}));
return l
}
}, {

1: 1
}],
3: [function(t, e, o) {

        (function(e) {

            "use strict";
            "function"  !=  typeof e.Promise  &&  (e.Promise = t(2))
        }).call(this, void 0  ! ==   n.g ? n.g : "undefined"  !=  typeof self ? self : "undefined"  !=  typeof window ? window : {
    })
}, {

2: 2
}],
4: [function(t, e, n) {

        "use strict";
        var o = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(t) {

            return typeof t
        } : function(t) {

        return t  &&  "function"  ==  typeof Symbol  &&  t.constructor   == =  Symbol  &&  t  ! ==   Symbol.prototype ? "symbol" : typeof t
    },
r = function() {

    try {

        if ("undefined"  !=  typeof indexedDB) return indexedDB;
        if ("undefined"  !=  typeof webkitIndexedDB) return webkitIndexedDB;
        if ("undefined"  !=  typeof mozIndexedDB) return mozIndexedDB;
        if ("undefined"  !=  typeof OIndexedDB) return OIndexedDB;
        if ("undefined"  !=  typeof msIndexedDB) return msIndexedDB
    } catch (t) {

    return
}
}();

function i(t, e) {

    t = t  ||  [], e = e  ||  {
    };
try {

    return new Blob(t, e)
} catch (r) {

if ("TypeError"  ! ==   r.name) throw r;
for (var n = new("undefined"  !=  typeof BlobBuilder ? BlobBuilder : "undefined"  !=  typeof MSBlobBuilder ? MSBlobBuilder : "undefined"  !=  typeof MozBlobBuilder ? MozBlobBuilder : WebKitBlobBuilder), o = 0; o < t.length; o  +=  1) n.append(t[o]);
return n.getBlob(e.type)
}
}
"undefined"  ==  typeof Promise  &&  t(3);
var a = Promise;

function s(t, e) {

    e  &&  t.then((function(t) {

        e(null, t)
    }), (function(t) {

    e(t)
}))
}

function l(t, e, n) {

    "function"  ==  typeof e  &&  t.then(e), "function"  ==  typeof n  &&  t.catch(n)
}

function c(t) {

    return "string"  !=  typeof t  &&  (console.warn(t + " used as a key, but it is not a string."), t = String(t)), t
}

function u() {

    if (arguments.length  &&  "function"  ==  typeof arguments[arguments.length - 1]) return arguments[arguments.length - 1]
}
var h = "local-forage-detect-blob-support",
p = void 0,
d = {
},
f = Object.prototype.toString,
m = "readonly",
g = "readwrite";

function v(t) {

    for (var e = t.length, n = new ArrayBuffer(e), o = new Uint8Array(n), r = 0; r < e; r++) o[r] = t.charCodeAt(r);
    return n
}

function y(t) {

    return "boolean"  ==  typeof p ? a.resolve(p) : function(t) {

        return new a((function(e) {

            var n = t.transaction(h, g),
            o = i([""]);
            n.objectStore(h).put(o, "key"), n.onabort = function(t) {

                t.preventDefault(), t.stopPropagation(), e(!1)
            }, n.oncomplete = function() {

            var t = navigator.userAgent.match(/Chrome\/(\d+)/),
            n = navigator.userAgent.match(/Edge\//);
            e(n  ||  !t  ||  parseInt(t[1], 10)  >=  43)
        }
})).catch((function() {

return !1
}))
}(t).then((function(t) {

return p = t
}))
}

function b(t) {

    var e = d[t.name],
    n = {
    };
n.promise = new a((function(t, e) {

    n.resolve = t, n.reject = e
})), e.deferredOperations.push(n), e.dbReady ? e.dbReady = e.dbReady.then((function() {

return n.promise
})) : e.dbReady = n.promise
}

function x(t) {

    var e = d[t.name].deferredOperations.pop();
    if (e) return e.resolve(), e.promise
}

function w(t, e) {

    var n = d[t.name].deferredOperations.pop();
    if (n) return n.reject(e), n.promise
}

function P(t, e) {

    return new a((function(n, o) {

        if (d[t.name] = d[t.name]  ||  {

            forages: [],
            db: null,
            dbReady: null,
            deferredOperations: []
        }, t.db) {

        if (!e) return n(t.db);
        b(t), t.db.close()
    }
var i = [t.name];
e  &&  i.push(t.version);
var a = r.open.apply(r, i);
e  &&  (a.onupgradeneeded = function(e) {

    var n = a.result;
    try {

        n.createObjectStore(t.storeName), e.oldVersion  <=  1  &&  n.createObjectStore(h)
    } catch (n) {

    if ("ConstraintError"  ! ==   n.name) throw n;
    console.warn('The database "' + t.name + '" has been upgraded from version ' + e.oldVersion + " to version " + e.newVersion + ', but the storage "' + t.storeName + '" already exists.')
}
}), a.onerror = function(t) {

t.preventDefault(), o(a.error)
}, a.onsuccess = function() {

var e = a.result;
e.onversionchange = function(t) {

    t.target.close()
}, n(e), x(t)
}
}))
}

function E(t) {

    return P(t, !1)
}

function S(t) {

    return P(t, !0)
}

function D(t, e) {

    if (!t.db) return !0;
    var n = !t.db.objectStoreNames.contains(t.storeName),
    o = t.version < t.db.version,
    r = t.version > t.db.version;
    if (o  &&  (t.version  ! ==   e  &&  console.warn('The database "' + t.name + "\" can't be downgraded from version " + t.db.version + " to version " + t.version + "."), t.version = t.db.version), r  ||  n) {

        if (n) {

            var i = t.db.version + 1;
            i > t.version  &&  (t.version = i)
        }
    return !0
}
return !1
}

function k(t) {

    return i([v(atob(t.data))], {

        type: t.type
    })
}

function M(t) {

    return t  &&  t.__local_forage_encoded_blob
}

function _(t) {

    var e = this,
    n = e._initReady().then((function() {

        var t = d[e._dbInfo.name];
        if (t  &&  t.dbReady) return t.dbReady
    }));
return l(n, t, t), n
}

function C(t, e, n, o) {

    void 0   == =  o  &&  (o = 1);
    try {

        var r = t.db.transaction(t.storeName, e);
        n(null, r)
    } catch (r) {

    if (o > 0  &&  (!t.db  ||  "InvalidStateError"   == =  r.name  ||  "NotFoundError"   == =  r.name)) return a.resolve().then((function() {

        if (!t.db  ||  "NotFoundError"   == =  r.name  &&  !t.db.objectStoreNames.contains(t.storeName)  &&  t.version  <=  t.db.version) return t.db  &&  (t.version = t.db.version + 1), S(t)
    })).then((function() {

    return function(t) {

        b(t);
        for (var e = d[t.name], n = e.forages, o = 0; o < n.length; o++) {

            var r = n[o];
            r._dbInfo.db  &&  (r._dbInfo.db.close(), r._dbInfo.db = null)
        }
    return t.db = null, E(t).then((function(e) {

        return t.db = e, D(t) ? S(t) : e
    })).then((function(o) {

    t.db = e.db = o;
    for (var r = 0; r < n.length; r++) n[r]._dbInfo.db = o
})).catch((function(e) {

throw w(t, e), e
}))
}(t).then((function() {

C(t, e, n, o - 1)
}))
})).catch(n);
n(r)
}
}
var I = {

    _driver: "asyncStorage",
    _initStorage: function(t) {

        var e = this,
        n = {

            db: null
        };
    if (t)
    for (var o in t) n[o] = t[o];
    var r = d[n.name];
    r  ||  (r = {

        forages: [],
        db: null,
        dbReady: null,
        deferredOperations: []
    }, d[n.name] = r), r.forages.push(e), e._initReady  ||  (e._initReady = e.ready, e.ready = _);
var i = [];

function s() {

    return a.resolve()
}
for (var l = 0; l < r.forages.length; l++) {

    var c = r.forages[l];
    c  ! ==   e  &&  i.push(c._initReady().catch(s))
}
var u = r.forages.slice(0);
return a.all(i).then((function() {

    return n.db = r.db, E(n)
})).then((function(t) {

return n.db = t, D(n, e._defaultConfig.version) ? S(n) : t
})).then((function(t) {

n.db = r.db = t, e._dbInfo = n;
for (var o = 0; o < u.length; o++) {

    var i = u[o];
    i  ! ==   e  &&  (i._dbInfo.db = n.db, i._dbInfo.version = n.version)
}
}))
},
_support: function() {

    try {

        if (!r  ||  !r.open) return !1;
        var t = "undefined"  !=  typeof openDatabase  &&  /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent)  &&  !/Chrome/.test(navigator.userAgent)  &&  !/BlackBerry/.test(navigator.platform),
        e = "function"  ==  typeof fetch  &&  -1  ! ==   fetch.toString().indexOf("[native code");
            return (!t  ||  e)  &&  "undefined"  !=  typeof indexedDB  &&  "undefined"  !=  typeof IDBKeyRange
        } catch (t) {

        return !1
    }
}(),
iterate: function(t, e) {

    var n = this,
    o = new a((function(e, o) {

        n.ready().then((function() {

            C(n._dbInfo, m, (function(r, i) {

                if (r) return o(r);
                try {

                    var a = i.objectStore(n._dbInfo.storeName).openCursor(),
                    s = 1;
                    a.onsuccess = function() {

                        var n = a.result;
                        if (n) {

                            var o = n.value;
                            M(o)  &&  (o = k(o));
                            var r = t(o, n.key, s++);
                            void 0  ! ==   r ? e(r) : n.continue()
                        } else e()
                }, a.onerror = function() {

                o(a.error)
            }
    } catch (t) {

    o(t)
}
}))
})).catch(o)
}));
return s(o, e), o
},
getItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = new a((function(e, o) {

        n.ready().then((function() {

            C(n._dbInfo, m, (function(r, i) {

                if (r) return o(r);
                try {

                    var a = i.objectStore(n._dbInfo.storeName).get(t);
                    a.onsuccess = function() {

                        var t = a.result;
                        void 0   == =  t  &&  (t = null), M(t)  &&  (t = k(t)), e(t)
                    }, a.onerror = function() {

                    o(a.error)
                }
        } catch (t) {

        o(t)
    }
}))
})).catch(o)
}));
return s(o, e), o
},
setItem: function(t, e, n) {

    var o = this;
    t = c(t);
    var r = new a((function(n, r) {

        var i;
        o.ready().then((function() {

            return i = o._dbInfo, "[object Blob]"   == =  f.call(e) ? y(i.db).then((function(t) {

                return t ? e : (n = e, new a((function(t, e) {

                    var o = new FileReader;
                    o.onerror = e, o.onloadend = function(e) {

                        var o = btoa(e.target.result  ||  "");
                        t({

                            __local_forage_encoded_blob: !0,
                            data: o,
                            type: n.type
                        })
                }, o.readAsBinaryString(n)
        })));
    var n
})) : e
})).then((function(e) {

C(o._dbInfo, g, (function(i, a) {

    if (i) return r(i);
    try {

        var s = a.objectStore(o._dbInfo.storeName);
        null   == =  e  &&  (e = void 0);
        var l = s.put(e, t);
        a.oncomplete = function() {

            void 0   == =  e  &&  (e = null), n(e)
        }, a.onabort = a.onerror = function() {

        var t = l.error ? l.error : l.transaction.error;
        r(t)
    }
} catch (t) {

r(t)
}
}))
})).catch(r)
}));
return s(r, n), r
},
removeItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = new a((function(e, o) {

        n.ready().then((function() {

            C(n._dbInfo, g, (function(r, i) {

                if (r) return o(r);
                try {

                    var a = i.objectStore(n._dbInfo.storeName).delete(t);
                    i.oncomplete = function() {

                        e()
                    }, i.onerror = function() {

                    o(a.error)
                }, i.onabort = function() {

                var t = a.error ? a.error : a.transaction.error;
                o(t)
            }
    } catch (t) {

    o(t)
}
}))
})).catch(o)
}));
return s(o, e), o
},
clear: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            C(e._dbInfo, g, (function(o, r) {

                if (o) return n(o);
                try {

                    var i = r.objectStore(e._dbInfo.storeName).clear();
                    r.oncomplete = function() {

                        t()
                    }, r.onabort = r.onerror = function() {

                    var t = i.error ? i.error : i.transaction.error;
                    n(t)
                }
        } catch (t) {

        n(t)
    }
}))
})).catch(n)
}));
return s(n, t), n
},
length: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            C(e._dbInfo, m, (function(o, r) {

                if (o) return n(o);
                try {

                    var i = r.objectStore(e._dbInfo.storeName).count();
                    i.onsuccess = function() {

                        t(i.result)
                    }, i.onerror = function() {

                    n(i.error)
                }
        } catch (t) {

        n(t)
    }
}))
})).catch(n)
}));
return s(n, t), n
},
key: function(t, e) {

    var n = this,
    o = new a((function(e, o) {

        t < 0 ? e(null) : n.ready().then((function() {

            C(n._dbInfo, m, (function(r, i) {

                if (r) return o(r);
                try {

                    var a = i.objectStore(n._dbInfo.storeName),
                    s = !1,
                    l = a.openKeyCursor();
                    l.onsuccess = function() {

                        var n = l.result;
                        n ? 0   == =  t  ||  s ? e(n.key) : (s = !0, n.advance(t)) : e(null)
                    }, l.onerror = function() {

                    o(l.error)
                }
        } catch (t) {

        o(t)
    }
}))
})).catch(o)
}));
return s(o, e), o
},
keys: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            C(e._dbInfo, m, (function(o, r) {

                if (o) return n(o);
                try {

                    var i = r.objectStore(e._dbInfo.storeName).openKeyCursor(),
                    a = [];
                    i.onsuccess = function() {

                        var e = i.result;
                        e ? (a.push(e.key), e.continue()) : t(a)
                    }, i.onerror = function() {

                    n(i.error)
                }
        } catch (t) {

        n(t)
    }
}))
})).catch(n)
}));
return s(n, t), n
},
dropInstance: function(t, e) {

    e = u.apply(this, arguments);
    var n, o = this.config();
    if ((t = "function"  !=  typeof t  &&  t  ||  {
    }).name  ||  (t.name = t.name  ||  o.name, t.storeName = t.storeName  ||  o.storeName), t.name) {

    var i = t.name   == =  o.name  &&  this._dbInfo.db ? a.resolve(this._dbInfo.db) : E(t).then((function(e) {

        var n = d[t.name],
        o = n.forages;
        n.db = e;
        for (var r = 0; r < o.length; r++) o[r]._dbInfo.db = e;
        return e
    }));
n = t.storeName ? i.then((function(e) {

    if (e.objectStoreNames.contains(t.storeName)) {

        var n = e.version + 1;
        b(t);
        var o = d[t.name],
        i = o.forages;
        e.close();
        for (var s = 0; s < i.length; s++) {

            var l = i[s];
            l._dbInfo.db = null, l._dbInfo.version = n
        }
    var c = new a((function(e, o) {

        var i = r.open(t.name, n);
        i.onerror = function(t) {

            i.result.close(), o(t)
        }, i.onupgradeneeded = function() {

        i.result.deleteObjectStore(t.storeName)
    }, i.onsuccess = function() {

    var t = i.result;
    t.close(), e(t)
}
}));
return c.then((function(t) {

    o.db = t;
    for (var e = 0; e < i.length; e++) {

        var n = i[e];
        n._dbInfo.db = t, x(n._dbInfo)
    }
})).catch((function(e) {

throw (w(t, e)  ||  a.resolve()).catch((function() {
})), e
}))
}
})) : i.then((function(e) {

b(t);
var n = d[t.name],
o = n.forages;
e.close();
for (var i = 0; i < o.length; i++) o[i]._dbInfo.db = null;
var s = new a((function(e, n) {

    var o = r.deleteDatabase(t.name);
    o.onerror = function() {

        var t = o.result;
        t  &&  t.close(), n(o.error)
    }, o.onblocked = function() {

    console.warn('dropInstance blocked for database "' + t.name + '" until all open connections are closed')
}, o.onsuccess = function() {

var t = o.result;
t  &&  t.close(), e(t)
}
}));
return s.then((function(t) {

    n.db = t;
    for (var e = 0; e < o.length; e++) x(o[e]._dbInfo)
})).catch((function(e) {

throw (w(t, e)  ||  a.resolve()).catch((function() {
})), e
}))
}))
} else n = a.reject("Invalid arguments");
return s(n, e), n
}
},
N = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
T = /^~~local_forage_type~([^~]+)~/,
R = "__lfsc__:",
L = "arbf",
O = "blob",
A = "si08",
z = "ui08",
B = "uic8",
F = "si16",
V = "si32",
j = "ur16",
H = "ui32",
U = "fl32",
G = "fl64",
W = Object.prototype.toString;

function Y(t) {

    var e, n, o, r, i, a = .75 * t.length,
    s = t.length,
    l = 0;
    "="   == =  t[t.length - 1]  &&  (a--, "="   == =  t[t.length - 2]  &&  a--);
    var c = new ArrayBuffer(a),
    u = new Uint8Array(c);
    for (e = 0; e < s; e  +=  4) n = N.indexOf(t[e]), o = N.indexOf(t[e + 1]), r = N.indexOf(t[e + 2]), i = N.indexOf(t[e + 3]), u[l++] = n << 2 | o >> 4, u[l++] = (15 & o) << 4 | r >> 2, u[l++] = (3 & r) << 6 | 63 & i;
    return c
}

function J(t) {

    var e, n = new Uint8Array(t),
    o = "";
    for (e = 0; e < n.length; e  +=  3) o  +=  N[n[e] >> 2], o  +=  N[(3 & n[e]) << 4 | n[e + 1] >> 4], o  +=  N[(15 & n[e + 1]) << 2 | n[e + 2] >> 6], o  +=  N[63 & n[e + 2]];
    return n.length % 3  ==  2 ? o = o.substring(0, o.length - 1) + "=" : n.length % 3  ==  1  &&  (o = o.substring(0, o.length - 2) + " == "), o
}
var X = {

    serialize: function(t, e) {

        var n = "";
        if (t  &&  (n = W.call(t)), t  &&  ("[object ArrayBuffer]"   == =  n  ||  t.buffer  &&  "[object ArrayBuffer]"   == =  W.call(t.buffer))) {

            var o, r = R;
            t instanceof ArrayBuffer ? (o = t, r  +=  L) : (o = t.buffer, "[object Int8Array]"   == =  n ? r  +=  A : "[object Uint8Array]"   == =  n ? r  +=  z : "[object Uint8ClampedArray]"   == =  n ? r  +=  B : "[object Int16Array]"   == =  n ? r  +=  F : "[object Uint16Array]"   == =  n ? r  +=  j : "[object Int32Array]"   == =  n ? r  +=  V : "[object Uint32Array]"   == =  n ? r  +=  H : "[object Float32Array]"   == =  n ? r  +=  U : "[object Float64Array]"   == =  n ? r  +=  G : e(new Error("Failed to get type for BinaryArray"))), e(r + J(o))
        } else if ("[object Blob]"   == =  n) {

        var i = new FileReader;
        i.onload = function() {

            var n = "~~local_forage_type~" + t.type + "~" + J(this.result);
            e(R + O + n)
        }, i.readAsArrayBuffer(t)
} else try {

e(JSON.stringify(t))
} catch (n) {

console.error("Couldn't convert value into a JSON string: ", t), e(null, n)
}
},
deserialize: function(t) {

    if (t.substring(0, 9)  ! ==   R) return JSON.parse(t);
    var e, n = t.substring(13),
    o = t.substring(9, 13);
    if (o   == =  O  &&  T.test(n)) {

        var r = n.match(T);
        e = r[1], n = n.substring(r[0].length)
    }
var a = Y(n);
switch (o) {

    case L:
    return a;
    case O:
    return i([a], {

        type: e
    });
case A:
return new Int8Array(a);
case z:
return new Uint8Array(a);
case B:
return new Uint8ClampedArray(a);
case F:
return new Int16Array(a);
case j:
return new Uint16Array(a);
case V:
return new Int32Array(a);
case H:
return new Uint32Array(a);
case U:
return new Float32Array(a);
case G:
return new Float64Array(a);
default:
throw new Error("Unkown type: " + o)
}
},
stringToBuffer: Y,
bufferToString: J
};

function q(t, e, n, o) {

    t.executeSql("CREATE TABLE IF NOT EXISTS " + e.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], n, o)
}

function Z(t, e, n, o, r, i) {

    t.executeSql(n, o, r, (function(t, a) {

        a.code   == =  a.SYNTAX_ERR ? t.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [e.storeName], (function(t, s) {

            s.rows.length ? i(t, a) : q(t, e, (function() {

                t.executeSql(n, o, r, i)
            }), i)
    }), i) : i(t, a)
}), i)
}

function K(t, e, n, o) {

    var r = this;
    t = c(t);
    var i = new a((function(i, a) {

        r.ready().then((function() {

            void 0   == =  e  &&  (e = null);
            var s = e,
            l = r._dbInfo;
            l.serializer.serialize(e, (function(e, c) {

                c ? a(c) : l.db.transaction((function(n) {

                    Z(n, l, "INSERT OR REPLACE INTO " + l.storeName + " (key, value) VALUES (?, ?)", [t, e], (function() {

                        i(s)
                    }), (function(t, e) {

                    a(e)
                }))
        }), (function(e) {

        if (e.code   == =  e.QUOTA_ERR) {

            if (o > 0) return void i(K.apply(r, [t, s, n, o - 1]));
            a(e)
        }
}))
}))
})).catch(a)
}));
return s(i, n), i
}
var Q = {

    _driver: "webSQLStorage",
    _initStorage: function(t) {

        var e = this,
        n = {

            db: null
        };
    if (t)
    for (var o in t) n[o] = "string"  !=  typeof t[o] ? t[o].toString() : t[o];
    var r = new a((function(t, o) {

        try {

            n.db = openDatabase(n.name, String(n.version), n.description, n.size)
        } catch (t) {

        return o(t)
    }
n.db.transaction((function(r) {

    q(r, n, (function() {

        e._dbInfo = n, t()
    }), (function(t, e) {

    o(e)
}))
}), o)
}));
return n.serializer = X, r
},
_support: "function"  ==  typeof openDatabase,
iterate: function(t, e) {

    var n = this,
    o = new a((function(e, o) {

        n.ready().then((function() {

            var r = n._dbInfo;
            r.db.transaction((function(n) {

                Z(n, r, "SELECT * FROM " + r.storeName, [], (function(n, o) {

                    for (var i = o.rows, a = i.length, s = 0; s < a; s++) {

                        var l = i.item(s),
                        c = l.value;
                        if (c  &&  (c = r.serializer.deserialize(c)), void 0  ! ==   (c = t(c, l.key, s + 1))) return void e(c)
                    }
                e()
            }), (function(t, e) {

            o(e)
        }))
}))
})).catch(o)
}));
return s(o, e), o
},
getItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = new a((function(e, o) {

        n.ready().then((function() {

            var r = n._dbInfo;
            r.db.transaction((function(n) {

                Z(n, r, "SELECT * FROM " + r.storeName + " WHERE key = ? LIMIT 1", [t], (function(t, n) {

                    var o = n.rows.length ? n.rows.item(0).value : null;
                    o  &&  (o = r.serializer.deserialize(o)), e(o)
                }), (function(t, e) {

                o(e)
            }))
    }))
})).catch(o)
}));
return s(o, e), o
},
setItem: function(t, e, n) {

    return K.apply(this, [t, e, n, 1])
},
removeItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = new a((function(e, o) {

        n.ready().then((function() {

            var r = n._dbInfo;
            r.db.transaction((function(n) {

                Z(n, r, "DELETE FROM " + r.storeName + " WHERE key = ?", [t], (function() {

                    e()
                }), (function(t, e) {

                o(e)
            }))
    }))
})).catch(o)
}));
return s(o, e), o
},
clear: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            var o = e._dbInfo;
            o.db.transaction((function(e) {

                Z(e, o, "DELETE FROM " + o.storeName, [], (function() {

                    t()
                }), (function(t, e) {

                n(e)
            }))
    }))
})).catch(n)
}));
return s(n, t), n
},
length: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            var o = e._dbInfo;
            o.db.transaction((function(e) {

                Z(e, o, "SELECT COUNT(key) as c FROM " + o.storeName, [], (function(e, n) {

                    var o = n.rows.item(0).c;
                    t(o)
                }), (function(t, e) {

                n(e)
            }))
    }))
})).catch(n)
}));
return s(n, t), n
},
key: function(t, e) {

    var n = this,
    o = new a((function(e, o) {

        n.ready().then((function() {

            var r = n._dbInfo;
            r.db.transaction((function(n) {

                Z(n, r, "SELECT key FROM " + r.storeName + " WHERE id = ? LIMIT 1", [t + 1], (function(t, n) {

                    var o = n.rows.length ? n.rows.item(0).key : null;
                    e(o)
                }), (function(t, e) {

                o(e)
            }))
    }))
})).catch(o)
}));
return s(o, e), o
},
keys: function(t) {

    var e = this,
    n = new a((function(t, n) {

        e.ready().then((function() {

            var o = e._dbInfo;
            o.db.transaction((function(e) {

                Z(e, o, "SELECT key FROM " + o.storeName, [], (function(e, n) {

                    for (var o = [], r = 0; r < n.rows.length; r++) o.push(n.rows.item(r).key);
                    t(o)
                }), (function(t, e) {

                n(e)
            }))
    }))
})).catch(n)
}));
return s(n, t), n
},
dropInstance: function(t, e) {

    e = u.apply(this, arguments);
    var n = this.config();
    (t = "function"  !=  typeof t  &&  t  ||  {
    }).name  ||  (t.name = t.name  ||  n.name, t.storeName = t.storeName  ||  n.storeName);
var o, r = this;
return s(o = t.name ? new a((function(e) {

    var o;
    o = t.name   == =  n.name ? r._dbInfo.db : openDatabase(t.name, "", "", 0), t.storeName ? e({

        db: o,
        storeNames: [t.storeName]
    }) : e(function(t) {

    return new a((function(e, n) {

        t.transaction((function(o) {

            o.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], (function(n, o) {

                for (var r = [], i = 0; i < o.rows.length; i++) r.push(o.rows.item(i).name);
                e({

                    db: t,
                    storeNames: r
                })
        }), (function(t, e) {

        n(e)
    }))
}), (function(t) {

n(t)
}))
}))
}(o))
})).then((function(t) {

return new a((function(e, n) {

    t.db.transaction((function(o) {

        function r(t) {

            return new a((function(e, n) {

                o.executeSql("DROP TABLE IF EXISTS " + t, [], (function() {

                    e()
                }), (function(t, e) {

                n(e)
            }))
    }))
}
for (var i = [], s = 0, l = t.storeNames.length; s < l; s++) i.push(r(t.storeNames[s]));
a.all(i).then((function() {

    e()
})).catch((function(t) {

n(t)
}))
}), (function(t) {

n(t)
}))
}))
})) : a.reject("Invalid arguments"), e), o
}
};

function $(t, e) {

    var n = t.name + "/";
    return t.storeName  ! ==   e.storeName  &&  (n  +=  t.storeName + "/"), n
}

function tt() {

    return ! function() {

        var t = "_localforage_support_test";
        try {

            return localStorage.setItem(t, !0), localStorage.removeItem(t), !1
        } catch (t) {

        return !0
    }
}()  ||  localStorage.length > 0
}
var et = {

    _driver: "localStorageWrapper",
    _initStorage: function(t) {

        var e = {
        };
    if (t)
    for (var n in t) e[n] = t[n];
    return e.keyPrefix = $(t, this._defaultConfig), tt() ? (this._dbInfo = e, e.serializer = X, a.resolve()) : a.reject()
},
_support: function() {

    try {

        return "undefined"  !=  typeof localStorage  &&  "setItem" in localStorage  &&  !!localStorage.setItem
    } catch (t) {

    return !1
}
}(),
iterate: function(t, e) {

    var n = this,
    o = n.ready().then((function() {

        for (var e = n._dbInfo, o = e.keyPrefix, r = o.length, i = localStorage.length, a = 1, s = 0; s < i; s++) {

            var l = localStorage.key(s);
            if (0   == =  l.indexOf(o)) {

                var c = localStorage.getItem(l);
                if (c  &&  (c = e.serializer.deserialize(c)), void 0  ! ==   (c = t(c, l.substring(r), a++))) return c
            }
    }
}));
return s(o, e), o
},
getItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = n.ready().then((function() {

        var e = n._dbInfo,
        o = localStorage.getItem(e.keyPrefix + t);
        return o  &&  (o = e.serializer.deserialize(o)), o
    }));
return s(o, e), o
},
setItem: function(t, e, n) {

    var o = this;
    t = c(t);
    var r = o.ready().then((function() {

        void 0   == =  e  &&  (e = null);
        var n = e;
        return new a((function(r, i) {

            var a = o._dbInfo;
            a.serializer.serialize(e, (function(e, o) {

                if (o) i(o);
                else try {

                    localStorage.setItem(a.keyPrefix + t, e), r(n)
                } catch (t) {

                "QuotaExceededError"  ! ==   t.name  &&  "NS_ERROR_DOM_QUOTA_REACHED"  ! ==   t.name  ||  i(t), i(t)
            }
    }))
}))
}));
return s(r, n), r
},
removeItem: function(t, e) {

    var n = this;
    t = c(t);
    var o = n.ready().then((function() {

        var e = n._dbInfo;
        localStorage.removeItem(e.keyPrefix + t)
    }));
return s(o, e), o
},
clear: function(t) {

    var e = this,
    n = e.ready().then((function() {

        for (var t = e._dbInfo.keyPrefix, n = localStorage.length - 1; n  >=  0; n--) {

            var o = localStorage.key(n);
            0   == =  o.indexOf(t)  &&  localStorage.removeItem(o)
        }
}));
return s(n, t), n
},
length: function(t) {

    var e = this.keys().then((function(t) {

        return t.length
    }));
return s(e, t), e
},
key: function(t, e) {

    var n = this,
    o = n.ready().then((function() {

        var e, o = n._dbInfo;
        try {

            e = localStorage.key(t)
        } catch (t) {

        e = null
    }
return e  &&  (e = e.substring(o.keyPrefix.length)), e
}));
return s(o, e), o
},
keys: function(t) {

    var e = this,
    n = e.ready().then((function() {

        for (var t = e._dbInfo, n = localStorage.length, o = [], r = 0; r < n; r++) {

            var i = localStorage.key(r);
            0   == =  i.indexOf(t.keyPrefix)  &&  o.push(i.substring(t.keyPrefix.length))
        }
    return o
}));
return s(n, t), n
},
dropInstance: function(t, e) {

    if (e = u.apply(this, arguments), !(t = "function"  !=  typeof t  &&  t  ||  {
    }).name) {

    var n = this.config();
    t.name = t.name  ||  n.name, t.storeName = t.storeName  ||  n.storeName
}
var o, r = this;
return o = t.name ? new a((function(e) {

    t.storeName ? e($(t, r._defaultConfig)) : e(t.name + "/")
})).then((function(t) {

for (var e = localStorage.length - 1; e  >=  0; e--) {

    var n = localStorage.key(e);
    0   == =  n.indexOf(t)  &&  localStorage.removeItem(n)
}
})) : a.reject("Invalid arguments"), s(o, e), o
}
},
nt = function(t, e) {

    for (var n = t.length, o = 0; o < n;) {

        if ((r = t[o])   == =  (i = e)  ||  "number"  ==  typeof r  &&  "number"  ==  typeof i  &&  isNaN(r)  &&  isNaN(i)) return !0;
        o++
    }
var r, i;
return !1
},
ot = Array.isArray  ||  function(t) {

    return "[object Array]"   == =  Object.prototype.toString.call(t)
},
rt = {
},
it = {
},
at = {

    INDEXEDDB: I,
    WEBSQL: Q,
    LOCALSTORAGE: et
},
st = [at.INDEXEDDB._driver, at.WEBSQL._driver, at.LOCALSTORAGE._driver],
lt = ["dropInstance"],
ct = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(lt),
ut = {

    description: "",
    driver: st.slice(),
    name: "localforage",
    size: 4980736,
    storeName: "keyvaluepairs",
    version: 1
};

function ht(t, e) {

    t[e] = function() {

        var n = arguments;
        return t.ready().then((function() {

            return t[e].apply(t, n)
        }))
}
}

function pt() {

    for (var t = 1; t < arguments.length; t++) {

        var e = arguments[t];
        if (e)
        for (var n in e) e.hasOwnProperty(n)  &&  (ot(e[n]) ? arguments[0][n] = e[n].slice() : arguments[0][n] = e[n])
    }
return arguments[0]
}
var dt = function() {

    function t(e) {

        for (var n in function(t, e) {

            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
        }(this, t), at)
    if (at.hasOwnProperty(n)) {

        var o = at[n],
        r = o._driver;
        this[n] = r, rt[r]  ||  this.defineDriver(o)
    }
this._defaultConfig = pt({
}, ut), this._config = pt({
}, this._defaultConfig, e), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch((function() {
}))
}
return t.prototype.config = function(t) {

    if ("object"   == =  (void 0   == =  t ? "undefined" : o(t))) {

        if (this._ready) return new Error("Can't call config() after localforage has been used.");
        for (var e in t) {

            if ("storeName"   == =  e  &&  (t[e] = t[e].replace(/\W/g, "_")), "version"   == =  e  &&  "number"  !=  typeof t[e]) return new Error("Database version must be a number.");
            this._config[e] = t[e]
        }
    return !("driver" in t)  ||  !t.driver  ||  this.setDriver(this._config.driver)
}
return "string"  ==  typeof t ? this._config[t] : this._config
}, t.prototype.defineDriver = function(t, e, n) {

var o = new a((function(e, n) {

    try {

        var o = t._driver,
        r = new Error("Custom driver not compliant;
        see https://mozilla.github.io/localForage/#definedriver");
        if (!t._driver) return void n(r);
        for (var i = ct.concat("_initStorage"), l = 0, c = i.length; l < c; l++) {

            var u = i[l];
            if ((!nt(lt, u)  ||  t[u])  &&  "function"  !=  typeof t[u]) return void n(r)
        }! function() {

        for (// Class: e
var e = function(t) {

            return function() {

                var e = new Error("Method " + t + " is not implemented by the current driver"),
                n = a.reject(e);
                return s(n, arguments[arguments.length - 1]), n
            }
    }, n = 0, o = lt.length; n < o; n++) {

    var r = lt[n];
    t[r]  ||  (t[r] = e(r))
}
}();
var h = function(n) {

    rt[o]  &&  console.info("Redefining LocalForage driver: " + o), rt[o] = t, it[o] = n, e()
};
"_support" in t ? t._support  &&  "function"  ==  typeof t._support ? t._support().then(h, n) : h(!!t._support) : h(!0)
} catch (t) {

n(t)
}
}));
return l(o, e, n), o
}, t.prototype.driver = function() {

return this._driver  ||  null
}, t.prototype.getDriver = function(t, e, n) {

var o = rt[t] ? a.resolve(rt[t]) : a.reject(new Error("Driver not found."));
return l(o, e, n), o
}, t.prototype.getSerializer = function(t) {

var e = a.resolve(X);
return l(e, t), e
}, t.prototype.ready = function(t) {

var e = this,
n = e._driverSet.then((function() {

    return null   == =  e._ready  &&  (e._ready = e._initDriver()), e._ready
}));
return l(n, t, t), n
}, t.prototype.setDriver = function(t, e, n) {

var o = this;
ot(t)  ||  (t = [t]);
var r = this._getSupportedDrivers(t);

function i() {

    o._config.driver = o.driver()
}

function s(t) {

    return o._extend(t), i(), o._ready = o._initStorage(o._config), o._ready
}
var c = null  ! ==   this._driverSet ? this._driverSet.catch((function() {

    return a.resolve()
})) : a.resolve();
return this._driverSet = c.then((function() {

    var t = r[0];
    return o._dbInfo = null, o._ready = null, o.getDriver(t).then((function(t) {

        o._driver = t._driver, i(), o._wrapLibraryMethodsWithReady(), o._initDriver = function(t) {

            return function() {

                var e = 0;
                return function n() {

                    for (; e < t.length;) {

                        var r = t[e];
                        return e++, o._dbInfo = null, o._ready = null, o.getDriver(r).then(s).catch(n)
                    }
                i();
                var l = new Error("No available storage method found.");
                return o._driverSet = a.reject(l), o._driverSet
            }()
    }
}(r)
}))
})).catch((function() {

i();
var t = new Error("No available storage method found.");
return o._driverSet = a.reject(t), o._driverSet
})), l(this._driverSet, e, n), this._driverSet
}, t.prototype.supports = function(t) {

return !!it[t]
}, t.prototype._extend = function(t) {

pt(this, t)
}, t.prototype._getSupportedDrivers = function(t) {

for (var e = [], n = 0, o = t.length; n < o; n++) {

    var r = t[n];
    this.supports(r)  &&  e.push(r)
}
return e
}, t.prototype._wrapLibraryMethodsWithReady = function() {

for (var t = 0, e = ct.length; t < e; t++) ht(this, ct[t])
}, t.prototype.createInstance = function(e) {

return new t(e)
}, t
}(),
ft = new dt;
e.exports = ft
}, {

3: 3
}]
}, {
}, [4])(4)
},
695: function(t, e, n) {

    const {

        v4: o
    } = n(357),
r = n(83),
i = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",
a = {

    consistentLength: !0
};
let s;
const l = (t, e, n) => {

    const o = e(t.toLowerCase().replace(/-/g, ""));
    return n  &&  n.consistentLength ? o.padStart(n.shortIdLength, n.paddingChar) : o
};
t.exports = (() => {

    const t = (t, e) => {

        const n = t  ||  i,
        s = {

            ...a,
            ...e
        };
    if ([...new Set(Array.from(n))].length  ! ==   n.length) throw new Error("The provided Alphabet has duplicate characters resulting in unreliable results");
    const c = (u = n.length, Math.ceil(Math.log(2 ** 128) / Math.log(u)));
    var u;
    const h = {

        shortIdLength: c,
        consistentLength: s.consistentLength,
        paddingChar: n[0]
    },
p = r(r.HEX, n),
d = r(n, r.HEX),
f = () => l(o(), p, h),
m = {

    new: f,
    generate: f,
    uuid: o,
    fromUUID: t => l(t, p, h),
    toUUID: t => ((t, e) => {

        const n = e(t).padStart(32, "0").match(/(\w{
            8
        })(\w{
        4
    })(\w{
    4
})(\w{
4
})(\w{
12
})/);
return [n[1], n[2], n[3], n[4], n[5]].join("-")
})(t, d),
alphabet: n,
maxLength: c
};
return Object.freeze(m), m
};
return t.constants = {

    flickrBase58: i,
    cookieBase90: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+-./: <= >?@[]^_`{
        |
    }~"
}, t.uuid = o, t.generate = () => (s  ||  (s = t(i).generate), s()), t
})()
},
704: function(t, e) {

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
},
914: function(t, e) {

    "use strict";
    var n;
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.LoggerName = void 0,
(n = e.LoggerName  ||  (e.LoggerName = {
})).UserTrackLogger = "userTrackLogger",
n.ErrorLogger = "errorLogger",
n.MtopApiLogger = "mtopApiLogger",
n.PerformanceLogger = "performanceLogger"
},
285: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.loggerManager = void 0;
var i = function(t) {

    function e() {

        var e = t.call(this)  ||  this;
        return e.loggerMap = {
        },
    e.enable = !0,
    e
}
return r(e, t),
e.prototype.loggerInit = function(t) {

    if (this.loggerMap[t.name]) throw new Error("logger name '".concat(t.name, "'已经存在"));
    this.loggerMap[t.name] = t.logger,
    this.emit("logger-init", t)
},
e.prototype.getLogger = function(t) {

    return this.loggerMap[t]
},
e.prototype.setEnableStatus = function(t) {

    this.enable = t,
    Object.values(this.loggerMap).forEach((function(e) {

        return e.setEnableStatus(t)
    }))
},
e.prototype.getEnableStatus = function() {

    return this.enable
},
e
}(n(704).default);
e.loggerManager = new i,
e.default = e.loggerManager
},
448: function(t, e, n) {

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
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.ApiLogger = e.apiLoggerConfig = void 0;
var a = n(129),
s = n(914);
e.apiLoggerConfig = {

    dependLoggerList: [{

            dependLoggerName: s.LoggerName.UserTrackLogger,
            dependLength: 1,
            dependKeyList: ["traceId"]
        }]
};
var l = function(t) {

    function n(o) {

        var r = this;
        if (n.logger) return n.logger;
        o.logParamsCollecterOptions = o.logParamsCollecterOptions  ||  {
        };
    var a = i({
    }, o.logParamsCollecterOptions.collecterConfig  ||  {
});
return a.linkUserTraceId = function() {

    var t = r.dependLogMap[s.LoggerName.UserTrackLogger]  ||  [];
    return t.length ? t[t.length - 1].traceId : void 0
},
o.logParamsCollecterOptions.collecterConfig = a,
o.dependLoggerList = o.dependLoggerList  ||  e.apiLoggerConfig.dependLoggerList,
r = t.call(this, s.LoggerName.MtopApiLogger, o)  ||  this,
n.logger = r,
r
}
return r(n, t),
n
}(a.UsefulTimeLogger);
e.ApiLogger = l
},
183: function(t, e, n) {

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
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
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
e.Logger = e.LoggerEventEmitter = void 0;
var l,
c = n(909),
u = n(946),
h = n(371),
p = n(704),
d = n(761),
f = n(285);
(l = e.LoggerEventEmitter  ||  (e.LoggerEventEmitter = {
})).logBeforeCollect = "log-before-collect",
l.logCollected = "log-collected",
l.logValidated = "log-validated",
l.logBeforePushSend = "log-before-push-send",
l.logPushed = "log-pushed";
var m = function(t) {

    function e(e, n) {

        var o = t.call(this)  ||  this;
        if (o.name = e, o.logParamsCollecter = (0, c.createLogParamsCollecter)(e, n.logParamsCollecterOptions), !n.logSenderOptions) throw new Error("logSenderOptions cannot be empty");
        return o.baseValidation = n.validation  ||  [],
        o.customizedName = n.customizedName  ||  h.default.customizedName,
        o.logSender = new u.default(e, n.logSenderOptions),
        f.default.loggerInit({

            name: e,
            options: n,
            logger: o
        }),
    o.enable = void 0   == =  n.enable  ||  n.enable,
    o
}
return r(e, t),
e.prototype.push = function(t, e, n) {

    if (this.enable) {

        n = n  ||  {
        },
    e = e  ||  {
    };
try {

    e = JSON.parse(JSON.stringify(e))
} catch (t) {

e = {
}
}
return this.lastTrackLog = this.collectAndPushSend(t, e, n),
this.lastTrackLog
}
},
e.prototype.collectAndPushSend = function(t, e, n) {

    var o = n.sendNow,
    r = void 0  ! ==   o  &&  o,
    l = n.validation,
    c = void 0   == =  l ? [] : l;
    this.emit("log-before-collect", {

        logger: this,
        id: t,
        params: e,
        options: n
    });
var u = i({
}, this.logParamsCollecter.getLogParams(t, e, n));
return u[this.customizedName] = e,
this.emit("log-collected", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
d.default.validate(s(s([], a(c), !1), a(this.baseValidation), !1), u),
this.emit("log-validated", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
n.notSend  ||  (this.emit("log-before-push-send", {

    logger: this,
    id: t,
    params: u,
    options: n
}), u = JSON.parse(JSON.stringify(u)), this.logSender.push(u, r)),
this.emit("log-pushed", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
u
},
e.prototype.send = function() {

    this.logSender.send()
},
e.prototype.pauseSend = function() {

    this.logSender.pause()
},
e.prototype.startSend = function() {

    this.logSender.start()
},
e.prototype.setEnableStatus = function(t) {

    this.enable = t
},
e.prototype.getEnableStatus = function() {

    return this.enable
},
e.prototype.getLastTrackLog = function() {

    return this.lastTrackLog
},
e
}(p.default);
e.Logger = m
},
906: function(t, e, n) {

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
i = this  &&  this.__read  ||  function(t, e) {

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
a = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.UseDependOtherLogger = e.DependOtherLogger = void 0;
var s = n(47),
l = n(285),
c = n(63),
u = function(t) {

    function e(e, n) {

        var o = t.call(this, e, n)  ||  this;
        return o.dependLogMap = {
        },
    o.dependLoggerList = n.dependLoggerList  ||  [],
    o.init(),
    o
}
return r(e, t),
e.prototype.init = function() {

    var t = this;
    this.dependLoggerList.forEach((function(e) {

        new Promise((function(t) {

            var n = l.default.getLogger(e.dependLoggerName);
            if (n) return t(n);
            var o = function(r) {

                r.name   == =  e.dependLoggerName  &&  (n = r.logger, l.default.off("logger-init", o), t(n))
            };
        l.default.on("logger-init", o)
    })).then((function(n) {

    n.on("log-pushed", (function(n) {

        t.addDependLog(n, e.dependLoggerName)
    }))
}))
}))
},
e.prototype.addDependLog = function(t, e) {

    var n = this.computerDependLog(t.params  ||  {
    }, e);
if (n) {

    this.dependLogMap[e] = this.dependLogMap[e]  ||  [],
    this.dependLogMap[e].push(n);
    var o = this.dependLoggerList.find((function(t) {

        return t.dependLoggerName   == =  e
    }))  ||  {
};
o.dependLength  &&  this.dependLogMap[e].length > o.dependLength  &&  this.dependLogMap[e].splice(0, this.dependLogMap[e].length - o.dependLength)
}
},
e.prototype.computerDependLog = function(t, e) {

    var n,
    o = this.dependLoggerList.find((function(t) {

        return t.dependLoggerName   == =  e
    }));
if (o) return o.dependKeyList ? (n = {
}, o.dependKeyList.forEach((function(e) {

return (0, c.setKeyValue)(n, e, (0, c.getKeyValue)(t, e))
}))) : n = JSON.parse(JSON.stringify(t)),
o.exceptionKeyList  &&  o.exceptionKeyList.forEach((function(t) {

    return (0, c.deleteKey)(n, t)
})),
n
},
e
}(s.ExtendLogger);
e.DependOtherLogger = u;
var h = function(t) {

    function e(e, n) {

        var o = t.call(this, e, n)  ||  this;
        return o.dependKey = n.dependKey  ||  "",
        o.on("log-before-collect", o.beforeCollect),
        o
    }
return r(e, t),
e.prototype.beforeCollect = function(t) {

    var e = t.logger,
    n = t.id,
    o = t.params,
    r = t.options,
    i = this.getUseLog({

        logger: e,
        id: n,
        params: o,
        options: r
    });
i  &&  (o[this.dependKey] = i)
},
e.prototype.getDependLog = function() {

    var t = [];
    return Object.values(this.dependLogMap).forEach((function(e) {

        t = a(a([], i(t), !1), i(e), !1)
    })),
t.sort((function(t, e) {

    return t.currentTime  ||  0 - e.currentTime  ||  0
}))
},
e.prototype.getUseLog = function(t) {

    return this.getDependLog()
},
e
}(u);
e.UseDependOtherLogger = h
},
751: function(t, e, n) {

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
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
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
e.ErrorLogger = void 0;
var l = n(906),
c = n(914),
u = n(63),
h = function(t) {

    function e(e) {

        var n = this;
        return e.dependKey = "beforeUserTracks",
        (n = t.call(this, c.LoggerName.ErrorLogger, e)  ||  this).unhandledrejection = n.withEnable(n.unhandledrejection, n),
        n.onerror = n.withEnable(n.onerror, n),
        window.addEventListener("unhandledrejection", n.unhandledrejection),
        window.addEventListener("error", n.onerror, !0),
        n
    }
return r(e, t),
e.prototype.withEnable = function(t, e) {

    return function() {

        for (var n = [], o = 0; o < arguments.length; o++) n[o] = arguments[o];
        if ((e = e  ||  this).enable) return t.call.apply(t, s([e], a(n), !1))
    }
},
e.prototype.unload = function() {

    window.removeEventListener("unhandledrejection", this.unhandledrejection),
    window.removeEventListener("error", this.onerror, !0)
},
e.prototype.push = function(e, n, o) {

    return (null  ==  (n = n  ||  {
    }) ? void 0 : n.errorStack) instanceof Error  &&  !n.type  &&  (n.type = n.errorStack.name),
e  ||  "string"  !=  typeof n.errorStack  ||  (e = this.getIDFromErrorMessage(n.errorStack)  ||  ""),
!e  &&  n.errorStack instanceof Error  &&  (e = this.getIDFromErrorMessage(n.errorStack.message)  ||  ""),
n.errorStack = this.handleErrorStack(n.errorStack),
(o = o  ||  {
}).sendNow = void 0   == =  o.sendNow  ||  o.sendNow,
t.prototype.push.call(this, e, n, o)
},
e.prototype.onerror = function(t) {

    if (t  &&  !this.excludeError(t)) {

        var e,
        n = (0, u.copyObject)(t, ["message", "filename", "error", "lineno", "colno"])  ||  {
        },
    o = (t.error  ||  {
    }).message  ||  t.message,
r = this.getIDFromErrorMessage(o);
if (!r) {

    var i = this.getResourcesErrorInfo(t);
    r = null  ==  i ? void 0 : i.id,
    Object.assign(n, null  ==  i ? void 0 : i.errorInfo)
}
r  &&  (t.error instanceof Error  &&  (e = t.error), this.push(r, {

    errorStack: e,
    errorInfo: n,
    group: "onError",
    description: "系统错误"
}, {
}))
}
},
e.prototype.excludeError = function(t) {

    var e,
    n;
    return !!(null   == =  (n = null   == =  (e = null  ==  t ? void 0 : t.filename)  ||  void 0   == =  e ? void 0 : e.includes)  ||  void 0   == =  n ? void 0 : n.call(e, "chrome-extension://"))
},
e.prototype.getResourcesErrorInfo = function(t) {

    var e;
    return t.target  &&  (t.target instanceof HTMLImageElement  ||  t.target instanceof HTMLScriptElement  ||  t.target instanceof HTMLIFrameElement)  &&  t.target.src  &&  t.target.src  ! ==   (null   == =  (e = null   == =  window  ||  void 0   == =  window ? void 0 : window.location)  ||  void 0   == =  e ? void 0 : e.href) ? {

        id: this.getIDFromErrorMessage("资源加载错误"),
        errorInfo: i({

            domPath: this.computerParentPath(t.target)
        }, (0, u.copyObject)(t.target, ["src"])  ||  {
    })
} : {
}
},
e.prototype.computerParentPath = function(t, e) {

    function n(t) {

        return t.tagName.toLocaleLowerCase() + ((e = t.className) ? e.split(" ").filter((function(t) {

            return !!t
        })).map((function(t) {

        return ".".concat(t)
    })).join("") : "") + (t.id ? "#".concat(t.id) : "");
var e
}
void 0   == =  e  &&  (e = 5);
for (var o = n(t), r = 0; t.parentElement  &&  r < e;) r++,
o = o + " < " + n(t = t.parentElement);
return o
},
e.prototype.copyObject = function(t, e) {

    var n = {
    };
return e.forEach((function(e) {

    return n[e] = t[e]
})),
n
},
e.prototype.unhandledrejection = function(t) {

    var e,
    n,
    o;
    if (t.reason  &&  t.reason instanceof Error) e = t.reason,
    o = this.getIDFromErrorMessage(t.reason.message);
    else if (t.reason  &&  t.reason instanceof Event) n = {

        message: "未处理的事件reject",
        name: t.reason.type
    };
else {

    var r = t.reason ? JSON.stringify(t.reason) : "reject未返回相关信息";
    n = {

        message: r
    },
"{
}"  ! ==   r  &&  (o = this.getIDFromErrorMessage(r))
}
o = o  ||  "unhandledrejection";
var i = {

    description: "未处理的reject",
    errorStack: e,
    errorInfo: n,
    group: "unhandledrejection"
};
this.push(o, i, {
})
},
e.prototype.handleErrorStack = function(t) {

    if (t) {

        if (t instanceof Error) return this.handleError(t);
        if ("string"  ==  typeof t) {

            var e = new Error;
            return e.stack = t,
            this.handleError(e)
        }
    return t
}
},
e.prototype.handleError = function(t) {

    return {

        error: {

            name: t.name,
            message: t.message  ||  t.toString(),
            stack: t.stack
        }
}
},
e.prototype.handleErrorMessage = function(t) {

    return {

        error: {

            name: "Error",
            message: "",
            stack: t
        }
}
},
e.prototype.getIDFromErrorMessage = function(t) {

    if (t) {

        var e = t.indexOf("\n");
        return (-1   == =  e  ||  e > 200)  &&  (e = 200),
        t.substring(0, e)
    }
},
e
}(l.UseDependOtherLogger);
e.ErrorLogger = h
},
47: function(t, e, n) {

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
},
889: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__createBinding  ||  (Object.create ? function(t, e, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(e, n);
        r  &&  !("get" in r ? !e.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return e[n]
            }
    }), Object.defineProperty(t, o, r)
} : function(t, e, n, o) {

void 0   == =  o  &&  (o = n), t[o] = e[n]
}),
r = this  &&  this.__exportStar  ||  function(t, e) {

    for (var n in t) "default"   == =  n  ||  Object.prototype.hasOwnProperty.call(e, n)  ||  o(e, t, n)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
r(n(183), e),
r(n(189), e),
r(n(47), e),
r(n(906), e),
r(n(129), e),
r(n(751), e),
r(n(448), e),
r(n(72), e),
r(n(725), e)
},
725: function(t, e, n) {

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
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.PerformanceLogger = void 0;
var a = n(779),
s = n(914),
l = function(t) {

    function e(e) {

        var n = this;
        return e.loggerName = s.LoggerName.PerformanceLogger,
        (n = t.call(this, e)  ||  this).fpsUtil = new a.FpsUtil,
        n
    }
return r(e, t),
e.prototype.pushStartLog = function(e, n, o) {

    return this.fpsUtil.start(e),
    t.prototype.pushStartLog.call(this, e, n, i(i({
    }, o), {

    enableNotes: !1,
    notSend: !0
}))
},
e.prototype.pushEndLog = function(e, n, o) {

    var r = this.fpsUtil.end(e),
    a = !!r  ||  o.ignoreFpsNull;
    return (n = n  ||  {
    }).fps = r,
t.prototype.pushEndLog.call(this, e, n, i(i({
}, o), {

enableNotes: a,
actionTypeSuffix: ""
}))
},
e.prototype._pushNotSentEnd = function() {
},
e
}(n(72).UserTrackLogger);
e.PerformanceLogger = l
},
189: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.StoreLogger = void 0;
var i = function(t) {

    function e(e, n) {

        var o = t.call(this, e, n)  ||  this;
        return o.storeCount = null  ==  n ? void 0 : n.storeCount,
        o.logStoreList = [],
        o
    }
return r(e, t),
e.prototype.push = function(e, n, o) {

    var r = t.prototype.push.call(this, e, n, o);
    return r  &&  this.storeLog(r),
    r
},
e.prototype.storeLog = function(t) {

    this.storeCount  &&  (this.logStoreList.push(t), this.storeCount < this.logStoreList.length  &&  this.logStoreList.splice(0, this.logStoreList.length - this.storeCount))
},
e.prototype.getStoreLog = function(t) {

    t = t  ||  this.logStoreList.length;
    var e = Math.max(0, this.logStoreList.length - t);
    return this.logStoreList.slice(e, this.logStoreList.length)
},
e
}(n(183).Logger);
e.StoreLogger = i
},
129: function(t, e, n) {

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
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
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
e.createLogger = e.UsefulTimeLogger = e.LogTriggerType = void 0;
var l,
c = n(371),
u = n(336),
h = n(906),
p = n(281);
! function(t) {

    t.START = "start",
    t.END = "end",
    t.TRIGGER = "trigger"
}(l = e.LogTriggerType  ||  (e.LogTriggerType = {
}));
var d = function(t) {

    function e(e, n) {

        var o,
        r = t.call(this, e, n)  ||  this;
        return r.timeStartLogList = [],
        r.performanceTimeStartLogList = [],
        r.freeTimeList = [],
        r.performanceFreeTimeList = [],
        r.freeTimeThreshold = n  &&  n.freeTimeThreshold  ||  c.default.freeTimeThreshold,
        r._userOperation = r._userOperation.bind(r),
        r._unload = r._unload.bind(r),
        r._initEventListener(),
        r.onClose = n.onClose,
        r.pushLogMap = ((o = {
        })[l.START] = r.pushStartLog.bind(r), o[l.END] = r.pushEndLog.bind(r), o[l.TRIGGER] = r._pushLog.bind(r), o),
    r.initLastNotEndLog(),
    r
}
return r(e, t),
e.prototype.push = function(t, e, n) {

    e = i({
    }, e  ||  {
}),
(n = n  ||  {
}).currentTime = n.currentTime  ||  Date.now(),
n.performanceCurrentTime = n.performanceCurrentTime  ||  (0, u.performanceDateNow)();
var o = null,
r = n.triggerType,
a = void 0   == =  r ? l.TRIGGER : r,
s = this.pushLogMap[a];
return s  &&  (o = s(t, e, n)),
this.timeStartLogList.length ? this._startFreeTimer() : this.freeTimeList = [],
o
},
e.prototype.initLastNotEndLog = function() {

    var t = this,
    e = new p.default(this.getNotEndLogStorageName(), {

        storageType: p.StorageTypes.localStorage
    });
e.get("not-send").then((function(n) {

    e.clear("not-send"), n  &&  n.forEach((function(e) {

        t.logSender.push(e, !1)
    }))
}))
},
e.prototype.pushStartLog = function(t, e, n) {

    var o = n.enableNotes,
    r = void 0   == =  o  ||  o,
    i = n.actionTypeSuffix;
    n.noDuration  ||  (this.timeStartLogList.push({

        name: t,
        params: e,
        options: n,
        endParamsCallback: n.endParamsCallback,
        timestamp: n.currentTime  ||  Date.now()
    }), this.performanceTimeStartLogList.push({

    name: t,
    params: e,
    options: n,
    endParamsCallback: n.endParamsCallback,
    timestamp: n.performanceCurrentTime  ||  (0, u.performanceDateNow)()
}));
var a = null  !=  i ? i : ".Start";
return r  &&  this._pushLog("".concat(t).concat(a), e, n)
},
e.prototype.pushEndLog = function(t, e, n) {

    var o,
    r = n.noDuration,
    i = n.enableNotes,
    l = void 0   == =  i  ||  i,
    c = this.getValidation();
    if (n.validation  ||  (n.validation = []), c  &&  (n.validation = n.validation.concat(c)), this.timeStartLogList  &&  !r) {

        var h = this._getStartLog(t, this.timeStartLogList),
        p = n.currentTime  ||  Date.now();
        if (h) {

            var d = s([], a(this.freeTimeList), !1);
            this.freeStartTimestamp  &&  d.push({

                startTimestamp: this.freeStartTimestamp,
                endTimestamp: p,
                duration: p - this.freeStartTimestamp
            });
        var f = this._computerFreeDuration(h.timestamp, p, d);
        e.duration = p - h.timestamp,
        e.realDuration = p - h.timestamp - f
    } else e.duration = 0,
e.realDuration = 0
}
this.performanceTimeStartLogList  &&  !r  &&  (h = this._getStartLog(t, this.performanceTimeStartLogList), p = n.performanceCurrentTime  ||  (0, u.performanceDateNow)(), h ? (d = s([], a(this.performanceFreeTimeList), !1), this.performanceFreeStartTimestamp  &&  d.push({

    startTimestamp: this.performanceFreeStartTimestamp,
    endTimestamp: p,
    duration: p - this.performanceFreeStartTimestamp
}), f = this._computerFreeDuration(h.timestamp, p, d), e.performanceDuration = p - h.timestamp, e.performanceRealDuration = p - h.timestamp - f) : (e.performanceDuration = 0, e.performanceRealDuration = 0)),
this._removeStartLog(t);
var m = null  ! ==   (o = null  ==  n ? void 0 : n.actionTypeSuffix)  &&  void 0  ! ==   o ? o : ".End";
return l  &&  this._pushLog("".concat(t).concat(m), e, n)
},
e.prototype.getValidation = function() {

    return [{

            field: "".concat(this.customizedName, ".duration"),
            check: function(t) {

                return t  >=  0 ? {

                    error: ""
                } : {

                error: "不能为负"
            }
    }
},
{

    field: "".concat(this.customizedName, ".realDuration"),
    check: function(t) {

        return t  >=  0 ? {

            error: ""
        } : {

        error: "不能为负"
    }
}
}]
},
e.prototype._pushLog = function(e, n, o) {

    return n = i({
    }, n),
t.prototype.push.call(this, e, n, o)
},
e.prototype._getStartLog = function(t, e) {

    for (var n = null, o = e.length - 1; o  >=  0; o--) {

        var r = e[o];
        if (t   == =  r.name) {

            n = r;
            break
        }
}
return n
},
e.prototype._removeStartLog = function(t) {

    this.timeStartLogList = this.timeStartLogList.filter((function(e) {

        return e.name  !=  t
    })),
this.performanceTimeStartLogList = this.performanceTimeStartLogList.filter((function(e) {

    return e.name  !=  t
}))
},
e.prototype._computerFreeDuration = function(t, e, n) {

    return n.reduce((function(n, o) {

        if (o.endTimestamp  <=  t  ||  o.startTimestamp  >=  e) return n;
        var r = 0;
        return o.endTimestamp  <=  e  &&  o.startTimestamp  >=  t ? r = o.duration : o.endTimestamp > t  &&  o.startTimestamp  <=  t  &&  o.endTimestamp < e ? r = o.endTimestamp - t : o.endTimestamp > e  &&  o.startTimestamp < e  &&  o.startTimestamp > t ? r = e - o.startTimestamp : o.startTimestamp  <=  t  &&  o.endTimestamp  >=  e  &&  (r = e - t), n + r
    }), 0)
},
e.prototype._userOperation = function() {

    if (this.freeTimer  &&  (window.clearTimeout(this.freeTimer), this.freeTimer = null), this.freeStartTimestamp) {

        var t = this.freeStartTimestamp,
        e = Date.now();
        this.timeStartLogList.length  &&  this.freeTimeList.push({

            startTimestamp: t,
            endTimestamp: e,
            duration: e - t
        }),
    this.freeStartTimestamp = null
}
this.performanceFreeStartTimestamp  &&  (t = this.performanceFreeStartTimestamp, e = (0, u.performanceDateNow)(), this.performanceTimeStartLogList.length  &&  this.performanceFreeTimeList.push({

    startTimestamp: t,
    endTimestamp: e,
    duration: e - t
}), this.performanceFreeStartTimestamp = null),
this.timeStartLogList.length  &&  this._startFreeTimer()
},
e.prototype._startFreeTimer = function() {

    var t = this,
    e = Date.now(),
    n = (0, u.performanceDateNow)();
    !this.freeTimer  &&  (this.freeTimer = window.setTimeout((function() {

        t.freeTimer = null, t.freeStartTimestamp = e, t.performanceFreeStartTimestamp = n
    }), this.freeTimeThreshold))
},
e.prototype._initEventListener = function() {

    window.addEventListener("keydown", this._userOperation, !0),
    window.addEventListener("mousedown", this._userOperation, !0),
    window.addEventListener("beforeunload", this._unload)
},
e.prototype.destroy = function() {

    this.freeTimer  &&  (clearTimeout(this.freeTimer), this.freeTimer = null),
    window.removeEventListener("keydown", this._userOperation, !0),
    window.removeEventListener("mousedown", this._userOperation, !0),
    window.removeEventListener("beforeunload", this._unload)
},
e.prototype._unload = function() {

    this.emit("before-close", {

        timeStartLogList: this.timeStartLogList
    }),
this._pushNotSentEnd(this.freeTimeList, Date.now(), (0, u.performanceDateNow)()),
this.emit("close", {

    timeStartLogList: this.timeStartLogList
}),
this.destroy()
},
e.prototype._pushNotSentEnd = function(t, e, n) {

    if (this.enable) {

        this.pauseSend();
        for (var o = []; this.timeStartLogList.length > 0;) {

            var r,
            c = this.timeStartLogList[this.timeStartLogList.length - 1];
            r = c.endParamsCallback ? i(i({
            }, c.endParamsCallback(c.name, c.params, c.options)  ||  {
        }), {

        extendText: "关闭软件"
    }) : i(i({
}, c.params  ||  {
}), {

extendText: "关闭软件"
});
var u = this.push(c.name, r, {

    notSend: !0,
    triggerType: l.END,
    currentTime: e,
    performanceCurrentTime: n
});
o.push(u)
}
if (this.onClose) {

    var h = this.onClose();
    h  &&  (u = this.push(h.name, h.params, {

        notSend: !0,
        currentTime: e,
        performanceCurrentTime: n
    }), o.push(u))
}
if (o.length) {

    var d = new p.default(this.getNotEndLogStorageName(), {

        storageType: p.StorageTypes.localStorage
    });
d.get("not-send", (function(t) {

    o = s(s([], a(t  ||  []), !1), a(o), !1), d.set("not-send", o)
}))
}
}
},
e.prototype.getNotEndLogStorageName = function() {

    return "".concat(this.name, "-notEnd")
},
e
}(h.DependOtherLogger);
e.UsefulTimeLogger = d,
e.createLogger = function(t, e) {

    return new d(t, e)
}
},
72: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.UserTrackLogger = void 0;
var i = n(914),
a = function(t) {

    function e(e) {

        var n = this,
        o = e.loggerName;
        return (n = t.call(this, o  ||  i.LoggerName.UserTrackLogger, e)  ||  this).freeBetweenTimeThreshold = e.freeBetweenTimeThreshold  ||  3e5,
        n
    }
return r(e, t),
e.prototype.setEnableStatus = function(e) {

    t.prototype.setEnableStatus.call(this, e),
    this.extendLogger  &&  Object.values(this.extendLogger).forEach((function(t) {

        return t.setEnableStatus(e)
    }))
},
e.prototype.push = function(e, n, o) {

    this.emit("usertack-push-log", {

        id: e,
        params: n,
        options: o
    });
var r = o  &&  o.triggerType  ||  "";
n.betweenLogsDuration = this.getDurationBetweenLogs(r);
var i = t.prototype.push.call(this, e, n, o);
return this.emit("usertack-push-end", {

    id: e,
    params: n,
    options: o,
    log: i
}),
i
},
e.prototype.getDurationBetweenLogs = function(t) {

    var e = this.lastTrackLog,
    n = e  &&  e.customizedInfo;
    if (!e  ||  e  &&  (!e.actionType  ||  !n)  ||  "end"   == =  t) return 0;
    var o = e.currentTime,
    r = Date.now() - o;
    return r > 0  &&  r  <=  this.freeBetweenTimeThreshold ? (n.group  &&  !n.isCumulatingTime  ||  (r  +=  n.betweenLogsDuration), r) : 0
},
e
}(n(129).UsefulTimeLogger);
e.UserTrackLogger = a
},
911: function(t, e) {

    "use strict";

    function n(t) {

        return t
    }
Object.defineProperty(e, "__esModule", {

    value: !0
}),
n.collecterName = "actionType",
e.default = n
},
431: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.Collecter = void 0;
// Class: n
var n = function(t) {

    this.logName = t
};
e.Collecter = n,
n.prototype.isCollecter = !0,
e.default = n
},
355: function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    });
var o = n(428);

function r(t, e, n) {

    return {

        currentTime: n.currentTime  ||  Date.now(),
        performanceCurrentTime: n.performanceCurrentTime  ||  (0, o.performanceDateNow)()
    }
}
r.collecterName = "currentTime",
r.dataExtend = !0,
e.default = r
},
260: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(100),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t;
    return {

        pageId: a.pageId,
        page: (null   == =  (t = null   == =  window  ||  void 0   == =  window ? void 0 : window.location)  ||  void 0   == =  t ? void 0 : t.href)  ||  "",
        logName: this.logName,
        prePageId: a.config.prePageId,
        tabId: a.config.tabId
    }
},
e.collecterName = "pageId",
e.dataExtend = !0,
e
}(i.default);
e.default = s
},
187: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(735),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t,
    n;
    return window ? (e.graphicsCard = e.graphicsCard  ||  (0, a.getGraphicsCard)(), {

        platform: window.navigator  &&  window.navigator.platform,
        browserVersion: window.navigator  &&  navigator.appVersion,
        resolution: "".concat(window.screen.width, "*").concat(window.screen.height),
        devicePixelRatio: window.devicePixelRatio,
        graphicsCard: null   == =  (t = null  ==  e ? void 0 : e.graphicsCard)  ||  void 0   == =  t ? void 0 : t.graphicsCard,
        webglVersion: null   == =  (n = null  ==  e ? void 0 : e.graphicsCard)  ||  void 0   == =  n ? void 0 : n.webglVersion,
        memory: (0, a.getMemory)()
    }) : {
}
},
e.collecterName = "platformInfo",
e.graphicsCard = (0, a.getGraphicsCard)(),
e
}(i.default);
e.default = s
},
60: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(695),
s = function(t) {

    function e(e) {

        var n = t.call(this, e)  ||  this;
        return n.lastTraceId = "",
        n
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t = a.uuid(),
    e = this.lastTraceId;
    return this.lastTraceId = t,
    {

        traceId: t,
        lastTraceId: e
    }
},
e.collecterName = "traceId",
e.dataExtend = !0,
e
}(i.default);
e.default = s
},
867: function(t, e, n) {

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
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(489),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t,
    e,
    o = n.g.HSApp,
    r = null   == =  (t = null  ==  o ? void 0 : o.App)  ||  void 0   == =  t ? void 0 : t.getApp(),
    i = (0, a.getQueryStrings)(location.search),
    s = null  ==  i ? void 0 : i.env,
    l = null   == =  (e = null  ==  r ? void 0 : r.appParams)  ||  void 0   == =  e ? void 0 : e.biz,
    c = n.g.adskUser;
    return {

        umsId: (null  ==  c ? void 0 : c.uid)  ||  "",
        sessionId: (null  ==  c ? void 0 : c.sid)  ||  "",
        employeeId: null  ==  c ? void 0 : c.employeeId,
        site: (null  ==  c ? void 0 : c.site)  ||  "",
        biz: l  ||  "sjj",
        domain: s
    }
},
e.getVaildator = function() {

    return [{

            field: "userInfo.biz",
            check: function(t) {

                return ["sjj",
                    "tpzz",
                    "global"].includes(t) ? {
                } : {

                error: "不在取值内"
            }
    }
},
{

    field: "userInfo.domain",
    check: function(t) {

        return /^[A-Za-z]*$/.test(t) ? {
        } : {

        error: "domain需为纯字母"
    }
}
}]
},
e.collecterName = "userInfo",
e
}(i.default);
e.default = s
},
909: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__assign  ||  function() {

        return o = Object.assign  ||  function(t) {

            for (var e, n = 1, o = arguments.length; n < o; n++)
            for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
            return t
        },
    o.apply(this, arguments)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.createLogParamsCollecter = e.LogParamsCollecter = void 0;
var r = n(224),
i = function() {

    function t(t, e) {

        var n = (e = e  ||  {
        }).collecterConfig  ||  {
    };
this.getterMap = new Map,
this.collecterMap = new Map,
this.initGetter(n),
this.initCollecter(t, n)
}
return t.prototype.initGetter = function(t) {

    for (var e in this.getterMap = new Map, t) {

        var n = t[e];
        "object"  ==  typeof n  &&  n.getter  &&  this.getterMap.set(e, n.getter)
    }
},
t.prototype.initCollecter = function(t, e) {

    this.collecterMap = new Map;
    var n = o({
    }, r.default);
for (var i in e) !1  ! ==   (a = e[i]) ? a instanceof Function  &&  (n[i] = a) : delete n[i];
for (var i in n) {

    var a;
    (a = n[i]).prototype  &&  a.prototype.isCollecter  &&  (a = new a(t, e[i])),
    this.collecterMap.set(i, a)
}
},
t.prototype.registerCollecter = function(t, e) {

    this.collecterMap.set(t, e)
},
t.prototype.getLogParams = function(t, e, n) {

    var r = this,
    i = {
    };
return this.collecterMap.forEach((function(a, s) {

    var l = a.getLogParams ? a.getLogParams(t, e) : a(t, e, n),
    c = r.getterMap.get(s);
    c instanceof Function  &&  (c = c(t, e, n)), c  &&  (l = o(o({
    }, l), c)), a.dataExtend  ||  a.constructor.dataExtend ? i = Object.assign(i, l) : i[s] = l
})),
i
},
t
}();
e.LogParamsCollecter = i,
e.createLogParamsCollecter = function(t, e) {

    return new i(t, e)
}
},
224: function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.collecterDecortator = void 0;
var o = n(431),
r = n(676),
i = {
};
r.keys().forEach((function(t) {

    var e = r(t).default,
    n = e.collecterName;
    n  &&  !i[n]  &&  (i[n] = e)
})),
e.collecterDecortator = function(t) {

    return function(e) {

        e.prototype instanceof o.default ? (t = t  ||  e.collecterName  ||  "")  &&  (i[t] = e) : console.error("".concat(e.name, " not Collecter;
        nead Inheritance Collecter"))
    }
},
e.default = i
},
379: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__read  ||  function(t, e) {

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
r = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.LogCache = void 0;
var i = n(281),
a = n(100),
s = function() {

    function t(t, e) {

        var n = this;
        this.aliveTime = 6e5,
        this.isInitialized = !1,
        this.name = t,
        this.pageId = a.config.pageId,
        this.queue = [],
        this.sendQueue = [],
        this.storageIng = !1,
        this.isReSetStore = !1,
        this.unload = this.unload.bind(this),
        this.storage = new i.default("logger", {

            storageType: e  ||  i.StorageTypes.localforageStorage
        }),
    this.startLive(),
    setTimeout((function() {

        n.initLasterQueue()
    }), 1e3)
}
return t.prototype.startLive = function() {

    window.addEventListener("beforeunload", this.unload),
    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: Date.now()
    })),
setInterval((function() {

    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: Date.now()
    }))
}), this.aliveTime)
},
t.prototype.unload = function() {

    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: 0
    })),
window.removeEventListener("beforeunload", this.unload)
},
Object.defineProperty(t.prototype, "key", {

    get: function() {

        return "".concat(this.name, "-").concat(this.pageId)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(t.prototype, "sendingKey", {

    get: function() {

        return "".concat(this.name, "-sending-").concat(this.pageId)
    },
enumerable: !1,
configurable: !0
}),
t.prototype.getLasterQuery = function(t) {

    var e = this;
    return this.storage.get(t).then((function(n) {

        return e.storage.clear(t).then((function() {

            return n
        })).catch((function() {

        return []
    }))
})).catch((function() {

return []
}))
},
t.prototype.initLasterQueue = function() {

    var t = this,
    e = Date.now();
    this.storage.keys().then((function(n) {

        var i = [];
        return n.forEach((function(n) {

            if (n  ! ==   "".concat(t.name, "-").concat(a.config.prePageId)  &&  n  ! ==   "".concat(t.name, "-sending-").concat(a.config.prePageId))
            for (var o = [t.name, "".concat(t.name, "-sending")], r = 0; r < o.length; r++) {

                var s = o[r];
                if (n.startsWith(s)) {

                    var l = n.replace(s + "-", ""),
                    c = window.localStorage.getItem("logger.".concat(l)),
                    u = c  &&  JSON.parse(c).time  ||  0;
                    e - u > 2 * t.aliveTime  &&  (i.push(t.getLasterQuery(n)), localStorage.removeItem("logger.".concat(l)));
                    break
                }
        } else i.push(t.getLasterQuery(n))
})), t.clearLasterAlive(e), Promise.all(i).then((function(e) {

var n = [];
e.forEach((function(t) {

    t  &&  (n = r(r([], o(n), !1), o(t), !1))
})), t.addItems(n, !0)
}))
})).finally((function() {

t.isInitialized = !0
}))
},
t.prototype.clearLasterAlive = function(t) {

    for (var e = window.localStorage.length, n = 0; n < e; n++) {

        var o = window.localStorage.key(n);
        if (null  ==  o ? void 0 : o.startsWith("logger.")) {

            var r = window.localStorage.getItem(o);
            r  &&  t - JSON.parse(r).time > 2 * this.aliveTime  &&  window.localStorage.removeItem(o)
        }
}
},
t.prototype.addItems = function(t, e) {

    void 0   == =  e  &&  (e = !1),
    this.queue = e ? r(r([], o(t), !1), o(this.queue), !1) : r(r([], o(this.queue), !1), o(t), !1),
    this.storageQueue()
},
t.prototype.setItems = function(t) {

    this.queue = t,
    this.storageQueue()
},
t.prototype.clearItems = function() {

    this.queue = [],
    this.storageQueue()
},
t.prototype.moveItemsToSend = function(t) {

    var e = this;
    return this.sendQueue.length  >=  t ? Promise.resolve(this.sendQueue) : (t  -=  this.sendQueue.length, this.sendQueue = r(r([], o(this.sendQueue), !1), o(this.queue.splice(0, t)), !1), this.storageQueue(), this.storage.set(this.sendingKey, this.sendQueue).catch((function() {
    })).then((function() {

    return e.sendQueue
})))
},
t.prototype.clearSendingQueue = function() {

    return this.sendQueue = [],
    this.storage.clear(this.sendingKey)
},
t.prototype.storageQueue = function() {

    var t = this;
    this.storageIng ? this.isReSetStore = !0 : (this.storageIng = !0, (this.queue.length ? this.storage.set(this.key, this.queue) : this.storage.clear(this.key)).catch((function() {
    })).finally((function() {

    t.storageIng = !1, t.isReSetStore  &&  (t.isReSetStore = !1, t.storageQueue())
})))
},
t
}();
e.LogCache = s
},
946: function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    });
var o = n(371),
r = n(379),
i = function() {

    function t(t, e) {

        this.sendErrorCount = 0,
        this.MaxSendErrorCount = 5,
        this.isPause = !1,
        this.sendData = e.sendData,
        this.name = t,
        this.sendingQueueSize = e.sendingQueueSize  ||  o.default.sendingQueueSize,
        this.maxSendTimeThreshold = 0  ! ==   e.maxSendTimeThreshold ? e.maxSendTimeThreshold  ||  o.default.maxSendTimeThreshold : e.maxSendTimeThreshold,
        this.sending = !1,
        this.sendNow = !1,
        this.isPause = !1,
        this.logCache = new r.LogCache(this.name, e.storageType)
    }
return t.prototype.pause = function() {

    this.isPause = !0
},
t.prototype.start = function() {

    this.isPause = !1
},
t.prototype.push = function(t, e) {

    void 0   == =  e  &&  (e = !1),
    this.logCache.addItems([t]),
    this.startSend(this.sendNow  ||  e)
},
t.prototype.startSend = function(t) {

    var e = this;
    if (void 0   == =  t  &&  (t = !1), !this.sending) return t  ||  this.logCache.queue.length  >=  this.sendingQueueSize ? (this.clearTimer(), void this.send()) : void(this.sendTimer  ||  (this.sendTimer = n.g.setTimeout((function() {

        e.send()
    }), this.maxSendTimeThreshold)));
this.sendNow = t
},
t.prototype.clearTimer = function() {

    this.sendTimer  &&  n.g.clearTimeout(this.sendTimer),
    this.sendTimer = void 0
},
t.prototype.send = function() {

    var t = this;
    if (!this.sending  &&  !this.isPause) {

        this.sending = !0,
        this.sendNow = !1,
        this.clearTimer();
        var e = Math.max(5, this.sendingQueueSize);
        this.logCache.moveItemsToSend(e).then((function(e) {

            return t.sendTask(e)
        })).then((function() {

        return t.sendErrorCount = 0, t.logCache.clearSendingQueue().catch((function() {
        }))
})).catch((function(e) {

if (console.error("send-log-data-error", e), t.sendErrorCount++, t.sendErrorCount  >=  t.MaxSendErrorCount) return t.logCache.clearSendingQueue().catch((function() {
}))
})).finally((function() {

t.sending = !1;
var e = t.sendNow;
if (t.sendNow = !1, e  ||  0   == =  t.sendErrorCount) return t.startSend(e);
t.sendErrorCount < t.MaxSendErrorCount  &&  setTimeout((function() {

    t.startSend(e)
}), 3e3)
}))
}
},
t.prototype.sendTask = function(t) {

    return t.length ? this.sendData(t) : Promise.resolve()
},
t
}();
e.default = i
},
761: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__read  ||  function(t, e) {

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
r = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(224),
a = function() {

    function t(t) {

        this.baseValidator = t
    }
return t.prototype.validate = function(t, e) {

    var n = this;
    t = t  ||  [],
    r(r([], o(this.baseValidator), !1), o(t), !1).forEach((function(t) {

        var o = t.field,
        r = n.getKeyValue(e, o),
        i = t.check(r);
        i  &&  i.error  &&  (e.exceptionDescription = e.exceptionDescription  ||  [], e.exceptionDescription.push(o))
    }))
},
t.prototype.getKeyValue = function(t, e) {

    var n = e;
    "string"  ==  typeof e  &&  (n = e.split("."));
    for (var o = 0; o < n.length; o++) {

        var r = n[o];
        if (!t[r]) return;
        t = t[r]
    }
return t
},
t
}(),
s = [];
for (var l in i.default) {

    var c = i.default[l];
    c.getVaildator  &&  (s = r(r([], o(s), !1), o(c.getVaildator()), !1))
}
e.default = new a(s)
},
838: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__createBinding  ||  (Object.create ? function(t, e, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(e, n);
        r  &&  !("get" in r ? !e.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return e[n]
            }
    }), Object.defineProperty(t, o, r)
} : function(t, e, n, o) {

void 0   == =  o  &&  (o = n), t[o] = e[n]
}),
r = this  &&  this.__exportStar  ||  function(t, e) {

    for (var n in t) "default"   == =  n  ||  Object.prototype.hasOwnProperty.call(e, n)  ||  o(e, t, n)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.loggerManager = e.performanceDateNow = e.collecterDecortator = void 0,
r(n(889), e),
r(n(431), e);
var i = n(224);
Object.defineProperty(e, "collecterDecortator", {

    enumerable: !0,
    get: function() {

        return i.collecterDecortator
    }
});
var a = n(336);
Object.defineProperty(e, "performanceDateNow", {

    enumerable: !0,
    get: function() {

        return a.performanceDateNow
    }
});
var s = n(285);
Object.defineProperty(e, "loggerManager", {

    enumerable: !0,
    get: function() {

        return s.loggerManager
    }
}),
r(n(914), e)
},
100: function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.config = e.pageId = void 0;
var o = n(695),
r = !0,
i = sessionStorage.getItem("tabId")  ||  "",
a = sessionStorage.getItem("pageId")  ||  "";
e.pageId = o.uuid(),
a  ||  (r = !1),
i  ||  (i = o.uuid(), sessionStorage.setItem("tabId", i)),
sessionStorage.setItem("pageId", e.pageId),
e.config = {

    isRefresh: r,
    pageId: e.pageId,
    prePageId: a,
    tabId: i
}
},
779: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.FpsUtil = void 0;
// Class: n
var n = function() {

    function t(t) {

        var e;
        this.fpsMap = new Map,
        this.fpsDuration = null  ! ==   (e = null  ==  t ? void 0 : t.fpsDuration)  &&  void 0  ! ==   e ? e : 500
    }
return t.prototype.start = function(t) {

    if (!this.fpsMap.has(t)) {

        var e = new o({

            fpsDuration: this.fpsDuration
        });
    e.start(),
    this.fpsMap.set(t, e)
}
},
t.prototype.end = function(t) {

    if (this.fpsMap.has(t)) {

        var e = this.fpsMap.get(t);
        if (e) return this.fpsMap.delete(t),
        e.end()
    }
},
t
}();
e.FpsUtil = n;
var o = function() {

    function t(t) {

        var e;
        this.isCounting = !1,
        this.fpsList = [],
        this.fpsDuration = null  ! ==   (e = null  ==  t ? void 0 : t.fpsDuration)  &&  void 0  ! ==   e ? e : 500,
        this.loop = this.loop.bind(this),
        this.start = this.start.bind(this),
        this.end = this.end.bind(this)
    }
return t.prototype.loop = function() {

    var t = performance.now();
    this.isCounting  &&  (this.frame++, t > this.fpsDuration + this.lastTime  &&  this.fpsPush(t), window.requestAnimationFrame(this.loop))
},
t.prototype.fpsPush = function(t) {

    if (t = t  ||  performance.now(), this.frame) {

        var e = Math.round(1e3 * this.frame / (t - this.lastTime));
        this.fpsList.push(e)
    }
this.frame = 0,
this.lastTime = t
},
t.prototype.avg = function(t) {

    return t.reduce((function(t, e) {

        return t + e
    }), 0) / t.length
},
t.prototype.start = function() {

    if (!this.isCounting) {

        this.isCounting = !0;
        var t = performance.now();
        this.lastTime = t,
        this.frame = 0,
        this.fpsList = [],
        window.requestAnimationFrame(this.loop)
    }
},
t.prototype.end = function() {

    this.isCounting = !1;
    var t = this.fpsList  ||  [];
    if (t.length) return {

        avg: Math.round(this.avg(t)),
        min: Math.min.apply(Math, t),
        max: Math.max.apply(Math, t)
    }
},
t
}()
},
428: function(t, e, n) {

    "use strict";
    var o = this  &&  this.__createBinding  ||  (Object.create ? function(t, e, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(e, n);
        r  &&  !("get" in r ? !e.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return e[n]
            }
    }), Object.defineProperty(t, o, r)
} : function(t, e, n, o) {

void 0   == =  o  &&  (o = n), t[o] = e[n]
}),
r = this  &&  this.__exportStar  ||  function(t, e) {

    for (var n in t) "default"   == =  n  ||  Object.prototype.hasOwnProperty.call(e, n)  ||  o(e, t, n)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
r(n(281), e),
r(n(336), e),
r(n(63), e),
r(n(489), e)
},
735: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.getMemory = e.getGraphicsCard = void 0,
e.getGraphicsCard = function() {

    try {

        var t = document.createElement("canvas"),
        e = "",
        n = "",
        o = ["webgl2",
            "experimental-webgl2",
            "webgl",
            "experimental-webgl"].find((function(o) {

            var r, i, a = t.getContext(o, {

                stencil: !0
            });
        if (!a) return !1;
        var s = a.getExtension("WEBGL_debug_renderer_info");
        return e = s  &&  a.getParameter(s.UNMASKED_RENDERER_WEBGL), n = a.getParameter(a.VERSION), null   == =  (i = null   == =  (r = a.getExtension("WEBGL_lose_context"))  ||  void 0   == =  r ? void 0 : r.loseContext)  ||  void 0   == =  i  ||  i.call(r), !!a
    }));
return t.remove(),
{

    graphicsCard: e,
    webglName: o,
    webglVersion: n
}
} catch (t) {

return null
}
},
e.getMemory = function() {

    return performance  &&  performance.memory ? ["jsHeapSizeLimit",
        "totalJSHeapSize",
        "usedJSHeapSize"].reduce((function(t, e) {

        return t[e] = performance.memory[e], t
    }), {
}) : null
}
},
281: function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.StorageTypes = void 0;
var o,
r = n(402);
! function(t) {

    t.localStorage = "localStorage",
    t.sessionStorage = "sessionStorage",
    t.localforageStorage = "localforageStorage"
}(o = e.StorageTypes  ||  (e.StorageTypes = {
}));
var i = function() {

    function t(t) {

        this.baseStorage = r.createInstance({

            name: t.name  ||  "sjj"
        })
}
return t.prototype.setItem = function(t, e, n) {

    return this.baseStorage.setItem(t, e, n)
},
t.prototype.getItem = function(t, e) {

    return this.baseStorage.getItem(t, e)
},
t.prototype.removeItem = function(t, e) {

    return this.baseStorage.removeItem(t, e)
},
t.prototype.keys = function(t) {

    return this.baseStorage.keys().then((function(e) {

        return t  &&  t(e), e
    }))
},
t
}(),
a = function() {

    function t(t) {

        this.baseStorage = t
    }
return t.prototype.setItem = function(t, e, n) {

    try {

        return e = JSON.stringify(e),
        this.baseStorage.setItem(t, e),
        n  &&  n(),
        Promise.resolve()
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.getItem = function(t, e) {

    try {

        var n = this.baseStorage.getItem(t),
        o = n  &&  JSON.parse(n);
        return e  &&  e(o),
        Promise.resolve(o)
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.removeItem = function(t, e) {

    try {

        return this.baseStorage.removeItem(t),
        e  &&  e(),
        Promise.resolve()
    } catch (t) {

    return Promise.reject(t)
}
},
t.prototype.keys = function(t) {

    try {

        for (var e = [], n = 0; n < this.baseStorage.length; n++) {

            var o = this.baseStorage.key(n);
            o  &&  e.push(o)
        }
    return t  &&  t(e),
    Promise.resolve(e)
} catch (t) {

return Promise.reject()
}
},
t
}(),
s = function() {

    function t(e, n) {

        this.storageName = e,
        this.storage = t.createInstance(n.storageType, {
        })
}
return t.createInstance = function(t, e) {

    return t   == =  o.localStorage ? new a(window.localStorage) : t   == =  o.sessionStorage ? new a(window.sessionStorage) : t   == =  o.localforageStorage ? new i({

        name: e.name  ||  "sjj"
    }) : new a(window.localStorage)
},
t.prototype.getRealKey = function(t) {

    return "".concat(this.storageName, "::").concat(t)
},
t.prototype.getRealStorage = function() {

    return this.storage
},
t.prototype.set = function(t, e, n) {

    return this.getRealStorage().setItem(this.getRealKey(t), e, n)
},
t.prototype.get = function(t, e) {

    return this.getRealStorage().getItem(this.getRealKey(t), e)
},
t.prototype.remove = function(t, e) {

    return this.getRealStorage().removeItem(this.getRealKey(t), e)
},
t.prototype.keys = function(t) {

    var e = this;
    return new Promise((function(n, o) {

        e.getRealStorage().keys((function(o) {

            o = (o = o  ||  []).filter((function(t) {

                return t.startsWith("".concat(e.storageName, "::"))
            })).map((function(t) {

            return t.replace("".concat(e.storageName, "::"), "")
        })), t  &&  t(o), n(o)
})).catch((function(t) {

o(t)
}))
}))
},
t
}(),
l = function() {

    function t(t, e) {

        this.options = e  ||  {
        };
    var n = window.location.hostname + "/" + t;
    this._storage = new s(n, {

        storageType: e.storageType
    })
}
return t.prototype.set = function(t, e, n) {

    return t ? this._storage.set(t, e, n) : Promise.reject()
},
t.prototype.get = function(t, e) {

    return this._storage.get(t, e)
},
t.prototype.clear = function(t, e) {

    return this._storage.remove(t, e)
},
t.prototype.keys = function(t) {

    return this._storage.keys(t)
},
t
}();
e.default = l
},
336: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.performanceDateNow = void 0,
e.performanceDateNow = function() {

    return performance  &&  performance.timeOrigin  &&  performance.now ? performance.timeOrigin + performance.now() : Date.now()
}
},
63: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.copyObject = e.setKeyValue = e.deleteKey = e.getKeyValue = void 0,
e.getKeyValue = function(t, e) {

    var n = e;
    "string"  ==  typeof e  &&  (n = e.split("."));
    for (var o = 0; o < n.length; o++) {

        var r = n[o];
        if (!t[r]) return;
        t = t[r]
    }
return t
},
e.deleteKey = function(t, e) {

    var n = e;
    "string"  ==  typeof e  &&  (n = e.split("."));
    for (var o = t, r = 0; r < n.length - 1; r++) {

        var i = n[r];
        if (!o[i]) return void delete o[i];
        o = o[i]
    }
delete o[n[n.length - 1]]
},
e.setKeyValue = function(t, e, n) {

    for (var o = e.split("."), r = t, i = 0; i < o.length - 1; i++) {

        var a = o[i];
        r[a]  &&  r[a] instanceof Object  ||  (r[a] = {
        }),
    r = r[a]
}
r[o[o.length - 1]] = n
},
e.copyObject = function(t, e) {

    if (t) return e.reduce((function(e, n) {

        return e[n] = t[n], e
    }), {
})
}
},
489: function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.getQueryStrings = void 0,
e.getQueryStrings = function(t) {

    var e = {
    };
return t.replace("?", "").split("&").forEach((function(t) {

    var n = t.split("=");
    2   == =  n.length  &&  (e[n[0]] = decodeURIComponent(n[1].replace(/\+/g, "%20")))
})),
e
}
},
357: function(t, e, n) {

    "use strict";
    var o;
    n.r(e),
    n.d(e, {

        NIL: function() {

            return I
        },
    parse: function() {

        return g
    },
stringify: function() {

    return p
},
v1: function() {

    return m
},
v3: function() {

    return D
},
v4: function() {

    return k
},
v5: function() {

    return C
},
validate: function() {

    return s
},
version: function() {

    return N
}
});
var r = new Uint8Array(16);

function i() {

    if (!o  &&  !(o = "undefined"  !=  typeof crypto  &&  crypto.getRandomValues  &&  crypto.getRandomValues.bind(crypto)  ||  "undefined"  !=  typeof msCrypto  &&  "function"  ==  typeof msCrypto.getRandomValues  &&  msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return o(r)
}
for (var a = /^(?:[0-9a-f]{
    8
}-[0-9a-f]{
4
}-[1-5][0-9a-f]{
3
}-[89ab][0-9a-f]{
3
}-[0-9a-f]{
12
}|00000000-0000-0000-0000-000000000000)$/i, s = function(t) {

return "string"  ==  typeof t  &&  a.test(t)
}, l = [], c = 0; c < 256; ++c) l.push((c + 256).toString(16).substr(1));
var u,
h,
p = function(t) {

    var e = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = (l[t[e + 0]] + l[t[e + 1]] + l[t[e + 2]] + l[t[e + 3]] + "-" + l[t[e + 4]] + l[t[e + 5]] + "-" + l[t[e + 6]] + l[t[e + 7]] + "-" + l[t[e + 8]] + l[t[e + 9]] + "-" + l[t[e + 10]] + l[t[e + 11]] + l[t[e + 12]] + l[t[e + 13]] + l[t[e + 14]] + l[t[e + 15]]).toLowerCase();
    if (!s(n)) throw TypeError("Stringified UUID is invalid");
    return n
},
d = 0,
f = 0,
m = function(t, e, n) {

    var o = e  &&  n  ||  0,
    r = e  ||  new Array(16),
    a = (t = t  ||  {
    }).node  ||  u,
s = void 0  ! ==   t.clockseq ? t.clockseq : h;
if (null  ==  a  ||  null  ==  s) {

    var l = t.random  ||  (t.rng  ||  i)();
    null  ==  a  &&  (a = u = [1 | l[0], l[1], l[2], l[3], l[4], l[5]]),
    null  ==  s  &&  (s = h = 16383 & (l[6] << 8 | l[7]))
}
var c = void 0  ! ==   t.msecs ? t.msecs : Date.now(),
m = void 0  ! ==   t.nsecs ? t.nsecs : f + 1,
g = c - d + (m - f) / 1e4;
if (g < 0  &&  void 0   == =  t.clockseq  &&  (s = s + 1 & 16383), (g < 0  ||  c > d)  &&  void 0   == =  t.nsecs  &&  (m = 0), m  >=  1e4) throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
d = c,
f = m,
h = s;
var v = (1e4 * (268435455 & (c  +=  122192928e5)) + m) % 4294967296;
r[o++] = v >>> 24 & 255,
r[o++] = v >>> 16 & 255,
r[o++] = v >>> 8 & 255,
r[o++] = 255 & v;
var y = c / 4294967296 * 1e4 & 268435455;
r[o++] = y >>> 8 & 255,
r[o++] = 255 & y,
r[o++] = y >>> 24 & 15 | 16,
r[o++] = y >>> 16 & 255,
r[o++] = s >>> 8 | 128,
r[o++] = 255 & s;
for (var b = 0; b < 6; ++b) r[o + b] = a[b];
return e  ||  p(r)
},
g = function(t) {

    if (!s(t)) throw TypeError("Invalid UUID");
    var e,
    n = new Uint8Array(16);
    return n[0] = (e = parseInt(t.slice(0, 8), 16)) >>> 24,
    n[1] = e >>> 16 & 255,
    n[2] = e >>> 8 & 255,
    n[3] = 255 & e,
    n[4] = (e = parseInt(t.slice(9, 13), 16)) >>> 8,
    n[5] = 255 & e,
    n[6] = (e = parseInt(t.slice(14, 18), 16)) >>> 8,
    n[7] = 255 & e,
    n[8] = (e = parseInt(t.slice(19, 23), 16)) >>> 8,
    n[9] = 255 & e,
    n[10] = (e = parseInt(t.slice(24, 36), 16)) / 1099511627776 & 255,
    n[11] = e / 4294967296 & 255,
    n[12] = e >>> 24 & 255,
    n[13] = e >>> 16 & 255,
    n[14] = e >>> 8 & 255,
    n[15] = 255 & e,
    n
};

function v(t, e, n) {

    function o(t, o, r, i) {

        if ("string"  ==  typeof t  &&  (t = function(t) {

            t = unescape(encodeURIComponent(t));
            for (var e = [], n = 0; n < t.length; ++n) e.push(t.charCodeAt(n));
            return e
        }(t)), "string"  ==  typeof o  &&  (o = g(o)), 16  ! ==   o.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
    var a = new Uint8Array(16 + t.length);
    if (a.set(o), a.set(t, o.length), (a = n(a))[6] = 15 & a[6] | e, a[8] = 63 & a[8] | 128, r) {

        i = i  ||  0;
        for (var s = 0; s < 16; ++s) r[i + s] = a[s];
        return r
    }
return p(a)
}
try {

    o.name = t
} catch (t) {
}
return o.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
o.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
o
}

function y(t) {

    return 14 + (t + 64 >>> 9 << 4) + 1
}

function b(t, e) {

    var n = (65535 & t) + (65535 & e);
    return (t >> 16) + (e >> 16) + (n >> 16) << 16 | 65535 & n
}

function x(t, e, n, o, r, i) {

    return b((a = b(b(e, t), b(o, i))) << (s = r) | a >>> 32 - s, n);
    var a,
    s
}

function w(t, e, n, o, r, i, a) {

    return x(e & n | ~e & o, t, e, r, i, a)
}

function P(t, e, n, o, r, i, a) {

    return x(e & o | n & ~o, t, e, r, i, a)
}

function E(t, e, n, o, r, i, a) {

    return x(e ^ n ^ o, t, e, r, i, a)
}

function S(t, e, n, o, r, i, a) {

    return x(n ^ (e | ~o), t, e, r, i, a)
}
var D = v("v3", 48, (function(t) {

    if ("string"  ==  typeof t) {

        var e = unescape(encodeURIComponent(t));
        t = new Uint8Array(e.length);
        for (var n = 0; n < e.length; ++n) t[n] = e.charCodeAt(n)
    }
return function(t) {

    for (var e = [], n = 32 * t.length, o = "0123456789abcdef", r = 0; r < n; r  +=  8) {

        var i = t[r >> 5] >>> r % 32 & 255,
        a = parseInt(o.charAt(i >>> 4 & 15) + o.charAt(15 & i), 16);
        e.push(a)
    }
return e
}(function(t, e) {

t[e >> 5] |= 128 << e % 32, t[y(e) - 1] = e;
for (var n = 1732584193, o = -271733879, r = -1732584194, i = 271733878, a = 0; a < t.length; a  +=  16) {

    var s = n,
    l = o,
    c = r,
    u = i;
    n = w(n, o, r, i, t[a], 7, -680876936), i = w(i, n, o, r, t[a + 1], 12, -389564586), r = w(r, i, n, o, t[a + 2], 17, 606105819), o = w(o, r, i, n, t[a + 3], 22, -1044525330), n = w(n, o, r, i, t[a + 4], 7, -176418897), i = w(i, n, o, r, t[a + 5], 12, 1200080426), r = w(r, i, n, o, t[a + 6], 17, -1473231341), o = w(o, r, i, n, t[a + 7], 22, -45705983), n = w(n, o, r, i, t[a + 8], 7, 1770035416), i = w(i, n, o, r, t[a + 9], 12, -1958414417), r = w(r, i, n, o, t[a + 10], 17, -42063), o = w(o, r, i, n, t[a + 11], 22, -1990404162), n = w(n, o, r, i, t[a + 12], 7, 1804603682), i = w(i, n, o, r, t[a + 13], 12, -40341101), r = w(r, i, n, o, t[a + 14], 17, -1502002290), n = P(n, o = w(o, r, i, n, t[a + 15], 22, 1236535329), r, i, t[a + 1], 5, -165796510), i = P(i, n, o, r, t[a + 6], 9, -1069501632), r = P(r, i, n, o, t[a + 11], 14, 643717713), o = P(o, r, i, n, t[a], 20, -373897302), n = P(n, o, r, i, t[a + 5], 5, -701558691), i = P(i, n, o, r, t[a + 10], 9, 38016083), r = P(r, i, n, o, t[a + 15], 14, -660478335), o = P(o, r, i, n, t[a + 4], 20, -405537848), n = P(n, o, r, i, t[a + 9], 5, 568446438), i = P(i, n, o, r, t[a + 14], 9, -1019803690), r = P(r, i, n, o, t[a + 3], 14, -187363961), o = P(o, r, i, n, t[a + 8], 20, 1163531501), n = P(n, o, r, i, t[a + 13], 5, -1444681467), i = P(i, n, o, r, t[a + 2], 9, -51403784), r = P(r, i, n, o, t[a + 7], 14, 1735328473), n = E(n, o = P(o, r, i, n, t[a + 12], 20, -1926607734), r, i, t[a + 5], 4, -378558), i = E(i, n, o, r, t[a + 8], 11, -2022574463), r = E(r, i, n, o, t[a + 11], 16, 1839030562), o = E(o, r, i, n, t[a + 14], 23, -35309556), n = E(n, o, r, i, t[a + 1], 4, -1530992060), i = E(i, n, o, r, t[a + 4], 11, 1272893353), r = E(r, i, n, o, t[a + 7], 16, -155497632), o = E(o, r, i, n, t[a + 10], 23, -1094730640), n = E(n, o, r, i, t[a + 13], 4, 681279174), i = E(i, n, o, r, t[a], 11, -358537222), r = E(r, i, n, o, t[a + 3], 16, -722521979), o = E(o, r, i, n, t[a + 6], 23, 76029189), n = E(n, o, r, i, t[a + 9], 4, -640364487), i = E(i, n, o, r, t[a + 12], 11, -421815835), r = E(r, i, n, o, t[a + 15], 16, 530742520), n = S(n, o = E(o, r, i, n, t[a + 2], 23, -995338651), r, i, t[a], 6, -198630844), i = S(i, n, o, r, t[a + 7], 10, 1126891415), r = S(r, i, n, o, t[a + 14], 15, -1416354905), o = S(o, r, i, n, t[a + 5], 21, -57434055), n = S(n, o, r, i, t[a + 12], 6, 1700485571), i = S(i, n, o, r, t[a + 3], 10, -1894986606), r = S(r, i, n, o, t[a + 10], 15, -1051523), o = S(o, r, i, n, t[a + 1], 21, -2054922799), n = S(n, o, r, i, t[a + 8], 6, 1873313359), i = S(i, n, o, r, t[a + 15], 10, -30611744), r = S(r, i, n, o, t[a + 6], 15, -1560198380), o = S(o, r, i, n, t[a + 13], 21, 1309151649), n = S(n, o, r, i, t[a + 4], 6, -145523070), i = S(i, n, o, r, t[a + 11], 10, -1120210379), r = S(r, i, n, o, t[a + 2], 15, 718787259), o = S(o, r, i, n, t[a + 9], 21, -343485551), n = b(n, s), o = b(o, l), r = b(r, c), i = b(i, u)
}
return [n, o, r, i]
}(function(t) {

if (0   == =  t.length) return [];
for (var e = 8 * t.length, n = new Uint32Array(y(e)), o = 0; o < e; o  +=  8) n[o >> 5] |= (255 & t[o / 8]) << o % 32;
return n
}(t), 8 * t.length))
})),
k = function(t, e, n) {

    var o = (t = t  ||  {
    }).random  ||  (t.rng  ||  i)();
if (o[6] = 15 & o[6] | 64, o[8] = 63 & o[8] | 128, e) {

    n = n  ||  0;
    for (var r = 0; r < 16; ++r) e[n + r] = o[r];
    return e
}
return p(o)
};

function M(t, e, n, o) {

    switch (t) {

        case 0:
        return e & n ^ ~e & o;
        case 1:
        case 3:
        return e ^ n ^ o;
        case 2:
        return e & n ^ e & o ^ n & o
    }
}

function _(t, e) {

    return t << e | t >>> 32 - e
}
var C = v("v5", 80, (function(t) {

    var e = [1518500249, 1859775393, 2400959708, 3395469782],
    n = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
    if ("string"  ==  typeof t) {

        var o = unescape(encodeURIComponent(t));
        t = [];
        for (var r = 0; r < o.length; ++r) t.push(o.charCodeAt(r))
    } else Array.isArray(t)  ||  (t = Array.prototype.slice.call(t));
t.push(128);
for (var i = t.length / 4 + 2, a = Math.ceil(i / 16), s = new Array(a), l = 0; l < a; ++l) {

    for (var c = new Uint32Array(16), u = 0; u < 16; ++u) c[u] = t[64 * l + 4 * u] << 24 | t[64 * l + 4 * u + 1] << 16 | t[64 * l + 4 * u + 2] << 8 | t[64 * l + 4 * u + 3];
    s[l] = c
}
s[a - 1][14] = 8 * (t.length - 1) / Math.pow(2, 32), s[a - 1][14] = Math.floor(s[a - 1][14]), s[a - 1][15] = 8 * (t.length - 1) & 4294967295;
for (var h = 0; h < a; ++h) {

    for (var p = new Uint32Array(80), d = 0; d < 16; ++d) p[d] = s[h][d];
    for (var f = 16; f < 80; ++f) p[f] = _(p[f - 3] ^ p[f - 8] ^ p[f - 14] ^ p[f - 16], 1);
    for (var m = n[0], g = n[1], v = n[2], y = n[3], b = n[4], x = 0; x < 80; ++x) {

        var w = Math.floor(x / 20),
        P = _(m, 5) + M(w, g, v, y) + b + e[w] + p[x] >>> 0;
        b = y, y = v, v = _(g, 30) >>> 0, g = m, m = P
    }
n[0] = n[0] + m >>> 0, n[1] = n[1] + g >>> 0, n[2] = n[2] + v >>> 0, n[3] = n[3] + y >>> 0, n[4] = n[4] + b >>> 0
}
return [n[0] >> 24 & 255, n[0] >> 16 & 255, n[0] >> 8 & 255, 255 & n[0], n[1] >> 24 & 255, n[1] >> 16 & 255, n[1] >> 8 & 255, 255 & n[1], n[2] >> 24 & 255, n[2] >> 16 & 255, n[2] >> 8 & 255, 255 & n[2], n[3] >> 24 & 255, n[3] >> 16 & 255, n[3] >> 8 & 255, 255 & n[3], n[4] >> 24 & 255, n[4] >> 16 & 255, n[4] >> 8 & 255, 255 & n[4]]
})),
I = "00000000-0000-0000-0000-000000000000",
N = function(t) {

    if (!s(t)) throw TypeError("Invalid UUID");
    return parseInt(t.substr(14, 1), 16)
}
},
676: function(t, e, n) {

    var o = {

        "./actionType.ts": 911,
        "./collecter.ts": 431,
        "./currentTime.ts": 355,
        "./pageId.ts": 260,
        "./platformInfo.ts": 187,
        "./traceId.ts": 60,
        "./userInfo.ts": 867
    };

function r(t) {

    var e = i(t);
    return n(e)
}

function i(t) {

    if (!n.o(o, t)) {

        var e = new Error("Cannot find module '" + t + "'");
        throw e.code = "MODULE_NOT_FOUND",
        e
    }
return o[t]
}
r.keys = function() {

    return Object.keys(o)
},
r.resolve = i,
t.exports = r,
r.id = 676
}
},
e = {
};

function n(o) {

    var r = e[o];
    if (void 0  ! ==   r) return r.exports;
    var i = e[o] = {

        exports: {
        }
};
return t[o].call(i.exports, i, i.exports, n),
i.exports
}
return n.d = function(t, e) {

    for (var o in e) n.o(e, o)  &&  !n.o(t, o)  &&  Object.defineProperty(t, o, {

        enumerable: !0,
        get: e[o]
    })
},
n.g = function() {

    if ("object"  ==  typeof globalThis) return globalThis;
    try {

        return this  ||  new Function("return this")()
    } catch (t) {

    if ("object"  ==  typeof window) return window
}
}(),
n.o = function(t, e) {

    return Object.prototype.hasOwnProperty.call(t, e)
},
n.r = function(t) {

    "undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(t, Symbol.toStringTag, {

        value: "Module"
    }),
Object.defineProperty(t, "__esModule", {

    value: !0
})
},
n(838)
}()
}
