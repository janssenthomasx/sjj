/**
 * Module: module_554430
 * Original ID: 554430
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(174093)),
s = i(n(971992)),
l = !0;
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this._started = void 0, this._isReady = void 0, this._signalHook = void 0, this._timer = void 0, this.fpsMetrics = void 0, this.logger = void 0, this._started = !1, this._isReady = !1, this._signalHook = new HSCore.Util.SignalHook(this), this._signalHook.listen(t.signalDocumentOpening, this._onDocumentOpening.bind(this)), this.fpsMetrics = new o.default(t), this.fpsMetrics.bind(this._onFPSChanged.bind(this)), this.logger = new s.default(t)
    }), [{

        key: "destroy",
        value: function() {

            this.stop(), this.fpsMetrics.destroy(), this._signalHook.dispose()
        }
}, {

key: "start",
value: function() {

    var e = this;
    this._started  ||  (this._started = !0, this._timer = setInterval(function() {

        e._isReady  &&  (!0   == =  l ? e.fpsMetrics.enable() : e.fpsMetrics.disable(), l = !l)
    }.bind(this), 301e3))
}
}, {

key: "documentReady",
value: function() {

    this._started  &&  (this._isReady = !0, this.fpsMetrics.enable())
}
}, {

key: "stop",
value: function() {

    this._timer  &&  clearInterval(this._timer), this.fpsMetrics.disable()
}
}, {

key: "_onDocumentOpening",
value: function() {

    this._isReady = !1, this.fpsMetrics.disable()
}
}, {

key: "_onFPSChanged",
value: function(e) {

    (this._isReady  ||  this._started)  &&  this.logger.log(e)
}
}])
}()
}
