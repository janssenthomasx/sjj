/**
 * Module: module_751
 * Original ID: 751
 */

function(t, e, n) {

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
}
