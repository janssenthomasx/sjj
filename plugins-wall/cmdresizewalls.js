/**
 * Module: CmdResizeWalls
 * Original ID: 171976
 * Exports: CmdResizeWalls
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdResizeWalls = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(313424);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.CmdResizeWalls = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._walls = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this.transMgr = this.context.transManager, this._session = this.transMgr.startSession({

                undoRedo: !1
            }), this._request = this.transMgr.createRequest(HSFPConstants.RequestType.ResizeTgWalls, [this._walls])
    }
}, {

key: "onReceive",
value: function(e, t) {

    switch (e) {

        case "sliderdragmove":
        t  &&  t.name  &&  this._request.receive(e, t);
        break;
        case "sliderdragend":
        this.context.app.cmdManager.isFreezed  ||  this._onComplete()
    }
return !0
}
}, {

key: "_onComplete",
value: function() {

    this.transMgr.commit(this._request), this._session  &&  this._session.commit(), this._session = void 0, this.mgr.complete(this)
}
}, {

key: "onCleanup",
value: function() {

    this._session  &&  this._session.abort(), this._session = void 0, this._walls = void 0
}
}, {

key: "_commitRequest",
value: function(e, t) {

    var n = this,
    i = this.context.transManager,
    a = i.createRequest(HSFPConstants.RequestType.ResizeWalls, [this._walls, e, t]);
    i.commit(a, !0), HSApp.Util.LoggerUtil.actionTrackStart("start.executeWallEditHook", "改变墙体的联动操作开始", !1);
    var o = this.context.app.cmdManager;
    o.freezeProcess(), c.WallEditHook.getInstance().onWallEditComplete({

        changedWalls: this._walls
    }).then((function() {

    o.unfreezeProcess(), n._session  &&  n._session.commit(), n.mgr.complete(n), HSApp.Util.LoggerUtil.actionTrackEnd("end.executeWallEditHook", "改变墙体的联动操作结束", !1)
})).catch((function(e) {

o.unfreezeProcess(), HSApp.App.getApp().errorLogger.push("WallEditHook on failure", {

    errorStack: e.stack,
    description: "WallEditHook on failure",
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/walledit/command/cmdresizewalls.js",
            functionName: "_commitRequest()"
        }
}
})
}))
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
