/**
 * Module: module_696093
 * Original ID: 696093
 */

(e, n, t) => {

    "use strict";
    /*! Axios v1.13.2 Copyright (c) 2025 Matt Zabriskie and contributors */
    function r(e, n) {

        return function() {

            return e.apply(n, arguments)
        }
}
const {

    toString: a
} = Object.prototype,
{

    getPrototypeOf: o
} = Object,
{

    iterator: i,
    toStringTag: l
} = Symbol,
c = (s = Object.create(null), e => {

    const n = a.call(e);
    return s[n]  ||  (s[n] = n.slice(8, -1).toLowerCase())
});
var s;
const u = e => (e = e.toLowerCase(), n => c(n)   == =  e),
d = e => n => typeof n   == =  e,
{

    isArray: f
} = Array,
p = d("undefined");

function m(e) {

    return null  ! ==   e  &&  !p(e)  &&  null  ! ==   e.constructor  &&  !p(e.constructor)  &&  g(e.constructor.isBuffer)  &&  e.constructor.isBuffer(e)
}
const h = u("ArrayBuffer");
const b = d("string"),
g = d("function"),
v = d("number"),
y = e => null  ! ==   e  &&  "object"  ==  typeof e,
w = e => {

    if ("object"  ! ==   c(e)) return !1;
    const n = o(e);
    return !(null  ! ==   n  &&  n  ! ==   Object.prototype  &&  null  ! ==   Object.getPrototypeOf(n)  ||  l in e  ||  i in e)
},
x = u("Date"),
k = u("File"),
O = u("Blob"),
E = u("FileList"),
C = u("URLSearchParams"),
[P,
    _,
    M,
    j] = ["ReadableStream",
    "Request",
    "Response",
    "Headers"].map(u);

function S(e, n, {

    allOwnKeys: t = !1
} = {
}) {

if (null  ==  e) return;
let r,
a;
if ("object"  !=  typeof e  &&  (e = [e]), f(e))
for (r = 0, a = e.length; r < a; r++) n.call(null, e[r], r, e);
else {

    if (m(e)) return;
    const a = t ? Object.getOwnPropertyNames(e) : Object.keys(e),
    o = a.length;
    let i;
    for (r = 0; r < o; r++) i = a[r],
    n.call(null, e[i], i, e)
}
}

function N(e, n) {

    if (m(e)) return null;
    n = n.toLowerCase();
    const t = Object.keys(e);
    let r,
    a = t.length;
    for (; a-- > 0;)
    if (r = t[a], n   == =  r.toLowerCase()) return r;
    return null
}
const I = "undefined"  !=  typeof globalThis ? globalThis : "undefined"  !=  typeof self ? self : "undefined"  !=  typeof window ? window : t.g,
T = e => !p(e)  &&  e  ! ==   I;
const D = (R = "undefined"  !=  typeof Uint8Array  &&  o(Uint8Array), e => R  &&  e instanceof R);
var R;
const z = u("HTMLFormElement"),
A = (({

    hasOwnProperty: e
}) => (n, t) => e.call(n, t))(Object.prototype),
W = u("RegExp"),
L = (e, n) => {

    const t = Object.getOwnPropertyDescriptors(e),
    r = {
    };
S(t, ((t, a) => {

    let o;
    !1  ! ==   (o = n(t, a, e))  &&  (r[a] = o  ||  t)
})),
Object.defineProperties(e, r)
};
const F = u("AsyncFunction"),
B = (U = "function"  ==  typeof setImmediate, H = g(I.postMessage), U ? setImmediate : H ? (Y = `axios@${
    Math.random()
}`, X = [], I.addEventListener("message", (({

source: e,
data: n
}) => {

e   == =  I  &&  n   == =  Y  &&  X.length  &&  X.shift()()
}), !1), e => {

X.push(e), I.postMessage(Y, "*")
}) : e => setTimeout(e));
var U,
H,
Y,
X;
const q = "undefined"  !=  typeof queueMicrotask ? queueMicrotask.bind(I) : "undefined"  !=  typeof process  &&  process.nextTick  ||  B;
var V = {

    isArray: f,
    isArrayBuffer: h,
    isBuffer: m,
    isFormData: e => {

        let n;
        return e  &&  ("function"  ==  typeof FormData  &&  e instanceof FormData  ||  g(e.append)  &&  ("formdata"   == =  (n = c(e))  ||  "object"   == =  n  &&  g(e.toString)  &&  "[object FormData]"   == =  e.toString()))
    },
isArrayBufferView: function(e) {

    let n;
    return n = "undefined"  !=  typeof ArrayBuffer  &&  ArrayBuffer.isView ? ArrayBuffer.isView(e) : e  &&  e.buffer  &&  h(e.buffer),
    n
},
isString: b,
isNumber: v,
isBoolean: e => !0   == =  e  ||  !1   == =  e,
isObject: y,
isPlainObject: w,
isEmptyObject: e => {

    if (!y(e)  ||  m(e)) return !1;
    try {

        return 0   == =  Object.keys(e).length  &&  Object.getPrototypeOf(e)   == =  Object.prototype
    } catch (e) {

    return !1
}
},
isReadableStream: P,
isRequest: _,
isResponse: M,
isHeaders: j,
isUndefined: p,
isDate: x,
isFile: k,
isBlob: O,
isRegExp: W,
isFunction: g,
isStream: e => y(e)  &&  g(e.pipe),
isURLSearchParams: C,
isTypedArray: D,
isFileList: E,
forEach: S,
merge: function e() {

    const {

        caseless: n,
        skipUndefined: t
    } = T(this)  &&  this  ||  {
},
r = {
},
a = (a, o) => {

    const i = n  &&  N(r, o)  ||  o;
    w(r[i])  &&  w(a) ? r[i] = e(r[i], a) : w(a) ? r[i] = e({
    }, a) : f(a) ? r[i] = a.slice() : t  &&  p(a)  ||  (r[i] = a)
};
for (let e = 0, n = arguments.length; e < n; e++) arguments[e]  &&  S(arguments[e], a);
return r
},
extend: (e, n, t, {

    allOwnKeys: a
} = {
}) => (S(n, ((n, a) => {

t  &&  g(n) ? e[a] = r(n, t) : e[a] = n
}), {

allOwnKeys: a
}), e),
trim: e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
stripBOM: e => (65279   == =  e.charCodeAt(0)  &&  (e = e.slice(1)), e),
inherits: (e, n, t, r) => {

    e.prototype = Object.create(n.prototype, r),
    e.prototype.constructor = e,
    Object.defineProperty(e, "super", {

        value: n.prototype
    }),
t  &&  Object.assign(e.prototype, t)
},
toFlatObject: (e, n, t, r) => {

    let a,
    i,
    l;
    const c = {
    };
if (n = n  ||  {
}, null  ==  e) return n;
do {

    for (a = Object.getOwnPropertyNames(e), i = a.length; i-- > 0;) l = a[i],
    r  &&  !r(l, e, n)  ||  c[l]  ||  (n[l] = e[l], c[l] = !0);
    e = !1  ! ==   t  &&  o(e)
} while (e  &&  (!t  ||  t(e, n))  &&  e  ! ==   Object.prototype);
return n
},
kindOf: c,
kindOfTest: u,
endsWith: (e, n, t) => {

    e = String(e),
    (void 0   == =  t  ||  t > e.length)  &&  (t = e.length),
    t  -=  n.length;
    const r = e.indexOf(n, t);
    return -1  ! ==   r  &&  r   == =  t
},
toArray: e => {

    if (!e) return null;
    if (f(e)) return e;
    let n = e.length;
    if (!v(n)) return null;
    const t = new Array(n);
    for (; n-- > 0;) t[n] = e[n];
    return t
},
forEachEntry: (e, n) => {

    const t = (e  &&  e[i]).call(e);
    let r;
    for (;
    (r = t.next())  &&  !r.done;) {

        const t = r.value;
        n.call(e, t[0], t[1])
    }
},
matchAll: (e, n) => {

    let t;
    const r = [];
    for (; null  ! ==   (t = e.exec(n));) r.push(t);
    return r
},
isHTMLForm: z,
hasOwnProperty: A,
hasOwnProp: A,
reduceDescriptors: L,
freezeMethods: e => {

    L(e, ((n, t) => {

        if (g(e)  &&  -1  ! ==   ["arguments", "caller", "callee"].indexOf(t)) return !1;
        const r = e[t];
        g(r)  &&  (n.enumerable = !1, "writable" in n ? n.writable = !1 : n.set  ||  (n.set = () => {

            throw Error("Can not rewrite read-only method '" + t + "'")
        }))
}))
},
toObjectSet: (e, n) => {

    const t = {
    },
r = e => {

    e.forEach((e => {

        t[e] = !0
    }))
};
return f(e) ? r(e) : r(String(e).split(n)),
t
},
toCamelCase: e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, (function(e, n, t) {

    return n.toUpperCase() + t
})),
noop: () => {
},
toFiniteNumber: (e, n) => null  !=  e  &&  Number.isFinite(e = +e) ? e : n,
findKey: N,
global: I,
isContextDefined: T,
isSpecCompliantForm: function(e) {

    return !!(e  &&  g(e.append)  &&  "FormData"   == =  e[l]  &&  e[i])
},
toJSONObject: e => {

    const n = new Array(10),
    t = (e, r) => {

        if (y(e)) {

            if (n.indexOf(e)  >=  0) return;
            if (m(e)) return e;
            if (!("toJSON" in e)) {

                n[r] = e;
                const a = f(e) ? [] : {
                };
            return S(e, ((e, n) => {

                const o = t(e, r + 1);
                !p(o)  &&  (a[n] = o)
            })),
        n[r] = void 0,
        a
    }
}
return e
};
return t(e, 0)
},
isAsyncFn: F,
isThenable: e => e  &&  (y(e)  ||  g(e))  &&  g(e.then)  &&  g(e.catch),
setImmediate: B,
asap: q,
isIterable: e => null  !=  e  &&  g(e[i])
};

