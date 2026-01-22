/**
 * Module: CmdMergeNGWallOnPoint
 * Original ID: 4217
 * Exports: CmdMergeNGWallOnPoint
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMergeNGWallOnPoint = void 0;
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
t.CmdMergeNGWallOnPoint = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).point = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = this.context.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.MergeWallOnPoint, [this.point, e.floorplan.scene.activeLayer]), t.commit(this._request);
            var n = e.selectionManager.selected();
            0  ! ==   n.length  &&  -1  ! ==   n.indexOf(this.point)  &&  e.selectionManager.unselect(this.point), this.mgr.complete(this)
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "连接墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
