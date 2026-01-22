/**
 * Module: CmdChangeLayerHeight
 * Original ID: 680198
 * Exports: CmdChangeLayerHeight
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeLayerHeight = void 0;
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
t.CmdChangeLayerHeight = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t)).app = e,
        r.layer = n,
        r.height = i,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this.layer.height  ! ==   this.height  &&  (this._request = this.app.transManager.createRequest(HSFPConstants.RequestType.ChangeLayerHeight, [this.layer, this.height]), this.app.transManager.commit(this._request))
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeLayerHeight",
            name: "墙体高度调整"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "修改全局墙高"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
