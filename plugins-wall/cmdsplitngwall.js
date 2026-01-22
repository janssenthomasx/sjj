/**
 * Module: CmdSplitNGWall
 * Original ID: 444630
 * Exports: CmdSplitNGWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdSplitNGWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.CmdSplitNGWall = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        assert(e),
        (n = c(this, t)).wall = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context,
            t = e.transManager,
            n = e.selectionManager;
            this._request = t.createRequest(HSFPConstants.RequestType.SplitNGWall, [this.wall]), t.commit(this._request), this._request  &&  this._request.splitPoint  &&  (n.unselectAll(), n.select(this._request.splitPoint)), this.mgr.complete(this)
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "拆分墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
