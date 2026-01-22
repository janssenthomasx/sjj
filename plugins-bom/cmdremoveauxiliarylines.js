/**
 * Module: CmdRemoveAuxiliaryLines
 * Original ID: 179026
 * Exports: CmdRemoveAuxiliaryLines
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRemoveAuxiliaryLines = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294));

function s(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, u() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.CmdRemoveAuxiliaryLines = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = s(this, t))._param = e,
        a.entitys = void 0,
        a.entitys = Array.isArray(e) ? e : [e],
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager,
            t = e.createRequest(HSFPConstants.RequestType.RemoveAuxiliaryLines, [this.entitys]);
            e.commit(t), this.mgr.complete(this)
        }
}, {

key: "getDescription",
value: function() {

    return "删除辅助线"
}
}, {

key: "isInteractive",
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

            id: "removeAuxiliaryLine",
            name: "删除户型辅助线"
        },
    isClearAll: Array.isArray(this._param)
}
}
}])
}(HSApp.Cmd.Command)
}
