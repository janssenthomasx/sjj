/**
 * Module: module_295843
 * Original ID: 295843
 */

(e, n, t) => {

    "use strict";
    var r = t(194243),
    a = t(870661),
    o = Object.prototype.toString;

    function i(e) {

        return "[object Array]"   == =  o.call(e)
    }

function l(e) {

    return void 0   == =  e
}

function c(e) {

    return null  ! ==   e  &&  "object"   == =  r(e)
}

function s(e) {

    return "[object Function]"   == =  o.call(e)
}

function u(e, n) {

    if (null  !=  e)
    if ("object"  ! ==   r(e)  &&  (e = [e]), i(e))
    for (var t = 0, a = e.length; t < a; t++) n.call(null, e[t], t, e);
    else
    for (var o in e) Object.prototype.hasOwnProperty.call(e, o)  &&  n.call(null, e[o], o, e)
}
e.exports = {

    isArray: i,
    isArrayBuffer: function(e) {

        return "[object ArrayBuffer]"   == =  o.call(e)
    },
isBuffer: function(e) {

    return null  ! ==   e  &&  !l(e)  &&  null  ! ==   e.constructor  &&  !l(e.constructor)  &&  "function"  ==  typeof e.constructor.isBuffer  &&  e.constructor.isBuffer(e)
},
isFormData: function(e) {

    return "undefined"  !=  typeof FormData  &&  e instanceof FormData
},
isArrayBufferView: function(e) {

    return "undefined"  !=  typeof ArrayBuffer  &&  ArrayBuffer.isView ? ArrayBuffer.isView(e) : e  &&  e.buffer  &&  e.buffer instanceof ArrayBuffer
},
isString: function(e) {

    return "string"  ==  typeof e
},
isNumber: function(e) {

    return "number"  ==  typeof e
},
isObject: c,
isUndefined: l,
isDate: function(e) {

    return "[object Date]"   == =  o.call(e)
},
isFile: function(e) {

    return "[object File]"   == =  o.call(e)
},
isBlob: function(e) {

    return "[object Blob]"   == =  o.call(e)
},
isFunction: s,
isStream: function(e) {

    return c(e)  &&  s(e.pipe)
},
isURLSearchParams: function(e) {

    return "undefined"  !=  typeof URLSearchParams  &&  e instanceof URLSearchParams
},
isStandardBrowserEnv: function() {

    return ("undefined"  ==  typeof navigator  ||  "ReactNative"  ! ==   navigator.product  &&  "NativeScript"  ! ==   navigator.product  &&  "NS"  ! ==   navigator.product)  &&  ("undefined"  !=  typeof window  &&  "undefined"  !=  typeof document)
},
forEach: u,
merge: function e() {

    var n = {
    };

function t(t, a) {

    "object"   == =  r(n[a])  &&  "object"   == =  r(t) ? n[a] = e(n[a], t) : n[a] = t
}
for (var a = 0, o = arguments.length; a < o; a++) u(arguments[a], t);
return n
},
deepMerge: function e() {

    var n = {
    };

function t(t, a) {

    "object"   == =  r(n[a])  &&  "object"   == =  r(t) ? n[a] = e(n[a], t) : "object"   == =  r(t) ? n[a] = e({
    }, t) : n[a] = t
}
for (var a = 0, o = arguments.length; a < o; a++) u(arguments[a], t);
return n
},
extend: function(e, n, t) {

    return u(n, (function(n, r) {

        e[r] = t  &&  "function"  ==  typeof n ? a(n, t) : n
    })),
e
},
trim: function(e) {

    return e.replace(/^\s*/, "").replace(/\s*$/, "")
}
}
}
