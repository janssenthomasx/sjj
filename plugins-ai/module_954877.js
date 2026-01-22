/**
 * Module: module_954877
 * Original ID: 954877
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t))._rooms = Array.isArray(e) ? [e[0]] : [e],
        a._roomTypeSpec = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this.context.transManager,
            n = t.startSession();
            this._rooms.forEach((function(n) {

                var a = t.createRequest(HSFPConstants.RequestType.ChangeRoomType, [n, e._roomTypeSpec]);
                t.commit(a)
            }), this), n.commit(), this.mgr.complete(this)
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "修改房间类型: ".concat(this._roomTypeSpec.otherRoom)
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

key: "getCurrentParams",
value: function() {

    var e = this.getDescription();
    return {

        description: e,
        activeSection: "propertyPanel",
        activeSectionName: "属性面板",
        clicksRatio: {

            id: HSFPConstants.CommandType.ChangeRoomType,
            name: e
        }
}
}
}])
}(HSApp.Cmd.Command)
}
