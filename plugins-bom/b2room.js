/**
 * Module: B2Room
 * Original ID: 299418
 * Exports: B2Room
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Room = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(778093),
u = a(291608);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.B2Room = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom2Data",
        value: function() {

            var e = this;
            try {

                var t = this.context.rooms.map((function(t) {

                    return e.buildRoomBomData(t)
                }));
            return t = t.sort((function(e, t) {

                var a = u.RoomTypeOrderEnum.indexOf(e.roomType),
                n = u.RoomTypeOrderEnum.indexOf(t.roomType);
                return a   == =  n ? e.roomTypeDisplayName.localeCompare(t.roomTypeDisplayName) : a - n
            }))
    } catch (e) {

    var a = "DataBuilder getRoomList error:".concat(e.message);
    console.error("".concat(a, ": ").concat(e.stack)), HSApp.App.getApp().errorLogger.push(a, {

        errorStack: e.stack,
        description: a,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/bom4/sdk/bom2/b2room.ts",
                functionName: "buildBom2Data()"
            }
    }
}, {
})
}
}
}, {

key: "buildRoomBomData",
value: function(e) {

    return {

        ID: e.getInstanceId(),
        roomType: e.getParameterValue("type"),
        roomTypeDisplayName: e.getParameterValue("displayNameCustom")  ||  "未命名",
        area: e.getParameterValue("area"),
        layerId: e.getParameterValue("layerId")
    }
}
}])
}(s.B2Processor)
}
