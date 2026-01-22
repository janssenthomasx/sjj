/**
 * Module: RoomTypeUtil
 * Original ID: 223644
 * Exports: RoomTypeUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomTypeUtil = t.getGroupedRoomTypes = t.getFloorRoomTypes = t.supportedRoomTypes = void 0,
t.destructureRoomId = function(e) {

    const [t,
        n,
        o,
        r,
        a,
        i,
        s] = e.split("_");
    return {

        designId: t,
        roomType: n,
        floorId: o,
        contentsPercentage: r,
        flip: a,
        rotation: i,
        appliedIndex: s
    }
},
t.isSupportRoomType = function(e) {

    return n[e] ? .length > 0
};
const n = {

    Bathroom: ["Bathroom",
        "MasterBathroom",
        "SecondBathroom",
        "BathroomDryArea"],
    MasterBathroom: ["Bathroom",
        "MasterBathroom",
        "SecondBathroom",
        "BathroomDryArea"],
    SecondBathroom: ["Bathroom",
        "MasterBathroom",
        "SecondBathroom",
        "BathroomDryArea"],
    BathroomDryArea: ["Bathroom",
        "MasterBathroom",
        "SecondBathroom",
        "BathroomDryArea"],
    Bedroom: ["Bedroom",
        "SecondBedroom",
        "MasterBedroom"],
    SecondBedroom: ["Bedroom",
        "SecondBedroom",
        "MasterBedroom"],
    MasterBedroom: ["Bedroom",
        "SecondBedroom",
        "MasterBedroom"],
    LivingRoom: ["LivingRoom",
        "DiningRoom",
        "LivingDiningRoom"],
    DiningRoom: ["DiningRoom",
        "LivingRoom",
        "LivingDiningRoom"],
    LivingDiningRoom: ["LivingDiningRoom",
        "LivingRoom",
        "DiningRoom"]
};
t.supportedRoomTypes = Object.keys(n);
t.getFloorRoomTypes = e => n[e.roomType] ? ? [];
t.getGroupedRoomTypes = e => n[e];
class o {
}
t.RoomTypeUtil = o,
o.bedrooms = ["MasterBedroom",
    "Bedroom",
    "SecondBedroom"],
o.livingrooms = ["LivingRoom",
    "LivingDiningRoom",
    "DiningRoom"],
o.bathrooms = ["Bathroom",
    "MasterBathroom",
    "SecondBathroom",
    "BathroomDryArea"],
o.aisles = ["Aisle"],
o.cloakrooms = ["CloakRoom"],
o.kidsrooms = ["KidsRoom"],
o.balconies = ["Balcony"],
o.kitchens = ["Kitchen"],
o.courtyards = ["Courtyard"],
o.terraces = ["Terrace"]
}
