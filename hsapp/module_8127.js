/**
 * Module: module_8127
 * Original ID: 8127
 */

(e, t, i) => {

    "use strict";
    var n = i(929),
    s = Object.prototype.toString;

    function o(e) {

        return "[object Array]"   == =  s.call(e)
    }

function r(e) {

    return void 0   == =  e
}

function a(e) {

    return null  ! ==   e  &&  "object"  ==  typeof e
}

function l(e) {

    return "[object Function]"   == =  s.call(e)
}

function c(e, t) {

    if (null  !=  e)
    if ("object"  !=  typeof e  &&  (e = [e]), o(e))
    for (var i = 0, n = e.length; i < n; i++) t.call(null, e[i], i, e);
    else
    for (var s in e) Object.prototype.hasOwnProperty.call(e, s)  &&  t.call(null, e[s], s, e)
}
e.exports = {

    isArray: o,
    isArrayBuffer: function(e) {

        return "[object ArrayBuffer]"   == =  s.call(e)
    },
isBuffer: function(e) {

    return null  ! ==   e  &&  !r(e)  &&  null  ! ==   e.constructor  &&  !r(e.constructor)  &&  "function"  ==  typeof e.constructor.isBuffer  &&  e.constructor.isBuffer(e)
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
isObject: a,
isUndefined: r,
isDate: function(e) {

    return "[object Date]"   == =  s.call(e)
},
isFile: function(e) {

    return "[object File]"   == =  s.call(e)
},
isBlob: function(e) {

    return "[object Blob]"   == =  s.call(e)
},
isFunction: l,
isStream: function(e) {

    return a(e)  &&  l(e.pipe)
},
isURLSearchParams: function(e) {

    return "undefined"  !=  typeof URLSearchParams  &&  e instanceof URLSearchParams
},
isStandardBrowserEnv: function() {

    return ("undefined"  ==  typeof navigator  ||  "ReactNative"  ! ==   navigator.product  &&  "NativeScript"  ! ==   navigator.product  &&  "NS"  ! ==   navigator.product)  &&  "undefined"  !=  typeof window  &&  "undefined"  !=  typeof document
},
forEach: c,
merge: function e() {

    var t = {
    };

function i(i, n) {

    "object"  ==  typeof t[n]  &&  "object"  ==  typeof i ? t[n] = e(t[n], i) : t[n] = i
}
for (var n = 0, s = arguments.length; n < s; n++) c(arguments[n], i);
return t
},
deepMerge: function e() {

    var t = {
    };

function i(i, n) {

    "object"  ==  typeof t[n]  &&  "object"  ==  typeof i ? t[n] = e(t[n], i) : t[n] = "object"  ==  typeof i ? e({
    }, i) : i
}
for (var n = 0, s = arguments.length; n < s; n++) c(arguments[n], i);
return t
},
extend: function(e, t, i) {

    return c(t, (function(t, s) {

        e[s] = i  &&  "function"  ==  typeof t ? n(t, i) : t
    })),
e
},
trim: function(e) {

    return e.replace(/^\s*/, "").replace(/\s*$/, "")
}
}
}
