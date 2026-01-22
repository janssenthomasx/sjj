/**
 * Module: IndustrialDecoRules
 * Original ID: 775602
 * Exports: RoomTypeRulesDict, RoomTypeRules, IndustrialDecoRules
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomTypeRulesDict = t.RoomTypeRules = t.IndustrialDecoRules = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(484718),
s = HSCore.Model.RoomTypeEnum,
c = function() {

    return (0, r.default)((function e(t, n) {

        (0, i.default)(this, e), this.roomType = void 0, this.categories = void 0, this.roomType = t, this.categories = n
    }), [{

        key: "matchByCategoryOrContentType",
        value: function(e) {

            var t = this,
            n = [];
            return this.categories.forEach((function(t) {

                t.categories.some((function(t) {

                    var a = t.categoryId,
                    o = (t.contentType, t.name);
                    e.some((function(e) {

                        return a   == =  e.categoryId  &&  n.push({

                            contentInfo: e,
                            matchedGroupName: o
                        }), a   == =  e.categoryId
                }))
        }))
})), {

matchInfo: n,
roomType: this.roomType,
score: this.categories.filter((function(n) {

    return t._matchGroupByContentInfos(n, e)
})).reduce((function(e, t) {

return e  +=  t.weight
}), 0)
}
}
}, {

key: "_matchGroupByContentInfos",
value: function(e, t) {

    return e.categories.some((function(n) {

        var a = n.categoryId,
        o = function(e) {

            return a   == =  e.categoryId
        };
    if (e.minimalCount) {

        var i = t.filter((function(e) {

            return o(e)
        })).reduce((function(e, t) {

        var n = t.seekId;
        return e[n] = e[n] ? e[n] + 1 : 1, e
    }), {
});
return Object.values(i).some((function(t) {

    return t > e.minimalCount
}))
}
return t.some((function(e) {

    return o(e)
}))
}))
}
}])
}(),
d = t.RoomTypeRules = [new c(s.LivingDiningRoom, [{

            categories: l.MultiSeatSofa,
            weight: 100
        }, {

        categories: l.CoffeTable,
        weight: 10
    }, {

    categories: l.SideTable,
    weight: 1
}, {

categories: l.SingleSeatSofa,
weight: 10
}, {

categories: l.Stool,
weight: 1
}, {

categories: l.TVCabinet,
weight: 1
}, {

categories: l.TVOrProjector,
weight: 1
}, {

categories: l.SideCabinet,
weight: 1
}, {

categories: l.Carpet,
weight: 1
}, {

categories: l.DiningTable,
weight: 10
}, {

categories: l.DiningChair,
weight: 10
}, {

categories: l.Buffet,
weight: 1
}, {

categories: l.Tableware,
weight: 1
}, {

categories: l.Refrigerator,
weight: 1
}]),
new c(s.LivingRoom, [{

        categories: l.MultiSeatSofa,
        weight: 10
    }, {

    categories: l.CoffeTable,
    weight: 10
}, {

categories: l.SideTable,
weight: 1
}, {

categories: l.SingleSeatSofa,
weight: 10
}, {

categories: l.Stool,
weight: 1
}, {

categories: l.TVCabinet,
weight: 1
}, {

categories: l.TVOrProjector,
weight: 1
}, {

categories: l.SideCabinet,
weight: 1
}, {

categories: l.Carpet,
weight: 1
}]),
new c(s.DiningRoom, [{

        categories: l.DiningTable,
        weight: 10
    }, {

    categories: l.DiningChair,
    weight: 10
}, {

categories: l.Bar,
weight: 10
}, {

categories: [{

        name: "吧椅",
        categoryId: "6f6caf36-5e5d-49d9-ba50-b76aaee86073",
        contentType: ["chair/bar chair"]
    }],
weight: 10
}, {

categories: l.Buffet,
weight: 1
}, {

categories: l.Chandelier,
weight: 1
}, {

categories: l.Tableware,
weight: 1
}, {

categories: l.Refrigerator,
weight: 1
}, {

categories: l.CoffeeMachine,
weight: 1
}, {

categories: l.WaterDispenser,
weight: 1
}]),
new c(s.Kitchen, [{

        categories: l.KitchenCabinet,
        weight: 10
    }, {

    categories: l.Sink,
    weight: 10
}, {

categories: l.Faucet,
weight: 10
}, {

categories: l.Dishwasher,
weight: 1
}, {

categories: l.Refrigerator,
weight: 10
}, {

categories: l.GasStove,
weight: 10
}, {

categories: l.Oven,
weight: 1
}, {

categories: l.SteamBox,
weight: 1
}, {

categories: l.Pot,
weight: 10
}, {

categories: l.KitchenAppliance,
weight: 1
}]),
new c(s.Bathroom, [{

        categories: l.BathroomCabinet,
        weight: 10
    }, {

    categories: l.Toilet,
    weight: 100
}, {

categories: l.ShowerPartition,
weight: 10
}, {

categories: l.Shower,
weight: 10
}, {

categories: l.Bathtub,
weight: 1
}, {

categories: l.TowelRack,
weight: 1
}]),
new c(s.Bedroom, [{

        categories: l.Bed,
        weight: 100
    }, {

    categories: l.BedsideTable,
    weight: 10
}, {

categories: l.DressingTable,
weight: 1
}, {

categories: l.DressingChair,
weight: 1
}, {

categories: l.Wardrobe,
weight: 1
}, {

categories: l.Carpet,
weight: 1
}, {

categories: l.SingleSeatSofa,
weight: 1
}, {

categories: l.FloorLamp,
weight: 1
}, {

categories: l.TableLamp,
weight: 1
}, {

categories: l.WallLamp,
weight: 1
}, {

categories: l.Chandelier,
weight: 1
}]),
new c(s.KidsRoom, [{

        categories: l.Bed,
        weight: 100
    }, {

    categories: l.BedsideTable,
    weight: 10
}, {

categories: l.StudyDesk,
weight: 10
}, {

categories: l.Wardrobe,
weight: 1
}, {

categories: l.PlushToy,
weight: 1
}, {

categories: l.SportsEquipment,
weight: 1
}, {

categories: l.Chandelier,
weight: 1
}]),
new c(s.Library, [{

        categories: l.StudyTable,
        weight: 10
    }, {

    categories: l.Chair,
    weight: 10
}, {

categories: l.Bookcase,
weight: 10
}, {

categories: l.Book,
weight: 10
}, {

categories: l.Computer,
weight: 1
}, {

categories: l.SingleSeatSofa,
weight: 1
}, {

categories: l.FloorLamp,
weight: 1
}, {

categories: l.Carpet,
weight: 1
}]),
new c(s.Aisle, [{

        categories: l.EntranceDoor,
        weight: 10
    }, {

    categories: l.ShoeCabinet,
    weight: 10
}, {

categories: l.DesktopOrnament,
weight: 1
}]),
new c(s.Balcony, [{

        categories: l.OutdoorFurniture,
        weight: 1
    }, {

    categories: l.Plant,
    weight: 10
}, {

categories: l.WashingMachine,
weight: 10
}, {

categories: l.BalconyCabinet,
weight: 10
}, {

categories: [].concat((0, o.default)(l.Chair), [{

        name: "休闲椅",
        categoryId: "f2c08afc-68c8-42a7-b62c-1b648f87edba",
        contentType: ["chair/chair", "chair/armchair"]
    }, {

    name: "折叠椅",
    categoryId: "60f05ae9-077f-4b52-905d-31fb5a4d5998",
    contentType: ["chair/chair"]
}, {

name: "躺椅",
categoryId: "1de7612f-f4a9-4d48-9542-a3310a713433",
contentType: ["chair/chair"]
}, {

name: "吊椅",
categoryId: "ca5d3593-70ff-4383-b98f-9230fdceae5d",
contentType: ["chair/chair"]
}]),
weight: 1
}]),
new c(s.Outdoors, [{

        categories: l.OutdoorFurniture,
        weight: 10
    }, {

    categories: l.Plant,
    weight: 10
}, {

categories: l.Lawn,
weight: 10
}, {

categories: l.Pool,
weight: 10
}]),
new c(s.HomeCinema, [{

        categories: l.BigScreen,
        weight: 1
    }, {

    categories: l.Sofa,
    weight: 1
}, {

categories: l.CoffeTable,
weight: 1
}]),
new c(s.Lounge, [{

        categories: l.EDeskChair,
        weight: 10
    }, {

    categories: l.Monitor,
    weight: 10
}, {

categories: l.Computer,
weight: 10
}, {

categories: l.TrendOrnament,
weight: 1
}])];
t.IndustrialDecoRules = [new c("办公空间", [{

            categories: l.OfficeDesk,
            weight: 10,
            minimalCount: 4
        }]),
new c("餐饮空间", [{

        categories: l.DiningTable,
        weight: 10,
        minimalCount: 5
    }, {

    categories: l.DiningChair,
    weight: 10,
    minimalCount: 10
}, {

categories: l.CashierDesk,
weight: 1
}, {

categories: l.Bar,
weight: 1
}]),
new c("体育空间", [{

        categories: l.FitnessEquipment,
        weight: 10,
        minimalCount: 6
    }]),
new c("会议室", [{

        categories: l.OfficeDesk,
        weight: 10,
        minimalCount: 6
    }]),
new c("门头", [{

        categories: l.OutdoorFurniture,
        weight: 1
    }, {

    categories: l.Plant,
    weight: 1
}]),
new c("教育空间", [{

        categories: l.StudyTable,
        weight: 1
    }, {

    categories: l.Chair,
    weight: 1,
    minimalCount: 10
}, {

categories: l.Bookcase,
weight: 1
}, {

categories: l.Book,
weight: 1
}])],
t.RoomTypeRulesDict = d.reduce((function(e, t) {

    return e[t.roomType] = t, e
}), {
})
}
