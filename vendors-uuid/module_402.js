/**
 * Module: module_402
 * Original ID: 402
 */

function(t, e, n) {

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

        for (var e = function(t) {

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
}