function K(e, n, t, r, a) {

    Error.call(this),
    Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (new Error).stack,
    this.message = e,
    this.name = "AxiosError",
    n  &&  (this.code = n),
    t  &&  (this.config = t),
    r  &&  (this.request = r),
    a  &&  (this.response = a, this.status = a.status ? a.status : null)
}
V.inherits(K, Error, {

    toJSON: function() {

        return {

            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: V.toJSONObject(this.config),
            code: this.code,
            status: this.status
        }
}
});
const $ = K.prototype,
Z = {
};
["ERR_BAD_OPTION_VALUE",
    "ERR_BAD_OPTION",
    "ECONNABORTED",
    "ETIMEDOUT",
    "ERR_NETWORK",
    "ERR_FR_TOO_MANY_REDIRECTS",
    "ERR_DEPRECATED",
    "ERR_BAD_RESPONSE",
    "ERR_BAD_REQUEST",
    "ERR_CANCELED",
    "ERR_NOT_SUPPORT",
    "ERR_INVALID_URL"].forEach((e => {

    Z[e] = {

        value: e
    }
})),
Object.defineProperties(K, Z),
Object.defineProperty($, "isAxiosError", {

    value: !0
}),
K.from = (e, n, t, r, a, o) => {

    const i = Object.create($);
    V.toFlatObject(e, i, (function(e) {

        return e  ! ==   Error.prototype
    }), (e => "isAxiosError"  ! ==   e));
const l = e  &&  e.message ? e.message : "Error",
c = null  ==  n  &&  e ? e.code : n;
return K.call(i, l, c, t, r, a),
e  &&  null  ==  i.cause  &&  Object.defineProperty(i, "cause", {

    value: e,
    configurable: !0
}),
i.name = e  &&  e.name  ||  "Error",
o  &&  Object.assign(i, o),
i
};

function G(e) {

    return V.isPlainObject(e)  ||  V.isArray(e)
}

function J(e) {

    return V.endsWith(e, "[]") ? e.slice(0, -2) : e
}

function Q(e, n, t) {

    return e ? e.concat(n).map((function(e, n) {

        return e = J(e), !t  &&  n ? "[" + e + "]" : e
    })).join(t ? "." : "") : n
}
const ee = V.toFlatObject(V, {
}, null, (function(e) {

return /^is[A-Z]/.test(e)
}));

function ne(e, n, t) {

    if (!V.isObject(e)) throw new TypeError("target must be an object");
    n = n  ||  new FormData;
    const r = (t = V.toFlatObject(t, {

        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, (function(e, n) {

    return !V.isUndefined(n[e])
}))).metaTokens,
a = t.visitor  ||  s,
o = t.dots,
i = t.indexes,
l = (t.Blob  ||  "undefined"  !=  typeof Blob  &&  Blob)  &&  V.isSpecCompliantForm(n);
if (!V.isFunction(a)) throw new TypeError("visitor must be a function");

function c(e) {

    if (null   == =  e) return "";
    if (V.isDate(e)) return e.toISOString();
    if (V.isBoolean(e)) return e.toString();
    if (!l  &&  V.isBlob(e)) throw new K("Blob is not supported. Use a Buffer instead.");
    return V.isArrayBuffer(e)  ||  V.isTypedArray(e) ? l  &&  "function"  ==  typeof Blob ? new Blob([e]) : Buffer.from(e) : e
}

function s(e, t, a) {

    let l = e;
    if (e  &&  !a  &&  "object"  ==  typeof e)
    if (V.endsWith(t, "{
    }")) t = r ? t : t.slice(0, -2),
e = JSON.stringify(e);
else if (V.isArray(e)  &&  function(e) {

    return V.isArray(e)  &&  !e.some(G)
}(e)  ||  (V.isFileList(e)  ||  V.endsWith(t, "[]"))  &&  (l = V.toArray(e))) return t = J(t),
l.forEach((function(e, r) {

    !V.isUndefined(e)  &&  null  ! ==   e  &&  n.append(!0   == =  i ? Q([t], r, o) : null   == =  i ? t : t + "[]", c(e))
})),
!1;
return !!G(e)  ||  (n.append(Q(a, t, o), c(e)), !1)
}
const u = [],
d = Object.assign(ee, {

    defaultVisitor: s,
    convertValue: c,
    isVisitable: G
});
if (!V.isObject(e)) throw new TypeError("data must be an object");
return function e(t, r) {

    if (!V.isUndefined(t)) {

        if (-1  ! ==   u.indexOf(t)) throw Error("Circular reference detected in " + r.join("."));
        u.push(t),
        V.forEach(t, (function(t, o) {

            !0   == =  (!(V.isUndefined(t)  ||  null   == =  t)  &&  a.call(n, t, V.isString(o) ? o.trim() : o, r, d))  &&  e(t, r ? r.concat(o) : [o])
        })),
    u.pop()
}
}(e),
n
}

function te(e) {

    const n = {

        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\0"
    };
return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, (function(e) {

    return n[e]
}))
}

function re(e, n) {

    this._pairs = [], e  &&  ne(e, this, n)
}
const ae = re.prototype;

function oe(e) {

    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ", ").replace(/%20/g, "+")
}

