/**
 * Module: module_772479
 * Original ID: 772479
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944));
t.default = function() {

    return (0, o.default)((function e(t, n) {

        (0, r.default)(this, e), this._app = t, this._count = n, this.signalFpsCounted = new HSCore.Util.Signal(this), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "start",
        value: function() {

            this.prevTime = (performance  ||  Date).now(), this.frames = 0, this.allFps = [], this._signalHook.listen(this._app.signalNewAnimationFrame, this.onNewAnimationFrame)
        }
}, {

key: "stop",
value: function() {

    this.frames = 0, this.allFps = [], this._app.signalNewAnimationFrame.unlisten(this.onNewAnimationFrame, this)
}
}, {

key: "onNewAnimationFrame",
value: function() {

    if (!this._app.is3DViewActive()) return this.allFps.length > 0  &&  (this.frames = 0, this.allFps = []), void(this.prevTime = (performance  ||  Date).now());
    this.frames++;
    var e = (performance  ||  Date).now();
    if (e  >=  this.prevTime + 1e3) {

        var t = 1e3 * this.frames / (e - this.prevTime);
        this.allFps.push(t), this.prevTime = e, this.frames = 0, this.allFps.length  >=  this._count  &&  (this.signalFpsCounted.dispatch({

            fpsArray: this.allFps.slice()
        }), this.allFps = [])
}
}
}])
}()
}
