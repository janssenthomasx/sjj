/**
 * Module: module_421726
 * Original ID: 421726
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
s = a(n(690294)),
c = a(n(457472)),
u = a(n(954877));

function p(e, t, n) {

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
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        p(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init_",
        value: function(e, t) {

            this._app = e, this._signalAPIObject = t, this._roomTypeOptions = HSApp.Util.Room.getAvailableRoomTypes().map((function(e) {

                return {

                    id: e,
                    label: ResourceManager.getString("model_roomtype_".concat(e))
                }
        })), this._app.cmdManager.register(HSFPConstants.CommandType.ChangeRoomType, u.default), (this._signalHook = new HSCore.Util.SignalHook(this)).listen(t.signalPopulateStatusBar, this._onPopulateStatusBar).listen(t.signalRetiringStatusBar, this._onRetiringStatusBar), this._roomHook = new HSCore.Util.SignalHook(this)
}
}, {

key: "uninit_",
value: function() {

    this._signalHook.unlistenAll(), this._roomHook.unlistenAll()
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {
}
}, {

key: "_onRetiringStatusBar",
value: function() {

    this._roomHook.unlistenAll()
}
}, {

key: "_roomTypeChangeHandler",
value: function(e, t) {

    var n = this._app.cmdManager,
    a = {

        roomType: e,
        otherRoom: t
    },
o = n.createCommand(HSFPConstants.CommandType.ChangeRoomType, [this._entities, a]);
n.execute(o), n.complete()
}
}, {

key: "_deleteBtnClkHandler",
value: function() {

    var e = this._app.cmdManager,
    t = HSFPConstants.CommandType.DeleteSelection,
    n = e.createCommand(t);
    e.execute(n)
}
}, {

key: "_onRoomCeilStatusChangeHandler",
value: function(e) {

    var t = this._entities[0],
    n = this._app.cmdManager,
    a = HSFPConstants.CommandType.ToggleCeilingStatus,
    o = n.createCommand(a, [t, e]);
    n.execute(o)
}
}])
}(c.default)
}