function ie(e, n, t) {

    if (!n) return e;
    const r = t  &&  t.encode  ||  oe;
    V.isFunction(t)  &&  (t = {

        serialize: t
    });
const a = t  &&  t.serialize;
let o;
if (o = a ? a(n, t) : V.isURLSearchParams(n) ? n.toString() : new re(n, t).toString(r), o) {

    const n = e.indexOf("#");
    - 1  ! ==   n  &&  (e = e.slice(0, n)), e  +=  (-1   == =  e.indexOf("?") ? "?" : "&") + o
}
return e
}
ae.append = function(e, n) {

    this._pairs.push([e, n])
}, ae.toString = function(e) {

const n = e ? function(n) {

    return e.call(this, n, te)
} : te;
return this._pairs.map((function(e) {

    return n(e[0]) + "=" + n(e[1])
}), "").join("&")
};
var le = class {

    constructor() {

        this.handlers = []
    }
use(e, n, t) {

    return this.handlers.push({

        fulfilled: e,
        rejected: n,
        synchronous: !!t  &&  t.synchronous,
        runWhen: t ? t.runWhen : null
    }), this.handlers.length - 1
}
eject(e) {

    this.handlers[e]  &&  (this.handlers[e] = null)
}
clear() {

    this.handlers  &&  (this.handlers = [])
}
forEach(e) {

    V.forEach(this.handlers, (function(n) {

        null  ! ==   n  &&  e(n)
    }))
}
},
ce = {

    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1
},
se = {

    isBrowser: !0,
    classes: {

        URLSearchParams: "undefined"  !=  typeof URLSearchParams ? URLSearchParams : re,
        FormData: "undefined"  !=  typeof FormData ? FormData : null,
        Blob: "undefined"  !=  typeof Blob ? Blob : null
    },
protocols: ["http", "https", "file", "blob", "url", "data"]
};
const ue = "undefined"  !=  typeof window  &&  "undefined"  !=  typeof document,
de = "object"  ==  typeof navigator  &&  navigator  ||  void 0,
fe = ue  &&  (!de  ||  ["ReactNative", "NativeScript", "NS"].indexOf(de.product) < 0),
pe = "undefined"  !=  typeof WorkerGlobalScope  &&  self instanceof WorkerGlobalScope  &&  "function"  ==  typeof self.importScripts,
me = ue  &&  window.location.href  ||  "http://localhost";
var he = {

    ...Object.freeze({

        __proto__: null,
        hasBrowserEnv: ue,
        hasStandardBrowserWebWorkerEnv: pe,
        hasStandardBrowserEnv: fe,
        navigator: de,
        origin: me
    }),
...se
};

function be(e) {

    function n(e, t, r, a) {

        let o = e[a++];
        if ("__proto__"   == =  o) return !0;
        const i = Number.isFinite(+o),
        l = a  >=  e.length;
        if (o = !o  &&  V.isArray(r) ? r.length : o, l) return V.hasOwnProp(r, o) ? r[o] = [r[o], t] : r[o] = t, !i;
        r[o]  &&  V.isObject(r[o])  ||  (r[o] = []);
        return n(e, t, r[o], a)  &&  V.isArray(r[o])  &&  (r[o] = function(e) {

            const n = {
            },
        t = Object.keys(e);
        let r;
        const a = t.length;
        let o;
        for (r = 0; r < a; r++) o = t[r], n[o] = e[o];
        return n
    }(r[o])), !i
}
if (V.isFormData(e)  &&  V.isFunction(e.entries)) {

    const t = {
    };
return V.forEachEntry(e, ((e, r) => {

    n(function(e) {

        return V.matchAll(/\w+|\[(\w*)]/g, e).map((e => "[]"   == =  e[0] ? "" : e[1]  ||  e[0]))
    }(e), r, t, 0)
})), t
}
return null
}
const ge = {

    transitional: ce,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function(e, n) {

            const t = n.getContentType()  ||  "",
            r = t.indexOf("application/json") > -1,
            a = V.isObject(e);
            a  &&  V.isHTMLForm(e)  &&  (e = new FormData(e));
            if (V.isFormData(e)) return r ? JSON.stringify(be(e)) : e;
            if (V.isArrayBuffer(e)  ||  V.isBuffer(e)  ||  V.isStream(e)  ||  V.isFile(e)  ||  V.isBlob(e)  ||  V.isReadableStream(e)) return e;
            if (V.isArrayBufferView(e)) return e.buffer;
            if (V.isURLSearchParams(e)) return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
            let o;
            if (a) {

                if (t.indexOf("application/x-www-form-urlencoded") > -1) return function(e, n) {

                    return ne(e, new he.classes.URLSearchParams, {

                        visitor: function(e, n, t, r) {

                            return he.isNode  &&  V.isBuffer(e) ? (this.append(n, e.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments)
                        },
                    ...n
                })
        }(e, this.formSerializer).toString();
    if ((o = V.isFileList(e))  ||  t.indexOf("multipart/form-data") > -1) {

        const n = this.env  &&  this.env.FormData;
        return ne(o ? {

            "files[]": e
        } : e, n  &&  new n, this.formSerializer)
}
}
return a  ||  r ? (n.setContentType("application/json", !1), function(e, n, t) {

    if (V.isString(e)) try {

        return (n  ||  JSON.parse)(e), V.trim(e)
    } catch (e) {

    if ("SyntaxError"  ! ==   e.name) throw e
}
return (t  ||  JSON.stringify)(e)
}(e)) : e
}],
transformResponse: [function(e) {

        const n = this.transitional  ||  ge.transitional,
        t = n  &&  n.forcedJSONParsing,
        r = "json"   == =  this.responseType;
        if (V.isResponse(e)  ||  V.isReadableStream(e)) return e;
        if (e  &&  V.isString(e)  &&  (t  &&  !this.responseType  ||  r)) {

            const t = !(n  &&  n.silentJSONParsing)  &&  r;
            try {

                return JSON.parse(e, this.parseReviver)
            } catch (e) {

            if (t) {

                if ("SyntaxError"   == =  e.name) throw K.from(e, K.ERR_BAD_RESPONSE, this, null, this.response);
                throw e
            }
    }
}
return e
}],
timeout: 0,
xsrfCookieName: "XSRF-TOKEN",
xsrfHeaderName: "X-XSRF-TOKEN",
maxContentLength: -1,
maxBodyLength: -1,
env: {

    FormData: he.classes.FormData,
    Blob: he.classes.Blob
},
validateStatus: function(e) {

    return e  >=  200  &&  e < 300
},
headers: {

    common: {

        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
    }
}
};
V.forEach(["delete", "get", "head", "post", "put", "patch"], (e => {

    ge.headers[e] = {
    }
}));
var ve = ge;
const ye = V.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]);
const we = Symbol("internals");

