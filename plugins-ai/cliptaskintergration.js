/**
 * Module: ClipTaskIntergration
 * Original ID: 203706
 * Exports: ClipTaskIntergration
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ClipTaskIntergration = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = t.ClipTaskIntergration = function() {

    function e() {

        (0, o.default)(this, e),
        this._signalHook = new r.HSCore.Util.SignalHook(this)
    }
return (0, i.default)(e, [{

        key: "runClipTaskDefer",
        value: function(e) {

            arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1]  &&  r.HSCore.Util.NCPClipTaskManager.clipTaskSignal.dispatch({

                show: !0
            });
        var t = 0;
        requestIdleCallback((function(e) {

            t = e.timeRemaining()
        })), setTimeout((function() {

        return e()
    }), t)
}
}, {

key: "_existBackgroundWallOnHost",
value: function(e) {

    var t = e.host;
    return !!(t  &&  t instanceof r.HSCore.Model.Wall)  &&  Object.values(t.faces).flatMap((function(e) {

        return Object.values(e)
    })).flatMap((function(e) {

    return Object.values(e.contents)
})).some((function(e) {

return e instanceof r.HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof r.HSCore.Model.NCPBackgroundWallUnit
}))
}
}, {

key: "listenClipTaskSignal",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : ResourceManager.getString("plugin_parametric_background_clip_tip");
    r.HSCore.Util.NCPClipTaskManager.enable();
    var n = 0,
    a = !1;
    this._signalHook.listen(r.HSCore.Util.NCPClipTaskManager.clipTaskSignal, (function(o) {

        if (o.data.show) a  ||  (a = !0, LiveHint.hide(), LiveHint.show(t, void 0, void 0, {

            status: LiveHint.statusEnum.loading,
            animation: !1
        }), n = (new Date).getTime());
    else if (o.data.state   == =  r.HSCore.Util.NCPClipTaskManagerState.Finished) {

        var i = (new Date).getTime() - n;
        setTimeout((function() {

            a = !1, LiveHint.hide(), e.unlistenClipTaskSignal()
        }), i < 1e3 ? 1e3 - i : 0)
}
}))
}
}, {

key: "unlistenClipTaskSignal",
value: function() {

    r.HSCore.Util.NCPClipTaskManager.disable(), this._signalHook.unlistenAll()
}
}, {

key: "isNeedShowUI",
value: function(e) {

    var t = !1;
    e instanceof r.HSCore.Model.Entity  &&  (t = 0  ! ==   r.HSCore.Util.NCustomizedFeatureModel.getObstacleInfos(e).length);
    return (e instanceof r.HSCore.Model.Opening  ||  e instanceof r.HSCore.Model.ParametricOpening)  &&  (t = this._existBackgroundWallOnHost(e)), t
}
}], [{

key: "getInstance",
value: function() {

    return this._ins  ||  (this._ins = new e), this._ins
}
}])
}();
l._ins = void 0
}
