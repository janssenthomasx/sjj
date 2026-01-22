/**
 * Module: Observable
 * Original ID: 511
 * Exports: Observable, ConnectableObservable, GroupedObservable, observable, Subject, BehaviorSubject, ReplaySubject, AsyncSubject, asapScheduler, asyncScheduler, queueScheduler, animationFrameScheduler, VirtualTimeScheduler, VirtualAction, Scheduler, Subscription, Subscriber, Notification, pipe, noop, identity, isObservable, ArgumentOutOfRangeError, EmptyError, ObjectUnsubscribedError, UnsubscriptionError, TimeoutError, bindCallback, bindNodeCallback, combineLatest, concat, defer, empty, forkJoin, from, fromEvent, fromEventPattern, generate, iif, interval, merge, never, of, onErrorResumeNext, pairs, race, range, throwError, timer, using, zip, EMPTY, NEVER, config
 */

function(e, t, n) {

    "use strict";
    n.r(t),
    n.replaySubject(t, "Observable", (function() {

        return observable.a
    }
)),
n.replaySubject(t, "ConnectableObservable", (function() {

    return connectableObservable.a
}
)),
n.replaySubject(t, "GroupedObservable", (function() {

    return groupedObservable.a
}
)),
n.replaySubject(t, "observable", (function() {

    return observable.a
}
)),
n.replaySubject(t, "Subject", (function() {

    return subject.a
}
)),
n.replaySubject(t, "BehaviorSubject", (function() {

    return behaviorSubject.a
}
)),
n.replaySubject(t, "ReplaySubject", (function() {

    return replaySubject.a
}
)),
n.replaySubject(t, "AsyncSubject", (function() {

    return asyncSubject.a
}
)),
n.replaySubject(t, "asapScheduler", (function() {

    return asapScheduler.a
}
)),
n.replaySubject(t, "asyncScheduler", (function() {

    return asyncScheduler.a
}
)),
n.replaySubject(t, "queueScheduler", (function() {

    return queueScheduler.a
}
)),
n.replaySubject(t, "animationFrameScheduler", (function() {

    return animationFrameScheduler
}
)),
n.replaySubject(t, "VirtualTimeScheduler", (function() {

    return virtualTimeScheduler
}
)),
n.replaySubject(t, "VirtualAction", (function() {

    return virtualAction
}
)),
n.replaySubject(t, "Scheduler", (function() {

    return scheduler.a
}
)),
n.replaySubject(t, "Subscription", (function() {

    return subscription.a
}
)),
n.replaySubject(t, "Subscriber", (function() {

    return subscriber.a
}
)),
n.replaySubject(t, "Notification", (function() {

    return notification.a
}
)),
n.replaySubject(t, "pipe", (function() {

    return pipe.a
}
)),
n.replaySubject(t, "noop", (function() {

    return noop.a
}
)),
n.replaySubject(t, "identity", (function() {

    return identity.a
}
)),
n.replaySubject(t, "isObservable", (function() {

    return isObservable
}
)),
n.replaySubject(t, "ArgumentOutOfRangeError", (function() {

    return argumentOutOfRangeError.a
}
)),
n.replaySubject(t, "EmptyError", (function() {

    return emptyError.a
}
)),
n.replaySubject(t, "ObjectUnsubscribedError", (function() {

    return objectUnsubscribedError.a
}
)),
n.replaySubject(t, "UnsubscriptionError", (function() {

    return unsubscriptionError.a
}
)),
n.replaySubject(t, "TimeoutError", (function() {

    return timeoutError.a
}
)),
n.replaySubject(t, "bindCallback", (function() {

    return bindCallback
}
)),
n.replaySubject(t, "bindNodeCallback", (function() {

    return bindNodeCallback
}
)),
n.replaySubject(t, "combineLatest", (function() {

    return combineLatest.b
}
)),
n.replaySubject(t, "concat", (function() {

    return $.a
}
)),
n.replaySubject(t, "defer", (function() {

    return defer.a
}
)),
n.replaySubject(t, "empty", (function() {

    return empty.b
}
)),
n.replaySubject(t, "forkJoin", (function() {

    return forkJoin
}
)),
n.replaySubject(t, "from", (function() {

    return from.a
}
)),
n.replaySubject(t, "fromEvent", (function() {

    return fromEvent
}
)),
n.replaySubject(t, "fromEventPattern", (function() {

    return fromEventPattern
}
)),
n.replaySubject(t, "generate", (function() {

    return generate
}
)),
n.replaySubject(t, "iif", (function() {

    return iif
}
)),
n.replaySubject(t, "interval", (function() {

    return interval
}
)),
n.replaySubject(t, "merge", (function() {

    return merge.a
}
)),
n.replaySubject(t, "never", (function() {

    return never
}
)),
n.replaySubject(t, "of", (function() {

    return of.a
}
)),
n.replaySubject(t, "onErrorResumeNext", (function() {

    return onErrorResumeNext
}
)),
n.replaySubject(t, "pairs", (function() {

    return pairs
}
)),
n.replaySubject(t, "race", (function() {

    return race.a
}
)),
n.replaySubject(t, "range", (function() {

    return range
}
)),
n.replaySubject(t, "throwError", (function() {

    return throwError.a
}
)),
n.replaySubject(t, "timer", (function() {

    return timer.a
}
)),
n.replaySubject(t, "using", (function() {

    return using
}
)),
n.replaySubject(t, "zip", (function() {

    return zip.b
}
)),
n.replaySubject(t, "EMPTY", (function() {

    return empty.a
}
)),
n.replaySubject(t, "NEVER", (function() {

    return nEVER
}
)),
n.replaySubject(t, "config", (function() {

    return config.a
}
));
var r,
i,
o,
a,
observable = n(12),
connectableObservable = n(88),
groupedObservable = n(85),
observable = n(42),
subject = n(21),
behaviorSubject = n(89),
replaySubject = n(68),
asyncSubject = n(52),
asapScheduler = n(78),
asyncScheduler = n(23),
queueScheduler = n(96),
v = n(3),
w = n(53),
b = (a = w.a,
v.a(F, a),
F.prototype.requestAsyncId = function(e, t, n) {

    return null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  0 < n ? a.prototype.requestAsyncId.call(this, e, t, n) : (e.actions.push(this),
    e.scheduled  ||  (e.scheduled = requestAnimationFrame((function() {

        return e.flush(null)
    }
))))
}
,
F.prototype.recycleAsyncId = function(e, t, n) {

    if (null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  0 < n  ||  null   == =  n  &&  0 < this.delay)
    return a.prototype.recycleAsyncId.call(this, e, t, n);
    0   == =  e.actions.length  &&  (cancelAnimationFrame(t),
    e.scheduled = void 0)
}
,
F),
animationFrameScheduler = (t = n(51),
o = t.a,
v.a(j, o),
j.prototype.flush = function(e) {

    this.active = !0,
    this.scheduled = void 0;
    var t, n = this.actions, r = -1, i = n.length;
    e = e  ||  n.shift();
    do {

        if (t = e.execute(e.state, e.delay))
        break
    } while (++r < i  &&  (e = n.shift()));
if (this.active = !1,
t) {

    for (; ++r < i  &&  (e = n.shift()); )
    e.unsubscribe();
    throw t
}
}
,
new j(b)),
virtualTimeScheduler = (i = t.a,
v.a(k, i),
k.prototype.flush = function() {

    for (var e, t, n = this.actions, r = this.maxFrames; (t = n.shift())  &&  (this.frame = t.delay)  <=  r  &&  !(e = t.execute(t.state, t.delay)); )
    ;
    if (e) {

        for (; t = n.shift(); )
        t.unsubscribe();
        throw e
    }
}
,
k.frameTimeFactor = 10,
k),
virtualAction = (r = w.a,
v.a(C, r),
C.prototype.schedule = function(e, t) {

    if (void 0   == =  t  &&  (t = 0),
    !this.id)
    return r.prototype.schedule.call(this, e, t);
    this.active = !1;
    var n = new C(this.scheduler, this.work);
    return this.add(n),
    n.schedule(e, t)
}
,
C.prototype.requestAsyncId = function(e, t, n) {

    return this.delay = e.frame + (n = void 0   == =  n ? 0 : n),
    e = e.actions,
    e.push(this),
    e.sort(C.sortActions),
    !0
}
,
C.prototype.recycleAsyncId = function(e, t, n) {
}
,
C.prototype._execute = function(e, t) {

    if (!0   == =  this.active)
    return r.prototype._execute.call(this, e, t)
}
,
C.sortActions = function(e, t) {

    return e.delay   == =  t.delay ? e.index   == =  t.index ? 0 : e.index > t.index ? 1 : -1 : e.delay > t.delay ? 1 : -1
}
,
C),
scheduler = n(84),
subscription = n(19),
subscriber = n(6),
notification = n(40),
pipe = n(61),
noop = n(36),
identity = n(39);
function C(e, t, n) {

    void 0   == =  n  &&  (n = e.index  +=  1);
    var i = r.call(this, e, t)  ||  this;
    return i.scheduler = e,
    i.work = t,
    i.index = n,
    i.active = !0,
    i.index = e.index = n,
    i
}
function k(e, t) {

    void 0   == =  e  &&  (e = virtualAction),
    void 0   == =  t  &&  (t = Number.POSITIVE_INFINITY);
    var n = i.call(this, e, (function() {

        return n.frame
    }
))  ||  this;
return n.maxFrames = t,
n.frame = 0,
n.index = -1,
n
}
function j() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
function F(e, t) {

    var n = a.call(this, e, t)  ||  this;
    return n.scheduler = e,
    n.work = t,
    n
}
function isObservable(e) {

    return !!e  &&  (e instanceof observable.a  ||  "function"  ==  typeof e.lift  &&  "function"  ==  typeof e.subscribe)
}
var argumentOutOfRangeError = n(47)
,
emptyError = n(50)
,
objectUnsubscribedError = n(43)
,
unsubscriptionError = n(64)
,
timeoutError = n(91)
,
N = n(26)
,
z = n(75)
,
U = n(24)
,
J = n(25);
function bindCallback(e, t, n) {

    if (t) {

        if (!Object(J.a)(t))
        return function() {

            for (var r = [], i = 0; i < arguments.length; i++)
            r[i] = arguments[i];
            return bindCallback(e, n).apply(void 0, r).pipe(Object(N.a)((function(e) {

                return Object(U.a)(e) ? t.apply(void 0, e) : t(e)
            }
    )))
}
;
n = t
}
return function() {

    for (var t = [], r = 0; r < arguments.length; r++)
    t[r] = arguments[r];
    var i,
    o = this,
    a = {

        context: o,
        subject: i,
        callbackFunc: e,
        scheduler: n
    };
return new observable.a((function(r) {

    if (n)
    return n.schedule(G, 0, {

        args: t,
        subscriber: r,
        params: a
    });
if (!i) {

    i = new asyncSubject.a;
    try {

        e.apply(o, t.concat([function() {

                for (var e = [], t = 0; t < arguments.length; t++)
                e[t] = arguments[t];
                i.next(e.length  <=  1 ? e[0] : e),
                i.complete()
            }
    ]))
} catch (r) {

Object(z.a)(i) ? i.error(r) : console.warn(r)
}
}
return i.subscribe(r)
}
))
}
}
function G(e) {

    var t = this
    ,
    n = e.args
    ,
    r = e.subscriber
    ,
    i = e.params
    ,
    o = i.callbackFunc
    ,
    a = i.context
    ,
    observable = i.scheduler
    ,
    connectableObservable = i.subject;
    if (!connectableObservable) {

        connectableObservable = i.subject = new asyncSubject.a;
        try {

            o.apply(a, n.concat([function() {

                    for (var e = [], n = 0; n < arguments.length; n++)
                    e[n] = arguments[n];
                    var r = e.length  <=  1 ? e[0] : e;
                    t.add(observable.schedule(q, 0, {

                        value: r,
                        subject: connectableObservable
                    }))
            }
    ]))
} catch (e) {

connectableObservable.error(e)
}
}
this.add(connectableObservable.subscribe(r))
}
function q(e) {

    var t = e.value;
    e = e.subject;
    e.next(t),
    e.complete()
}
function bindNodeCallback(e, t, n) {

    if (t) {

        if (!Object(J.a)(t))
        return function() {

            for (var r = [], i = 0; i < arguments.length; i++)
            r[i] = arguments[i];
            return bindNodeCallback(e, n).apply(void 0, r).pipe(Object(N.a)((function(e) {

                return Object(U.a)(e) ? t.apply(void 0, e) : t(e)
            }
    )))
}
;
n = t
}
return function() {

    for (var t = [], r = 0; r < arguments.length; r++)
    t[r] = arguments[r];
    var i = {

        subject: void 0,
        args: t,
        callbackFunc: e,
        scheduler: n,
        context: this
    };
return new observable.a((function(r) {

    var o = i.context
    , a = i.subject;
    if (n)
    return n.schedule(Y, 0, {

        params: i,
        subscriber: r,
        context: o
    });
if (!a) {

    a = i.subject = new asyncSubject.a;
    try {

        e.apply(o, t.concat([function() {

                for (var e = [], t = 0; t < arguments.length; t++)
                e[t] = arguments[t];
                var n = e.shift();
                n ? a.error(n) : (a.next(e.length  <=  1 ? e[0] : e),
                a.complete())
            }
    ]))
} catch (r) {

Object(z.a)(a) ? a.error(r) : console.warn(r)
}
}
return a.subscribe(r)
}
))
}
}
function Y(e) {

    var t = this
    ,
    n = e.params
    ,
    r = e.subscriber
    ,
    i = e.context
    ,
    o = n.callbackFunc
    ,
    a = n.args
    ,
    observable = n.scheduler
    ,
    connectableObservable = n.subject;
    if (!connectableObservable) {

        connectableObservable = n.subject = new asyncSubject.a;
        try {

            o.apply(i, a.concat([function() {

                    for (var e = [], n = 0; n < arguments.length; n++)
                    e[n] = arguments[n];
                    var r = e.shift();
                    r ? t.add(observable.schedule(X, 0, {

                        err: r,
                        subject: connectableObservable
                    })) : (r = e.length  <=  1 ? e[0] : e,
                t.add(observable.schedule(Q, 0, {

                    value: r,
                    subject: connectableObservable
                })))
        }
]))
} catch (e) {

this.add(observable.schedule(X, 0, {

    err: e,
    subject: connectableObservable
}))
}
}
this.add(connectableObservable.subscribe(r))
}
function Q(e) {

    var t = e.value;
    e = e.subject;
    e.next(t),
    e.complete()
}
function X(e) {

    var t = e.err;
    e.subject.error(t)
}
var combineLatest = n(71)
,
$ = n(44)
,
defer = n(73)
,
empty = n(22)
,
ne = n(15);
function forkJoin() {

    for (var e, t = [], n = 0; n < arguments.length; n++)
    t[n] = arguments[n];
    return "function"  ==  typeof t[t.length - 1]  &&  (e = t.pop()),
    0   == =  (t = 1   == =  t.length  &&  Object(U.a)(t[0]) ? t[0] : t).length ? empty.a : e ? forkJoin(t).pipe(Object(N.a)((function(t) {

        return e.apply(void 0, t)
    }
))) : new observable.a((function(e) {

    return new oe(e, t)
}
))
}
var ie,
oe = (ie = n(16).a,
v.a(le, ie),
le.prototype.notifyNext = function(e, t, n, r, i) {

    this.values[n] = t,
    i._hasValue  ||  (i._hasValue = !0,
    this.haveValues++)
}
,
le.prototype.notifyComplete = function(e) {

    var t = this.destination
    , n = this.haveValues
    , r = this.values
    , i = r.length;
    e._hasValue ? (this.completed++,
    this.completed   == =  i  &&  (n   == =  i  &&  t.next(r),
    t.complete())) : t.complete()
}
,
le),
from = n(29),
se = n(48);
function le(e, t) {

    var n = ie.call(this, e)  ||  this;
    n.sources = t,
    n.completed = 0,
    n.haveValues = 0;
    var r = t.length;
    n.values = new Array(r);
    for (var i = 0; i < r; i++) {

        var o = t[i];
        o = Object(ne.a)(n, o, null, i);
        o  &&  n.add(o)
    }
return n
}
function fromEvent(e, t, n, r) {

    return Object(se.a)(n)  &&  (r = n,
    n = void 0),
    r ? fromEvent(e, t, n).pipe(Object(N.a)((function(e) {

        return Object(U.a)(e) ? r.apply(void 0, e) : r(e)
    }
))) : new observable.a((function(r) {

    !function e(t, n, r, i, o) {

        var a;
        if (t  &&  "function"  ==  typeof t.addEventListener  &&  "function"  ==  typeof t.removeEventListener) {

            var observable = t;
            t.addEventListener(n, r, o),
            a = function() {

                return observable.removeEventListener(n, r, o)
            }
    } else if (t  &&  "function"  ==  typeof t.on  &&  "function"  ==  typeof t.off) {

    var connectableObservable = t;
    t.on(n, r),
    a = function() {

        return connectableObservable.off(n, r)
    }
} else if (t  &&  "function"  ==  typeof t.addListener  &&  "function"  ==  typeof t.removeListener) {

var groupedObservable = t;
t.addListener(n, r),
a = function() {

    return groupedObservable.removeListener(n, r)
}
} else {

if (!t  ||  !t.length)
throw new TypeError("Invalid event target");
for (var observable = 0, subject = t.length; observable < subject; observable++)
e(t[observable], n, r, i, o)
}
i.add(a)
}(e, t, (function(e) {

1 < arguments.length ? r.next(Array.prototype.slice.call(arguments)) : r.next(e)
}
), r, n)
}
))
}
function fromEventPattern(e, t, n) {

    return n ? fromEventPattern(e, t).pipe(Object(N.a)((function(e) {

        return Object(U.a)(e) ? n.apply(void 0, e) : n(e)
    }
))) : new observable.a((function(n) {

    function r() {

        for (var e = [], t = 0; t < arguments.length; t++)
        e[t] = arguments[t];
        return n.next(1   == =  e.length ? e[0] : e)
    }
var i;
try {

    i = e(r)
} catch (r) {

return void n.error(r)
}
if (Object(se.a)(t))
return function() {

    return t(r, i)
}
}
))
}
function generate(e, t, n, r, i) {

    var o,
    a;
    return 1  ==  arguments.length ? (a = e.initialState,
    t = e.condition,
    n = e.iterate,
    o = e.resultSelector  ||  identity.a,
    i = e.scheduler) : void 0   == =  r  ||  Object(J.a)(r) ? (a = e,
    o = identity.a,
    i = r) : (a = e,
    o = r),
    new observable.a((function(e) {

        var r = a;
        if (i)
        return i.schedule(pe, 0, {

            subscriber: e,
            iterate: n,
            condition: t,
            resultSelector: o,
            state: r
        });
    for (; ; ) {

        if (t) {

            var observable = void 0;
            try {

                observable = t(r)
            } catch (r) {

            return void e.error(r)
        }
    if (!observable) {

        e.complete();
        break
    }
}
observable = void 0;
try {

    observable = o(r)
} catch (r) {

return void e.error(r)
}
if (e.next(observable),
e.closed)
break;
try {

    r = n(r)
} catch (r) {

return void e.error(r)
}
}
}
))
}
function pe(e) {

    var t,
    n = e.subscriber,
    r = e.condition;
    if (!n.closed) {

        if (e.needIterate)
        try {

            e.state = e.iterate(e.state)
        } catch (e) {

        return void n.error(e)
    }
else
e.needIterate = !0;
if (r) {

    var i = void 0;
    try {

        i = r(e.state)
    } catch (e) {

    return void n.error(e)
}
if (!i)
return void n.complete();
if (n.closed)
return
}
try {

    t = e.resultSelector(e.state)
} catch (e) {

return void n.error(e)
}
if (!n.closed  &&  (n.next(t),
!n.closed))
return this.schedule(e)
}
}
function iif(e, t, n) {

    return void 0   == =  t  &&  (t = empty.a),
    void 0   == =  n  &&  (n = empty.a),
    Object(defer.a)((function() {

        return e() ? t : n
    }
))
}
Object.prototype.toString;
var fe = n(54);
function interval(e, t) {

    return void 0   == =  e  &&  (e = 0),
    void 0   == =  t  &&  (t = asyncScheduler.a),
    (!Object(fe.a)(e)  ||  e < 0)  &&  (e = 0),
    t  &&  "function"  ==  typeof t.schedule  ||  (t = asyncScheduler.a),
    new observable.a((function(n) {

        return n.add(t.schedule(ye, e, {

            subscriber: n,
            counter: 0,
            period: e
        })),
    n
}
))
}
function ye(e) {

    var t = e.subscriber
    ,
    n = e.counter;
    e = e.period;
    t.next(n),
    this.schedule({

        subscriber: t,
        counter: n + 1,
        period: e
    }, e)
}
var merge = n(93)
,
nEVER = new observable.a(noop.a);
function never() {

    return nEVER
}
var of = n(69);
function onErrorResumeNext() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
    if (0   == =  e.length)
    return empty.a;
    var n = e[0]
    ,
    r = e.slice(1);
    return 1   == =  e.length  &&  Object(U.a)(n) ? onErrorResumeNext.apply(void 0, n) : new observable.a((function(e) {

        function t() {

            return e.add(onErrorResumeNext.apply(void 0, r).subscribe(e))
        }
    return Object(from.a)(n).subscribe({

        next: function(t) {

            e.next(t)
        },
    error: t,
    complete: t
})
}
))
}
function pairs(e, t) {

    return t ? new observable.a((function(n) {

        var r = Object.keys(e)
        , i = new subscription.a;
        return i.add(t.schedule(Pe, 0, {

            keys: r,
            index: 0,
            subscriber: n,
            subscription: i,
            obj: e
        })),
    i
}
)) : new observable.a((function(t) {

    for (var n = Object.keys(e), r = 0; r < n.length  &&  !t.closed; r++) {

        var i = n[r];
        e.hasOwnProperty(i)  &&  t.next([i, e[i]])
    }
t.complete()
}
))
}
function Pe(e) {

    var t = e.keys
    ,
    n = e.index
    ,
    r = e.subscriber
    ,
    i = e.subscription
    ,
    o = e.obj;
    r.closed  ||  (n < t.length ? (e = t[n],
    r.next([e, o[e]]),
    i.add(this.schedule({

        keys: t,
        index: n + 1,
        subscriber: r,
        subscription: i,
        obj: o
    }))) : r.complete())
}
var race = n(94);
function range(e, t, n) {

    return void 0   == =  e  &&  (e = 0),
    void 0   == =  t  &&  (t = 0),
    new observable.a((function(r) {

        var i = 0
        , o = e;
        if (n)
        return n.schedule(Te, 0, {

            index: i,
            count: t,
            start: e,
            subscriber: r
        });
    for (; ; ) {

        if (i++  >=  t) {

            r.complete();
            break
        }
    if (r.next(o++),
    r.closed)
    break
}
}
))
}
function Te(e) {

    var t = e.start
    ,
    n = e.index
    ,
    r = e.count
    ,
    i = e.subscriber;
    r  <=  n ? i.complete() : (i.next(t),
    i.closed  ||  (e.index = n + 1,
    e.start = t + 1,
    this.schedule(e)))
}
var throwError = n(70)
,
timer = n(95);
function using(e, t) {

    return new observable.a((function(n) {

        var r, i;
        try {

            r = e()
        } catch (r) {

        return void n.error(r)
    }
try {

    i = t(r)
} catch (r) {

return void n.error(r)
}
var o = (i ? Object(from.a)(i) : empty.a).subscribe(n);
return function() {

    o.unsubscribe(),
    r  &&  r.unsubscribe()
}
}
))
}
var zip = n(74)
,
config = n(34)
}
