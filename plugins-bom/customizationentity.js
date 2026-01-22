/**
 * Module: CustomizationEntity
 * Original ID: 629716
 * Exports: CustomizationEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizationEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(635589),
d = a(306931),
p = a(321465),
f = a(116057),
m = a(796005),
g = a(889726);

function h(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var v = t.CustomizationEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "accept",
        value: function(e) {

            var a, n, r, o, i;
            return (a = t, n = "accept", r = this, o = 3, i = (0, c.default)((0, l.default)(1 & o ? a.prototype : a), n, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e]), this.buildDetailCardData(e), this
    }
}, {

key: "buildEntityData",
value: function(e) {

    this.setInstanceData(this.getInstanceData(e)), this.setType((0, f.genEntityTypeFromContent)(e)), this.setCategory(this.getCompleteCategoryData(e))
}
}, {

key: "buildDetailCardData",
value: function(e) {

    var t = this.getDetailCardData(e);
    this.instance.addParameter(new p.Parameter(m.CustomizationParamKey.DetailCardData, t, p.DataType.Object))
}
}, {

key: "getDetailCardData",
value: function(e) {

    var t = this;
    if (e instanceof u.HSCore.Model.DMolding) {

        for (var a = void 0, n = 0, r = Object.values(e.children); n < r.length; n++) {

            var o = r[n];
            if (o instanceof u.HSCore.Model.DSweep) {

                a = this.getSAMInfo(o.metadata);
                break
            }
    }
return {

    info: {

        style: a,
        material: this.getMaterial(this.instance.parameters.get(m.CustomizationParamKey.Material))
    },
children: []
}
}
if (e instanceof u.HSCore.Model.DAssembly  &&  e.isCountertop) {

    for (var i = [], l = 0, c = Object.values(e.children); l < c.length; l++) {

        var s = c[l];
        s instanceof u.HSCore.Model.DSweep  &&  i.push({

            style: this.getSAMInfo(s.metadata),
            material: this.getSAMInfo(s.material.metadata)
        })
}
return {

    info: {

        style: {

            category: "e59186c0-7e0e-4ce7-acf9-fa730a2c594a"
        }
},
children: i
}
}
var d, p, f, g = {

    info: {

        style: {

            seekId: e.metadata.seekId,
            category: null   == =  (d = this.category)  ||  void 0   == =  d ? void 0 : d.categoryType,
            name: null   == =  (p = this.category)  ||  void 0   == =  p ? void 0 : p.displayName,
            aliModel: null   == =  (f = this.category)  ||  void 0   == =  f ? void 0 : f.aliModelId
        },
    material: this.getMaterial(this.instance.parameters.get(m.CustomizationParamKey.Material))
},
children: []
};
return this.children.forEach((function(e) {

    t.getData(e, g.children)
})), g
}
}, {

key: "getData",
value: function(e, a) {

    var n, r, o, i, l = this;
    if (e instanceof t) {

        var c = {

            style: {

                seekId: null   == =  (n = e.source)  ||  void 0   == =  n ? void 0 : n.metadata.seekId,
                category: null   == =  (r = e.category)  ||  void 0   == =  r ? void 0 : r.categoryType,
                name: null   == =  (o = e.category)  ||  void 0   == =  o ? void 0 : o.displayName,
                aliModel: null   == =  (i = e.category)  ||  void 0   == =  i ? void 0 : i.aliModelId
            },
        material: this.getMaterial(e.instance.parameters.get(m.CustomizationParamKey.Material))
    };
a.push(c), e.children.forEach((function(e) {

    l.getData(e, a)
}))
}
}
}, {

key: "getMaterial",
value: function(e) {

    var t, a, n, r;
    if (e) return {

        seekId: null   == =  (t = e.value.category)  ||  void 0   == =  t ? void 0 : t.seekId,
        category: null   == =  (a = e.value.category)  ||  void 0   == =  a ? void 0 : a.categoryType,
        name: null   == =  (n = e.value.category)  ||  void 0   == =  n ? void 0 : n.displayName,
        aliModel: null   == =  (r = e.value.category)  ||  void 0   == =  r ? void 0 : r.aliModelId
    }
}
}, {

key: "getSAMInfo",
value: function(e) {

    if (e) return {

        seekId: e.seekId,
        category: e.categories[0],
        name: e.name,
        aliModel: e.aliModelId
    }
}
}, {

key: "buildChildren",
value: function(e) {

    this._createChildRecursively(e)
}
}, {

key: "getInstanceData",
value: function(e) {

    var a = new p.InstanceData(e.id);
    if (this.getParent()  ||  !(e.parent instanceof u.HSCore.Model.Layer)) return a;
    var n = u.HSCore.Util.Room.getRoomContentIn(e, e.parent, !0);
    n  &&  a.addParameter(new p.Parameter(m.CustomizationParamKey.RoomId, n.id, p.DataType.String));
    var r = [];
    return e.metadata  &&  e.metadata.categories.forEach((function(e) {

        var a = t._validateCategories.indexOf(e);
        a > -1  &&  r.push(t._validateCategoriesEnum[a])
    })), a.addParameter(new p.Parameter(m.CustomizationParamKey.CustomizationType, r, p.DataType.StringArray)), a
}
}, {

key: "_createChildRecursively",
value: function(e) {

    var t = this;
    e.forEachChild((function(e) {

        if ([u.HSConstants.ModelClass.DAssembly, u.HSConstants.ModelClass.DExtruding, u.HSConstants.ModelClass.DContent, u.HSConstants.ModelClass.DMolding].includes(e.Class))
        if (t._validatecomponent(e)) {

            var a = g.CustomizationEntityFactory.createEntity(e.Class, e);
            a  &&  t.addChild(a)
        } else e.forEachChild((function(e) {

        return t._createChildRecursively(e)
    }))
}))
}
}, {

key: "_validatecomponent",
value: function(e) {

    return e.metadata  &&  (e.metadata.contentType.isTypeOf([m.CustomizationContentType.FloorCabinet, m.CustomizationContentType.HightCabinet, m.CustomizationContentType.WallCabinet, m.CustomizationContentType.UpCabinet, m.CustomizationContentType.ProtectWallBoard, m.CustomizationContentType.FrontCloseBoard, m.CustomizationContentType.TopCloseBoard, m.CustomizationContentType.CeilingCloseBoard, m.CustomizationContentType.FrontCloseBoardWithFrame, m.CustomizationContentType.TopCloseBoardBetweenTwo, m.CustomizationContentType.UpCloseBoard, m.CustomizationContentType.TatamiDoor, m.CustomizationContentType.SideHungDoor, m.CustomizationContentType.SlidingDoor, m.CustomizationContentType.SlidingDoorLeaf, m.CustomizationContentType.Drawer_Fascias, m.CustomizationContentType.Func_Drawer, m.CustomizationContentType.CabinetHandleType0, m.CustomizationContentType.Sink, m.CustomizationContentType.RangeCooktop, m.CustomizationContentType.TopLine, m.CustomizationContentType.Skirting, m.CustomizationContentType.LightLine])  ||  e.metadata.categories.some((function(e) {

        return t._validateCategories.includes(e)
    })))
}
}, {

key: "getCompleteCategoryData",
value: function(e) {

    var t = this._getBaseCategoryData(e);
    return t.size = [e.XLength, e.YLength, e.ZLength], t
}
}, {

key: "_getBaseCategoryData",
value: function(e) {

    return (0, f.genCategoryDataFromContent)(e)
}
}])
}(d.AcceptEntity);
v._validateCategories = ["f5a57716-b8d0-4bba-a48d-5ac8e938a039",
    "3c61d25c-57db-4c6e-a35c-0c22ae641529",
    "beaf2f70-958b-4271-9285-5c63fde8a9fd",
    "e3a80e3c-ef72-4efc-93da-404614625329",
    "55d38013-f09a-47f0-9d22-dcb3a99b615c",
    "6d68a065-1a16-49e8-a878-4ca1593fd1ff",
    "49fc7610-1137-43ec-998f-a96ad9cd521d",
    "7cbebcf3-6b9d-4876-8aec-18dceb8c6eba",
    "04adb137-fb35-4ee8-89e4-d4e4db91d40b",
    "a185c571-4db9-45be-8653-ba4aab6489f3",
    "8f5ae4c1-4b6f-4f89-a09d-fc481a0765d9",
    "60164d03-b0fa-4310-bb8a-3d981c3e9796",
    "6aafc067-28a4-4bf5-9912-60bdf63bab2f",
    "b7382eff-e09c-40a6-804c-2b1f662b620d",
    "67f6f2b5-2e90-4c64-aa83-218a7cb67c09",
    "dc40c2a4-188e-4a75-93a4-f5c6a6e4b3f5",
    "492bec8e-d912-40ab-ad86-28d471af004e",
    "11bcfb70-bc1f-4252-a056-d5079e30d0a7",
    "922b9d6b-592a-4117-bafe-f4cb4de38590",
    "792e4073-62a6-4f2c-9497-6ef167fd9792",
    "72efcf34-ea1e-4148-902c-9f43178e9a9b",
    "7a1be1af-47f4-4c96-95a5-8ec92b04e7ed",
    "ad0a8ffc-cb3d-4464-b999-55bdc76e2370",
    "e1d32b32-11f4-43fc-a732-b40aebc9d8fb",
    "1d92de0b-4ed4-41e6-a45f-22f8a12ce17b",
    "c03ecf9b-cc5a-42c7-b4e5-d743f7146028",
    "565f8f3a-6b24-4844-ad98-3079dbf5498f",
    "2a2130fb-3877-4477-80c2-8dda561b3497",
    "1e68a6e6-841b-449d-b8d6-892624c17db",
    "2f83f3be-c713-4d19-85a5-44f388f691e8",
    "a25067d4-102e-47ff-b2e8-df0aef0f1dbf",
    "caed8e97-9ff5-4d70-a422-41adae33f856",
    "356d8a1b-95a6-4783-a769-cbd96cfe4667",
    "717d1438-1b68-4c99-9788-53c1343db12b",
    "29d8eba6-08d8-4ed6-bddb-df45e65533f0",
    "71cbb821-760a-48a2-aac4-1fcbf8675b3b",
    "10d79383-6eba-4173-bf8a-d761f53c9e92",
    "70cdc0b7-82c7-469e-af2c-37a2b8f1bd6b",
    "c7ffb766-f2fe-4535-bbae-6a6e7f1cd349",
    "14ca8ed0-2c77-4524-8fa2-44101b29b504",
    "88fe5d97-1894-47bb-bc45-9456b8b96d39",
    "11209418-dcd9-4d42-af5d-f81a26901758"],
v._validateCategoriesEnum = ["wallCabinet",
    "wallCabinetSub",
    "wallCabinetCorner",
    "wallCabinetFiveAngle",
    "floorCabinet",
    "floorCabinetSub",
    "floorCabinetCorner",
    "floorCabinetFiveAngle",
    "counter",
    "wardrobeBase",
    "wardrobeBaseSub",
    "wardrobeTop",
    "wardrobeTopSub",
    "wardrobeTopCorner",
    "wardrobeTopFiveAngle",
    "universalBaseCabinet",
    "universalBaseCabinetSub",
    "universalBaseCabinetCorner",
    "universalBaseCabinetFiveAngle",
    "universalWallCabinet",
    "universalWallCabinetSub",
    "universalWallCabinetCorner",
    "universalWallCabinetFiveAngle",
    "tatami",
    "functionCabinet",
    "wallPanel",
    "romanColumn",
    "sealPlate",
    "seeLightBoard",
    "externalPanel",
    "externalFascia",
    "coveredDoor",
    "cuttedDoorPanel",
    "slidingDoorLeaf",
    "drawer",
    "handle",
    "cabinetHandle",
    "embeddedHandle",
    "basket",
    "sink",
    "rangeHood",
    "cooktop"]
}
