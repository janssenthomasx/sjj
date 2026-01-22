/**
 * Module: module_199863
 * Original ID: 199863
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.default = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init",
        value: function(e, t) {

            this._app = e;
            var n = t[HSFPConstants.PluginType.SignIn],
            o = new HSCore.Util.SignalHook(this);
            this._signalHook = o, o.listen(e.signalDocumentOpening, this._onDocumentOpening).listen(e.signalDocumentOpened, this._onDocumentOpened).listen(n.signals.signalSigninSucceeded, this._onSignInStatusChanged).listen(n.signals.signalSignoutSucceeded, this._onSignInStatusChanged)
        }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_onDocumentOpening",
value: function(e) {

    e.data.designMetaObj  &&  HSApp.Util.Design.isReadOnly()  &&  this._onOpenReadonlyDesign(!1)
}
}, {

key: "_onDocumentOpened",
value: function() {

    this._checkReadOnlyStatus()
}
}, {

key: "_onOpenReadonlyDesign",
value: function(e) {

    var t = this;
    if (this._app.floorplan.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable, !0), this._app.floorplan.setFlagOn(HSCore.Model.EntityFlagEnum.freezed, !0), e  &&  LiveHint) {

        var n = ResourceManager.getString("open_readonly_design_livehint");
        n  &&  (this._liveHint = LiveHint, LiveHint.show(n, 1e4, (function() {

            LiveHint.hide(), t._liveHint = null
        }), {

        canclose: !1
    }))
}
this._appChangedForReadonly = !0
}
}, {

key: "_onOpenNormalDesign",
value: function() {

    this._appChangedForReadonly  &&  (this._app.floorplan.setFlagOff(HSCore.Model.EntityFlagEnum.unselectable, !0), this._app.floorplan.setFlagOff(HSCore.Model.EntityFlagEnum.freezed, !0), this._liveHint  &&  this._liveHint.hide(), this._appChangedForReadonly = !1)
}
}, {

key: "_onSignInStatusChanged",
value: function() {

    this._checkReadOnlyStatus()
}
}, {

key: "_checkReadOnlyStatus",
value: function() {

    HSApp.Util.Design.isReadOnly() ? this._onOpenReadonlyDesign(!0) : this._onOpenNormalDesign()
}
}])
}()
}