function xe(e) {

    return e  &&  String(e).trim().toLowerCase()
}

function ke(e) {

    return !1   == =  e  ||  null  ==  e ? e : V.isArray(e) ? e.map(ke) : String(e)
}

function Oe(e, n, t, r, a) {

    return V.isFunction(r) ? r.call(this, n, t) : (a  &&  (n = t), V.isString(n) ? V.isString(r) ? -1  ! ==   n.indexOf(r) : V.isRegExp(r) ? r.test(n) : void 0 : void 0)
}
class Ee {

    constructor(e) {

        e  &&  this.set(e)
    }
set(e, n, t) {

    const r = this;

    function a(e, n, t) {

        const a = xe(n);
        if (!a) throw new Error("header name must be a non-empty string");
        const o = V.findKey(r, a);
        (!o  ||  void 0   == =  r[o]  ||  !0   == =  t  ||  void 0   == =  t  &&  !1  ! ==   r[o])  &&  (r[o  ||  n] = ke(e))
    }
const o = (e, n) => V.forEach(e, ((e, t) => a(e, t, n)));
if (V.isPlainObject(e)  ||  e instanceof this.constructor) o(e, n);
else if (V.isString(e)  &&  (e = e.trim())  &&  !/^[-_a-zA-Z0-9^`|~, !#$%&'*+.]+$/.test(e.trim())) o((e => {

    const n = {
    };
let t, r, a;
return e  &&  e.split("\n").forEach((function(e) {

    a = e.indexOf(":"), t = e.substring(0, a).trim().toLowerCase(), r = e.substring(a + 1).trim(), !t  ||  n[t]  &&  ye[t]  ||  ("set-cookie"   == =  t ? n[t] ? n[t].push(r) : n[t] = [r] : n[t] = n[t] ? n[t] + ", " + r : r)
})), n
})(e), n);
else if (V.isObject(e)  &&  V.isIterable(e)) {

    let t,
    r,
    a = {
    };
for (const n of e) {

    if (!V.isArray(n)) throw TypeError("Object iterator must return a key-value pair");
    a[r = n[0]] = (t = a[r]) ? V.isArray(t) ? [...t,
        n[1]] : [t,
        n[1]] : n[1]
}
o(a, n)
} else null  !=  e  &&  a(n, e, t);
return this
}
get(e, n) {

    if (e = xe(e)) {

        const t = V.findKey(this, e);
        if (t) {

            const e = this[t];
            if (!n) return e;
            if (!0   == =  n) return function(e) {

                const n = Object.create(null),
                t = /([^\s, ;
                    =]+)\s*(?:=\s*([^, ;
                ]+))?/g;
            let r;
            for (; r = t.exec(e);) n[r[1]] = r[2];
            return n
        }(e);
    if (V.isFunction(n)) return n.call(this, e, t);
    if (V.isRegExp(n)) return n.exec(e);
    throw new TypeError("parser must be boolean|regexp|function")
}
}
}
has(e, n) {

    if (e = xe(e)) {

        const t = V.findKey(this, e);
        return !(!t  ||  void 0   == =  this[t]  ||  n  &&  !Oe(0, this[t], t, n))
    }
return !1
}
delete(e, n) {

    const t = this;
    let r = !1;

    function a(e) {

        if (e = xe(e)) {

            const a = V.findKey(t, e);
            !a  ||  n  &&  !Oe(0, t[a], a, n)  ||  (delete t[a], r = !0)
        }
}
return V.isArray(e) ? e.forEach(a) : a(e),
r
}
clear(e) {

    const n = Object.keys(this);
    let t = n.length,
    r = !1;
    for (; t--;) {

        const a = n[t];
        e  &&  !Oe(0, this[a], a, e, !0)  ||  (delete this[a], r = !0)
    }
return r
}
normalize(e) {

    const n = this,
    t = {
    };
return V.forEach(this, ((r, a) => {

    const o = V.findKey(t, a);
    if (o) return n[o] = ke(r), void delete n[a];
    const i = e ? function(e) {

        return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, ((e, n, t) => n.toUpperCase() + t))
    }(a) : String(a).trim();
i  ! ==   a  &&  delete n[a], n[i] = ke(r), t[i] = !0
})),
this
}
concat(...e) {

    return this.constructor.concat(this, ...e)
}
toJSON(e) {

    const n = Object.create(null);
    return V.forEach(this, ((t, r) => {

        null  !=  t  &&  !1  ! ==   t  &&  (n[r] = e  &&  V.isArray(t) ? t.join(", ") : t)
    })),
n
}[Symbol.iterator]() {

return Object.entries(this.toJSON())[Symbol.iterator]()
}
toString() {

    return Object.entries(this.toJSON()).map((([e, n]) => e + ": " + n)).join("\n")
}
getSetCookie() {

    return this.get("set-cookie")  ||  []
}
get[Symbol.toStringTag]() {

    return "AxiosHeaders"
}
static from(e) {

    return e instanceof this ? e : new this(e)
}
static concat(e, ...n) {

    const t = new this(e);
    return n.forEach((e => t.set(e))),
    t
}
static accessor(e) {

    const n = (this[we] = this[we] = {

        accessors: {
        }
}).accessors,
t = this.prototype;

function r(e) {

    const r = xe(e);
    n[r]  ||  (! function(e, n) {

        const t = V.toCamelCase(" " + n);
        ["get", "set", "has"].forEach((r => {

            Object.defineProperty(e, r + t, {

                value: function(e, t, a) {

                    return this[r].call(this, n, e, t, a)
                },
            configurable: !0
        })
}))
}(t, e), n[r] = !0)
}
return V.isArray(e) ? e.forEach(r) : r(e),
this
}
}
Ee.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]), V.reduceDescriptors(Ee.prototype, (({

    value: e
}, n) => {

let t = n[0].toUpperCase() + n.slice(1);
return {

    get: () => e,
    set(e) {

        this[t] = e
    }
}
})), V.freezeMethods(Ee);
var Ce = Ee;

function Pe(e, n) {

    const t = this  ||  ve,
    r = n  ||  t,
    a = Ce.from(r.headers);
    let o = r.data;
    return V.forEach(e, (function(e) {

        o = e.call(t, o, a.normalize(), n ? n.status : void 0)
    })),
a.normalize(),
o
}

function _e(e) {

    return !(!e  ||  !e.__CANCEL__)
}

function Me(e, n, t) {

    K.call(this, null  ==  e ? "canceled" : e, K.ERR_CANCELED, n, t),
    this.name = "CanceledError"
}

function je(e, n, t) {

    const r = t.config.validateStatus;
    t.status  &&  r  &&  !r(t.status) ? n(new K("Request failed with status code " + t.status, [K.ERR_BAD_REQUEST, K.ERR_BAD_RESPONSE][Math.floor(t.status / 100) - 4], t.config, t.request, t)) : e(t)
}
V.inherits(Me, K, {

    __CANCEL__: !0
});
const Se = (e, n, t = 3) => {

    let r = 0;
    const a = function(e, n) {

        e = e  ||  10;
        const t = new Array(e),
        r = new Array(e);
        let a,
        o = 0,
        i = 0;
        return n = void 0  ! ==   n ? n : 1e3,
        function(l) {

            const c = Date.now(),
            s = r[i];
            a  ||  (a = c),
            t[o] = l,
            r[o] = c;
            let u = i,
            d = 0;
            for (; u  ! ==   o;) d  +=  t[u++],
            u %= e;
            if (o = (o + 1) % e, o   == =  i  &&  (i = (i + 1) % e), c - a < n) return;
            const f = s  &&  c - s;
            return f ? Math.round(1e3 * d / f) : void 0
        }
}(50, 250);
return function(e, n) {

    let t,
    r,
    a = 0,
    o = 1e3 / n;
    const i = (n, o = Date.now()) => {

        a = o,
        t = null,
        r  &&  (clearTimeout(r), r = null),
        e(...n)
    };
return [(...e) => {

        const n = Date.now(),
        l = n - a;
        l  >=  o ? i(e, n) : (t = e, r  ||  (r = setTimeout((() => {

            r = null, i(t)
        }), o - l)))
},
() => t  &&  i(t)]
}((t => {

const o = t.loaded,
i = t.lengthComputable ? t.total : void 0,
l = o - r,
c = a(l);
r = o;
e({

    loaded: o,
    total: i,
    progress: i ? o / i : void 0,
    bytes: l,
    rate: c  ||  void 0,
    estimated: c  &&  i  &&  o  <=  i ? (i - o) / c : void 0,
    event: t,
    lengthComputable: null  !=  i,
    [n ? "download" : "upload"]: !0
})
}), t)
},
Ne = (e, n) => {

    const t = null  !=  e;
    return [r => n[0]({

            lengthComputable: t,
            total: e,
            loaded: r
        }),
    n[1]]
},
Ie = e => (...n) => V.asap((() => e(...n)));
var Te = he.hasStandardBrowserEnv ? ((e, n) => t => (t = new URL(t, he.origin), e.protocol   == =  t.protocol  &&  e.host   == =  t.host  &&  (n  ||  e.port   == =  t.port)))(new URL(he.origin), he.navigator  &&  /(msie|trident)/i.test(he.navigator.userAgent)) : () => !0,
De = he.hasStandardBrowserEnv ? {

    write(e, n, t, r, a, o, i) {

        if ("undefined"  ==  typeof document) return;
        const l = [`${
                e
            }=${
            encodeURIComponent(n)
        }`];
V.isNumber(t)  &&  l.push(`expires=${
    new Date(t).toUTCString()
}`),
V.isString(r)  &&  l.push(`path=${
    r
}`),
V.isString(a)  &&  l.push(`domain=${
    a
}`),
!0   == =  o  &&  l.push("secure"),
V.isString(i)  &&  l.push(`SameSite=${
    i
}`),
document.cookie = l.join(";
")
},
read(e) {

    if ("undefined"  ==  typeof document) return null;
    const n = document.cookie.match(new RegExp("(?:^|;
)" + e + "=([^;
]*)"));
return n ? decodeURIComponent(n[1]) : null
},
remove(e) {

    this.write(e, "", Date.now() - 864e5, "/")
}
} : {

write() {
},
read: () => null,
remove() {
}
};

function Re(e, n, t) {

    let r = !/^([a-z][a-z\d+\-.]*:)?\/\//i.test(n);
    return e  &&  (r  ||  0  ==  t) ? function(e, n) {

        return n ? e.replace(/\/?\/$/, "") + "/" + n.replace(/^\/+/, "") : e
    }(e, n) : n
}
const ze = e => e instanceof Ce ? {

    ...e
} : e;

function Ae(e, n) {

    n = n  ||  {
    };
const t = {
};

function r(e, n, t, r) {

    return V.isPlainObject(e)  &&  V.isPlainObject(n) ? V.merge.call({

        caseless: r
    }, e, n) : V.isPlainObject(n) ? V.merge({
}, n) : V.isArray(n) ? n.slice() : n
}

function a(e, n, t, a) {

    return V.isUndefined(n) ? V.isUndefined(e) ? void 0 : r(void 0, e, 0, a) : r(e, n, 0, a)
}

function o(e, n) {

    if (!V.isUndefined(n)) return r(void 0, n)
}

function i(e, n) {

    return V.isUndefined(n) ? V.isUndefined(e) ? void 0 : r(void 0, e) : r(void 0, n)
}

function l(t, a, o) {

    return o in n ? r(t, a) : o in e ? r(void 0, t) : void 0
}
const c = {

    url: o,
    method: o,
    data: o,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    responseEncoding: i,
    validateStatus: l,
    headers: (e, n, t) => a(ze(e), ze(n), 0, !0)
};
return V.forEach(Object.keys({

    ...e,
    ...n
}), (function(r) {

const o = c[r]  ||  a,
i = o(e[r], n[r], r);
V.isUndefined(i)  &&  o  ! ==   l  ||  (t[r] = i)
})),
t
}
var We = e => {

    const n = Ae({
    }, e);
let {

    data: t,
    withXSRFToken: r,
    xsrfHeaderName: a,
    xsrfCookieName: o,
    headers: i,
    auth: l
} = n;
if (n.headers = i = Ce.from(i), n.url = ie(Re(n.baseURL, n.url, n.allowAbsoluteUrls), e.params, e.paramsSerializer), l  &&  i.set("Authorization", "Basic " + btoa((l.username  ||  "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))), V.isFormData(t))
if (he.hasStandardBrowserEnv  ||  he.hasStandardBrowserWebWorkerEnv) i.setContentType(void 0);
else if (V.isFunction(t.getHeaders)) {

    const e = t.getHeaders(),
    n = ["content-type",
        "content-length"];
    Object.entries(e).forEach((([e, t]) => {

        n.includes(e.toLowerCase())  &&  i.set(e, t)
    }))
}
if (he.hasStandardBrowserEnv  &&  (r  &&  V.isFunction(r)  &&  (r = r(n)), r  ||  !1  ! ==   r  &&  Te(n.url))) {

    const e = a  &&  o  &&  De.read(o);
    e  &&  i.set(a, e)
}
return n
};
var Le = "undefined"  !=  typeof XMLHttpRequest  &&  function(e) {

    return new Promise((function(n, t) {

        const r = We(e);
        let a = r.data;
        const o = Ce.from(r.headers).normalize();
        let i, l, c, s, u, {

            responseType: d,
            onUploadProgress: f,
            onDownloadProgress: p
        } = r;

    function m() {

        s  &&  s(), u  &&  u(), r.cancelToken  &&  r.cancelToken.unsubscribe(i), r.signal  &&  r.signal.removeEventListener("abort", i)
    }
let h = new XMLHttpRequest;

function b() {

    if (!h) return;
    const r = Ce.from("getAllResponseHeaders" in h  &&  h.getAllResponseHeaders());
    je((function(e) {

        n(e), m()
    }), (function(e) {

    t(e), m()
}), {

data: d  &&  "text"  ! ==   d  &&  "json"  ! ==   d ? h.response : h.responseText,
status: h.status,
statusText: h.statusText,
headers: r,
config: e,
request: h
}), h = null
}
h.open(r.method.toUpperCase(), r.url, !0), h.timeout = r.timeout, "onloadend" in h ? h.onloadend = b : h.onreadystatechange = function() {

    h  &&  4   == =  h.readyState  &&  (0  ! ==   h.status  ||  h.responseURL  &&  0   == =  h.responseURL.indexOf("file:"))  &&  setTimeout(b)
}, h.onabort = function() {

h  &&  (t(new K("Request aborted", K.ECONNABORTED, e, h)), h = null)
}, h.onerror = function(n) {

const r = new K(n  &&  n.message ? n.message : "Network Error", K.ERR_NETWORK, e, h);
r.event = n  ||  null, t(r), h = null
}, h.ontimeout = function() {

let n = r.timeout ? "timeout of " + r.timeout + "ms exceeded" : "timeout exceeded";
const a = r.transitional  ||  ce;
r.timeoutErrorMessage  &&  (n = r.timeoutErrorMessage), t(new K(n, a.clarifyTimeoutError ? K.ETIMEDOUT : K.ECONNABORTED, e, h)), h = null
}, void 0   == =  a  &&  o.setContentType(null), "setRequestHeader" in h  &&  V.forEach(o.toJSON(), (function(e, n) {

h.setRequestHeader(n, e)
})), V.isUndefined(r.withCredentials)  ||  (h.withCredentials = !!r.withCredentials), d  &&  "json"  ! ==   d  &&  (h.responseType = r.responseType), p  &&  ([c, u] = Se(p, !0), h.addEventListener("progress", c)), f  &&  h.upload  &&  ([l, s] = Se(f), h.upload.addEventListener("progress", l), h.upload.addEventListener("loadend", s)), (r.cancelToken  ||  r.signal)  &&  (i = n => {

h  &&  (t(!n  ||  n.type ? new Me(null, e, h) : n), h.abort(), h = null)
}, r.cancelToken  &&  r.cancelToken.subscribe(i), r.signal  &&  (r.signal.aborted ? i() : r.signal.addEventListener("abort", i)));
const g = function(e) {

    const n = /^([-+\w]{
        1, 25
    })(:?\/\/|:)/.exec(e);
return n  &&  n[1]  ||  ""
}(r.url);
g  &&  -1   == =  he.protocols.indexOf(g) ? t(new K("Unsupported protocol " + g + ":", K.ERR_BAD_REQUEST, e)) : h.send(a  ||  null)
}))
};
var Fe = (e, n) => {

    const {

        length: t
    } = e = e ? e.filter(Boolean) : [];
if (n  ||  t) {

    let t,
    r = new AbortController;
    const a = function(e) {

        if (!t) {

            t = !0,
            i();
            const n = e instanceof Error ? e : this.reason;
            r.abort(n instanceof K ? n : new Me(n instanceof Error ? n.message : n))
        }
};
let o = n  &&  setTimeout((() => {

    o = null, a(new K(`timeout ${
        n
    } of ms exceeded`, K.ETIMEDOUT))
}), n);
const i = () => {

    e  &&  (o  &&  clearTimeout(o), o = null, e.forEach((e => {

        e.unsubscribe ? e.unsubscribe(a) : e.removeEventListener("abort", a)
    })), e = null)
};
e.forEach((e => e.addEventListener("abort", a)));
const {

    signal: l
} = r;
return l.unsubscribe = () => V.asap(i),
l
}
};
const Be = function*(e, n) {

    let t = e.byteLength;
    if (!n  ||  t < n) return void(yield e);
    let r,
    a = 0;
    for (; a < t;) r = a + n,
    yield e.slice(a, r),
    a = r
},
Ue = async function*(e) {

    if (e[Symbol.asyncIterator]) return void(yield* e);
    const n = e.getReader();
    try {

        for (;;) {

            const {

                done: e,
                value: t
            } = await n.read();
        if (e) break;
        yield t
    }
} finally {

await n.cancel()
}
},
He = (e, n, t, r) => {

    const a = async function*(e, n) {

        for await (const t of Ue(e)) yield* Be(t, n)
    }(e, n);
let o,
i = 0,
l = e => {

    o  ||  (o = !0, r  &&  r(e))
};
return new ReadableStream({

    async pull(e) {

        try {

            const {

                done: n,
                value: r
            } = await a.next();
        if (n) return l(), void e.close();
        let o = r.byteLength;
        if (t) {

            let e = i  +=  o;
            t(e)
        }
    e.enqueue(new Uint8Array(r))
} catch (e) {

throw l(e), e
}
},
cancel: e => (l(e), a.return())
}, {

highWaterMark: 2
})
},
{

    isFunction: Ye
} = V,
Xe = (({

    Request: e,
    Response: n
}) => ({

Request: e,
Response: n
}))(V.global),
{

    ReadableStream: qe,
    TextEncoder: Ve
} = V.global,
Ke = (e, ...n) => {

    try {

        return !!e(...n)
    } catch (e) {

    return !1
}
},
$e = e => {

    e = V.merge.call({

        skipUndefined: !0
    }, Xe, e);
const {

    fetch: n,
    Request: t,
    Response: r
} = e,
a = n ? Ye(n) : "function"  ==  typeof fetch,
o = Ye(t),
i = Ye(r);
if (!a) return !1;
const l = a  &&  Ye(qe),
c = a  &&  ("function"  ==  typeof Ve ? (s = new Ve, e => s.encode(e)) : async e => new Uint8Array(await new t(e).arrayBuffer()));
var s;
const u = o  &&  l  &&  Ke((() => {

    let e = !1;
    const n = new t(he.origin, {

        body: new qe,
        method: "POST",
        get duplex() {

            return e = !0, "half"
        }
}).headers.has("Content-Type");
return e  &&  !n
})),
d = i  &&  l  &&  Ke((() => V.isReadableStream(new r("").body))),
f = {

    stream: d  &&  (e => e.body)
};
a  &&  ["text",
    "arrayBuffer",
    "blob",
    "formData",
    "stream"].forEach((e => {

    !f[e]  &&  (f[e] = (n, t) => {

        let r = n  &&  n[e];
        if (r) return r.call(n);
        throw new K(`Response type '${
            e
        }' is not supported`, K.ERR_NOT_SUPPORT, t)
})
}));
const p = async (e, n) => {

    const r = V.toFiniteNumber(e.getContentLength());
    return null  ==  r ? (async e => {

        if (null  ==  e) return 0;
        if (V.isBlob(e)) return e.size;
        if (V.isSpecCompliantForm(e)) {

            const n = new t(he.origin, {

                method: "POST",
                body: e
            });
        return (await n.arrayBuffer()).byteLength
    }
return V.isArrayBufferView(e)  ||  V.isArrayBuffer(e) ? e.byteLength : (V.isURLSearchParams(e)  &&  (e  +=  ""), V.isString(e) ? (await c(e)).byteLength : void 0)
})(n) : r
};
return async e => {

    let {

        url: a,
        method: i,
        data: l,
        signal: c,
        cancelToken: s,
        timeout: m,
        onDownloadProgress: h,
        onUploadProgress: b,
        responseType: g,
        headers: v,
        withCredentials: y = "same-origin",
        fetchOptions: w
    } = We(e),
x = n  ||  fetch;
g = g ? (g + "").toLowerCase() : "text";
let k = Fe([c, s  &&  s.toAbortSignal()], m),
O = null;
const E = k  &&  k.unsubscribe  &&  (() => {

    k.unsubscribe()
});
let C;
try {

    if (b  &&  u  &&  "get"  ! ==   i  &&  "head"  ! ==   i  &&  0  ! ==   (C = await p(v, l))) {

        let e,
        n = new t(a, {

            method: "POST",
            body: l,
            duplex: "half"
        });
    if (V.isFormData(l)  &&  (e = n.headers.get("content-type"))  &&  v.setContentType(e), n.body) {

        const [e,
            t] = Ne(C, Se(Ie(b)));
        l = He(n.body, 65536, e, t)
    }
}
V.isString(y)  ||  (y = y ? "include" : "omit");
const n = o  &&  "credentials" in t.prototype,
c = {

    ...w,
    signal: k,
    method: i.toUpperCase(),
    headers: v.normalize().toJSON(),
    body: l,
    duplex: "half",
    credentials: n ? y : void 0
};
O = o  &&  new t(a, c);
let s = await (o ? x(O, w) : x(a, c));
const m = d  &&  ("stream"   == =  g  ||  "response"   == =  g);
if (d  &&  (h  ||  m  &&  E)) {

    const e = {
    };
["status",
    "statusText",
    "headers"].forEach((n => {

    e[n] = s[n]
}));
const n = V.toFiniteNumber(s.headers.get("content-length")),
[t,
    a] = h  &&  Ne(n, Se(Ie(h), !0))  ||  [];
s = new r(He(s.body, 65536, t, (() => {

    a  &&  a(), E  &&  E()
})), e)
}
g = g  ||  "text";
let P = await f[V.findKey(f, g)  ||  "text"](s, e);
return !m  &&  E  &&  E(),
await new Promise(((n, t) => {

    je(n, t, {

        data: P,
        headers: Ce.from(s.headers),
        status: s.status,
        statusText: s.statusText,
        config: e,
        request: O
    })
}))
} catch (n) {

if (E  &&  E(), n  &&  "TypeError"   == =  n.name  &&  /Load failed|fetch/i.test(n.message)) throw Object.assign(new K("Network Error", K.ERR_NETWORK, e, O), {

    cause: n.cause  ||  n
});
throw K.from(n, n  &&  n.code, e, O)
}
}
},
Ze = new Map,
Ge = e => {

    let n = e  &&  e.env  ||  {
    };
const {

    fetch: t,
    Request: r,
    Response: a
} = n,
o = [r,
    a,
    t];
let i,
l,
c = o.length,
s = Ze;
for (; c--;) i = o[c],
l = s.get(i),
void 0   == =  l  &&  s.set(i, l = c ? new Map : $e(n)),
s = l;
return l
};
Ge();
const Je = {

    http: null,
    xhr: Le,
    fetch: {

        get: Ge
    }
};
V.forEach(Je, ((e, n) => {

    if (e) {

        try {

            Object.defineProperty(e, "name", {

                value: n
            })
    } catch (e) {
}
Object.defineProperty(e, "adapterName", {

    value: n
})
}
}));
const Qe = e => `- ${
    e
}`,
en = e => V.isFunction(e)  ||  null   == =  e  ||  !1   == =  e;
var nn = {

    getAdapter: function(e, n) {

        e = V.isArray(e) ? e : [e];
        const {

            length: t
        } = e;
    let r,
    a;
    const o = {
    };
for (let i = 0; i < t; i++) {

    let t;
    if (r = e[i], a = r, !en(r)  &&  (a = Je[(t = String(r)).toLowerCase()], void 0   == =  a)) throw new K(`Unknown adapter '${
        t
    }'`);
if (a  &&  (V.isFunction(a)  ||  (a = a.get(n)))) break;
o[t  ||  "#" + i] = a
}
if (!a) {

    const e = Object.entries(o).map((([e, n]) => `adapter ${
        e
    } ` + (!1   == =  n ? "is not supported by the environment" : "is not available in the build")));
throw new K("There is no suitable adapter to dispatch the request " + (t ? e.length > 1 ? "since :\n" + e.map(Qe).join("\n") : " " + Qe(e[0]) : "as no adapter specified"), "ERR_NOT_SUPPORT")
}
return a
},
adapters: Je
};

