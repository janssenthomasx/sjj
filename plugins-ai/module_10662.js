/**
 * Module: module_10662
 * Original ID: 10662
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
        (a = c(this, t))._room = e,
        a._roomTypeSpec = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._applyRoomTypeSpec()
        }
}, {

key: "onUndo",
value: function() {

    this._applyRoomTypeSpec()
}
}, {

key: "onRedo",
value: function() {

    this._applyRoomTypeSpec()
}
}, {

key: "_applyRoomTypeSpec",
value: function() {

    var e = {

        roomType: this._room.roomType,
        otherRoom: HSApp.Util.Room.getRoomTypeDisplayName(this._room)
    },
t = this._roomTypeSpec;
this._room.roomType = t.roomType, this._room.roomTypeDisplayName = t.otherRoom, this._roomTypeSpec = e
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
}])
}(HSCore.Transaction.Request)
}
