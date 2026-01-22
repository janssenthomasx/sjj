/**
 * Module: module_417718
 * Original ID: 417718
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = t.default = function() {

    function e() {

        var t = this;
        (0, r.default)(this, e),
        this._ratio = void 0,
        this._stopTime = void 0,
        this._onAnimationFrame = function() {

            void 0  ! ==   t._stopTime  &&  Date.now() - t._stopTime  >=  200  &&  (t._resetRatio(), t._stopTime = void 0)
        },
    this._resetRatio = function() {

        if (HSApp.App.getApp().signalNewAnimationFrame.unlisten(t._onAnimationFrame, t), t._ratio) {

            var e,
            a = null   == =  (e = HSApp.App.getApp().getActive3DView())  ||  void 0   == =  e ? void 0 : e.renderingMgr;
            a  &&  (a.renderer.setPixelRatio(t._ratio), a.context.needsRendering = !0),
            t._ratio = void 0
        }
}
}
return (0, o.default)(e, [{

        key: "startLowResolution",
        value: function() {

            if (this._ratio) this._stopTime = void 0;
            else {

                var e;
                HSApp.App.getApp().signalNewAnimationFrame.listen(this._onAnimationFrame, this);
                var t = null   == =  (e = HSApp.App.getApp().getActive3DView())  ||  void 0   == =  e  ||  null   == =  (e = e.renderingMgr)  ||  void 0   == =  e ? void 0 : e.renderer;
                if (t) {

                    this._ratio = t.getPixelRatio();
                    var a = .5 * this._ratio;
                    t.setPixelRatio(a)
                }
        }
}
}, {

key: "endLowResolution",
value: function() {

    this._stopTime = Date.now()
}
}], [{

key: "Instance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
i._instance = void 0
}
