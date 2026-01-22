/**
 * Module: INTERACTION
 * Original ID: 4791
 * Exports: INTERACTION, HIGH, NORMAL, LOW, UTILITY
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.UPDATE_PRIORITY = r.TickerPlugin = r.Ticker = void 0;
var n,
i = e(3722);
/*!
* @pixi/ticker - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/ticker is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
i.settings.TARGET_FPMS = .06,
r.UPDATE_PRIORITY = n,
function(t) {

    t[t.INTERACTION = 50] = "INTERACTION",
    t[t.HIGH = 25] = "HIGH",
    t[t.NORMAL = 0] = "NORMAL",
    t[t.LOW = -25] = "LOW",
    t[t.UTILITY = -50] = "UTILITY"
}(n  ||  (r.UPDATE_PRIORITY = n = {
}));
var o = function() {

    function t(t, r, e, n) {

        void 0   == =  r  &&  (r = null),
        void 0   == =  e  &&  (e = 0),
        void 0   == =  n  &&  (n = !1),
        this.fn = t,
        this.context = r,
        this.priority = e,
        this.once = n,
        this.next = null,
        this.previous = null,
        this._destroyed = !1
    }
return t.prototype.match = function(t, r) {

    return void 0   == =  r  &&  (r = null),
    this.fn   == =  t  &&  this.context   == =  r
},
t.prototype.emit = function(t) {

    this.fn  &&  (this.context ? this.fn.call(this.context, t) : this.fn(t));
    var r = this.next;
    return this.once  &&  this.destroy(!0),
    this._destroyed  &&  (this.next = null),
    r
},
t.prototype.connect = function(t) {

    this.previous = t,
    t.next  &&  (t.next.previous = this),
    this.next = t.next,
    t.next = this
},
t.prototype.destroy = function(t) {

    void 0   == =  t  &&  (t = !1),
    this._destroyed = !0,
    this.fn = null,
    this.context = null,
    this.previous  &&  (this.previous.next = this.next),
    this.next  &&  (this.next.previous = this.previous);
    var r = this.next;
    return this.next = t ? null : r,
    this.previous = null,
    r
},
t
}(),
a = function() {

    function t() {

        var t = this;
        this._head = new o(null, null, 1 / 0),
        this._requestId = null,
        this._maxElapsedMS = 100,
        this._minElapsedMS = 0,
        this.autoStart = !1,
        this.deltaTime = 1,
        this.deltaMS = 1 / i.settings.TARGET_FPMS,
        this.elapsedMS = 1 / i.settings.TARGET_FPMS,
        this.lastTime = -1,
        this.speed = 1,
        this.started = !1,
        this._protected = !1,
        this._lastFrame = -1,
        this._tick = function(r) {

            t._requestId = null,
            t.started  &&  (t.update(r), t.started  &&  null   == =  t._requestId  &&  t._head.next  &&  (t._requestId = requestAnimationFrame(t._tick)))
        }
}
return t.prototype._requestIfNeeded = function() {

    null   == =  this._requestId  &&  this._head.next  &&  (this.lastTime = performance.now(), this._lastFrame = this.lastTime, this._requestId = requestAnimationFrame(this._tick))
},
t.prototype._cancelIfNeeded = function() {

    null  ! ==   this._requestId  &&  (cancelAnimationFrame(this._requestId), this._requestId = null)
},
t.prototype._startIfPossible = function() {

    this.started ? this._requestIfNeeded() : this.autoStart  &&  this.start()
},
t.prototype.add = function(t, r, e) {

    return void 0   == =  e  &&  (e = n.NORMAL),
    this._addListener(new o(t, r, e))
},
t.prototype.addOnce = function(t, r, e) {

    return void 0   == =  e  &&  (e = n.NORMAL),
    this._addListener(new o(t, r, e, !0))
},
t.prototype._addListener = function(t) {

    var r = this._head.next,
    e = this._head;
    if (r) {

        for (; r;) {

            if (t.priority > r.priority) {

                t.connect(e);
                break
            }
        e = r,
        r = r.next
    }
t.previous  ||  t.connect(e)
} else t.connect(e);
return this._startIfPossible(),
this
},
t.prototype.remove = function(t, r) {

    for (var e = this._head.next; e;) e = e.match(t, r) ? e.destroy() : e.next;
    return this._head.next  ||  this._cancelIfNeeded(),
    this
},
Object.defineProperty(t.prototype, "count", {

    get: function() {

        if (!this._head) return 0;
        for (var t = 0, r = this._head; r = r.next;) t++;
        return t
    },
enumerable: !0,
configurable: !0
}),
t.prototype.start = function() {

    this.started  ||  (this.started = !0, this._requestIfNeeded())
},
t.prototype.stop = function() {

    this.started  &&  (this.started = !1, this._cancelIfNeeded())
},
t.prototype.destroy = function() {

    if (!this._protected) {

        this.stop();
        for (var t = this._head.next; t;) t = t.destroy(!0);
        this._head.destroy(),
        this._head = null
    }
},
t.prototype.update = function(t) {

    var r;
    if (void 0   == =  t  &&  (t = performance.now()), t > this.lastTime) {

        if ((r = this.elapsedMS = t - this.lastTime) > this._maxElapsedMS  &&  (r = this._maxElapsedMS), r  *=  this.speed, this._minElapsedMS) {

            var e = t - this._lastFrame | 0;
            if (e < this._minElapsedMS) return;
            this._lastFrame = t - e % this._minElapsedMS
        }
    this.deltaMS = r,
    this.deltaTime = this.deltaMS * i.settings.TARGET_FPMS;
    for (var n = this._head, o = n.next; o;) o = o.emit(this.deltaTime);
    n.next  ||  this._cancelIfNeeded()
} else this.deltaTime = this.deltaMS = this.elapsedMS = 0;
this.lastTime = t
},
Object.defineProperty(t.prototype, "FPS", {

    get: function() {

        return 1e3 / this.elapsedMS
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "minFPS", {

    get: function() {

        return 1e3 / this._maxElapsedMS
    },
set: function(t) {

    var r = Math.min(this.maxFPS, t),
    e = Math.min(Math.max(0, r) / 1e3, i.settings.TARGET_FPMS);
    this._maxElapsedMS = 1 / e
},
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "maxFPS", {

    get: function() {

        return this._minElapsedMS ? Math.round(1e3 / this._minElapsedMS) : 0
    },
set: function(t) {

    if (0   == =  t) this._minElapsedMS = 0;
    else {

        var r = Math.max(this.minFPS, t);
        this._minElapsedMS = 1 / (r / 1e3)
    }
},
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t, "shared", {

    get: function() {

        if (!t._shared) {

            var r = t._shared = new t;
            r.autoStart = !0, r._protected = !0
        }
    return t._shared
},
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t, "system", {

    get: function() {

        if (!t._system) {

            var r = t._system = new t;
            r.autoStart = !0, r._protected = !0
        }
    return t._system
},
enumerable: !0,
configurable: !0
}),
t
}();
r.Ticker = a;
var s = function() {

    function t() {
    }
return t.init = function(t) {

    var r = this;
    t = Object.assign({

        autoStart: !0,
        sharedTicker: !1
    }, t),
Object.defineProperty(this, "ticker", {

    set: function(t) {

        this._ticker  &&  this._ticker.remove(this.render, this), this._ticker = t, t  &&  t.add(this.render, this, n.LOW)
    },
get: function() {

    return this._ticker
}
}),
this.stop = function() {

    r._ticker.stop()
},
this.start = function() {

    r._ticker.start()
},
this._ticker = null,
this.ticker = t.sharedTicker ? a.shared : new a,
t.autoStart  &&  this.start()
},
t.destroy = function() {

    if (this._ticker) {

        var t = this._ticker;
        this.ticker = null,
        t.destroy()
    }
},
t
}();
r.TickerPlugin = s
}
