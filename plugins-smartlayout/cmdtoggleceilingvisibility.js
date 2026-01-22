/**
 * Module: CmdToggleCeilingVisibility
 * Original ID: 483536
 * Exports: CmdToggleCeilingVisibility
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdToggleCeilingVisibility = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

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
t.CmdToggleCeilingVisibility = function(e) {

    function t(e) {

        var n,
        o = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
        return (0, a.default)(this, t),
        (n = c(this, t)).ceiling = e,
        n.visible = o,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ToggleCeilingVisibility, [this.ceiling, this.visible]), this.context.transManager.commit(this._request), this.mgr.complete(this)
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "天花板".concat(this.visible ? "显示" : "隐藏")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.SlabOperation,
        clicksRatio: {

            id: "toggleCeiling",
            name: "开关天花板"
        }
}
}
}])
}(HSApp.Cmd.Command)
}