function tn(e) {

    if (e.cancelToken  &&  e.cancelToken.throwIfRequested(), e.signal  &&  e.signal.aborted) throw new Me(null, e)
}

function rn(e) {

    tn(e),
    e.headers = Ce.from(e.headers),
    e.data = Pe.call(e, e.transformRequest),
    -1  ! ==   ["post",
        "put",
        "patch"].indexOf(e.method)  &&  e.headers.setContentType("application/x-www-form-urlencoded", !1);
    return nn.getAdapter(e.adapter  ||  ve.adapter, e)(e).then((function(n) {

        return tn(e), n.data = Pe.call(e, e.transformResponse, n), n.headers = Ce.from(n.headers), n
    }), (function(n) {

    return _e(n)  ||  (tn(e), n  &&  n.response  &&  (n.response.data = Pe.call(e, e.transformResponse, n.response), n.response.headers = Ce.from(n.response.headers))), Promise.reject(n)
}))
}
const an = "1.13.2",
on = {
};
["object", "boolean", "number", "function", "string", "symbol"].forEach(((e, n) => {

    on[e] = function(t) {

        return typeof t   == =  e  ||  "a" + (n < 1 ? "n " : " ") + e
    }
}));
const ln = {
};
on.transitional = function(e, n, t) {

    function r(e, n) {

        return "[Axios v" + an + "] Transitional option '" + e + "'" + n + (t ? ". " + t : "")
    }
return (t, a, o) => {

    if (!1   == =  e) throw new K(r(a, " has been removed" + (n ? " in " + n : "")), K.ERR_DEPRECATED);
    return n  &&  !ln[a]  &&  (ln[a] = !0, console.warn(r(a, " has been deprecated since v" + n + " and will be removed in the near future"))),
    !e  ||  e(t, a, o)
}
}, on.spelling = function(e) {

return (n, t) => (console.warn(`${
    t
} is likely a misspelling of ${
e
}`), !0)
};
var cn = {

    assertOptions: function(e, n, t) {

        if ("object"  !=  typeof e) throw new K("options must be an object", K.ERR_BAD_OPTION_VALUE);
        const r = Object.keys(e);
        let a = r.length;
        for (; a-- > 0;) {

            const o = r[a],
            i = n[o];
            if (i) {

                const n = e[o],
                t = void 0   == =  n  ||  i(n, o, e);
                if (!0  ! ==   t) throw new K("option " + o + " must be " + t, K.ERR_BAD_OPTION_VALUE)
            } else if (!0  ! ==   t) throw new K("Unknown option " + o, K.ERR_BAD_OPTION)
    }
},
validators: on
};
const sn = cn.validators;
class un {

