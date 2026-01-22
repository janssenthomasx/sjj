/**
 * Module: CmdActiveLayer
 * Original ID: 975927
 * Exports: CmdActiveLayer
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdActiveLayer = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.CmdActiveLayer = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t)).context = e,
        i.layer = n,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ActiveLayer, [this.layer]), this.context.transManager.commit(this._request), this.mgr.complete(this)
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

    return "多层切换到楼层至layer: ".concat(this.layer.ID)
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
