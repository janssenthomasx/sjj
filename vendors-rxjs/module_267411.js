/**
 * Module: module_267411
 * Original ID: 267411
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__awaiter  ||  function(e, t, n, r) {

        return new(n  ||  (n = Promise))((function(i, o) {

            function a(e) {

                try {

                    s(r.next(e))
                } catch (e) {

                o(e)
            }
    }

function u(e) {

    try {

        s(r.throw(e))
    } catch (e) {

    o(e)
}
}

function s(e) {

    var t;
    e.done ? i(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {

        e(t)
    }))).then(a, u)
}
s((r = r.apply(e, t  ||  [])).next())
}))
},
i = this  &&  this.__generator  ||  function(e, t) {

    var n,
    r,
    i,
    o,
    a = {

        label: 0,
        sent: function() {

            if (1 & i[0]) throw i[1];
            return i[1]
        },
    trys: [],
    ops: []
};
return o = {

    next: u(0),
    throw: u(1),
    return: u(2)
},
"function"  ==  typeof Symbol  &&  (o[Symbol.iterator] = function() {

    return this
}),
o;

function u(o) {

    return function(u) {

        return function(o) {

            if (n) throw new TypeError("Generator is already executing.");
            for (; a;) try {

                if (n = 1, r  &&  (i = 2 & o[0] ? r.return : o[0] ? r.throw  ||  ((i = r.return)  &&  i.call(r), 0) : r.next)  &&  !(i = i.call(r, o[1])).done) return i;
                switch (r = 0, i  &&  (o = [2 & o[0], i.value]), o[0]) {

                    case 0:
                    case 1:
                    i = o;
                    break;
                    case 4:
                    return a.label++,
                    {

                        value: o[1],
                        done: !1
                    };
                case 5:
                a.label++,
                r = o[1],
                o = [0];
                continue;
                case 7:
                o = a.ops.pop(),
                a.trys.pop();
                continue;
                default:
                if (!(i = a.trys, (i = i.length > 0  &&  i[i.length - 1])  ||  6  ! ==   o[0]  &&  2  ! ==   o[0])) {

                    a = 0;
                    continue
                }
            if (3   == =  o[0]  &&  (!i  ||  o[1] > i[0]  &&  o[1] < i[3])) {

                a.label = o[1];
                break
            }
        if (6   == =  o[0]  &&  a.label < i[1]) {

            a.label = i[1],
            i = o;
            break
        }
    if (i  &&  a.label < i[2]) {

        a.label = i[2],
        a.ops.push(o);
        break
    }
i[2]  &&  a.ops.pop(),
a.trys.pop();
continue
}
o = t.call(e, a)
} catch (e) {

o = [6,
    e],
r = 0
} finally {

n = i = 0
}
if (5 & o[0]) throw o[1];
return {

    value: o[0] ? o[1] : void 0,
    done: !0
}
}([o, u])
}
}
},
o = this  &&  this.__asyncValues  ||  function(e) {

    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var t,
    n = e[Symbol.asyncIterator];
    return n ? n.call(e) : (e = "function"  ==  typeof a ? a(e) : e[Symbol.iterator](), t = {
    }, r("next"), r("throw"), r("return"), t[Symbol.asyncIterator] = function() {

    return this
}, t);

function r(n) {

    t[n] = e[n]  &&  function(t) {

        return new Promise((function(r, i) {

            (function(e, t, n, r) {

                Promise.resolve(r).then((function(t) {

                    e({

                        value: t,
                        done: n
                    })
            }), t)
    })(r, i, (t = e[n](t)).done, t.value)
}))
}
}
},
a = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
    n = t  &&  e[t],
    r = 0;
    if (n) return n.call(e);
    if (e  &&  "number"  ==  typeof e.length) return {

        next: function() {

            return e  &&  r  >=  e.length  &&  (e = void 0),
            {

                value: e  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.fromReadableStreamLike = t.fromAsyncIterable = t.fromIterable = t.fromPromise = t.fromArrayLike = t.fromInteropObservable = t.innerFrom = void 0;
var u = n(301140),
s = n(647459),
l = n(514496),
c = n(686434),
f = n(604716),
d = n(244091),
p = n(14838),
h = n(530747),
v = n(419132),
m = n(158817),
g = n(870877);

function b(e) {

    return new l.Observable((function(t) {

        var n = e[g.observable]();
        if (v.isFunction(n.subscribe)) return n.subscribe(t);
        throw new TypeError("Provided object does not correctly implement Symbol.observable")
    }))
}

function y(e) {

    return new l.Observable((function(t) {

        for (var n = 0; n < e.length  &&  !t.closed; n++) t.next(e[n]);
        t.complete()
    }))
}

function A(e) {

    return new l.Observable((function(t) {

        e.then((function(e) {

            t.closed  ||  (t.next(e), t.complete())
        }), (function(e) {

        return t.error(e)
    })).then(null, m.reportUnhandledError)
}))
}

function _(e) {

    return new l.Observable((function(t) {

        var n, r;
        try {

            for (var i = a(e), o = i.next(); !o.done; o = i.next()) {

                var u = o.value;
                if (t.next(u), t.closed) return
            }
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n) throw n.error
}
}
t.complete()
}))
}

function w(e) {

    return new l.Observable((function(t) {

        (function(e, t) {

            var n, a, u, s;
            return r(this, void 0, void 0, (function() {

                var r, l;
                return i(this, (function(i) {

                    switch (i.label) {

                        case 0:
                        i.trys.push([0, 5, 6, 11]), n = o(e), i.label = 1;
                        case 1:
                        return [4, n.next()];
                        case 2:
                        if ((a = i.sent()).done) return [3, 4];
                        if (r = a.value, t.next(r), t.closed) return [2];
                        i.label = 3;
                        case 3:
                        return [3, 1];
                        case 4:
                        return [3, 11];
                        case 5:
                        return l = i.sent(), u = {

                            error: l
                        }, [3, 11];
                    case 6:
                    return i.trys.push([6, , 9, 10]), a  &&  !a.done  &&  (s = n.return) ? [4, s.call(n)] : [3, 8];
                    case 7:
                    i.sent(), i.label = 8;
                    case 8:
                    return [3, 10];
                    case 9:
                    if (u) throw u.error;
                    return [7];
                    case 10:
                    return [7];
                    case 11:
                    return t.complete(), [2]
                }
        }))
}))
})(e, t).catch((function(e) {

return t.error(e)
}))
}))
}

function x(e) {

    return w(h.readableStreamLikeToAsyncGenerator(e))
}
t.innerFrom = function(e) {

    if (e instanceof l.Observable) return e;
    if (null  !=  e) {

        if (c.isInteropObservable(e)) return b(e);
        if (u.isArrayLike(e)) return y(e);
        if (s.isPromise(e)) return A(e);
        if (f.isAsyncIterable(e)) return w(e);
        if (p.isIterable(e)) return _(e);
        if (h.isReadableStreamLike(e)) return x(e)
    }
throw d.createInvalidObservableTypeError(e)
},
t.fromInteropObservable = b,
t.fromArrayLike = y,
t.fromPromise = A,
t.fromIterable = _,
t.fromAsyncIterable = w,
t.fromReadableStreamLike = x
}
