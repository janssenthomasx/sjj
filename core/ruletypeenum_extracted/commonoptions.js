/**
 * Module: CommonOptions
 * Original ID: 22777
 * Exports: CommonOptions, RuleConfig
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CommonOptions = t.RuleConfig = void 0,
t.RuleConfig = {

    singleSeat: {

        contentTypes: [HSCatalog.ContentTypeEnum.Chair,
            HSCatalog.ContentTypeEnum.CoffeTable,
            "console table",
            "side table",
            "freestanding bath"],
        categories: []
    },
multipleSeat: {

    contentTypes: [HSCatalog.ContentTypeEnum.SingleSeatSofa,
        HSCatalog.ContentTypeEnum.DoubleSeatSofa,
        HSCatalog.ContentTypeEnum.MultiSeatSofa,
        HSCatalog.ContentTypeEnum.Sofa],
    categories: []
},
cornerSofa: {

    contentTypes: [HSCatalog.ContentTypeEnum.LeftCornerSofa,
        HSCatalog.ContentTypeEnum.RightCornerSofa,
        HSCatalog.ContentTypeEnum.Sofa],
    categories: ["58b818d4-2750-4ed9-bcde-59fb7c351769"]
},
diningTable: {

    contentTypes: [HSCatalog.ContentTypeEnum.DiningTable,
        HSCatalog.ContentTypeEnum.DiningTableRound,
        HSCatalog.ContentTypeEnum.DiningTableSet,
        HSCatalog.ContentTypeEnum.DiningTableSquare,
        HSCatalog.ContentTypeEnum.Table,
        HSCatalog.ContentTypeEnum.DiningTableRound],
    categories: []
},
bed: {

    contentTypes: [HSCatalog.ContentTypeEnum.Bed],
    categories: []
},
bathroomCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedCabinet,
        HSCatalog.ContentTypeEnum.FloorBasedSingleBasinWithCabinet,
        HSCatalog.ContentTypeEnum.FloorBasedDoubleBasinWithCabinet,
        HSCatalog.ContentTypeEnum.SingleVanityWallAttached],
    categories: ["64880d8a-9a44-4d0e-b704-e29903b718da",
        "87de0e2d-8542-4f5d-bb37-5726dbee695b"]
},
cabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.Cabinet,
        HSCatalog.ContentTypeEnum.StorageUnit,
        HSCatalog.ContentTypeEnum.FloorBasedStorageUnit,
        HSCatalog.ContentTypeEnum.Table,
        HSCatalog.ContentTypeEnum.Armoire,
        HSCatalog.ContentTypeEnum.CorneredBath,
        "armoire - L shaped"],
    categories: ["2dd2368f-a3eb-43c2-8a6b-d585cd19d9a6",
        "0b71b677-e56e-4f5e-8e71-e675ea9a786b",
        "9e33036f-777c-4ef2-b7ea-e4189f1bf107",
        "14d0d6c8-6857-4bbf-8c4a-26bf6c25c968",
        "469c4481-d969-416f-8796-988cc28ca9c3",
        "41115241-95b4-4805-8c82-b1651990407b",
        "ca571dee-a41f-4289-a191-25007d4d5c37",
        "f82c8374-c11d-4b50-b812-f636840ae94c"]
},
decorativePicture: {

    contentTypes: [HSCatalog.ContentTypeEnum.ArtWallAttached,
        "300 - on top of others"],
    categories: ["85278e9e-3e38-4070-a0a3-6a798ae51b7a",
        "8b070666-d82f-4aba-ac88-a4be3f28d619"]
},
tvCabinet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedMediaUnit,
        HSCatalog.ContentTypeEnum.FloorBasedCabinet,
        HSCatalog.ContentTypeEnum.WallAttachedMediaUnit],
    categories: ["a1804c08-fbdc-4696-9c38-3d3b143c1b02",
        "9f0da783-f057-4d87-aba8-7b738d2dbcd0"]
},
toilet: {

    contentTypes: [HSCatalog.ContentTypeEnum.FloorBasedToilet],
    categories: []
},
downLight: {

    contentTypes: [HSCatalog.ContentTypeEnum.Downlight,
        HSCatalog.ContentTypeEnum.CeilingLight,
        HSCatalog.ContentTypeEnum.PendantLight,
        HSCatalog.ContentTypeEnum.Chandelier,
        HSCatalog.ContentTypeEnum.BathroomHeaterWithLight],
    categories: ["2374eec6-a564-4f13-ba49-df54fe5b01f5",
        "e7a0801e-7abd-4634-b3bc-8777342d124e",
        "07df1dad-f651-457d-9595-130131ac3906"]
}
},
t.CommonOptions = {

    defaultHeight: 2.5,
    defaultGapToCeiling: .1
}
}
