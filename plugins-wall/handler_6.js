/**
 * Module: Handler
 * Original ID: 506034
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(749079),
l = n(625987);
t.Handler = function() {

    return (0, o.default)((function e() {

        var t = this;
        (0, a.default)(this, e), this.viewSetting = void 0, this.userSettingDialog = void 0, this._app = void 0, this.signalUserSettingToLog = void 0, this.settingStatus = void 0, this.handleSubmit = function(e) {

            t.signalUserSettingToLog.dispatch({

                data: e
            })
    }, this.viewSetting = void 0, this.settingStatus = {

    default3DView: !1,
    firstPersonCameraRotationType: !1,
    mouseLeftAndRightButtonSetting: !1
}, this.signalUserSettingToLog = new HSCore.Util.Signal
}), [{

    key: "init",
    value: function(e) {

        this._app = e.app;
        var t = document.querySelector("#plugin-container"),
        n = document.createElement("div");
        n  &&  (n.className = "user-setting-dialog");
        var i = t.appendChild(n);
        this.userSettingDialog = ReactDOM.render(React.createElement(l.UserSettingDialog, {

            handleSubmit: this.handleSubmit,
            userData: {

                visible: !1
            }
    }), i)
}
}, {

key: "initSettingStatus",
value: function(e) {

    var t = e.default3DView,
    n = e.firstPersonCameraRotationType,
    i = e.mouseLeftAndRightButtonSetting;
    void 0  ! ==   t  &&  (this.settingStatus.default3DView = t), void 0  ! ==   n  &&  (this.settingStatus.firstPersonCameraRotationType = n), void 0  ! ==   i  &&  (this.settingStatus.mouseLeftAndRightButtonSetting = i)
}
}, {

key: "getSettingStatus",
value: function() {

    return this.settingStatus
}
}, {

key: "showViewSetting",
value: function() {

    var e = document.querySelector("#ui-container"),
    t = document.createElement("div");
    t.className = "view-setting-container";
    var n = e.appendChild(t);
    n  &&  (this.viewSetting = ReactDOM.render(React.createElement(r.ViewSetting, null), n))
}
}, {

key: "hideViewSetting",
value: function() {

    this.viewSetting  &&  this.viewSetting.hide()
}
}, {

key: "show",
value: function(e, t) {

    this.userSettingDialog.show(e, t)
}
}, {

key: "hide",
value: function() {

    this.userSettingDialog.setState({

        visible: !1
    })
}
}])
}()
}
