/**
 * Module: module_195455
 * Original ID: 195455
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
i = n(a(989885)),
l = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.signalImportDesignCanceled = new HSCore.Util.Signal, this.signalRoomDesignApplied = new HSCore.Util.Signal
    }), [{

        key: "dealWithSuccessLogicAfterImport",
        value: function(e, t, a, n) {

            HSApp.UI.FullScreenLoading.isShowing()  &&  (HSApp.UI.FullScreenLoading.hide(), e(t, a, n), i.default.isAutomationTest()  &&  setTimeout((function() {

                var e = {

                    width: 800,
                    height: 800,
                    factor: 1.2,
                    environment: HSApp.App.getApp().defaultEnvironmentId,
                    viewMode: HSApp.View.ViewModeEnum.Plane
                };
            i.default.get2DImage(e).then((function(t) {

                i.default.saveBase64ToPng(t, e.viewMode), e.viewMode = HSApp.View.ViewModeEnum.RCP, setTimeout((function() {

                    i.default.get2DImage(e).then((function(t) {

                        i.default.saveBase64ToPng(t, e.viewMode)
                    }), 1e3)
            }))
    }))
}), 8e3), this.signalRoomDesignApplied.dispatch())
}
}, {

key: "dealWithFailLogicAfterImport",
value: function(e, t) {

    HSApp.UI.FullScreenLoading.hide();
    var a = {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    };
LiveHint.show(t, 4500, void 0, a), this.signalImportDesignCanceled.dispatch(e)
}
}])
}();
t.default = l
}
