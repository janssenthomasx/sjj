/**
 * Module: module_124
 * Original ID: 124
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var r = function(e, t, n) {

    return t  &&  a(e.prototype, t),
    n  &&  a(e, n),
    e
}
,
i = n(511)
,
o = n(510);
function a(e, t) {

    for (var n = 0; n < t.length; n++) {

        var r = t[n];
        r.enumerable = r.enumerable  ||  !1,
        r.configurable = !0,
        "value"in r  &&  (r.writable = !0),
        Object.defineProperty(e, r.key, r)
    }
}
function s(e) {

    var t = this;
    !function(e) {

        if (!(e instanceof s))
        throw new TypeError("Cannot call a class as a function")
    }(this),
this._streams = new Map,
this._getStreamWithSlicedHistory = function(e) {

    var n = 1 < arguments.length  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0
    ,
    r = t._historySettings.get(e);
    return r ? (n = r - n,
    t._selectStream(e).pipe((0,
    o.skip)(n)).asObservable()) : t._selectStream(e).asObservable()
}
,
this._subjectsEmitter = new i.ReplaySubject,
this._historySettings = e  ||  new Map,
e  &&  this._initReplaySubjects(e)
}
r(s, [{

        key: "select",
        value: function(e, t) {

            var n = this
            , r = this._selectStream(e);
            return (0,
            i.iif)((function() {

                return Number.isInteger(t)  &&  n._historySettings.has(e)
            }
    ), this._getStreamWithSlicedHistory(e, t), r.asObservable())
}
}, {

key: "getMainStream",
value: function() {

    return this._subjectsEmitter.pipe((0,
    o.mergeAll)()).asObservable()
}
}, {

key: "emit",
value: function(e) {

    var t = e.type;
    e = e.payload;
    this._selectStream(t).next({

        type: t,
        payload: e
    })
}
}, {

key: "_selectStream",
value: function(e) {

    return this._streams.has(e)  ||  this._addNewStream(e, new i.Subject),
    this._streams.get(e)
}
}, {

key: "_updateMainStream",
value: function(e) {

    e = this._streams.get(e),
    e  &&  this._subjectsEmitter.next(e)
}
}, {

key: "_initReplaySubjects",
value: function(e) {

    var t = !0
    , n = !1
    , r = void 0;
    try {

        for (var o, a = e.entries()[Symbol.iterator](); !(t = (o = a.next()).done); t = !0) {

            var s = function(e, t) {

                if (Array.isArray(e))
                return e;
                if (Symbol.iterator in Object(e))
                return function(e, t) {

                    var n = []
                    , r = !0
                    , i = !1
                    , o = void 0;
                    try {

                        for (var a, s = e[Symbol.iterator](); !(r = (a = s.next()).done)  &&  (n.push(a.value),
                        !t  ||  n.length  ! ==   t); r = !0)
                        ;
                    } catch (e) {

                    i = !0,
                    o = e
                } finally {

                try {

                    !r  &&  s.return  &&  s.return()
                } finally {

                if (i)
                throw o
            }
    }
return n
}(e, t);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
}(o.value, 2)
, l = s[0]
, h = s[1];
this._addNewStream(l, new i.ReplaySubject(h))
}
} catch (e) {

n = !0,
r = e
} finally {

try {

    !t  &&  a.return  &&  a.return()
} finally {

if (n)
throw r
}
}
}
}, {

key: "_addNewStream",
value: function(e, t) {

    this._streams.set(e, t),
    this._updateMainStream(e)
}
}]),
r = s,
t.default = r
}
