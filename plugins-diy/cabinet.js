/**
 * Module: Cabinet
 * Original ID: 46122
 * Exports: CabinetType, CabinetDetailType
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CabinetType = t.CabinetDetailType = void 0,
t.createCabinetByDetailType = function(e, t, n, o, l, s) {

    return r(a[e]  ||  i, t, n, o, l, s)
},
t.createCabinetByTypeAndSize = function(e, t, a, i, l, s, c) {

    return r(function(e, t) {

        var a, i = t  &&  t.XLength ? t.XLength : .9,
        r = 1;
        GeLib.MathUtils.smaller(i, .8)  &&  (r = 0);
        switch (e) {

            case n.BaseNoApplianceWithDoor:
            a = o[0][0][r];
            break;
            case n.BaseNoApplianceWithDrawer:
            a = o[0][1][3];
            break;
            case n.BaseWithSink:
            a = o[0][2][r];
            break;
            case n.BaseWithCooktop:
            a = o[0][3][r];
            break;
            case n.BaseStraightCorner:
            a = o[0][4][0];
            break;
            case n.BaseSingleDoorCorner:
            a = o[0][4][1];
            break;
            case n.WallCooktop:
            a = o[0][5][0];
            break;
            case n.WallSingleDoor:
            a = o[0][6][0];
            break;
            case n.WallTwoDoor:
            a = o[0][6][1];
            break;
            case n.Lightboard:
            a = o[0][7][0];
            break;
            case n.WallTwoDoorCorner:
            a = o[0][6][2];
            break;
            case n.BaseOven:
            a = o[0][8][1];
            break;
            case n.HighCabinetNormal:
            a = o[0][9][1];
            break;
            case n.HighCabinetFull:
            a = o[0][9][2];
            break;
            case n.HighCabinetHalf:
            a = o[0][9][0];
            break;
            case n.HighCabinetFullTwo:
            a = o[0][9][3];
            break;
            case n.HighCabinetFullNone:
            a = o[0][9][4];
            break;
            case n.FridgeSingleDoor:
            a = o[0][10][0];
            break;
            case n.FridgeDoubleDoor:
            a = o[0][10][1];
            break;
            default:
            a = o[0][0][r]
        }
    return a
}(e, a), t, a, i, l, s, c)
};
var n = t.CabinetType = {

    BaseNoApplianceWithDoor: "BaseNoApplianceWithDoor",
    BaseNoApplianceWithDrawer: "BaseNoApplianceWithDrawer",
    BaseWithSink: "BaseWithSink",
    BaseWithCooktop: "BaseWithCooktop",
    BaseStraightCorner: "BaseStraightCorner",
    WallCooktop: "WallTwoDoorWithRangeCooktop",
    WallSingleDoor: "WallSingleDoorCabinet",
    WallTwoDoor: "WallTwoDoorCabinet",
    Lightboard: "Lightboard",
    WallTwoDoorCorner: "WallTwoDoorCornerCabinet",
    BaseSingleDoorCorner: "BaseSingleDoorCornerCabinet",
    BaseOven: "BaseCabinetWithOven",
    HighCabinetNormal: "HighCabinetNormalSizeWithAppliance",
    FridgeSingleDoor: "FridgeSingleDoor",
    FridgeDoubleDoor: "FridgeDoubleDoor",
    HighCabinetHalf: "HighCabinetHalfSizeWithAppliance",
    HighCabinetFull: "HighCabinetFullSizeWithAppliance",
    HighCabinetFullTwo: "HighCabinetFullSizeWithTwoAppliance",
    HighCabinetFullNone: "HighCabinetFullSizeWithoutAppliance"
},
a = {

    BaseSingleDoorCabinet: "8ce4ed58-4224-34ef-84b2-4af77db15733",
    BaseSingleDoorWidthSinkCabinet: "0a7794f2-a524-3019-bfe4-47169658fa68",
    BaseSingleDoorWidthCookingCabinet: "fcde1606-1b1f-3c3f-8056-66a5d0c572b6",
    BaseSingleDoorCornerCabinet: "9fd14132-f5da-40ba-854e-c7625f1238dc",
    BaseTwoDoorCabinet: "8fc804dd-3170-3144-ba1d-0d291e67f4ee",
    BaseTwoDoorCornerCabinet: "96b6bf2c-fe6d-3ef1-a07e-bea1e057d215",
    BaseTwoDoorWidthSinkCabinet: "fbb0f4a0-359f-3a3c-830e-3fb43a481d8a",
    BaseTwoDoorWidthCookingCabinet: "0ddc88c9-54e6-3e1f-b459-da55d7a17f11",
    BaseTwoDoorCornerWidthSinkCabinet: "2673390c-1672-37c5-a4ed-fbab535197cc",
    BaseTwoDoorCornerWidthCookingCabinet: "7c6ab9d5-0f24-39f8-88f0-119006d44177",
    BaseSingleDrawerCabinet: "d09e28ec-ab02-3881-9130-2244ac988278",
    BaseTwoDrawerCabinet: "82457864-682f-3c91-812d-38c75727254e",
    BaseThreeDrawerCabinet: "8a4ff8a5-18cb-377b-983c-4161b6a05f0b",
    BaseFourDrawerCabinet: "506e17bc-0bb6-3078-a4a4-6fdf37222233",
    BaseCabinetWithDishWasher: "276a3f67-9a09-3f53-bea3-cd87d8d4e10f",
    BaseCabinetWithOven: "e96fb05c-bde4-35ad-bf22-77233f7e4ec7",
    BaseCabinetWithMicrowaveOven: "200a4f90-91d5-3bb9-a7fd-eb9bd96e6af5",
    BaseStraightCornerCabinet: "33da6b5a-7f90-4615-b876-c359092ce8b5",
    BaseFiveCornerCabinet: "e4ecd13d-a1b6-321d-ade4-124fb23d7160",
    WallSingleCabinet: "4f4beb7d-479c-31ea-ac60-b6043b42702e",
    WallTwoDoorCabinet: "e2e27f8d-6260-347a-bdc7-f31e89a0714b",
    WallSingleDoorOpeningUpCabinet: "8155a97f-3d6d-3af9-989c-aefa95d32152",
    WallDoubleDoorOpeningUpCabinet: "0d2b3f3e-edd0-365d-8dc7-20bdc032eb54",
    WallTwoDoorWithRangeCooktopCabinet: "f68a7788-a7c8-3513-a295-e04a31c5ddb1",
    WallTwoDoorCornerCabinet: "f6428810-bc8e-468f-b87b-e4e25456c1b2",
    WallStraightCornerCabinet: "e6e64fe0-95d9-4635-bf62-f002a315918b",
    WallFiveCornerCabinet: "82d85fad-050c-398b-9ba3-ccdce86d7923",
    HighCabinetHalfSizeWithAppliance: "abc9a552-5600-3ba7-96d4-e098d4aadf13",
    HighCabinetNormalSizeWithAppliance: "b8d2a2df-50dd-3f36-865b-8ff41d7772f6",
    HighCabinetFullSizeWithAppliance: "33235c0d-1204-32f0-9bd5-ef1440a9fe94",
    HighCabinetFullSizeWithTwoAppliance: "fb8b70fa-aa1f-3ece-a748-f67a80432a59",
    HighCabinetFullSizeWithoutAppliance: "b65db994-365b-3ed3-98ae-10544283bb84",
    FridgeSingleDoor: "c96a5061-a4f7-4463-bc70-6ebd578f1189",
    FridgeDoubleDoor: "7ad71445-44b8-4050-affe-1184b27d9514",
    ZipboardI: "1ace54d0-344a-3abe-a92d-8ae737d64e17",
    ZipboardL: "dabecf6a-8a50-3203-b5f6-e4e55e7e651c",
    Lightboard: "79dabeb7-d0d3-34f0-89ec-b195de881711"
},
o = (t.CabinetDetailType = a, [
    [
        [a.BaseSingleDoorCabinet, a.BaseTwoDoorCabinet, a.BaseTwoDoorCornerCabinet],
        [a.BaseSingleDrawerCabinet, a.BaseTwoDrawerCabinet, a.BaseThreeDrawerCabinet, a.BaseFourDrawerCabinet],
        [a.BaseSingleDoorWidthSinkCabinet, a.BaseTwoDoorWidthSinkCabinet, a.BaseTwoDoorCornerWidthSinkCabinet],
        [a.BaseSingleDoorWidthCookingCabinet, a.BaseTwoDoorWidthCookingCabinet, a.BaseTwoDoorCornerWidthCookingCabinet],
        [a.BaseStraightCornerCabinet, a.BaseSingleDoorCornerCabinet],
        [a.WallTwoDoorWithRangeCooktopCabinet],
        [a.WallSingleCabinet, a.WallTwoDoorCabinet, a.WallTwoDoorCornerCabinet],
        [a.Lightboard],
        [a.BaseCabinetWithDishWasher, a.BaseCabinetWithOven],
        [a.HighCabinetHalfSizeWithAppliance, a.HighCabinetNormalSizeWithAppliance, a.HighCabinetFullSizeWithAppliance, a.HighCabinetFullSizeWithTwoAppliance, a.HighCabinetFullSizeWithoutAppliance],
        [a.FridgeSingleDoor, a.FridgeDoubleDoor]
    ]
]),
i = "8fc804dd-3170-3144-ba1d-0d291e67f4ee";

function r(e, t, n, a, o, i, r) {

    var l = Object.assign({

        x: 0,
        y: 0,
        z: 0
    }, t),
s = a  ||  0,
c = HSApp.App.getApp(),
d = c.catalogManager,
u = function(e, t) {

    var a = c.transManager,
    o = a.createRequest(HSFPConstants.RequestType.AddProduct, [e, l, s, null, r, void 0, t ? {

            metaById: t
        } : void 0]);
a.commit(o);
var d = o.result,
u = Object.assign({

    XLength: d.__XLength.__value,
    YLength: d.__YLength.__value,
    ZLength: d.__ZLength.__value
}, n);
return d.resize(u.XLength, u.YLength, u.ZLength),
i  &&  (Object.keys(i).forEach((function(e) {

    var t = d.getStateById(e);
    if (t) t.value = i[e];
    else {

        var n = d.getChild("doorAssembly");
        n  &&  ((t = (n = n._content).getStateById(e)) ? (t.value = i[e], n.compute()) : console.error("state ".concat(e, " was not found on passembly ").concat(d.ID)))
    }
})), "function"  ==  typeof d.compute  &&  d.compute()),
d
};
return d.getProductBySeekId(e).then((function(e) {

    if (o  &&  (e.styles = o), (e.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  ||  e.productType   == =  HSCatalog.ProductTypeEnum.PAssemblyPackage)  &&  e.userFreeData  &&  e.userFreeData.assemblies  &&  e.userFreeData.assemblies[0].peerSnappingObjects) {

        var t = e.userFreeData.assemblies[0].peerSnappingObjects.map((function(e) {

            return e.seekId  ||  e
        }));
    HSApp.App.getApp().catalogManager.getProductsBySeekIds(t).then((function(t) {

        u(e, t)
    }))
} else u(e)
})).catch((function(e) {
}))
}
}
