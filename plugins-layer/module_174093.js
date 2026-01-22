/**
 * Module: module_174093
 * Original ID: 174093
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944));
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this._signalHook = void 0, this._frames = void 0, this._prevTime = void 0, this._listeners = void 0, this._enable = void 0, this._fpsThresholdValue = void 0, this._fpsDangerValue = void 0, this._fpsHistoryList = void 0, this._lowFpsCount = void 0, this.fps = void 0, this._signalHook = new HSCore.Util.SignalHook(this), t.signalNewAnimationFrame  &&  this._signalHook.listen(t.signalNewAnimationFrame, this._onNewAnimationFrame), this._frames = 0, this._prevTime = Date.now(), this._listeners = [], this._enable = !1, this.fps = 60, this._fpsThresholdValue = 25, this._fpsDangerValue = 10, this._fpsHistoryList = [25, 25, 25], this._lowFpsCount = 0
    }), [{

        key: "_onNewAnimationFrame",
        value: function() {

            if (this._enable) {

                var e = Date.now();
                if (this._frames  +=  1, e > this._prevTime + 1e3) {

                    var t = 1e3 * this._frames / (e - this._prevTime),
                    n = Math.min(Math.max(0, Math.round(t)), 60);
                    this.fps = n, this._trigger(), this._prevTime = e, this._frames = 0
                }
        }
}
}, {

key: "bind",
value: function(e) {

    this._listeners.includes(e)  ||  this._listeners.push(e)
}
}, {

key: "_trigger",
value: function() {

    var e = this;
    this._checkIsNeedAppear()  &&  this._listeners.forEach((function(t) {

        t(e.fps)
    }), this)
}
}, {

key: "_checkIsNeedAppear",
value: function() {

    var e = !1,
    t = this._fpsHistoryList.reduce((function(e, t) {

        return e + t
    })) / 3;
if (t  <=  this._fpsThresholdValue  &&  t > this._fpsDangerValue) {

    this._lowFpsCount = 0;
    var n = .8 * t,
    i = 1.2 * t;
    (this.fps < n  ||  this.fps > i)  &&  (e = !0)
} else t  <=  this._fpsDangerValue ? this._lowFpsCount < 3 ? (++this._lowFpsCount, e = !0) : this.fps  >=  15  &&  (this._lowFpsCount = 0, e = !0) : this.fps < 25  &&  (this._lowFpsCount = 0, e = !0);
return this._fpsHistoryList.unshift(this.fps), this._fpsHistoryList.length = 3, e
}
}, {

key: "destroy",
value: function() {

    this._signalHook.dispose()
}
}, {

key: "enable",
value: function() {

    this._enable = !0, this.reset()
}
}, {

key: "disable",
value: function() {

    this._enable = !1, this.reset()
}
}, {

key: "reset",
value: function() {

    this.fps = 60, this._frames = 0, this._prevTime = Date.now()
}
}])
}()
}
