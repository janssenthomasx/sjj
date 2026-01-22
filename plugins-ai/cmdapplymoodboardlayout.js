/**
 * Module: CmdApplyMoodBoardLayout
 * Original ID: 90128
 * Exports: CmdApplyMoodBoardLayout
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdApplyMoodBoardLayout = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589),
p = n(518193),
d = n(659467);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CmdApplyMoodBoardLayout = function(e) {

    function t(e, n) {

        var a,
        i = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
        return (0, o.default)(this, t),
        (a = g(this, t))._room = void 0,
        a._moodBoardData = void 0,
        a._unusedSeekIds = [],
        a._app = void 0,
        a._clearBeforeApply = void 0,
        a.signalApplyStatusChanged = void 0,
        a._app = p.HSApp.App.getApp(),
        a._room = e,
        a._moodBoardData = n,
        a._unusedSeekIds = a._moodBoardData.modelInfo.map((function(e) {

            return e.modelId
        })),
    a._clearBeforeApply = i,
    a.signalApplyStatusChanged = new u.HSCore.Util.Signal,
    a
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            if (this._room  &&  this._moodBoardData) {

                var t = this._app.transManager.startSession();
                (0, d.applyMoodBoardLayout)({

                    moodBoardData: this._moodBoardData,
                    room: this._room,
                    app: this._app,
                    clearBeforeApply: this._clearBeforeApply
                }).then((function(t) {

                e._unusedSeekIds = e._moodBoardData.modelInfo.filter((function(e) {

                    return !t.includes(e.modelId)
                })).map((function(e) {

                return e.modelId
            })), e.signalApplyStatusChanged.dispatch({

            status: "completed",
            unusedSeekIds: e.getUnusedSeekIds(),
            moodBoardData: e._moodBoardData
        })
})).catch((function(t) {

console.error("应用情绪板布局失败:", t), e.signalApplyStatusChanged.dispatch({

    status: "failed",
    unusedSeekIds: e.getUnusedSeekIds(),
    error: t
})
})).finally((function() {

t.commit(), e.mgr.unfreezeProcess(), e.mgr.complete(e)
}))
} else this.signalApplyStatusChanged.dispatch({

status: "failed",
unusedSeekIds: this.getUnusedSeekIds(),
error: new Error("房间或情绪板数据无效")
})
}
}, {

key: "getUnusedSeekIds",
value: function() {

    return this._unusedSeekIds
}
}, {

key: "onCleanup",
value: function() {

    var e, n, a, o, i;
    (e = t, n = "onCleanup", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([]), this.signalApplyStatusChanged.dispose()
}
}, {

key: "canSuspend",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "应用情绪板布局"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSApp.Cmd.Command)
}
