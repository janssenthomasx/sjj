/**
 * Module: BathRoomList
 * Original ID: 340067
 * Exports: LivingRoomList, BedRoomList, BathRoomList
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.metaDataUtil = t.LivingRoomList = t.BedRoomList = t.BathRoomList = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(635589),
l = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.mateMap = void 0
    }), [{

        key: "setMateMap",
        value: function(e) {

            this.mateMap = e
        }
}, {

key: "getMateData",
value: function(e) {

    return this.mateMap.get(e)
}
}])
}();
t.metaDataUtil = new l,
t.BedRoomList = [i.HSCore.Model.RoomTypeEnum.Bedroom,
    i.HSCore.Model.RoomTypeEnum.MasterBedroom,
    i.HSCore.Model.RoomTypeEnum.SecondBedroom,
    i.HSCore.Model.RoomTypeEnum.KidsRoom,
    i.HSCore.Model.RoomTypeEnum.ElderlyRoom,
    i.HSCore.Model.RoomTypeEnum.Library,
    i.HSCore.Model.RoomTypeEnum.CloakRoom,
    i.HSCore.Model.RoomTypeEnum.StorageRoom,
    i.HSCore.Model.RoomTypeEnum.NannyRoom,
    i.HSCore.Model.RoomTypeEnum.Lounge,
    i.HSCore.Model.RoomTypeEnum.Auditorium],
t.LivingRoomList = [i.HSCore.Model.RoomTypeEnum.LivingRoom,
    i.HSCore.Model.RoomTypeEnum.DiningRoom,
    i.HSCore.Model.RoomTypeEnum.LivingDiningRoom],
t.BathRoomList = [i.HSCore.Model.RoomTypeEnum.Bathroom,
    i.HSCore.Model.RoomTypeEnum.MasterBathroom,
    i.HSCore.Model.RoomTypeEnum.SecondBathroom]
}
