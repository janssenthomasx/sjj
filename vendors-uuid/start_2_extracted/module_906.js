/**
 * Module: module_906
 * Original ID: 906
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
}
