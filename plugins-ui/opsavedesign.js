/**
 * Module: OpSaveDesign
 * Original ID: 980875
 * Exports: OpSaveDesign
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpSaveDesign = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(901869),
u = n(75631);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.OpSaveDesign = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var t = this;
            if (1  ! ==   e.isQuestionTone)
            if (0  ! ==   (0, c.getRoomLists)().length) {

                var n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence),
                i = function(o) {

                    n.signalSaveCancel.unlisten(i), t.onFinish("fail", ResourceManager.getString("homegpt_save_room_cancel"), e)
                };
            n.signalSaveCancel.listen(i.bind(this)), n.save(!1, !0, !0).then((function() {

                n.signalSaveCancel.unlisten(i), t.onFinish("success", ResourceManager.getString("userStrings_saveStext"), e)
            })).catch((function(o) {

            n.signalSaveCancel.unlisten(i), t.onFinish("fail", ResourceManager.getString("userStrings_saveEtext"), e)
        }))
} else this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_empty_rooms"), e);
else this.onFinish("success", e.reply, e)
}
}], [{

key: "getId",
value: function() {

    return u.OperationId.SaveDesign
}
}])
}(u.BaseOperation)
}