    constructor(e) {

        this.defaults = e  ||  {
        },
    this.interceptors = {

        request: new le,
        response: new le
    }
}
async request(e, n) {

    try {

        return await this._request(e, n)
    } catch (e) {

    if (e instanceof Error) {

        let n = {
        };
    Error.captureStackTrace ? Error.captureStackTrace(n) : n = new Error;
    const t = n.stack ? n.stack.replace(/^.+\n/, "") : "";
    try {

        e.stack ? t  &&  !String(e.stack).endsWith(t.replace(/^.+\n.+\n/, ""))  &&  (e.stack  +=  "\n" + t) : e.stack = t
    } catch (e) {
}
}
throw e
}
}
_request(e, n) {

    "string"  ==  typeof e ? (n = n  ||  {
    }).url = e : n = e  ||  {
},
n = Ae(this.defaults, n);
const {

    transitional: t,
    paramsSerializer: r,
    headers: a
} = n;
void 0  ! ==   t  &&  cn.assertOptions(t, {

    silentJSONParsing: sn.transitional(sn.boolean),
    forcedJSONParsing: sn.transitional(sn.boolean),
    clarifyTimeoutError: sn.transitional(sn.boolean)
}, !1),
null  !=  r  &&  (V.isFunction(r) ? n.paramsSerializer = {

    serialize: r
} : cn.assertOptions(r, {

encode: sn.function,
serialize: sn.function
}, !0)),
void 0  ! ==   n.allowAbsoluteUrls  ||  (void 0  ! ==   this.defaults.allowAbsoluteUrls ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0),
cn.assertOptions(n, {

    baseUrl: sn.spelling("baseURL"),
    withXsrfToken: sn.spelling("withXSRFToken")
}, !0),
n.method = (n.method  ||  this.defaults.method  ||  "get").toLowerCase();
let o = a  &&  V.merge(a.common, a[n.method]);
a  &&  V.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (e => {

    delete a[e]
})),
n.headers = Ce.concat(o, a);
const i = [];
let l = !0;
this.interceptors.request.forEach((function(e) {

    "function"  ==  typeof e.runWhen  &&  !1   == =  e.runWhen(n)  ||  (l = l  &&  e.synchronous, i.unshift(e.fulfilled, e.rejected))
}));
const c = [];
let s;
this.interceptors.response.forEach((function(e) {

    c.push(e.fulfilled, e.rejected)
}));
let u,
d = 0;
if (!l) {

    const e = [rn.bind(this),
        void 0];
    for (e.unshift(...i), e.push(...c), u = e.length, s = Promise.resolve(n); d < u;) s = s.then(e[d++], e[d++]);
    return s
}
u = i.length;
let f = n;
for (; d < u;) {

    const e = i[d++],
    n = i[d++];
    try {

        f = e(f)
    } catch (e) {

    n.call(this, e);
    break
}
}
try {

    s = rn.call(this, f)
} catch (e) {

return Promise.reject(e)
}
for (d = 0, u = c.length; d < u;) s = s.then(c[d++], c[d++]);
return s
}
getUri(e) {

    return ie(Re((e = Ae(this.defaults, e)).baseURL, e.url, e.allowAbsoluteUrls), e.params, e.paramsSerializer)
}
}
V.forEach(["delete", "get", "head", "options"], (function(e) {

    un.prototype[e] = function(n, t) {

        return this.request(Ae(t  ||  {
        }, {

        method: e,
        url: n,
        data: (t  ||  {
        }).data
}))
}
})), V.forEach(["post", "put", "patch"], (function(e) {

function n(n) {

    return function(t, r, a) {

        return this.request(Ae(a  ||  {
        }, {

        method: e,
        headers: n ? {

            "Content-Type": "multipart/form-data"
        } : {
    },
url: t,
data: r
}))
}
}
un.prototype[e] = n(), un.prototype[e + "Form"] = n(!0)
}));
var dn = un;
class fn {

