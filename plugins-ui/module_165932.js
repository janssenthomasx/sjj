/**
 * Module: module_165932
 * Original ID: 165932
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(797560)),
s = n(635589),
l = i(n(85456)),
c = (0, r.default)((0, r.default)((0, r.default)((0, r.default)((0, r.default)((0, r.default)((0, r.default)((0, r.default)((0, r.default)({
}, HSFPConstants.Environment.Default, 0), HSFPConstants.Environment.NCustomizedCeilingModel, 2), HSFPConstants.Environment.NCustomizedBackgroundWall, 2), HSFPConstants.Environment.NCustomizedPlatform, 2), HSFPConstants.Environment.CustomizedPM, 3), HSFPConstants.Environment.TPZZCabinet, 4), HSFPConstants.Environment.MixPaint, 5), HSFPConstants.Environment.ConcealedWorkV2, 6), HSFPConstants.Environment.Render, 7);
t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this.ui = void 0, this._app = void 0, this._signalHook = void 0, this.selectedCategory = void 0, this.ui = new l.default, this.selectedCategory = 0
    }), [{

        key: "init",
        value: function() {

            this.ui.init(), this._app = HSApp.App.getApp(), this._signalHook = new s.HSCore.Util.SignalHook(this), this._signalHook.listen(this._app.environmentManager.signalEnvironmentActivated, this.onEnvActivated)
        }
}, {

key: "onEnvActivated",
value: function() {

    this.selectedCategory = c["".concat(HSApp.App.getApp().activeEnvironmentId)]  ||  0
}
}, {

key: "showModel",
value: function(e, t) {

    var n = void 0  ! ==   t ? t : this.selectedCategory;
    this.ui.showModel(e, n)
}
}, {

key: "closeModel",
value: function() {

    this.ui.closeModel()
}
}])
}()
}