    constructor(e) {

        if ("function"  !=  typeof e) throw new TypeError("executor must be a function.");
        let n;
        this.promise = new Promise((function(e) {

            n = e
        }));
    const t = this;
    this.promise.then((e => {

        if (!t._listeners) return;
        let n = t._listeners.length;
        for (; n-- > 0;) t._listeners[n](e);
        t._listeners = null
    })),
this.promise.then = e => {

    let n;
    const r = new Promise((e => {

        t.subscribe(e), n = e
    })).then(e);
return r.cancel = function() {

    t.unsubscribe(n)
},
r
},
e((function(e, r, a) {

    t.reason  ||  (t.reason = new Me(e, r, a), n(t.reason))
}))
}
throwIfRequested() {

    if (this.reason) throw this.reason
}
subscribe(e) {

    this.reason ? e(this.reason) : this._listeners ? this._listeners.push(e) : this._listeners = [e]
}
unsubscribe(e) {

    if (!this._listeners) return;
    const n = this._listeners.indexOf(e); - 1  ! ==   n  &&  this._listeners.splice(n, 1)
}
toAbortSignal() {

    const e = new AbortController,
    n = n => {

        e.abort(n)
    };
return this.subscribe(n),
e.signal.unsubscribe = () => this.unsubscribe(n),
e.signal
}
static source() {

    let e;
    return {

        token: new fn((function(n) {

            e = n
        })),
    cancel: e
}
}
}
var pn = fn;
const mn = {

    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(mn).forEach((([e, n]) => {

    mn[n] = e
}));
var hn = mn;
const bn = function e(n) {

    const t = new dn(n),
    a = r(dn.prototype.request, t);
    return V.extend(a, dn.prototype, t, {

        allOwnKeys: !0
    }),
V.extend(a, t, null, {

    allOwnKeys: !0
}),
a.create = function(t) {

    return e(Ae(n, t))
},
a
}(ve);
bn.Axios = dn, bn.CanceledError = Me, bn.CancelToken = pn, bn.isCancel = _e, bn.VERSION = an, bn.toFormData = ne, bn.AxiosError = K, bn.Cancel = bn.CanceledError, bn.all = function(e) {

    return Promise.all(e)
}, bn.spread = function(e) {

return function(n) {

    return e.apply(null, n)
}
}, bn.isAxiosError = function(e) {

return V.isObject(e)  &&  !0   == =  e.isAxiosError
}, bn.mergeConfig = Ae, bn.AxiosHeaders = Ce, bn.formToJSON = e => be(V.isHTMLForm(e) ? new FormData(e) : e), bn.getAdapter = nn.getAdapter, bn.HttpStatusCode = hn, bn.default = bn, e.exports = bn
}
