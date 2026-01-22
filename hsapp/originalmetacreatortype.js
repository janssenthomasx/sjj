/**
 * Module: OriginalMetaCreatorType
 * Original ID: 7099
 * Exports: OriginalMetaCreatorType, MetaCreatorType, Assembly, AttributesEnum, Boundary, Builder, CabinetMoldingEnum, CategoryProductBuilder, CategoryTypeEnum, Content, ContentType, ContentTypeEnum, CustomizedCabinet, DefaultItemTypeEnum, Extension, ExtentionMaterial, IMeshContent, Manager, Material, Meta, MetaManager, Molding, Opening, ProductService, ProductTypeEnum, RegisterManager, SegmentLoft, SpaceAssembly, Util, VERSION
 */

(e, t, i) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const n = Object.freeze({

    CouponTypes: "55d5456e-a5d9-4725-970d-1404f8a8f6ab",
    ProductStyle: "9221463d-18ca-4b63-b09b-a2000585a00b"
}),
s = {

    Color: "color",
    Floor: "floor",
    Tile: "tile",
    Ceiling: "ceiling",
    CeilingTile: "ceilingtile",
    CeilingAppliance: "ceilingappliance",
    WallPaper: "wallpaper",
    Pinhua: "pinhua",
    Marble: "marble",
    Mosaic: "mosaic",
    MarbleAndMosaic: "marble&mosaic",
    Pocket: "molding_pocket",
    PocketMaterial: "pocket",
    Distributionbox: "distributionbox",
    Switch: "switch",
    Socketstrong: "socketstrong",
    Socketweak: "socketweak",
    Water: "water",
    DoorThreshold: "doorthreshold",
    CurtainScreen: "curtainscreen",
    CurtainRail: "curtainrail",
    CurtainCloth: "curtaincloth",
    Baseboard: "molding_baseboard",
    Cornice: "molding_cornice",
    BaseboardMaterial: "baseboard",
    CorniceMaterial: "cornice",
    CeilingLight: "ceiling_light",
    MirrorAndGlass: "mirror&glass",
    Downlight: "downlight",
    Rock: "rock",
    SC_2D: "sc_2d",
    SC_Advanced2D: "sc_advanced2d",
    SC_Ceiling: "sc_ceiling",
    SC_DIY: "sc_DIY",
    SC_DIY_Material: "sc_DIY_mtl",
    SC_DIY_ENV: "sc_diy_env",
    SC_Customized_Pinhua: "sc_customized_pinhua",
    SC_Pinhua: "sc_pinhua",
    SC_Boundary: "sc_boundary",
    SC_Boundary_Side: "sc_boundary_side",
    SC_Boundary_Corner: "sc_boundary_corner",
    SC_Door_Threshold: "sc_door_threshold",
    SC_Seam_Filler: "sc_seam_filler",
    SC_Baseboard_Material: "sc_baseboard_mtl",
    SC_Cornice_Material: "sc_cornice_mtl",
    SC_Baseboard: "sc_baseboard",
    SC_Cornice: "sc_cornice",
    SC_Pocket_Material: "sc_pocket_mtl",
    SC_Pocket: "sc_pocket",
    SC_Curtain: "sc_curtain",
    SC_Curtain_Screen: "sc_curtain_screen",
    SC_Curtain_Cloth: "sc_curtain",
    SC_Curtain_Rail: "sc_curtain_rail",
    SC_Cbnt: "sc_diy_cabinet",
    SC_Cbnt_Material: "sc_cbnt_mtl",
    SC_Cbnt_Door: "sc_cbnt_door",
    SC_Cbnt_Door_Material: "sc_cbnt_mtl",
    SC_Cbnt_Drawer: "sc_cbnt_drawer",
    SC_Cbnt_Drawer_Material: "sc_cbnt_mtl",
    SC_Cbnt_Countertop: "sc_cbnt_countertop",
    SC_Cbnt_FlipDoor: "sc_cbnt_flipdoor",
    SC_Cbnt_Handle: "sc_cbnt_handle",
    SC_Cbnt_Base_Molding_Material: "sc_base_molding_mtl",
    SC_Cbnt_Backsplash: "sc_cbnt_backsplash",
    SC_Cbnt_NoDripEdge: "sc_cbnt_nodrip_edge",
    SC_Cbnt_Appliance: "sc_cbnt_appliance",
    SC_Cbnt_Sink: "sc_cbnt_sink",
    SC_Cbnt_Content: "sc_cbnt_content",
    SC_Cbnt_BarLeg: "sc_cbnt_barleg",
    SC_Cbnt_Material_ZB: "sc_cbnt_body_mtl_zb",
    SC_Cbnt_Door_ZB: "sc_cbnt_door_zb",
    SC_Cbnt_Door_Material_ZB: "sc_cbnt_door_mtl_zb",
    SC_Cbnt_Drawer_ZB: "sc_cbnt_drawer_zb",
    SC_Cbnt_Drawer_Material_ZB: "sc_cbnt_mtl_zb",
    SC_Cbnt_Countertop_ZB: "sc_cbnt_countertop_zb",
    SC_Cbnt_FlipDoor_ZB: "sc_cbnt_flipdoor_zb",
    SC_Cbnt_Handle_ZB: "sc_cbnt_handle_zb",
    SC_Cbnt_Base_Molding_Material_ZB: "sc_base_molding_mtl_zb",
    SC_Cbnt_Base_Molding_Style_ZB: "sc_base_molding_zb",
    SC_Cbnt_Backsplash_ZB: "sc_cbnt_backsplash_zb",
    SC_Cbnt_NoDripEdge_ZB: "sc_cbnt_nodrip_edge_zb",
    SC_Cbnt_Appliance_ZB: "sc_cbnt_appliance",
    SC_Cbnt_Topline_Material_ZB: "sc_cbnt_topline_mtl_zb",
    SC_Cbnt_Topline_Molding_ZB: "sc_cbnt_topline_zb",
    SC_Cbnt_Lightline_Material_ZB: "sc_cbnt_lightline_mtl_zb",
    SC_Cbnt_Lightline_Molding_ZB: "sc_cbnt_lightline_zb",
    SC_Cbnt_Material_SJJ: "sc_cbnt_body_mtl_sjj",
    SC_Cbnt_Door_SJJ: "sc_cbnt_door_sjj",
    SC_Cbnt_Door_Material_SJJ: "sc_cbnt_door_mtl_sjj",
    SC_Cbnt_Drawer_SJJ: "sc_cbnt_drawer_sjj",
    SC_Cbnt_Drawer_Material_SJJ: "sc_cbnt_mtl_sjj",
    SC_Cbnt_Countertop_SJJ: "sc_cbnt_countertop_sjj",
    SC_Cbnt_FlipDoor_SJJ: "sc_cbnt_flipdoor_sjj",
    SC_Cbnt_Handle_SJJ: "sc_cbnt_handle_sjj",
    SC_Cbnt_Base_Molding_Material_SJJ: "sc_base_molding_mtl_sjj",
    SC_Cbnt_Base_Molding_Style_SJJ: "sc_cbnt_toekick_sjj",
    SC_Cbnt_Backsplash_SJJ: "sc_cbnt_backsplash_sjj",
    SC_Cbnt_NoDripEdge_SJJ: "sc_cbnt_nodrip_edge_sjj",
    SC_Cbnt_Appliance_SJJ: "sc_cbnt_appliance",
    SC_Cbnt_Basket_SJJ: "sc_cbnt_basket_sjj",
    SC_Cbnt_Topline_Material_SJJ: "sc_cbnt_topline_mtl_sjj",
    SC_Cbnt_Topline_Molding_SJJ: "sc_cbnt_topline_sjj",
    SC_Cbnt_Lightline_Material_SJJ: "sc_cbnt_lightline_mtl_sjj",
    SC_Cbnt_Lightline_Molding_SJJ: "sc_cbnt_lightline_sjj",
    SC_Wardrobe_Content: "sc_wardrobe_content",
    SC_Wardrobe_SlidingDoorLeaf: "sc_wardrobe_doorleaf",
    SC_Wardrobe_VFrame_SJJ: "sc_wardrobe_vframe_sjj",
    SC_Wardrobe_HFrame_Top_SJJ: "sc_wardrobe_hframetop_sjj",
    SC_Wardrobe_HFrame_Midlle_SJJ: "sc_wardrobe_hframemiddle_sjj",
    SC_Wardrobe_HFrame_Bottom_SJJ: "sc_wardrobe_hframebottom_sjj",
    SC_Wardrobe_Track_Top_SJJ: "sc_wardrobe_tracktop_sjj",
    SC_Wardrobe_Track_Bottom_SJJ: "sc_wardrobe_trackbottom_sjj",
    SC_Wardrobe_DoorCore_SJJ: "sc_wardrobe_doorcore_sjj",
    SC_Wardrobe_WaistLine_SJJ: "sc_wardrobe_waistline_sjj",
    SC_Waistline_Tiles: "sc_waistline_tiles",
    SC_HouseRemodeling: "sc_houseremodeling",
    SC_PlaneMode_Exclude: "sc_planemode_exclude",
    SC_RCPMode: "sc_rcpmode",
    SC_Water_Electric_Mode: "sc_water_electric",
    SC_Replace_Exclude: "sc_replace_exclude",
    SC_Replace_Water_Electric: "sc_water_electric",
    SC_Exclude: "sc_exclude",
    Debug_True: "debug_true",
    SC_MixPaint_Exclude: "exclude_mixpaint",
    SC_Mixpaint_WaterjetTiles: "sc_mixpaint_waterjettiles",
    SC_Mixpaint_Mosic: "sc_mixpaint_mosaic",
    SC_Mixpaint_Free_Material: "sc_miapint_free_material",
    SC_Mixpaint_Floor_Panel: "sc_mixpaint_floor_panel",
    SC_MixPaint_PaintProject: "sc_mixpaint_paintproject",
    SC_MixPaint_CeilingPanels: "sc_mixpaint_ceilingpanels",
    SC_MixPaint_Paint_Plan: "sc_mixpaint_paint_plan",
    MyProducts: "myproducts",
    MyTile: "mytile",
    MyRecent: "myrecent",
    MyFavorites: "myfavorites",
    MyMaterial: "mymaterial",
    MyDIY: "mydiy",
    MyCeiling: "myceiling",
    MyFeatureWall: "myfeaturewall",
    MyFixedFurniture: "myfixedfurniture",
    MyPersonalizedModel: "mypersonalizedmodel",
    MyFloor: "myfloor",
    MyFurniture: "myfurniture",
    MyGroup: "mygroup",
    MyOwnProducts: "myownproducts",
    StylerTemplate: "stylertemplate",
    PublicStylerTemplate: "public_styler_template",
    PulicWholehouseTemplate: "public_wholehouse_template",
    MyTemplate: "mytemplate",
    MyStylerTemplate: "mystylertemplate",
    MyWholehouseTemplate: "mywholehosuetemplate",
    UploadModel: "myuploaded",
    UploadModel2D: "myuploaded_2d",
    UploadModel3D: "myuploaded_3d",
    NewProductPage: "new-product-display",
    ModelCollocation: "modelcollocation",
    WallFaceAssembly: "wallfaceassembly",
    Merchant: "merchant",
    Knowledge: "knowledge",
    PrivateCatalog: "private-catalog",
    SC_WindowSill_Material: "sc_windowsill_mtl",
    SC_ParaWindow_Pocket_Material: "sc_para_pocket_mtl",
    SC_Wainscot_Material: "sc_wainscot_mtl",
    ApplicationCategory: "application-category",
    Filter2D: "filter2d",
    SC_Top_Rail: "sc_top_rail",
    Filter_Coupon_Knowledgegraph: "coupon_knowledgegraph",
    CeilingOnly: "ceiling_only"
},
o = {

    ext_material: [s.Color,
        s.Floor,
        s.Tile,
        s.Mosaic,
        s.WallPaper,
        s.Pinhua,
        s.Marble,
        s.SC_2D],
    ext_mixpaint_material: [s.Color,
        s.Floor,
        s.Tile,
        s.Mosaic,
        s.WallPaper,
        s.Pinhua,
        s.Marble,
        s.SC_Advanced2D],
    ext_ceiling_material: [s.SC_Ceiling],
    ext_diy_material: [s.Color,
        s.Floor,
        s.WallPaper,
        s.Marble,
        s.DoorThreshold,
        s.Tile,
        s.Mosaic,
        s.MirrorAndGlass,
        s.SC_DIY_Material,
        s.SC_2D],
    ext_mixpaint_mydata_material: [s.Color,
        s.Floor,
        s.WallPaper,
        s.Marble,
        s.DoorThreshold,
        s.Tile,
        s.Mosaic,
        s.MirrorAndGlass,
        s.SC_DIY_Material,
        s.SC_MixPaint_Paint_Plan,
        s.SC_2D],
    ext_diy_cornice_material: [s.Color,
        s.BaseboardMaterial,
        s.Tile,
        s.Floor,
        s.Marble,
        s.SC_Cornice_Material],
    ext_pinhua_material: [s.SC_Pinhua],
    ext_customized_pinhua_material: [s.SC_Customized_Pinhua],
    ext_doorThreshold: [s.DoorThreshold,
        s.SC_Door_Threshold],
    ext_opening_pocket: [s.Pocket,
        s.SC_Pocket],
    ext_opening_pocket_material: [s.PocketMaterial,
        s.SC_Pocket_Material],
    ext_baseboard: [s.Baseboard,
        s.SC_Baseboard],
    ext_baseboard_material: [s.SC_Baseboard_Material],
    ext_cornice: [s.Cornice,
        s.SC_Cornice],
    ext_diy_molding: [s.SC_DIY],
    ext_diy_content: [s.SC_DIY_ENV],
    ext_curtain: [s.CurtainCloth,
        s.SC_Curtain],
    ext_curtain_cloth: [s.CurtainCloth,
        s.SC_Curtain_Cloth],
    ext_curtain_screen: [s.CurtainScreen,
        s.SC_Curtain_Screen],
    ext_curtain_rail: [s.CurtainRail,
        s.SC_Curtain_Rail],
    ext_window_sill: [s.SC_WindowSill_Material],
    ext_window_frame: [s.CurtainRail,
        s.SC_Curtain_Rail],
    ext_wainscot: [s.SC_Wainscot_Material],
    ext_cabinet_body_material: [s.SC_Cbnt_Material],
    ext_cabinet_body_material_zb: [s.SC_Cbnt_Material_ZB],
    ext_cabinet_body_material_sjj: [s.SC_Cbnt_Material_SJJ],
    ext_cabinet_door: [s.SC_Cbnt_Door],
    ext_cabinet_door_zb: [s.SC_Cbnt_Door_ZB],
    ext_cabinet_door_sjj: [s.SC_Cbnt_Door_SJJ],
    ext_cabinet_door_material: [s.SC_Cbnt_Material,
        s.SC_Cbnt_Door_Material],
    ext_cabinet_door_material_zb: [s.SC_Cbnt_Door_Material_ZB],
    ext_cabinet_door_material_sjj: [s.SC_Cbnt_Door_Material_SJJ],
    ext_cabinet_countertop_material: [s.SC_Cbnt_Countertop],
    ext_cabinet_countertop_material_zb: [s.SC_Cbnt_Countertop_ZB],
    ext_cabinet_countertop_material_sjj: [s.SC_Cbnt_Countertop_SJJ],
    ext_cabinet_drawer: [s.SC_Cbnt_Drawer],
    ext_cabinet_drawer_zb: [s.SC_Cbnt_Drawer_ZB],
    ext_cabinet_drawer_sjj: [s.SC_Cbnt_Drawer_SJJ],
    ext_cabinet_flipdoor: [s.SC_Cbnt_FlipDoor],
    ext_cabinet_flipdoor_zb: [s.SC_Cbnt_FlipDoor_ZB],
    ext_cabinet_flipdoor_sjj: [s.SC_Cbnt_FlipDoor_SJJ],
    ext_cabinet_handle: [s.SC_Cbnt_Handle],
    ext_cabinet_handle_zb: [s.SC_Cbnt_Handle_ZB],
    ext_cabinet_handle_sjj: [s.SC_Cbnt_Handle_SJJ],
    ext_cabinet_molding_material_zb: [s.SC_Cbnt_Base_Molding_Material_ZB],
    ext_cabinet_molding_material_sjj: [s.SC_Cbnt_Base_Molding_Material_SJJ],
    ext_cabinet_molding_style_zb: [s.SC_Cbnt_Base_Molding_Style_ZB],
    ext_cabinet_molding_style_sjj: [s.SC_Cbnt_Base_Molding_Style_SJJ],
    ext_cabinet_topline_material_sjj: [s.SC_Cbnt_Topline_Material_SJJ],
    ext_cabinet_topline_material_zb: [s.SC_Cbnt_Topline_Material_ZB],
    ext_cabinet_topline_molding_sjj: [s.SC_Cbnt_Topline_Molding_SJJ],
    ext_cabinet_topline_molding_zb: [s.SC_Cbnt_Topline_Molding_ZB],
    ext_cabinet_lightline_molding_sjj: [s.SC_Cbnt_Lightline_Molding_SJJ],
    ext_cabinet_lightline_molding_zb: [s.SC_Cbnt_Lightline_Molding_ZB],
    ext_cabinet_nodripedge_zb: [s.SC_Cbnt_NoDripEdge_ZB],
    ext_cabinet_nodripedge_sjj: [s.SC_Cbnt_NoDripEdge_SJJ],
    ext_cabinet_backsplash_zb: [s.SC_Cbnt_Backsplash_ZB],
    ext_cabinet_backsplash_sjj: [s.SC_Cbnt_Backsplash_SJJ],
    ext_cabinet_appliance: [s.SC_Cbnt_Appliance,
        s.SC_Cbnt_Sink],
    ext_cabinet_appliance_zb: [s.SC_Cbnt_Appliance_ZB],
    ext_cabinet_appliance_sjj: [s.SC_Cbnt_Appliance_SJJ],
    ext_cabinet_barleg: [s.SC_Cbnt_BarLeg],
    ext_cabinet_barleg_sjj: [s.SC_Cbnt_BarLeg],
    ext_basket_sjj: [s.SC_Cbnt_Basket_SJJ],
    ext_wardrobe_slidingdoorleaf_style: [s.SC_Wardrobe_SlidingDoorLeaf],
    ext_wardrobe_mullion_style_sjj: [s.SC_Wardrobe_VFrame_SJJ],
    ext_wardrobe_uptransom_style_sjj: [s.SC_Wardrobe_HFrame_Top_SJJ],
    ext_wardrobe_middletransom_style_sjj: [s.SC_Wardrobe_HFrame_Midlle_SJJ],
    ext_wardrobe_downtransom_style_sjj: [s.SC_Wardrobe_HFrame_Bottom_SJJ],
    ext_wardrobe_uptrack_style_sjj: [s.SC_Wardrobe_Track_Top_SJJ],
    ext_wardrobe_downtrack_style_sjj: [s.SC_Wardrobe_Track_Bottom_SJJ],
    ext_wardrobe_doorcore_style_sjj: [s.SC_Wardrobe_DoorCore_SJJ],
    ext_wardrobe_waistline_style_sjj: [s.SC_Wardrobe_WaistLine_SJJ],
    ext_replace_exclude: [s.SC_Replace_Exclude,
        s.SC_2D],
    ext_replace_cabinet: [s.SC_Cbnt],
    ext_replace_water_electric: [s.SC_Replace_Water_Electric],
    ext_hide_categorys: [s.DoorThreshold,
        s.BaseboardMaterial,
        s.CorniceMaterial,
        s.Pocket,
        s.PocketMaterial,
        s.CurtainScreen,
        s.CurtainRail,
        s.CurtainCloth,
        s.MirrorAndGlass,
        s.SC_Exclude],
    ext_plantmode_exclude: [s.Pocket,
        s.PocketMaterial,
        s.Ceiling,
        s.CeilingLight,
        s.Distributionbox,
        s.Switch,
        s.Socketstrong,
        s.Socketweak,
        s.Water,
        s.SC_PlaneMode_Exclude],
    ext_rcpmode_include: [s.Ceiling,
        s.CeilingLight,
        s.Downlight,
        s.SC_RCPMode],
    ext_concealedwork: [s.Distributionbox,
        s.Switch,
        s.Socketstrong,
        s.Socketweak,
        s.Water,
        s.SC_Water_Electric_Mode],
    ext_cabinet_material: [s.SC_Cbnt_Material_ZB,
        s.SC_Cbnt_Material_SJJ,
        s.SC_Cbnt_Door_Material_ZB,
        s.SC_Cbnt_Door_Material_SJJ,
        s.SC_Cbnt_Countertop,
        s.SC_Cbnt_Countertop_ZB,
        s.SC_Cbnt_Countertop_SJJ,
        s.SC_Cbnt_Base_Molding_Material,
        s.SC_Cbnt_Base_Molding_Material_ZB,
        s.SC_Cbnt_Base_Molding_Material_SJJ,
        "sc_crown_molding"],
    ext_wardrobe_material: ["sc_wardrobe_door_mtl_sjj",
        "sc_wardrobe_glass_sjj",
        "sc_wardrobe_body_mtl_sjj",
        "sc_wardrobe_base_molding_mtl_sjj"],
    ext_normal3D_material: [s.SC_2D,
        s.SC_Advanced2D,
        s.SC_Ceiling,
        s.SC_DIY_Material,
        s.SC_Cornice_Material,
        s.SC_Customized_Pinhua,
        s.SC_Pinhua,
        s.SC_Door_Threshold,
        s.SC_Baseboard_Material,
        s.SC_Pocket_Material,
        s.SC_Curtain,
        s.SC_Curtain_Screen,
        s.SC_Curtain_Rail,
        s.SC_Replace_Exclude],
    ext_recent_material: [s.MyRecent,
        s.SC_2D,
        s.SC_Advanced2D,
        s.SC_Ceiling,
        s.SC_DIY_Material,
        s.SC_Cornice_Material,
        s.SC_Customized_Pinhua,
        s.SC_Pinhua,
        s.SC_Door_Threshold,
        s.SC_Baseboard_Material,
        s.SC_Pocket_Material,
        s.SC_Curtain,
        s.SC_Curtain_Screen,
        s.SC_Curtain_Rail,
        s.SC_Replace_Exclude,
        s.SC_Cbnt_Material_ZB,
        s.SC_Cbnt_Material_SJJ,
        s.SC_Cbnt_Door_Material_ZB,
        s.SC_Cbnt_Door_Material_SJJ,
        s.SC_Cbnt_Countertop,
        s.SC_Cbnt_Countertop_ZB,
        s.SC_Cbnt_Countertop_SJJ,
        s.SC_Cbnt_Base_Molding_Material,
        s.SC_Cbnt_Base_Molding_Material_ZB,
        s.SC_Cbnt_Base_Molding_Material_SJJ,
        "sc_crown_molding",
        "sc_wardrobe_door_mtl_sjj",
        "sc_wardrobe_glass_sjj",
        "sc_wardrobe_body_mtl_sjj",
        "sc_wardrobe_base_molding_mtl_sjj"],
    ext_mixpaint_material_exclude: [s.SC_MixPaint_Exclude,
        s.CeilingOnly,
        s.SC_Mixpaint_WaterjetTiles,
        s.SC_Mixpaint_Floor_Panel,
        s.SC_MixPaint_PaintProject],
    ext_mixpaint_replace_material_exclude: [s.CeilingOnly,
        s.SC_Mixpaint_WaterjetTiles,
        s.SC_Mixpaint_Floor_Panel,
        s.SC_MixPaint_PaintProject],
    ext_mixpaint_free_mode_include: [s.SC_Mixpaint_Free_Material,
        s.SC_Mixpaint_Floor_Panel,
        s.SC_MixPaint_CeilingPanels]
},
r = Object.freeze((a = s, l = o, Object.assign({
}, a, l)));
var a,
l;

function c(e, t) {

    return Object.assign({
    }, e, t)
}
const h = {

    Unknown: "unknown",
    GeneralRug: "100 - rug",
    GeneralOnTheFloor: "200 - on the floor",
    GeneralOnTopOfOthers: "300 - on top of others",
    GeneralAttachToWall: "400 - attach to wall",
    GeneralAttachToCeiling: "500 - attach to ceiling",
    Accessory: "accessory",
    AccessoryCeilingAttached: "accessory - ceiling-attached",
    AccessoryClothes: "clothes",
    AccessoryFloorBased: "accessory - floor-based",
    AccessoryOnTopOfOthers: "accessory - on top of others",
    AccessoryWallAttached: "accessory - wall-attached",
    AirConditionerFloorBased: "air-conditioner - floor-based",
    AirConditionerWallAttached: "air-conditioner - wall-attached",
    AirConditionerVent: "air-conditioning vent",
    AntiqueTiles: "antique tiles",
    Appliance: "appliance",
    ApplianceCeilingAttached: "appliance - ceiling-attached",
    ApplianceFloorBased: "appliance - floor-based",
    ApplianceOnTopOfOthers: "appliance - on top of others",
    ApplianceWallAttached: "appliance - wall-attached",
    ArchWallOpening: "arch wall opening",
    Armoire: "armoire",
    Art: "art",
    ArtStone: "art stone",
    ArtificalStone: "artifical stone",
    ArtisticPaint: "wall paint - artistic",
    ArtWallAttached: "art - wall-attached",
    Attachment: "attachment",
    BackgroundWall: "background wall",
    BarCounter: "bar counter",
    BarnDoor: "barn door",
    Baseboard: "baseboard",
    Decoline: "decoline",
    BaseboardMarble: "baseboard - marble",
    BaseboardAntiqueTiles: "baseboard - antique tiles",
    BaseboardTiles: "baseboard - tiles",
    BaseboardWood: "baseboard - wood",
    BaseCabinet: "base cabinet",
    BaseArcCabinet: "base cabinet - arc corner",
    BaseMolding: "base molding",
    BaseWrapMolding: "base wrap molding",
    BaseWardrobe: "base wardrobe",
    BaseCornerWardrobe: "corner wardrobe",
    BaseArcCornerWardrobe: "base wardrobe - arc corner",
    Basin: "basin",
    SingleBasin: "single basin",
    Bath: "bath",
    BathroomHeater: "bathroom heater",
    BathroomHeaterWithLight: "bathroom heater with light",
    BathroomAccessoryCeilingAttached: "bathroom accessory - ceiling-attached",
    BathroomAccessoryFloorBased: "bathroom accessory - floor-based",
    BathroomAccessoryOnTopOthers: "bathroom accessory - on top of others",
    BathroomAccessoryWallAttached: "bathroom accessory - wall-attached",
    BayWindow: "bay window",
    Bed: "bed",
    Beam: "beam",
    BuildElement: "build element",
    Cabinet: "cabinet",
    CabinetBody: "cabinet body",
    CabinetDoor: "cbnt door",
    CabinetDrawer: "cbnt drawer",
    CabinetDrawerBody: "cbnt drawer body",
    CabinetFlipDoor: "cbnt flip door",
    CabinetDecoPanel: "cbnt deco panel",
    CabinetHandleType0: "cbnt handle type 0",
    CabinetHandleType1: "cbnt handle type 1",
    CabinetHandleFreeType: "cbnt free handle",
    CabinetLighting: "cabinet-lighting",
    CabinetLightBoard: "light board",
    CabinetSample: "cabinet sample",
    CabinetUserStyle: "cupboard-cabinet",
    CabinetZipBoardL: "zip board L",
    CabinetZipBoardI: "zip board I",
    CabinetFrontSplash: "nodrip edge",
    CabinetFrontSplashUp: "nodrip edge up",
    CabinetFrontSplashDown: "nodrip edge down",
    CabinetBackSplash: "back splash",
    CabinetComponent: "cbnt component",
    CabinetHorizontalBoard: "cbnt board - horizontal",
    CabinetVerticalBoard: "cbnt board - vertical",
    CabinetRecessedHorizontalBoard: "cbnt board - horizontal - recessed",
    CabinetBoardWithLights: "board with lights",
    ModelCollocation: "model_collocation",
    ParamDrawer: "param drawer",
    ParamSwingDoor: "param swing door",
    ParamSwingDoorLeaf: "param swing door leaf",
    ParamGussetDoor: "param gusset door",
    ParamSlidingDoor: "param sliding door",
    ParamSlidingDoorLeaf: "param sliding door leaf",
    ParamUpTrack: "param up track",
    ParamDownTrack: "param down track",
    ParamMullion: "param mullion",
    ParamUpTransom: "param up transom",
    ParamMiddleTransom: "param middle transom",
    ParamDownTransom: "param down transom",
    ParamDrawerKBCombo: "param drawer - kb assembly",
    DoorCore: "door core",
    WaistLine: "waistline",
    BarLeg: "bar leg",
    WardrobeFrame: "wardrobe frame",
    DrawerDoor: "drawer door",
    CeilingAttachedShowerHead: "ceiling-attached shower head",
    CeilingAttachedStorageUnit: "ceiling-attached storage unit",
    CeilingLight: "ceiling light",
    CeilingFixHole: "ceiling fix hole",
    CeilingMolding: "ceiling molding",
    CeilingDecoration: "ceiling decoration",
    CeramicMosic: "mosaic - ceramic",
    Chair: "chair",
    Chandelier: "chandelier",
    ClockWallAttached: "clock - wall-attached",
    ClockOnTopOfOthers: "clock - on top of others",
    CloseBoardL: "closeboard L",
    Cloth: "cloth",
    SoftCloth: "simulated cloth",
    SoftClothPillow: "simulated pillow",
    SoftClothTableCloth: "simulated tablecloth",
    SoftClothBedding: "simulated bedding",
    SoftClothCurtain: "simulated curtain",
    ClothMattFinish: "cloth - matt finish",
    ColdWater: "cold water",
    ColdHotWater: "cold hot water",
    ColdWaterValve: "cold water valve",
    Column: "column",
    ColumnDiyRound: "column - DIY - round",
    ColumnDiySquare: "column - DIY - square",
    Computer: "computer",
    CornerBaseCabinet: "corner base cabinet",
    CorneredBath: "cornered bath",
    CornerWallCabinet: "corner wall cabinet",
    CornerWindow: "parametric corner window",
    CornerFlatWindow: "parametric corner flat window",
    POrdinaryWindow: "parametric window",
    Cornice: "cornice",
    Countertop: "countertop",
    CrownMolding: "crown molding",
    Curtain: "curtain",
    CustomizedCabinet: "kitchen cabinet",
    CustomizedWardrobe: "wardrobe",
    CustomizedCeiling: "customized ceiling",
    CustomizedPMCeiling: "customizedpm ceiling",
    CustomizedContent: "customized content",
    CustomizedFeaturewall: "customized feature wall",
    CustomizedFloor: "customized floor",
    CustomizedFixedFurniture: "customized fixed furniture",
    CustomizedFurniture: "customized furniture",
    CustomizedPersonalizedModel: "customized personalized model",
    CustomizedBackgroundModel: "customized background model",
    CustomizedPlatform: "customized platform",
    CustomizedMaterial: "customized material",
    CustomizedTiles: "customized tiles",
    CustomizedWainscot: "customized_wainscot",
    SmartCustomizedCeiling: "smart customized ceiling",
    SmartCustomizedPMCeiling: "smart customized pm ceiling",
    SmartCustomizedPMRoof: "smart customized pm roof",
    SmartCustomizedPMStairs: "smart customized pm stairs",
    SmartCustomizedPMStep: "smart customized pm step",
    SmartCustomizedBackgroundWall: "customized background wall",
    ParamBackgroundWall: "param background wall",
    BackgroundWallUnit: "unit",
    BackgroundWallSubpart: "styling",
    CosmeticLine: "cosmetic line",
    CustomizedModelLightSlot: "customized model light slot",
    CustomizedModelLightBand: "customized model light band",
    ExtrusionCustomizedCeilingModel: "extrusion customized ceiling model",
    ExtrusionCustomizedBackgroundWall: "extrusion customized background wall",
    ExtrusionCustomizedPlatform: "extrusion customized platform",
    ExtrusionCustomizedPMCeilingModel: "extrusion customized pm ceiling model",
    ExtrusionCustomizedPMBackgroundWall: "extrusion customized pm background wall",
    ExtrusionCustomizedPMPlatform: "updated extrusion customized pm platform",
    CurtainCloth: "curtain cloth",
    CurtainScreenCloth: "curtain screen cloth",
    CurtainRail: "curtain rail",
    CustomizedPMModel: "diy root model",
    CustomizedPMInstanceModel: "diy instance model",
    CustomizedPMInstancePersonal: "diy instance model personal",
    CustomizedPMInstanceWall: "diy instance model wall",
    CustomizedPMInstanceCeiling: "diy instance model ceiling",
    CustomizedPMInstancePlatform: "diy instance model platform",
    ParametricOpening: "param window",
    POOrdinaryWindow: "ordinary window",
    POBayWindow: "bay window",
    PODoorWindow: "door window",
    POFloorBasedWindow: "floor-based window",
    POComponent: "component",
    PODoor: "param door",
    POSlidingDoor: "sliding door",
    POSwingDoor: "swing door",
    POFoldingDoor: "folding door",
    CustomizedProducts: "customizedproducts",
    CustomizedProductsRoomDoor: "RoomDoor",
    CustomizedProductsAlloyDoorWindow: "alloy door window",
    DecorativeTiles: "decorative tiles",
    DeskLamp: "desk lamp",
    Diatommud: "diatom mud",
    DiningTable: "dining table",
    DiningTableRound: "dining table - round",
    DiningTableSet: "dining table - set",
    DiningTableSquare: "dining table - square",
    DistributionBox: "distribution box",
    Door: "door",
    DoorThresholdMarble: "door threshold - marble",
    DoorWindowPocket: "door window pocket",
    DoubleBasinOnTopOfOthers: "double basin - on top of others",
    DoubleSeatSofa: "double seat sofa",
    DoubleSlidingDoor: "double sliding door",
    Downlight: "downlight",
    Dresser: "dresser",
    DropInSingleKitchenSink: "drop-in single kitchen sink",
    DropInDoubleKitchenSink: "drop-in double kitchen sink",
    Integrated: "Integrated",
    Electric: "electric",
    Electronics: "electronics",
    EmbeddedAppliances: "embedded appliances",
    EmbeddedOven: "embedded appliances/Oven",
    EmbeddedSteamingoven: "embedded appliances/Steamingoven",
    EmbeddedDishwasher: "embedded appliances/Dishwasher",
    EmbeddedSterilizationCabinet: "embedded appliances/Sterilization Cabinet",
    EmbeddedMicrowaveOven: "embedded appliances/Microwave Oven",
    EmbeddedWasher: "embedded appliances/Washer",
    EmbeddedDryer: "embedded appliances/Dryer ",
    CnbtAppliances: "cbnt appliance",
    Fireplace: "fireplace",
    FloorBasedSingleBasinWithCabinet: "floor-based single basin with cabinet",
    FloorBasedDoubleBasinWithCabinet: "floor-based double basin with cabinet",
    FloorBasedCabinet: "floor-based cabinet",
    FloorBasedKitchenCabinet: "floor-based kitchen cabinet",
    FloorBasedMediaUnit: "floor-based media unit",
    FloorBasedShowerRoom: "floor based shower room",
    FloorBasedShowerScreen: "shower screen",
    FloorBasedStorageUnit: "floor-based storage unit",
    FloorBasedToilet: "floor-based toilet",
    FloorBasedWindow: "floor-based window",
    FloorDrain: "floor drain",
    FlooringHardwood: "flooring - hardwood",
    FlooringReinforced: "flooring - reinforced",
    FlooringSoftwood: "flooring - softwood",
    FloorLamp: "floor lamp",
    Flue: "flue - square",
    Riser: "riser - square",
    Outlet: "sewage outlet",
    FoldingDoor22: "folding door 2-2",
    FoldingDoor33: "folding door 3-3",
    FullRoom: "full room",
    Glass: "glass - clear",
    GlassFrosted: "glass - frosted",
    GlassMosaic: "mosaic - glass",
    GoldenMirror: "mirror - gold",
    MirrorMaterial: "mirror - clear",
    BlackMirror: "mirror - black",
    GypsumCeiling: "gypsum ceiling",
    GassMeter: "gas meter",
    FrabicMatt: "frabic - matt",
    FrabicLinen: "frabic - linen",
    FrabicSheen: "frabic - sheen",
    FrabicFlannel: "frabic - flannel",
    FrabicSmooth: "frabic - smooth",
    PlasticMatt: "plastic - matt",
    PlasticLowGloss: "plastic - low gloss",
    PlasticHighGloss: "plastic - high gloss",
    PlasticSubsurface: "plastic - subsurface",
    Leatherette: "leatherette",
    LeatherSuede: "leather - suede",
    Emissive: "emissive",
    WallFabric: "wall fabric",
    VstainlessSteel: "v stainless steel",
    vEmbossedStainlessSteel: "v embossed stainless steel",
    VGlassMetalFilm: "v glass- metal film",
    HighCabinet: "high cabinet",
    HotWater: "hot water",
    HutchBuffet: "hutch&buffet",
    KitchenCeiling: /kitchen ceiling/,
    KitchenCeiling2d: "kitchen ceiling",
    KitchenCeiling3d: "3d kitchen ceiling",
    Lighting: "lighting",
    LightMolding: "light molding",
    LeftCornerSofa: "left corner sofa",
    MetalAlluminum: "alluminum",
    MetalGold: "gold",
    MetalCopper: "copper",
    MetalBlack: "metal - black",
    MetalSteel: "stainless steel",
    MetalSteelMatt: "stainless steel - matt",
    MetalSilver: "silver",
    MarbleTiles: "marble tiles",
    MetalGlossy: "metal - glossy",
    Material: "material",
    Matress: "matress",
    MattTiles: "matt tiles",
    MediaUnit: "media unit",
    Molding: "molding",
    MultiSeatSofa: "multi seat sofa",
    MixPaintPlan: "paint plan",
    MixPaintProject: "template tiles project",
    Mitre: "positive angle line",
    OpenCabinet: "open cabinet",
    OutdoorFurniture: "outdoor furniture",
    OutdoorFurnitureWallAttached: "outdoor furniture - wall-attached",
    Others: "others",
    Paint: "paint",
    Parquet: "parquet",
    PendantLight: "pendant light",
    People: "people",
    Pillow: "pillow",
    Plants: "plants",
    PlantsOnTopOfOthers: "plants - on top of others",
    PlantsBasedFloor: "plants - floor-based",
    PlankHardwood: "plank - hardwood",
    PlankReinforced: "plank - reinforced",
    PlankSoftwood: "plank - softwood",
    SeamFiller: "seam filler",
    Sealant: "sealant",
    PorcelainTiles: "porcelain tiles",
    PipeRound: "pipe - round",
    Railing: "railing",
    RangeCooktop: "range & cooktop",
    Recreation: "recreation",
    Refrigerator: "refrigerator",
    RightCornerSofa: "right corner sofa",
    RoomHeater: "room heater",
    RoundWallNiche: "round wall niche",
    Rug: "rug",
    RibbonLampOnBoard: "ribbon lamp on board",
    Shelf: "shelf",
    SewerPipeRound: "pipe - round",
    SewerPipeSquare: "pipe - square",
    ShelfFloorBased: "shelf - floor-based",
    ShelfOnTopOfOthers: "shelf - on top of others",
    ShelfWallAttached: "shelf - wall-attached",
    ShelfDecorative: "decorative shelf",
    Shower: "shower",
    SingleBasinOnTopOfOthers: "single basin - on top of others",
    SingleSeatSofa: "single seat sofa",
    SingleSpotlightCeilingAttached: "single spotlight - ceiling-attached",
    SingleVanityWallAttached: "single vanity - wall-attached",
    Sink: "sink",
    Skylight: "skylight",
    SlidingDoor: /sliding door/,
    Socket: /^socket/,
    StrongSocket: /^socket strong/,
    SocketStrongAirConditioningOutlet: "socket strong - air-conditioning outlet",
    SocketStrongFiveHoleSocket: "socket strong - five-hole socket",
    SocketStrongFiveHoleSocketWithSwitch: "socket strong - five-hole socket (with switch )",
    SocketStrongMultifunctionSocket: "socket strong - multi-function socket",
    SocketStrongThreeHoleSocket: "socket strong - three-hole socket",
    SocketStrongThreeHoleSocketWithSwitch: "socket strong-three-hole-socket (with switch )",
    SocketStrongWaterproofSocket: "socket strong - waterproof socket",
    SocketGroundSocket: [/^socket strong ground/,
        /^socket weak ground/],
    SocketStrongStaggeredFiveHoleSocket: "socket strong-staggered-five-hole socket",
    SocketStrongFourHoleSocket: "socket strong-four-hole socket",
    SocketStrongFiveHoleSocketWithUSB: "socket strong-five-hole socket with USB",
    SocketStrongSevenHoleSocket: "socket strong-seven-hole socket",
    SocketStrong16AThreeHoleSocket: "socket strong-16A- three-hole-socket",
    SocketStrong16AFiveHoleSocket: "socket strong-16A- five-hole-socket",
    SocketStrong16AThreeHoleSocketWithSwitch: "socket strong-16A-three-hole-socket (with switch )",
    SocketStrongWaterproofBox: "socket strong-waterproof-box",
    SocketStrongGroundSocket: /^socket strong ground/,
    SocketStrongGround16AThreeHoleSocket: "socket strong ground-16A-three-hole-socket",
    SocketStrongGroundFiveHoleSocket: "socket strong ground-five-hole-socket",
    SocketStrongGroundSixHoleSocket: "socket strong ground-six-hole-socket",
    SocketStrongGroundSevenHoleSocket: "socket strong ground-seven-hole-socket",
    SocketStrongGroundEightHoleSocket: "socket strong ground-eight-hole-socket",
    SocketStrongGroundTenHoleSocket: "socket strong ground-five-hole-socket",
    WeakSocket: /^socket weak/,
    SocketWeakTelephoneJack: "socket weak - telephone jack",
    SocketWeakTelephoneJackNetwork: "socket weak - telephone jack+network",
    SocketWeakTVCable: "socket weak - tv cable",
    SocketWeakTVCableNetwork: "socket weak - tv cable+network",
    SocketWeakNetwork: "socket weak-network",
    SocketWeakTwoNetwork: "socket weak-two-network",
    SocketWeakAudio: "socket weak-audio",
    SocketWeakTwoAudio: "socket weak-two-audio",
    SocketWeakTVCableTelephoneJack: "socket weak-tv cable+telephone jack",
    SocketWeakGroundSocket: /^socket weak ground/,
    SocketWeakGroundNetwork: "socket weak ground-network",
    SocketWeakGroundTwoNetwork: "socket weak ground-two-network",
    SocketWeakGroundTVCableNetwork: "socket weak ground-tv cable+network",
    SocketWeakGroundTelephoneJackNetwork: "socket weak ground-telephone jack+network",
    SocketWeakGroundTVCableTelephoneJack: "socket weak ground-tv cable+telephone jack",
    Sofa: "sofa",
    StackableStorageUnit: "stackable storage unit",
    StorageUnit: "storage unit",
    StylerTemplate: "styler template",
    Switch: /^switch/,
    SwitchQuadrupleSwitch: "switch - quadruple switch",
    SwitchSingleSwitch: ["switch - single switch",
        "switch-singleswitch"],
    SwitchTandemSwitch: "switch - tandem switch",
    SwitchTripleSwitch: "switch - triple switch",
    SwitchWaterproofSwitch: "switch - waterproof switch",
    SwitchYubaSwitch: "switch - yuba switch",
    DPSTswitch: "switch-DPSTswitch",
    TPSTswitch: "switch-TPSTswitch",
    DPDTswitch: "switch-DPDTswitch",
    TPDTswitch: "switch-TPDTswitch",
    DPTTswitch: "switch-DPTTswitch",
    DPQTswitch: "switch-DPQTswitch",
    Table: "table",
    Taps: "taps",
    Toilet: "toilet",
    ToyCeilingAttached: "toy - ceiling-attached",
    ToyOnTopOfOthers: "toy - on top of others",
    ToyWallAttached: "toy - wall-attached",
    TelevisionWallAttached: "TV - wall-attached",
    TelevisionOnTopOfOthers: "TV - on top of others",
    TrackMountedSpotlightCeilingAttached: "track-mounted spotlight- ceiling-attached",
    ToiletHole: "toilet hole",
    NewToiletHole: "new toilet hole",
    ToiletWallRow: "Toilet wall row",
    PlatformDrainage: "Platform drainage",
    BasinWallRow: "Basin wall row",
    NightTable: "night table",
    CoffeTable: "coffee table - rectangular",
    Vanity: "vanity",
    VentilationWallAttached: "ventilation - wall-attached",
    VentilationCeilingAttached: "ventilation - ceiling-attached",
    Wainscot: "wainscot",
    WaistlineTiles: "top rail",
    WallAttachedCabinet: "wall-attached cabinet",
    WallAttachedMediaUnit: "wall-attached media unit",
    WallAttachedMirror: "wall-attached mirror",
    WallAttachedRecreation: "wall-attached recreation",
    WallAttachedShowerHead: "wall-attached shower head",
    WallAttachedShowerRoom: "wall-attached shower room",
    WallAttachedStorageUnit: "wall-attached storage unit",
    WallAttachedToilet: "wall-attached toilet",
    WallCabinet: "wall cabinet",
    WallArcCabinet: "wall cabinet - arc corner",
    WallLamp: "wall lamp",
    WallOpening: "wall opening",
    WallFaceAssembly: "wall face assembly",
    AdjustableArchWallOpening: "adjustable-arch-wall-opening",
    WallNiche: "wall niche",
    AdjustableArchWallNiche: "adjustable-arch-wall-niche",
    SlabOpening: "slab opening",
    SlabNiche: "slab niche",
    WallWardrobe: "wall wardrobe",
    TopWardrobe: "top wardrobe",
    TopCornerWardrobe: "top corner wardrobe",
    TopArcCornerWardrobe: "top wardrobe - arc corner",
    TopOpenWardrobe: "top open wardrobe",
    UnitWardrobe: "unit wardrobe",
    AirConditionHoleOpening: "air conditioning opening",
    Wallpaper: "wallpaper",
    Wallwrap: "wallwrap",
    WallUpholstery: "wall upholstery",
    Washer: /[wW]asher/,
    Water: "water",
    WaterHeaterElectrical: "water heater - electrical",
    WaterHeaterGas: "water heater - gas",
    WaterMeter: "water meter",
    WaterProofPanel: "waterproof panel",
    WaterSupply: "water supply",
    WeakBox: "weak box",
    Window: "window",
    Wood: "wood",
    WoodGrainTiles: "wood grain tiles",
    WoodMattFinish: "wood - matt finish",
    WoodHighGloss: "wood - high gloss",
    WoodLowGloss: "wood - low gloss",
    WoodPainted: "wood - painted",
    PaintHighGloss: "paint - high gloss",
    PaintLowGloss: "paint - low gloss",
    PaintMattFinish: "paint - matt finish",
    MetalPaint: "metallic paint",
    FabricFinish: "fabric finish",
    BaseBoardAllum: "baseboard - alluminum",
    GoldFoil: "gold foil",
    SilverFoil: "silver foil",
    Leather: "leather",
    Blackboard: "blackboard",
    Boundary: "boundary",
    BoundaryBrick: "boundarybrick",
    PET: "PET",
    FireproofPlane: "fire-proof panel",
    ClothesRail: "clothes rail",
    LiftingClothesHanger: "lifting clothes hanger",
    WarDrobeBox: "box",
    WarDrobeMirror: "mirror",
    GlassDrawer: "glass drawer",
    HangingBuckets: "hanging buckets",
    ClockFloorBased: "clock - floor-based",
    CellsDrawer: "cells drawer",
    AdaptivePantsDrawer: "adaptive pants drawer",
    RightPantsDrawer: "right pants drawer",
    LeftPantsDrawer: "left pants drawer",
    ClothesRackOnTop: "clothes rack on top",
    ClothesRackOnBottom: "clothes rack on bottom",
    SideBucket: "side bucket",
    ShoeRack: "shoe rack",
    HangingClothes: "hanging clothes",
    RibbonLamp: "ribbon lamp",
    RightAngleRibbonLampTop: "top right angle ribbon lamp",
    RightAngleRibbonLampBottom: "bottom right angle ribbon lamp",
    SpotLight: "spot light",
    AccessoryDecoration: "accessory-decoration",
    JiaoHua: "jiaohua",
    SmartHome: "smart home",
    SmartHomeSecurity: "smart home security",
    SmartHomeSwitch: "smart home switch",
    SmartHomeController: "smart home controller",
    SmartHomeSocket: "smart home socket",
    SmartHomeWater: "smart home water",
    SmartHomeCurtainAcc: "smart home curtain acc",
    SmartHomeSensor: "smart home sensor",
    SmartHomeLighting: "smart home lighting",
    SmartHomeOverallConnection: "smart home overall connection",
    KitchenDecorationHorizontal: "kitchen decoration-horizontal",
    KitchenDecorationWallAttached: "kitchen decoration-wall attached",
    DoubleSwingDoor: "double swing door - symmetrical",
    AdoubleSwingDoor: "double swing door - asymmetrical",
    FoldingDoor: "folding door 1-4",
    NewMaterial: "new material",
    VFinishedWoodGrainHighGloss: "v finished wood grain high gloss",
    VFinishedWoodGrainMatte: "v finished wood grain matte",
    VFinishedWoodGrainSuperMatte: "v finished wood grain super matte",
    VFinishEmbossedHighGloss: "v finish embossed high gloss",
    VEmbossedMatteFinish: "v embossed matte finish",
    VFinishEmbossedSuperMatte: "v finish embossed super matte",
    VNoEmbossedHighGlossOnFacingPaper: "v no embossed high gloss on facing paper",
    VFinishingPaperNonembossedMatte: "v finishing paper non-embossed matte",
    VFinishingPaperNonembossedSuperMatte: "v finishing paper non-embossed super matte",
    VCoatedWoodGrainSynchronouslyToTheGrainHighGloss: "v coated wood grain synchronously to the grain high gloss",
    VLaminatedWoodGrainSynchronouslyMatte: "v laminated wood grain synchronously matte",
    VLaminatedWoodGrainSynchronizedToTheGrainSuperMatte: "v laminated wood grain synchronized to the grain super matte",
    VFilmEmbossedHighGloss: "v film embossed high gloss",
    VLaminateEmbossedMatte: "v laminate embossed matte",
    VFilmEmbossedSuperMatte: "v film embossed super matte",
    VLaminatedNonembossedHighGloss: "v laminated non-embossed high gloss",
    VNonembossedMatteCoating: "v non-embossed matte coating",
    VLaminatedNonembossedSuperMatte: "v laminated non-embossed super matte",
    VSolidWoodSealingPaint: "v solid wood sealing paint",
    VSolidWoodOpenPaint: "v solid wood open paint",
    VSolidColorSealPaint: "v solid color seal paint",
    VSolidColorOpenPaint: "v solid color open paint",
    VSolidWoodClosedPaintBlack: "v solid wood closed paint black",
    VSolidWoodOpenLacqueredBlack: "v solid wood open lacquered black",
    VSolidColorClosedPaintRubbedGold: "v solid color closed paint rubbed gold",
    VSolidColorOpenPaintRubbedGold: "v solid color open paint rubbed gold",
    VTexturePaint: "v texture paint",
    VSolidColorPaint: "v solid color paint",
    VLeatherBoard: "v leather board",
    VClothPatternBoard: "v cloth pattern board",
    VSlate: "v slate",
    VLog: "v log",
    VRattan: "v rattan",
    VBambooWeaving: "v bamboo weaving",
    VDensityBoard: "v density board",
    VOuSongBoard: "v ou Song Board",
    VHighGlossWoodGrain: "v high gloss wood grain",
    VMatteWoodGrain: "v matte wood grain",
    VParticleBoard: "v particle board",
    VFiberboard: "v fiberboard",
    VPaintedWood: "v painted wood",
    VQuartz: "v quartz",
    VMarble: "v marble",
    VGranite: "v granite",
    VDarkMarble: "v dark marble",
    VMirrorMarble: "v mirror marble",
    VTerrazzo: "v terrazzo",
    VConcrete: "v concrete",
    VJade: "v jade",
    VCultureStone: "v culture stone",
    VTranslucentStone: "v translucent stone",
    VHandgrainedFloorHighGloss: "v hand-grained floor high gloss",
    VHandgrainedFloorMatte: "v hand-grained floor matte",
    VParquetHighGloss: "v parquet high gloss",
    VParquetMatt: "v parquet matt",
    VHighGlossSolidWoodFloor: "v high gloss solid wood floor",
    VSolidWoodFlooringMatte: "v solid wood flooring matte",
    VLaminateFloorHighGloss: "v laminate floor high gloss",
    VLaminateFlooringMatte: "v laminate flooring matte",
    VCorkFloorHighGloss: "v cork floor high gloss",
    VCorkFloorMatte: "v cork floor matte",
    VBambooFloorHighGloss: "v bamboo floor high gloss",
    VBambooWoodFloorMatte: "v bamboo wood floor matte",
    VHighGlossFloor: "v high gloss floor",
    VMattFloor: "v matt floor",
    VSoftLightFloor: "v soft light floor",
    VPolishedTiles: "v polished tiles",
    VGlazedTiles: "v glazed tiles",
    VMatteBrick: "v matte brick",
    VAntiqueBrick: "v antique brick",
    VCementBrick: "v cement brick",
    VWoodGrainBrick: "v wood grain brick",
    VLeatherBrick: "v leather brick",
    VTiles: "v tiles",
    VMosaic: "v mosaic",
    VPatternBrick: "v pattern brick",
    VHalfthrownRough: "v half-thrown rough",
    VHalfthrownFine: "v half-thrown fine",
    VCandyGlazeCoarseParticles: "v candy glaze coarse particles",
    VGranulesInCandyGlaze: "v granules in candy glaze",
    VCandyGlazeFineParticles: "v candy glaze fine particles",
    VSemipolishedMatte: "v semi-polished matte",
    VThereIsABumpInTheMiddleOfTheSideOfTheBeggar: "v there is a bump in the middle of the side of the beggar",
    VThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar: "v there is no bump in the middle of the side of the beggar",
    VGold: "v gold",
    VSilver: "v silver",
    VBronze: "v bronze",
    VIron: "v iron",
    VBrass: "v brass",
    VRedCopper: "v red copper",
    VRoseGold: "v rose gold",
    VAluminumAlloy: "v aluminum alloy",
    VFrostedSilver: "v frosted silver",
    VStainlessSteel: "v stainless steel",
    VBrushedStainlessSteel: "v brushed stainless steel",
    VEmbossedStainlessSteel: "v embossed stainless steel",
    VWireMeshScreen: "v wire mesh screen",
    VMetalMirror: "v metal mirror",
    VAluminumWoodHighLightIntensityBump: "v aluminum wood high light intensity bump",
    VAluminumWoodHighGlossWeakBump: "v aluminum wood high gloss weak bump",
    VAluminumWoodMatte: "v aluminum wood matte",
    VAluminumAlloySprayHighGloss: "v aluminum alloy spray high gloss",
    VAluminumAlloySprayMatte: "v aluminum alloy spray matte",
    VOrdinaryCloth: "v ordinary cloth",
    VCottonLinen: "v cotton linen",
    VCotton: "v cotton",
    VSilk: "v silk",
    VCoarseFlax: "v coarse flax",
    VFineLinen: "v fine linen",
    VFlannel: "v flannel",
    VPatternFlannel: "v pattern flannel",
    VLace: "v lace",
    VTechnologyCloth: "v technology cloth",
    VPatternedCarpet: "v patterned carpet",
    VShorthairedCarpet: "v short-haired carpet",
    VLampshade: "v lampshade",
    VGauze: "v gauze",
    VLargeLitchiPatternLeather: "v large litchi pattern leather",
    VSmallLycheeLeather: "v small lychee leather",
    VCowhide: "v cowhide",
    VLeatherHighGloss: "v leather high gloss",
    VLeatherMatte: "v leather matte",
    VCrocodileSkin: "v crocodile skin",
    VSnakeSkin: "v snake skin",
    VLatexPaintHighGloss: "v latex paint high gloss",
    VLatexPaintMatte: "v latex paint matte",
    VImitationStonePaint: "v Imitation stone paint",
    VShellPowder: "v shell powder",
    VWallBaseCloth: "v wall base cloth",
    VDiatomMud: "v diatom mud",
    VGooseDown: "v goose down",
    VColorFilm: "v color film",
    VCeramicStone: "v ceramic stone",
    VEnnis: "v ennis",
    VCaccino: "v caccino",
    VSymphony: "v symphony",
    VRunCai: "v run cai",
    VVelvet: "v velvet",
    VOrdinaryArtPaint: "v ordinary art paint",
    VPlainPaperWallpaper: "v plain paper wallpaper",
    VNonwovenFabric: "v non-woven fabric",
    VMicaSlice: "v mica slice",
    VPvcWallCovering: "v pvc wall covering",
    VFlocking: "v flocking",
    VHighPrecision: "v high Precision",
    VEmbroideryWallCovering: "v embroidery wall covering",
    VBlackPaintedGlass: "v black painted glass",
    VWiredGlass: "v wired glass",
    VFrostedGlass: "v frosted glass",
    VChanghongGlass: "v changhong glass",
    VCorrugatedGlass: "v corrugated glass",
    VWhiteGlass: "v white glass",
    VClearGlass: "v clear glass",
    VBlueGlass: "v blue glass",
    VTeaGlass: "v tea glass",
    VFlowerGlass: "v flower glass",
    VGlassmetalFilm: "v glass-metal film",
    VGlassfrostedFilm: "v glass-frosted film",
    VTeaMirror: "v tea mirror",
    VMirror: "v mirror",
    VCrystal: "v crystal",
    VHighglossPlastic: "v high-gloss plastic",
    VMattePlastic: "v matte plastic",
    VRoughPlastic: "v rough plastic",
    VHighglossAcrylicTranslucent: "v high-gloss acrylic translucent",
    VHighglossAcrylicSolidColor: "v high-gloss acrylic solid color",
    VFrostedAcrylic: "v frosted acrylic",
    VResin: "v resin",
    VFloorRubber: "v floor rubber",
    VFoam: "v foam",
    VRubber: "v rubber",
    VGussetHighGloss: "v gusset high gloss",
    VGussetMatte: "v gusset matte",
    VGussetSoftLight: "v gusset soft light",
    VChenille: "v chenille",
    VCurtainFlannel: "v curtain flannel",
    VCurtainCotton: "v curtain cotton",
    VCurtainLinen: "v curtain linen",
    VPureColorYarn: "v pure color yarn",
    VChiffon: "v chiffon",
    VEmbroideryYarn: "v embroidery yarn",
    VTwocolorEmbroideryYarn: "v two-color embroidery yarn",
    VLuminousMaterialWithMap: "v luminous material with map",
    VLuminousMaterialSolidColor: "v luminous material solid color",
    VMuddyRoad: "v muddy road",
    VSand: "v sand",
    VSnowfield: "v snowfield",
    VAsphalt: "v asphalt",
    VTrack: "v track",
    VGrassland: "v grassland",
    VExteriorWallTiles: "v exterior wall tiles",
    VWatt: "v watt",
    VCementFloor: "v cement floor",
    VStoneRoad: "v stone road",
    VShimizu: "v shimizu",
    VPoolwater: "v poolwater",
    VLakewater: "v lakewater",
    VSeawater: "v seawater",
    VFlame: "v flame",
    VCandle: "v candle",
    VSmoke: "v smoke",
    VLocation: "v location",
    VCeramicHighlights: "v ceramic highlights",
    AdvMaterial: "adv material",
    FinishedWoodGrainHighGloss: "finished wood grain high gloss",
    FinishedWoodGrainMatte: "finished wood grain matte",
    FinishedWoodGrainSuperMatte: "finished wood grain super matte",
    FinishEmbossedHighGloss: "finish embossed high gloss",
    EmbossedMatteFinish: "embossed matte finish",
    FinishEmbossedSuperMatte: "finish embossed super matte",
    NoEmbossedHighGlossOnFacingPaper: "no embossed high gloss on facing paper",
    FinishingPaperNonembossedMatte: "finishing paper non-embossed matte",
    FinishingPaperNonembossedSuperMatte: "finishing paper non-embossed super matte",
    CoatedWoodGrainSynchronouslyToTheGrainHighGloss: "coated wood grain synchronously to the grain high gloss",
    LaminatedWoodGrainSynchronouslyMatte: "laminated wood grain synchronously matte",
    LaminatedWoodGrainSynchronizedToTheGrainSuperMatte: "laminated wood grain synchronized to the grain super matte",
    FilmEmbossedHighGloss: "film embossed high gloss",
    LaminateEmbossedMatte: "laminate embossed matte",
    FilmEmbossedSuperMatte: "film embossed super matte",
    LaminatedNonembossedHighGloss: "laminated non-embossed high gloss",
    NonembossedMatteCoating: "non-embossed matte coating",
    LaminatedNonembossedSuperMatte: "laminated non-embossed super matte",
    SolidWoodSealingPaint: "solid wood sealing paint",
    SolidWoodOpenPaint: "solid wood open paint",
    SolidColorSealPaint: "solid color seal paint",
    SolidColorOpenPaint: "solid color open paint",
    SolidWoodClosedPaintBlack: "solid wood closed paint black",
    SolidWoodOpenLacqueredBlack: "solid wood open lacquered black",
    SolidColorClosedPaintRubbedGold: "solid color closed paint rubbed gold",
    SolidColorOpenPaintRubbedGold: "solid color open paint rubbed gold",
    SolidColorPaint: "solid color paint",
    LeatherBoard: "leather board",
    ClothPatternBoard: "cloth pattern board",
    Slate: "slate",
    Log: "log",
    Rattan: "rattan",
    BambooWeaving: "bamboo weaving",
    DensityBoard: "density board",
    OuSongBoard: "ou Song Board",
    HighGlossWoodGrain: "high gloss wood grain",
    MatteWoodGrain: "matte wood grain",
    ParticleBoard: "particle board",
    Fiberboard: "fiberboard",
    PaintedWood: "painted wood",
    Quartz: "quartz",
    Marble: "marble",
    Granite: "granite",
    DarkMarble: "dark marble",
    MirrorMarble: "mirror marble",
    Terrazzo: "terrazzo",
    Concrete: "concrete",
    Jade: "jade",
    CultureStone: "culture stone",
    TranslucentStone: "translucent stone",
    HandgrainedFloorHighGloss: "hand-grained floor high gloss",
    HandgrainedFloorMatte: "hand-grained floor matte",
    ParquetHighGloss: "parquet high gloss",
    ParquetMatt: "parquet matt",
    HighGlossSolidWoodFloor: "high gloss solid wood floor",
    SolidWoodFlooringMatte: "solid wood flooring matte",
    LaminateFloorHighGloss: "laminate floor high gloss",
    LaminateFlooringMatte: "laminate flooring matte",
    CorkFloorHighGloss: "cork floor high gloss",
    CorkFloorMatte: "cork floor matte",
    BambooFloorHighGloss: "bamboo floor high gloss",
    BambooWoodFloorMatte: "bamboo wood floor matte",
    HighGlossFloor: "high gloss floor",
    MattFloor: "matt floor",
    SoftLightFloor: "soft light floor",
    PolishedTiles: "polished tiles",
    GlazedTiles: "glazed tiles",
    MatteBrick: "matte brick",
    AntiqueBrick: "antique brick",
    CementBrick: "cement brick",
    WoodGrainBrick: "wood grain brick",
    LeatherBrick: "leather brick",
    Tiles: "tiles",
    Mosaic: "mosaic",
    PatternBrick: "pattern brick",
    HalfthrownRough: "half-thrown rough",
    HalfthrownFine: "half-thrown fine",
    CandyGlazeCoarseParticles: "candy glaze coarse particles",
    GranulesInCandyGlaze: "granules in candy glaze",
    CandyGlazeFineParticles: "candy glaze fine particles",
    SemipolishedMatte: "semi-polished matte",
    ThereIsABumpInTheMiddleOfTheSideOfTheBeggar: "there is a bump in the middle of the side of the beggar",
    ThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar: "there is no bump in the middle of the side of the beggar",
    Gold: "gold",
    Silver: "silver",
    Bronze: "bronze",
    Iron: "iron",
    Brass: "brass",
    RedCopper: "red copper",
    RoseGold: "rose gold",
    AluminumAlloy: "aluminum alloy",
    FrostedSilver: "frosted silver",
    StainlessSteel: "stainless steel",
    BrushedStainlessSteel: "brushed stainless steel",
    EmbossedStainlessSteel: "embossed stainless steel",
    WireMeshScreen: "wire mesh screen",
    MetalMirror: "metal mirror",
    AluminumWoodHighLightIntensityBump: "aluminum wood high light intensity bump",
    AluminumWoodHighGlossWeakBump: "aluminum wood high gloss weak bump",
    AluminumWoodMatte: "aluminum wood matte",
    AluminumAlloySprayHighGloss: "aluminum alloy spray high gloss",
    AluminumAlloySprayMatte: "aluminum alloy spray matte",
    OrdinaryCloth: "ordinary cloth",
    CottonLinen: "cotton linen",
    Cotton: "cotton",
    Silk: "silk",
    CoarseFlax: "coarse flax",
    FineLinen: "fine linen",
    Flannel: "flannel",
    PatternFlannel: "pattern flannel",
    Lace: "lace",
    TechnologyCloth: "technology cloth",
    PatternedCarpet: "patterned carpet",
    ShorthairedCarpet: "short-haired carpet",
    Lampshade: "lampshade",
    Gauze: "gauze",
    LargeLitchiPatternLeather: "large litchi pattern leather",
    SmallLycheeLeather: "small lychee leather",
    Cowhide: "cowhide",
    LeatherHighGloss: "leather high gloss",
    LeatherMatte: "leather matte",
    CrocodileSkin: "crocodile skin",
    SnakeSkin: "snake skin",
    LatexPaintHighGloss: "latex paint high gloss",
    LatexPaintMatte: "latex paint matte",
    TexturePaint: "texture paint",
    ImitationStonePaint: "Imitation stone paint",
    ShellPowder: "shell powder",
    WallBaseCloth: "wall base cloth",
    DiatomMud: "diatom mud",
    GooseDown: "goose down",
    ColorFilm: "color film",
    CeramicStone: "ceramic stone",
    Ennis: "ennis",
    Caccino: "caccino",
    Symphony: "symphony",
    RunCai: "run cai",
    Velvet: "velvet",
    OrdinaryArtPaint: "ordinary art paint",
    PlainPaperWallpaper: "plain paper wallpaper",
    NonwovenFabric: "non-woven fabric",
    MicaSlice: "mica slice",
    PvcWallCovering: "pvc wall covering",
    Flocking: "flocking",
    HighPrecision: "high Precision",
    EmbroideryWallCovering: "embroidery wall covering",
    BlackPaintedGlass: "black painted glass",
    WiredGlass: "wired glass",
    FrostedGlass: "frosted glass",
    ChanghongGlass: "changhong glass",
    CorrugatedGlass: "corrugated glass",
    WhiteGlass: "white glass",
    ClearGlass: "clear glass",
    BlueGlass: "blue glass",
    TeaGlass: "tea glass",
    FlowerGlass: "flower glass",
    GlassmetalFilm: "glass-metal film",
    GlassfrostedFilm: "glass-frosted film",
    TeaMirror: "tea mirror",
    Mirror: "mirror",
    Crystal: "crystal",
    HighglossPlastic: "high-gloss plastic",
    MattePlastic: "matte plastic",
    RoughPlastic: "rough plastic",
    HighglossAcrylicTranslucent: "high-gloss acrylic translucent",
    HighglossAcrylicSolidColor: "high-gloss acrylic solid color",
    FrostedAcrylic: "frosted acrylic",
    Resin: "resin",
    FloorRubber: "floor rubber",
    Foam: "foam",
    Rubber: "rubber",
    GussetHighGloss: "gusset high gloss",
    GussetMatte: "gusset matte",
    GussetSoftLight: "gusset soft light",
    Chenille: "chenille",
    CurtainFlannel: "curtain flannel",
    CurtainCotton: "curtain cotton",
    CurtainLinen: "curtain linen",
    PureColorYarn: "pure color yarn",
    Chiffon: "chiffon",
    EmbroideryYarn: "embroidery yarn",
    TwocolorEmbroideryYarn: "two-color embroidery yarn",
    LuminousMaterialWithMap: "luminous material with map",
    LuminousMaterialSolidColor: "luminous material solid color",
    MuddyRoad: "muddy road",
    Sand: "sand",
    Snowfield: "snowfield",
    Asphalt: "asphalt",
    Track: "track",
    Grassland: "grassland",
    ExteriorWallTiles: "exterior wall tiles",
    Watt: "watt",
    CementFloor: "cement floor",
    StoneRoad: "stone road",
    Shimizu: "shimizu",
    Poolwater: "poolwater",
    Lakewater: "lakewater",
    Seawater: "seawater",
    Flame: "flame",
    Candle: "candle",
    Smoke: "smoke",
    Location: "location",
    CeramicHighlights: "ceramic highlights",
    CeramicMatte: "ceramic matte",
    ModelDefaultMaterial: "model/default material",
    MeshContent: "mesh",
    ParametricBathroomCabinet: "param bathroom cabinet",
    ParametricFloorCabinet: "param floor cabinet",
    ParametricWallCabinet: "param wall cabinet",
    ParametricShelf: "param shelf",
    ParametricMirrorCabinet: "param mirror cabinet",
    ParametricBathroomMirror: "param bathroom mirror",
    ParametricWholeBathroomCabinet: "param whole bathroom cabinet",
    ParametricBathroomPart: "param bathroom part",
    ParametricMesa: "param mesa",
    ParametricBasin: "param basin",
    ParametricCabinetDoor: "param cabinet door",
    ParametricFaucet: "param faucet",
    ParametricCurtain: "param curtain",
    ParametricProductCurtain: "param product curtain",
    ParametricCurtainBox: "param curtain box",
    ParametricCurtainPart: "param curtain part",
    ParametricCurtainBody: "param curtain body",
    ParametricCurtainScreening: "param curtain screening",
    ParametricCurtainMantle: "param curtain mantle",
    ParametricCurtainValance: "param curtain valance",
    ParametricRomeBar: "param rome bar",
    SemiModel: "semi model",
    ParametricSemi: "param semi",
    Parametric3dSemi: "3d semi"
},
d = {

    ext_not2DMaterialTexture: [h.Paint,
        h.AntiqueTiles,
        h.Tiles,
        h.MattTiles,
        h.WoodGrainTiles,
        h.PlankHardwood,
        h.PlankReinforced,
        h.PlankSoftwood,
        h.MarbleTiles,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone,
        h.Wallwrap,
        h.CustomizedMaterial,
        h.KitchenCeiling2d],
    ext_knob: [h.CabinetHandleType0,
        h.CabinetHandleType1],
    ext_wallpaper: [h.Wallpaper,
        h.Wallwrap],
    ext_frabic: [h.FrabicMatt,
        h.FrabicLinen,
        h.FrabicSheen,
        h.CurtainScreenCloth,
        h.ClothMattFinish,
        h.CurtainCloth,
        h.FrabicFlannel,
        h.FrabicSmooth,
        h.OrdinaryCloth,
        h.CottonLinen,
        h.Cotton,
        h.Silk,
        h.CoarseFlax,
        h.FineLinen,
        h.Flannel,
        h.PatternFlannel,
        h.Lace,
        h.TechnologyCloth,
        h.PatternedCarpet,
        h.ShorthairedCarpet,
        h.Lampshade,
        h.Gauze,
        h.VOrdinaryCloth,
        h.VCottonLinen,
        h.VCotton,
        h.VSilk,
        h.VCoarseFlax,
        h.VFineLinen,
        h.VFlannel,
        h.VPatternFlannel,
        h.VLace,
        h.VTechnologyCloth,
        h.VPatternedCarpet,
        h.VShorthairedCarpet,
        h.VLampshade,
        h.VGauze],
    ext_woodPanel: [h.FinishedWoodGrainHighGloss,
        h.FinishedWoodGrainMatte,
        h.FinishedWoodGrainSuperMatte,
        h.FinishEmbossedHighGloss,
        h.EmbossedMatteFinish,
        h.FinishEmbossedSuperMatte,
        h.NoEmbossedHighGlossOnFacingPaper,
        h.FinishingPaperNonembossedMatte,
        h.FinishingPaperNonembossedSuperMatte,
        h.CoatedWoodGrainSynchronouslyToTheGrainHighGloss,
        h.LaminatedWoodGrainSynchronouslyMatte,
        h.LaminatedWoodGrainSynchronizedToTheGrainSuperMatte,
        h.FilmEmbossedHighGloss,
        h.LaminateEmbossedMatte,
        h.FilmEmbossedSuperMatte,
        h.LaminatedNonembossedHighGloss,
        h.NonembossedMatteCoating,
        h.LaminatedNonembossedSuperMatte,
        h.SolidWoodSealingPaint,
        h.SolidWoodOpenPaint,
        h.SolidColorSealPaint,
        h.SolidColorOpenPaint,
        h.SolidWoodClosedPaintBlack,
        h.SolidWoodOpenLacqueredBlack,
        h.SolidColorClosedPaintRubbedGold,
        h.SolidColorOpenPaintRubbedGold,
        h.TexturePaint,
        h.SolidColorPaint,
        h.LeatherBoard,
        h.ClothPatternBoard,
        h.Slate,
        h.VFinishedWoodGrainHighGloss,
        h.VFinishedWoodGrainMatte,
        h.VFinishedWoodGrainSuperMatte,
        h.VFinishEmbossedHighGloss,
        h.VEmbossedMatteFinish,
        h.VFinishEmbossedSuperMatte,
        h.VNoEmbossedHighGlossOnFacingPaper,
        h.VFinishingPaperNonembossedMatte,
        h.VFinishingPaperNonembossedSuperMatte,
        h.VCoatedWoodGrainSynchronouslyToTheGrainHighGloss,
        h.VLaminatedWoodGrainSynchronouslyMatte,
        h.VLaminatedWoodGrainSynchronizedToTheGrainSuperMatte,
        h.VFilmEmbossedHighGloss,
        h.VLaminateEmbossedMatte,
        h.VFilmEmbossedSuperMatte,
        h.VLaminatedNonembossedHighGloss,
        h.VNonembossedMatteCoating,
        h.VLaminatedNonembossedSuperMatte,
        h.VSolidWoodSealingPaint,
        h.VSolidWoodOpenPaint,
        h.VSolidColorSealPaint,
        h.VSolidColorOpenPaint,
        h.VSolidWoodClosedPaintBlack,
        h.VSolidWoodOpenLacqueredBlack,
        h.VSolidColorClosedPaintRubbedGold,
        h.VSolidColorOpenPaintRubbedGold,
        h.VTexturePaint,
        h.VSolidColorPaint,
        h.VLeatherBoard,
        h.VClothPatternBoard,
        h.VSlate],
    ext_wood: [h.WoodHighGloss,
        h.WoodLowGloss,
        h.PaintMattFinish,
        h.WoodMattFinish,
        h.Log,
        h.Rattan,
        h.BambooWeaving,
        h.DensityBoard,
        h.OuSongBoard,
        h.HighGlossWoodGrain,
        h.MatteWoodGrain,
        h.ParticleBoard,
        h.Fiberboard,
        h.PaintedWood,
        h.VLog,
        h.VRattan,
        h.VBambooWeaving,
        h.VDensityBoard,
        h.VOuSongBoard,
        h.VHighGlossWoodGrain,
        h.VMatteWoodGrain,
        h.VParticleBoard,
        h.VFiberboard,
        h.VPaintedWood],
    ext_metal: [h.MetalSteel,
        h.MetalSteelMatt,
        h.MetalAlluminum,
        h.MetalCopper,
        h.MetalGold,
        h.MetalBlack,
        h.MetalSilver,
        h.Gold,
        h.Silver,
        h.Bronze,
        h.Iron,
        h.Brass,
        h.RedCopper,
        h.RoseGold,
        h.AluminumAlloy,
        h.FrostedSilver,
        h.StainlessSteel,
        h.BrushedStainlessSteel,
        h.EmbossedStainlessSteel,
        h.WireMeshScreen,
        h.MetalMirror,
        h.AluminumWoodHighLightIntensityBump,
        h.AluminumWoodHighGlossWeakBump,
        h.AluminumWoodMatte,
        h.AluminumAlloySprayHighGloss,
        h.AluminumAlloySprayMatte,
        h.VGold,
        h.VIron,
        h.VSilver,
        h.VFrostedSilver,
        h.VBrass,
        h.VBrushedStainlessSteel,
        h.VBronze,
        h.vEmbossedStainlessSteel,
        h.VRoseGold,
        h.VGold,
        h.VSilver,
        h.VBronze,
        h.VIron,
        h.VBrass,
        h.VRedCopper,
        h.VRoseGold,
        h.VAluminumAlloy,
        h.VFrostedSilver,
        h.VStainlessSteel,
        h.VBrushedStainlessSteel,
        h.VEmbossedStainlessSteel,
        h.VWireMeshScreen,
        h.VMetalMirror,
        h.VAluminumWoodHighLightIntensityBump,
        h.VAluminumWoodHighGlossWeakBump,
        h.VAluminumWoodMatte,
        h.VAluminumAlloySprayHighGloss,
        h.VAluminumAlloySprayMatte],
    ext_mirror: [h.GoldenMirror,
        h.MirrorMaterial,
        h.BlackMirror],
    ext_glass: [h.Glass,
        h.GlassFrosted,
        h.VCrystal,
        h.VClearGlass,
        h.VBlueGlass,
        h.VWhiteGlass,
        h.VFlowerGlass,
        h.VGlassMetalFilm,
        h.VCorrugatedGlass,
        h.BlackPaintedGlass,
        h.WiredGlass,
        h.FrostedGlass,
        h.ChanghongGlass,
        h.CorrugatedGlass,
        h.WhiteGlass,
        h.ClearGlass,
        h.BlueGlass,
        h.TeaGlass,
        h.FlowerGlass,
        h.GlassmetalFilm,
        h.GlassfrostedFilm,
        h.TeaMirror,
        h.Mirror,
        h.Crystal,
        h.VBlackPaintedGlass,
        h.VWiredGlass,
        h.VFrostedGlass,
        h.VChanghongGlass,
        h.VCorrugatedGlass,
        h.VWhiteGlass,
        h.VClearGlass,
        h.VBlueGlass,
        h.VTeaGlass,
        h.VFlowerGlass,
        h.VGlassmetalFilm,
        h.VGlassfrostedFilm,
        h.VTeaMirror,
        h.VMirror,
        h.VCrystal],
    ext_plastic: [h.PlasticMatt,
        h.PlasticLowGloss,
        h.PlasticHighGloss,
        h.PlasticSubsurface,
        h.HighglossPlastic,
        h.MattePlastic,
        h.RoughPlastic,
        h.HighglossAcrylicTranslucent,
        h.HighglossAcrylicSolidColor,
        h.FrostedAcrylic,
        h.Resin,
        h.FloorRubber,
        h.Foam,
        h.Rubber,
        h.VHighglossPlastic,
        h.VMattePlastic,
        h.VRoughPlastic,
        h.VHighglossAcrylicTranslucent,
        h.VHighglossAcrylicSolidColor,
        h.VFrostedAcrylic,
        h.VResin,
        h.VFloorRubber,
        h.VFoam,
        h.VRubber],
    ext_leather: [h.Leather,
        h.Leatherette,
        h.LeatherSuede,
        h.LargeLitchiPatternLeather,
        h.SmallLycheeLeather,
        h.Cowhide,
        h.LeatherHighGloss,
        h.LeatherMatte,
        h.CrocodileSkin,
        h.SnakeSkin,
        h.VLargeLitchiPatternLeather,
        h.VSmallLycheeLeather,
        h.VCowhide,
        h.VLeatherHighGloss,
        h.VLeatherMatte,
        h.VCrocodileSkin,
        h.VSnakeSkin],
    ext_stone: [h.MarbleTiles,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone,
        h.Quartz,
        h.Marble,
        h.Granite,
        h.DarkMarble,
        h.MirrorMarble,
        h.Terrazzo,
        h.Concrete,
        h.Jade,
        h.CultureStone,
        h.TranslucentStone,
        h.VQuartz,
        h.VMarble,
        h.VGranite,
        h.VDarkMarble,
        h.VMirrorMarble,
        h.VTerrazzo,
        h.VConcrete,
        h.VJade,
        h.VCultureStone,
        h.VTranslucentStone],
    ext_paint: [h.Paint,
        h.ArtisticPaint,
        h.Diatommud,
        h.Concrete,
        h.LatexPaintHighGloss,
        h.LatexPaintMatte,
        h.TexturePaint,
        h.ImitationStonePaint,
        h.ShellPowder,
        h.WallBaseCloth,
        h.DiatomMud,
        h.GooseDown,
        h.ColorFilm,
        h.CeramicStone,
        h.Ennis,
        h.Caccino,
        h.Symphony,
        h.RunCai,
        h.Velvet,
        h.OrdinaryArtPaint,
        h.VLatexPaintHighGloss,
        h.VLatexPaintMatte,
        h.VTexturePaint,
        h.VImitationStonePaint,
        h.VShellPowder,
        h.VWallBaseCloth,
        h.VDiatomMud,
        h.VGooseDown,
        h.VColorFilm,
        h.VCeramicStone,
        h.VEnnis,
        h.VCaccino,
        h.VSymphony,
        h.VRunCai,
        h.VVelvet,
        h.VOrdinaryArtPaint],
    ext_curtain: [h.GussetHighGloss,
        h.GussetMatte,
        h.GussetSoftLight,
        h.Chenille,
        h.CurtainFlannel,
        h.CurtainCotton,
        h.CurtainLinen,
        h.PureColorYarn,
        h.Chiffon,
        h.EmbroideryYarn,
        h.TwocolorEmbroideryYarn],
    ext_wallFabric: [h.GoldFoil,
        h.WallFabric,
        h.PlainPaperWallpaper,
        h.NonwovenFabric,
        h.MicaSlice,
        h.PvcWallCovering,
        h.Flocking,
        h.HighPrecision,
        h.EmbroideryWallCovering,
        h.VPlainPaperWallpaper,
        h.VNonwovenFabric,
        h.VMicaSlice,
        h.VPvcWallCovering,
        h.VFlocking,
        h.VHighPrecision,
        h.VEmbroideryWallCovering,
        h.VChenille,
        h.VCurtainFlannel,
        h.VCurtainCotton,
        h.VCurtainLinen,
        h.VPureColorYarn,
        h.VChiffon,
        h.VEmbroideryYarn,
        h.VTwocolorEmbroideryYarn],
    ext_wallwrap: [h.Wallwrap],
    ext_floor: [h.HandgrainedFloorHighGloss,
        h.HandgrainedFloorMatte,
        h.ParquetHighGloss,
        h.ParquetMatt,
        h.HighGlossSolidWoodFloor,
        h.SolidWoodFlooringMatte,
        h.LaminateFloorHighGloss,
        h.LaminateFlooringMatte,
        h.CorkFloorHighGloss,
        h.CorkFloorMatte,
        h.BambooFloorHighGloss,
        h.BambooWoodFloorMatte,
        h.HighGlossFloor,
        h.MattFloor,
        h.SoftLightFloor,
        h.VHandgrainedFloorHighGloss,
        h.VHandgrainedFloorMatte,
        h.VParquetHighGloss,
        h.VParquetMatt,
        h.VHighGlossSolidWoodFloor,
        h.VSolidWoodFlooringMatte,
        h.VLaminateFloorHighGloss,
        h.VLaminateFlooringMatte,
        h.VCorkFloorHighGloss,
        h.VCorkFloorMatte,
        h.VBambooFloorHighGloss,
        h.VBambooWoodFloorMatte,
        h.VHighGlossFloor,
        h.VMattFloor,
        h.VSoftLightFloor],
    ext_tile: [h.PolishedTiles,
        h.GlazedTiles,
        h.MatteBrick,
        h.AntiqueBrick,
        h.CementBrick,
        h.WoodGrainBrick,
        h.LeatherBrick,
        h.Tiles,
        h.Mosaic,
        h.PatternBrick,
        h.HalfthrownRough,
        h.HalfthrownFine,
        h.CandyGlazeCoarseParticles,
        h.GranulesInCandyGlaze,
        h.CandyGlazeFineParticles,
        h.SemipolishedMatte,
        h.ThereIsABumpInTheMiddleOfTheSideOfTheBeggar,
        h.ThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar,
        h.VPolishedTiles,
        h.VGlazedTiles,
        h.VMatteBrick,
        h.VAntiqueBrick,
        h.VCementBrick,
        h.VWoodGrainBrick,
        h.VLeatherBrick,
        h.VTiles,
        h.VMosaic,
        h.VPatternBrick,
        h.VHalfthrownRough,
        h.VHalfthrownFine,
        h.VCandyGlazeCoarseParticles,
        h.VGranulesInCandyGlaze,
        h.VCandyGlazeFineParticles,
        h.VSemipolishedMatte,
        h.VThereIsABumpInTheMiddleOfTheSideOfTheBeggar,
        h.VThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar],
    ext_gusset: [h.VGussetHighGloss,
        h.VGussetMatte,
        h.VGussetSoftLight],
    ext_qualityother: [h.MuddyRoad,
        h.Sand,
        h.Snowfield,
        h.Asphalt,
        h.Track,
        h.Grassland,
        h.ExteriorWallTiles,
        h.Watt,
        h.CementFloor,
        h.StoneRoad,
        h.Shimizu,
        h.Poolwater,
        h.Lakewater,
        h.Seawater,
        h.Flame,
        h.Candle,
        h.Smoke,
        h.Location,
        h.CeramicHighlights,
        h.CeramicMatte,
        h.VMuddyRoad,
        h.VSand,
        h.VSnowfield,
        h.VAsphalt,
        h.VTrack,
        h.VGrassland,
        h.VExteriorWallTiles,
        h.VWatt,
        h.VCementFloor,
        h.VStoneRoad,
        h.VShimizu,
        h.VPoolwater,
        h.VLakewater,
        h.VSeawater,
        h.VFlame,
        h.VCandle,
        h.VSmoke,
        h.VLocation,
        h.VCeramicHighlights],
    ext_tubeLamp: [h.Downlight,
        h.SingleSpotlightCeilingAttached],
    ext_support_rotation_1080: [h.Art,
        h.ArtStone,
        h.ArtificalStone,
        h.ArtisticPaint,
        h.ArtWallAttached,
        h.Pillow,
        h.ClockWallAttached,
        h.AccessoryCeilingAttached,
        h.AccessoryFloorBased,
        h.AccessoryOnTopOfOthers,
        h.AccessoryWallAttached,
        h.BathroomAccessoryCeilingAttached,
        h.BathroomAccessoryFloorBased,
        h.BathroomAccessoryOnTopOthers,
        h.GeneralOnTopOfOthers,
        h.GeneralRug,
        h.Rug,
        h.WallAttachedMirror,
        h.CabinetHandleType0,
        h.CabinetHandleType1,
        h.JiaoHua,
        h.AirConditionerVent,
        h.CustomizedPersonalizedModel,
        h.CustomizedFixedFurniture,
        h.CustomizedFurniture],
    ext_defaultSnapPlane: [h.Bed,
        h.GeneralOnTopOfOthers,
        h.Sofa,
        h.Table,
        h.StorageUnit,
        h.MediaUnit,
        h.Cabinet,
        h.Shelf],
    ext_material: [h.Material,
        h.AntiqueTiles,
        h.BaseboardMarble,
        h.BaseboardAntiqueTiles,
        h.BaseboardTiles,
        h.BaseboardWood,
        h.CurtainCloth,
        h.CurtainScreenCloth,
        h.CurtainRail,
        h.DecorativeTiles,
        h.DoorThresholdMarble,
        h.FlooringHardwood,
        h.FlooringSoftwood,
        h.Paint,
        h.Wood,
        h.KitchenCeiling2d,
        h.SeamFiller],
    ext_MaterialWithSeam: [h.WoodGrainTiles,
        h.MattTiles,
        h.DoorThresholdMarble,
        h.MarbleTiles,
        h.AntiqueTiles,
        h.Tiles,
        h.GlazedTiles,
        h.PorcelainTiles,
        h.WaistlineTiles,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone,
        h.PlankHardwood,
        h.PlankReinforced,
        h.PlankSoftwood],
    ext_Accessory: [h.PlantsOnTopOfOthers,
        h.GeneralOnTopOfOthers,
        h.ArtWallAttached,
        h.AccessoryDecoration,
        h.AccessoryWallAttached,
        h.ClockWallAttached,
        h.ClockFloorBased,
        h.ClockOnTopOfOthers,
        h.Fireplace,
        h.AccessoryOnTopOfOthers,
        h.Mirror,
        h.AccessoryFloorBased,
        h.AccessoryCeilingAttached,
        h.Recreation,
        h.KitchenDecorationHorizontal,
        h.KitchenDecorationWallAttached,
        h.Pillow],
    ext_AccessoryFixZ: [h.PlantsOnTopOfOthers,
        h.AccessoryDecoration,
        h.ClockOnTopOfOthers,
        h.AccessoryOnTopOfOthers,
        h.KitchenDecorationHorizontal,
        h.KitchenDecorationWallAttached],
    ext_ingoreSnapToWall: [h.Plants,
        h.AccessoryDecoration,
        h.ClockOnTopOfOthers,
        h.KitchenDecorationHorizontal],
    ext_TilesWithSeam: [h.WoodGrainTiles,
        h.MattTiles,
        h.AntiqueTiles,
        h.Tiles,
        h.GlazedTiles,
        h.PorcelainTiles,
        h.WaistlineTiles],
    ext_TilesWithClip: [h.WoodGrainTiles,
        h.MattTiles,
        h.AntiqueTiles,
        h.Tiles,
        h.MarbleTiles,
        h.DoorThresholdMarble,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone],
    ext_stoneMaterial: [h.MarbleTiles,
        h.DoorThresholdMarble,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone],
    ext_wallOpening: [h.Door,
        h.Window,
        h.POrdinaryWindow,
        h.WallOpening,
        h.ArchWallOpening,
        h.AdjustableArchWallOpening,
        h.WallNiche,
        h.RoundWallNiche,
        h.AdjustableArchWallNiche,
        h.AirConditionHoleOpening],
    ext_slabOpening: [h.SlabOpening,
        h.SlabNiche],
    ext_window: [h.Window,
        h.POrdinaryWindow,
        h.BayWindow,
        h.CornerWindow,
        h.CornerFlatWindow,
        h.FloorBasedWindow],
    ext_customized: [h.CustomizedPMInstanceModel,
        h.CustomizedContent,
        h.CustomizedCeiling,
        h.SmartCustomizedCeiling,
        h.CustomizedFeaturewall,
        h.CustomizedPersonalizedModel,
        h.CustomizedFloor,
        h.CustomizedFixedFurniture,
        h.CustomizedPlatform,
        h.CustomizedFurniture,
        h.CustomizedMaterial,
        h.CustomizedTiles,
        h.CustomizedWainscot,
        h.ExtrusionCustomizedBackgroundWall,
        h.ExtrusionCustomizedCeilingModel,
        h.ExtrusionCustomizedPlatform],
    ext_ncustomized: [h.ExtrusionCustomizedPMBackgroundWall,
        h.ExtrusionCustomizedPMCeilingModel,
        h.ExtrusionCustomizedPMPlatform],
    ext_Ceiling: [h.CustomizedCeiling,
        h.CustomizedPMCeiling,
        h.CustomizedPMInstanceCeiling,
        h.GypsumCeiling,
        h.SmartCustomizedCeiling,
        h.SmartCustomizedPMCeiling,
        h.CeilingMolding,
        h.ExtrusionCustomizedCeilingModel,
        h.ExtrusionCustomizedPMCeilingModel],
    ext_ElectricalCeilingAppliances: [h.ApplianceCeilingAttached,
        h.BathroomHeaterWithLight,
        h.CeilingLight,
        h.AirConditionerVent],
    ext_ElectricalAppliances: [h.ApplianceCeilingAttached,
        h.BathroomHeaterWithLight,
        h.AirConditionerVent,
        h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.EmbeddedAppliances,
        h.EmbeddedOven,
        h.EmbeddedSteamingoven,
        h.EmbeddedDishwasher,
        h.EmbeddedSterilizationCabinet,
        h.EmbeddedMicrowaveOven,
        h.EmbeddedWasher,
        h.EmbeddedDryer,
        h.ApplianceWallAttached,
        h.ApplianceFloorBased,
        h.ApplianceOnTopOfOthers],
    ext_FurnitureLight: [h.SmartHomeController,
        h.LightMolding,
        h.CabinetLighting,
        h.Lighting,
        h.CeilingLight,
        h.Downlight,
        h.PendantLight,
        h.SingleSpotlightCeilingAttached,
        h.Skylight,
        h.TrackMountedSpotlightCeilingAttached,
        h.Chandelier,
        h.AccessoryCeilingAttached,
        h.JiaoHua,
        h.GeneralAttachToCeiling,
        h.CeilingDecoration],
    ext_CeilingAttachedLighting: [h.BathroomHeaterWithLight,
        h.CeilingLight,
        h.Downlight,
        h.PendantLight,
        h.SingleSpotlightCeilingAttached,
        h.Skylight,
        h.TrackMountedSpotlightCeilingAttached,
        h.Chandelier,
        h.AccessoryCeilingAttached,
        h.JiaoHua,
        h.GeneralAttachToCeiling,
        h.CeilingDecoration],
    ext_CeilingPanelAttached: [h.BathroomHeater,
        h.BathroomHeaterWithLight,
        h.CeilingLight,
        h.SingleSpotlightCeilingAttached,
        h.Downlight,
        h.AirConditionerVent,
        h.ApplianceCeilingAttached],
    ext_kitchenVentilation: [h.VentilationWallAttached,
        h.VentilationCeilingAttached],
    ext_CabinetBody: [h.BaseCabinet,
        h.BaseArcCabinet,
        h.CornerBaseCabinet,
        h.CornerWallCabinet,
        h.HighCabinet,
        h.WallCabinet,
        h.WallArcCabinet,
        h.OpenCabinet,
        h.BaseWardrobe,
        h.TopWardrobe,
        h.TopCornerWardrobe,
        h.TopArcCornerWardrobe,
        h.TopOpenWardrobe,
        h.BaseCornerWardrobe,
        h.BaseArcCornerWardrobe,
        h.WardrobeFrame,
        h.UnitWardrobe],
    ext_FloorBasedCabinet: [h.BaseCabinet,
        h.BaseArcCabinet,
        h.CornerBaseCabinet,
        h.BaseWardrobe,
        h.BaseCornerWardrobe,
        h.BaseArcCornerWardrobe,
        h.WardrobeFrame],
    ext_WallBasedCabinet: [h.CornerWallCabinet,
        h.WallCabinet,
        h.WallArcCabinet],
    ext_CabinetWithCountertop: [h.BaseCabinet,
        h.CornerBaseCabinet],
    ext_CabinetWithToeKick: [h.BaseCabinet,
        h.BaseArcCabinet,
        h.CornerBaseCabinet,
        h.HighCabinet],
    ext_CabinetWithTopLine: [h.HighCabinet,
        h.WallCabinet,
        h.WallArcCabinet,
        h.CornerWallCabinet,
        h.TopWardrobe,
        h.TopCornerWardrobe,
        h.TopArcCornerWardrobe,
        h.TopOpenWardrobe],
    ext_FloorBasedWardrobe: [h.BaseWardrobe,
        h.BaseCornerWardrobe,
        h.BaseArcCornerWardrobe,
        h.WardrobeFrame],
    ext_TopWardrobe: [h.TopWardrobe,
        h.TopCornerWardrobe,
        h.TopArcCornerWardrobe,
        h.TopOpenWardrobe],
    ext_CustomizedFurniture: [h.CustomizedCabinet,
        h.CustomizedWardrobe,
        h.CabinetLightBoard,
        h.CabinetZipBoardI,
        h.CabinetZipBoardL,
        h.BarCounter],
    ext_CustomizedCabinetModel: [h.CustomizedCabinet,
        h.CustomizedWardrobe,
        h.CabinetLightBoard,
        h.CabinetZipBoardI,
        h.CabinetZipBoardL,
        h.BarCounter,
        h.ParamDrawer,
        h.ParamSwingDoor,
        h.ParamSwingDoorLeaf,
        h.ParamSlidingDoor,
        h.ParamSlidingDoorLeaf],
    ext_TilesWithMixedPanel: [h.WoodGrainTiles,
        h.MattTiles,
        h.AntiqueTiles,
        h.Tiles,
        h.MarbleTiles,
        h.DoorThresholdMarble,
        h.ArtStone,
        h.Quartz,
        h.ArtificalStone,
        h.GlassMosaic,
        h.Mosaic,
        h.CeramicMosic],
    ext_all_seamfiller: [h.SeamFiller,
        h.Sealant],
    ext_SoftCloth: [h.SoftCloth,
        h.SoftClothPillow,
        h.SoftClothTableCloth,
        h.SoftClothBedding,
        h.SoftClothCurtain]
},
u = {

    ext_AdjustableArch: [h.AdjustableArchWallOpening,
        h.AdjustableArchWallNiche],
    ext_opening: [d.ext_window,
        d.ext_wallOpening,
        d.ext_slabOpening],
    ext_CeilingAttached: [h.GeneralAttachToCeiling,
        h.AccessoryCeilingAttached,
        h.ApplianceCeilingAttached,
        h.BathroomAccessoryCeilingAttached,
        h.BathroomHeater,
        h.Beam,
        h.CeilingAttachedShowerHead,
        h.CeilingAttachedStorageUnit,
        h.Cornice,
        h.GypsumCeiling,
        h.CustomizedCeiling,
        h.SmartCustomizedCeiling,
        h.CustomizedPMCeiling,
        h.SmartCustomizedPMCeiling,
        h.KitchenCeiling,
        h.ToyCeilingAttached,
        d.ext_CeilingAttachedLighting,
        h.CeilingFixHole,
        h.CeilingMolding,
        h.AirConditionerVent,
        h.CeilingDecoration,
        h.ExtrusionCustomizedCeilingModel,
        h.ExtrusionCustomizedPMCeilingModel],
    ext_WallFloorAttached: [h.Fireplace],
    ext_WallAttached: [h.BarnDoor,
        h.GeneralAttachToWall,
        h.AccessoryWallAttached,
        h.AirConditionerWallAttached,
        h.ArtWallAttached,
        h.ApplianceWallAttached,
        h.BackgroundWall,
        h.ExtrusionCustomizedBackgroundWall,
        h.ExtrusionCustomizedPMBackgroundWall,
        h.SmartCustomizedBackgroundWall,
        h.BackgroundWallUnit,
        h.ParamBackgroundWall,
        h.Baseboard,
        h.BathroomAccessoryWallAttached,
        h.ClockWallAttached,
        h.ColdWater,
        h.ColdHotWater,
        h.CorneredBath,
        h.Curtain,
        h.CustomizedFeaturewall,
        h.CustomizedWainscot,
        h.Wainscot,
        h.CustomizedFloor,
        h.CustomizedFixedFurniture,
        h.DistributionBox,
        h.Fireplace,
        h.HotWater,
        h.HutchBuffet,
        h.Molding,
        h.OutdoorFurnitureWallAttached,
        h.ShelfWallAttached,
        h.SingleVanityWallAttached,
        h.SocketStrongAirConditioningOutlet,
        h.SocketStrongFiveHoleSocket,
        h.SocketStrongFiveHoleSocketWithSwitch,
        h.SocketStrongMultifunctionSocket,
        h.SocketStrongThreeHoleSocket,
        h.SocketStrongThreeHoleSocketWithSwitch,
        h.SocketStrongWaterproofSocket,
        h.SocketWeakTelephoneJack,
        h.SocketWeakTelephoneJackNetwork,
        h.SocketWeakTVCable,
        h.SocketWeakTVCableNetwork,
        h.SwitchQuadrupleSwitch,
        h.SwitchSingleSwitch,
        h.SwitchTandemSwitch,
        h.SwitchTripleSwitch,
        h.SwitchWaterproofSwitch,
        h.SwitchYubaSwitch,
        h.DPDTswitch,
        h.DPSTswitch,
        h.TPSTswitch,
        h.TPDTswitch,
        h.DPTTswitch,
        h.DPQTswitch,
        h.TelevisionWallAttached,
        h.ToyWallAttached,
        h.WallUpholstery,
        h.WallAttachedCabinet,
        h.WallAttachedMediaUnit,
        h.WallAttachedMirror,
        h.WallAttachedRecreation,
        h.WallAttachedShowerHead,
        h.WallAttachedShowerRoom,
        h.WallAttachedStorageUnit,
        h.WallAttachedToilet,
        h.WallLamp,
        h.WaterHeaterElectrical,
        h.WaterHeaterGas,
        h.WaterProofPanel,
        h.WeakBox,
        h.WallCabinet,
        h.WallArcCabinet,
        h.CornerWallCabinet,
        h.SmartHomeSecurity,
        h.SmartHomeSwitch,
        h.SmartHomeController,
        h.SmartHomeSocket,
        h.SmartHomeWater,
        h.ShelfDecorative,
        h.KitchenDecorationWallAttached,
        h.RoomHeater,
        h.WaterMeter,
        h.GassMeter,
        h.SoftClothCurtain],
    ext_OnTopOfOthers: [h.GeneralOnTopOfOthers,
        h.AccessoryOnTopOfOthers,
        h.ApplianceOnTopOfOthers,
        h.BathroomAccessoryOnTopOthers,
        h.Computer,
        h.Countertop,
        h.DeskLamp,
        h.DoubleBasinOnTopOfOthers,
        h.Matress,
        h.Pillow,
        h.PlantsOnTopOfOthers,
        h.ShelfOnTopOfOthers,
        h.SingleBasinOnTopOfOthers,
        h.StackableStorageUnit,
        h.Taps,
        h.TelevisionOnTopOfOthers,
        h.ToyOnTopOfOthers,
        h.CabinetComponent,
        h.WarDrobeBox,
        h.SmartHomeCurtainAcc,
        h.SmartHomeSensor,
        h.SmartHomeLighting,
        h.SmartHomeOverallConnection,
        h.AccessoryDecoration,
        h.ClockOnTopOfOthers,
        h.KitchenDecorationHorizontal,
        h.SoftCloth,
        h.SoftClothPillow,
        h.SoftClothTableCloth,
        h.SoftClothBedding],
    ext_wardrobeMetals: [h.ClothesRail,
        h.LiftingClothesHanger,
        h.WarDrobeMirror,
        h.GlassDrawer,
        h.HangingBuckets,
        h.CellsDrawer,
        h.AdaptivePantsDrawer,
        h.RightPantsDrawer,
        h.LeftPantsDrawer,
        h.ClothesRackOnTop,
        h.ClothesRackOnBottom,
        h.SideBucket,
        h.ShoeRack,
        h.RibbonLamp,
        h.RightAngleRibbonLampTop,
        h.RightAngleRibbonLampBottom,
        h.SpotLight],
    ext_ConcealedWork: [h.Electric,
        h.Water,
        h.FloorDrain,
        h.GassMeter,
        h.RoomHeater,
        h.WaterHeaterElectrical,
        h.WaterHeaterGas,
        h.SewerPipeRound,
        h.SewerPipeSquare,
        h.Lighting],
    ext_ConcealedWorkSymboled: [h.Electric,
        h.Water],
    ext_Tiles: [h.MarbleTiles,
        h.AntiqueTiles,
        h.Tiles,
        h.MattTiles,
        h.WoodGrainTiles,
        h.GlazedTiles,
        h.WaistlineTiles,
        h.DecorativeTiles,
        h.CustomizedTiles],
    ext_Location_Compare_Content: [h.Bed,
        h.Sofa,
        h.Table,
        h.StorageUnit,
        h.MediaUnit,
        h.Cabinet,
        h.Chair,
        h.CustomizedContent,
        h.WallAttachedShowerRoom,
        h.FloorBasedShowerRoom,
        h.FloorDrain,
        h.Basin,
        h.Vanity,
        h.Shower,
        h.Bath,
        h.Toilet,
        h.CustomizedCabinet,
        h.Flue,
        h.Riser,
        h.Outlet,
        h.SewerPipeRound,
        h.SewerPipeSquare,
        h.ColumnDiyRound,
        h.ColumnDiySquare,
        h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.PlantsBasedFloor,
        d.ext_slabOpening,
        h.Rug,
        h.FloorLamp,
        h.SoftCloth,
        h.SoftClothPillow,
        h.SoftClothTableCloth,
        h.SoftClothBedding,
        h.SoftClothCurtain,
        h.Washer,
        h.Refrigerator,
        h.TelevisionOnTopOfOthers],
    ext_AutoRotate: [/wall-attached/,
        h.AccessoryWallAttached,
        h.BathroomAccessoryWallAttached,
        h.ApplianceWallAttached,
        h.Refrigerator,
        h.VentilationWallAttached,
        h.ArtWallAttached,
        h.RoomHeater,
        h.FloorBasedDoubleBasinWithCabinet,
        h.FloorBasedSingleBasinWithCabinet,
        h.FloorBasedCabinet,
        h.FloorBasedKitchenCabinet,
        h.FloorBasedMediaUnit,
        h.WallAttachedCabinet,
        h.AirConditionerWallAttached,
        h.TelevisionWallAttached,
        h.WallAttachedMediaUnit,
        h.WallAttachedMirror,
        h.OutdoorFurnitureWallAttached,
        h.ToyWallAttached,
        h.WallAttachedRecreation,
        h.WallAttachedShowerRoom,
        h.DoubleSeatSofa,
        h.ShelfWallAttached,
        h.WallAttachedStorageUnit,
        h.FloorBasedToilet,
        h.WallAttachedToilet,
        h.SingleSeatSofa,
        h.SingleVanityWallAttached,
        h.WaterHeaterElectrical,
        h.WaterHeaterGas,
        h.Washer,
        h.HutchBuffet,
        h.WallLamp,
        h.CeilingAttachedStorageUnit,
        h.Dresser,
        h.Curtain,
        h.Electric,
        h.Water,
        h.CustomizedFeaturewall,
        h.Wainscot,
        h.CustomizedWainscot,
        h.CustomizedFloor,
        h.CustomizedFixedFurniture,
        h.BaseCabinet,
        h.HighCabinet,
        h.WallCabinet,
        h.WallArcCabinet,
        h.CustomizedCabinet,
        h.CustomizedWardrobe,
        h.BaseWardrobe,
        h.TopWardrobe,
        h.TopCornerWardrobe,
        h.TopArcCornerWardrobe,
        h.TopOpenWardrobe,
        h.WardrobeFrame,
        h.Door,
        h.Window,
        h.WallOpening,
        h.AdjustableArchWallOpening,
        h.WallNiche,
        h.AdjustableArchWallNiche,
        h.AirConditionHoleOpening,
        h.CabinetLightBoard,
        h.SmartHomeSecurity,
        h.SmartHomeSwitch,
        h.SmartHomeController,
        h.SmartHomeSocket,
        h.SmartHomeWater,
        h.KitchenDecorationWallAttached,
        h.Beam,
        h.Bed,
        h.Sofa,
        h.Cabinet,
        h.StorageUnit,
        h.FloorBasedShowerRoom],
    ext_OnTopCenterOfContent: [h.RangeCooktop,
        h.Sink],
    ext_Wainscot: [h.Wainscot,
        h.CustomizedWainscot],
    ext_Obstacle: [h.ColumnDiyRound,
        h.ColumnDiySquare,
        h.Flue,
        h.Riser,
        h.Outlet]
},
p = {

    ext_unshowInSecondSVGView: [h.Recreation,
        h.Mirror,
        h.Appliance,
        h.Art,
        h.Plants,
        h.Curtain,
        h.Pillow,
        h.WallLamp,
        h.FloorLamp,
        h.DeskLamp,
        h.Lighting,
        h.Accessory,
        h.Electric,
        h.Electronics,
        u.ext_ConcealedWork,
        d.ext_Ceiling,
        d.ext_CeilingAttachedLighting],
    ext_NoShadow: [h.CabinetDoor,
        h.CabinetDrawer,
        h.DrawerDoor,
        h.CabinetFlipDoor,
        h.CabinetHandleType0,
        h.CabinetHandleType1],
    ext_Uncopyable: [h.CabinetDoor,
        h.CabinetBody,
        h.CabinetDrawer,
        h.DrawerDoor,
        h.CabinetFlipDoor,
        h.CabinetDecoPanel],
    ext_Uncuttable: [h.CabinetDoor,
        h.CabinetBody,
        h.CabinetDrawer,
        h.DrawerDoor,
        h.CabinetFlipDoor,
        h.CabinetDecoPanel],
    ext_Undeletable: [h.CabinetDoor,
        h.CabinetHandleType0,
        h.CabinetHandleType1,
        h.CabinetBody,
        h.CabinetDrawer,
        h.DrawerDoor,
        h.CabinetFlipDoor,
        h.CabinetDrawerBody],
    ext_SnapedToOthers: [h.AccessoryClothes,
        h.CabinetLightBoard,
        h.CabinetZipBoardI,
        h.CabinetZipBoardL,
        h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.ApplianceFloorBased,
        ...u.ext_OnTopOfOthers,
        ...u.ext_wardrobeMetals,
        h.Accessory,
        h.Plants,
        h.HangingClothes,
        h.EmbeddedAppliances,
        h.CnbtAppliances],
    ext_ShouldBeRemovedWithHost: [h.CabinetLightBoard,
        h.DropInSingleKitchenSink,
        h.DropInDoubleKitchenSink,
        h.RangeCooktop,
        h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.CabinetComponent,
        h.ApplianceOnTopOfOthers,
        h.ApplianceFloorBased,
        h.WarDrobeBox,
        h.ParamDrawerKBCombo,
        h.RibbonLamp,
        h.RightAngleRibbonLampTop,
        h.RightAngleRibbonLampBottom,
        h.SpotLight,
        ...u.ext_wardrobeMetals],
    ext_ForceKeepZAxis: [h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.BaseWardrobe,
        h.TopWardrobe,
        h.TopCornerWardrobe,
        h.TopArcCornerWardrobe,
        h.TopOpenWardrobe,
        h.WardrobeFrame,
        h.BarCounter],
    ext_Ventilation: [h.VentilationWallAttached,
        h.VentilationCeilingAttached],
    ext_CabinetAppliance: [h.DropInSingleKitchenSink,
        h.DropInDoubleKitchenSink,
        h.ApplianceOnTopOfOthers,
        h.RangeCooktop,
        h.VentilationWallAttached,
        h.VentilationCeilingAttached,
        h.ApplianceFloorBased,
        h.WaterHeaterElectrical,
        h.WaterHeaterGas,
        h.Washer],
    ext_FloorBasedContent: [h.ApplianceFloorBased,
        h.Washer],
    ext_CabinetMolding: [h.BaseMolding,
        h.BaseWrapMolding,
        h.CrownMolding,
        h.LightMolding],
    ext_CabinetComponent: [h.CustomizedCabinet,
        h.Countertop,
        h.BaseMolding,
        h.CrownMolding,
        h.CabinetZipBoardL,
        h.CabinetZipBoardI,
        h.CabinetLightBoard,
        h.BarCounter],
    ext_WardrobeComponent: [h.CustomizedWardrobe,
        h.BaseWrapMolding,
        h.CloseBoardL],
    ext_WallPanelMaterial: [h.Log,
        h.Rattan,
        h.BambooWeaving,
        h.DensityBoard,
        h.OuSongBoard,
        h.HighGlossWoodGrain,
        h.MatteWoodGrain,
        h.ParticleBoard,
        h.Fiberboard,
        h.PaintedWood,
        h.Quartz,
        h.Marble,
        h.Granite,
        h.DarkMarble,
        h.MirrorMarble,
        h.Terrazzo,
        h.Concrete,
        h.Jade,
        h.CultureStone,
        h.TranslucentStone,
        h.Gold,
        h.Silver,
        h.Bronze,
        h.Iron,
        h.Brass,
        h.RedCopper,
        h.RoseGold,
        h.AluminumAlloy,
        h.FrostedSilver,
        h.StainlessSteel,
        h.BrushedStainlessSteel,
        h.EmbossedStainlessSteel,
        h.WireMeshScreen,
        h.MetalMirror,
        h.AluminumWoodHighLightIntensityBump,
        h.AluminumWoodHighGlossWeakBump,
        h.AluminumWoodMatte,
        h.AluminumAlloySprayHighGloss,
        h.AluminumAlloySprayMatte,
        h.OrdinaryCloth,
        h.CottonLinen,
        h.Cotton,
        h.Silk,
        h.CoarseFlax,
        h.FineLinen,
        h.Flannel,
        h.PatternFlannel,
        h.Lace,
        h.TechnologyCloth,
        h.PatternedCarpet,
        h.ShorthairedCarpet,
        h.Lampshade,
        h.Gauze,
        h.LargeLitchiPatternLeather,
        h.SmallLycheeLeather,
        h.Cowhide,
        h.LeatherHighGloss,
        h.LeatherMatte,
        h.CrocodileSkin,
        h.SnakeSkin,
        h.LatexPaintHighGloss,
        h.LatexPaintMatte,
        h.TexturePaint,
        h.ImitationStonePaint,
        h.ShellPowder,
        h.WallBaseCloth,
        h.DiatomMud,
        h.GooseDown,
        h.ColorFilm,
        h.CeramicStone,
        h.Ennis,
        h.Caccino,
        h.Symphony,
        h.RunCai,
        h.Velvet,
        h.OrdinaryArtPaint,
        h.BlackPaintedGlass,
        h.WiredGlass,
        h.FrostedGlass,
        h.ChanghongGlass,
        h.CorrugatedGlass,
        h.WhiteGlass,
        h.ClearGlass,
        h.BlueGlass,
        h.TeaGlass,
        h.FlowerGlass,
        h.GlassmetalFilm,
        h.GlassfrostedFilm,
        h.TeaMirror,
        h.Mirror,
        h.Crystal,
        h.HighglossPlastic,
        h.MattePlastic,
        h.RoughPlastic,
        h.HighglossAcrylicTranslucent,
        h.HighglossAcrylicSolidColor,
        h.FrostedAcrylic,
        h.Resin,
        h.FloorRubber,
        h.Foam,
        h.Rubber]
},
g = c(c(c(h, d), u), p);
class m {

    constructor(e) {

        this._types = [g.Unknown],
        this._init(e)
    }
_init(e) {

    "string"  ==  typeof e  &&  e.length > 0 ? this._types = e.trim().split("/") : e instanceof Array  &&  e.length > 0  &&  e.every((function(e) {

        return "string"  ==  typeof e
    }))  &&  (this._types = e)
}
isTypeOf(e) {

    const t = function(e, i) {

        return "string"  ==  typeof i  &&  i.length > 0 ? e.includes(i) : i instanceof RegExp ? e.some((function(e) {

            return -1  ! ==   e.search(i)
        })) : i instanceof Array  &&  i.some((i => t(e, i)))
};
return t(this._types, e)
}
getTypeString() {

    return this._types.join("/")
}
isSame(e) {

    return this.getTypeString()   == =  e.getTypeString()
}
}
const f = Object.freeze({

    Cornice: "cornice",
    CorniceMaterial: "corniceMaterial",
    Pocket: "pocket",
    PocketMaterial: "pocketMaterial",
    Baseboard: "baseboard",
    BaseboardMaterial: "baseboardMaterial",
    TopRail: "topRail",
    TopRailMaterial: "topRailMaterial",
    DoorThreshold: "doorThreshold",
    CabinetDoor: "cabinetDoor",
    CabinetDrawer: "cabinetDrawer",
    CabinetFlipDoor: "cabinetFlipDoor",
    CabinetDecoPanel: "cabinetDecoPanel",
    CabinetSterilizer: "cabinetSterilizer",
    CabinetHandle: "cabinetHandle",
    CabinetCounterTop: "cabinetCounterTop",
    CabinetBackSplash: "cabinetBackSplash",
    CabinetNoDripEdge: "cabinetNodripEdge",
    CabinetToeKick: "cabinetToekick",
    CabinetToeKickMaterial: "cabinetToekickMaterial",
    CabinetTopLine: "cabinetTopline",
    CabinetTopLineMaterial: "cabinetToplineMaterial",
    PaintMaterial: "paintMaterial"
}),
y = (e, t) => e ? ((e = e.data  ||  {
}).planes  &&  Object.entries(e.planes).forEach((function(e) {

e[1].points.forEach((function(e) {

    const i = {

        x: e.x,
        y: e.y,
        z: e.z
    };
e.x = E.ConvertToMeter(t, i.x), e.y = -E.ConvertToMeter(t, i.z), e.z = E.ConvertToMeter(t, i.y)
}))
})), e) : {
};
class C {

    constructor(e, t, i) {

        this._references = e,
        this._extension = t,
        this._t3dObjInfo = this._extension.t3dObjInfo,
        this._objInfo = this._extension.objInfo,
        this._seekId = i
    }
static useT3dModel({
}) {

return !1
}
parseExtension(e) {

    this._t3dObjInfo = y(this._extension.t3dObjInfo, e),
    this._objInfo = y(this._extension.objInfo, e)
}
get objInfo() {

    return this._useT3dModel()  &&  this._extension.t3dObjInfo ? this._t3dObjInfo : this._objInfo
}
toJSON() {

    const e = this._extension.t3dObjInfo ? this._t3dObjInfo : void 0;
    return {

        references: this._references,
        t3dObjInfo: e,
        objInfo: this._objInfo
    }
}
get references() {

    return this._references
}
set references(e) {

    this._references = e
}
_useT3dModel() {

    return void 0   == =  this._t3dModelEnabled  &&  (this._t3dModelEnabled = C.useT3dModel(this._seekId)),
    this._t3dModelEnabled
}
}
const S = Object.freeze({

    Unknown: "Unknown",
    Assembly: "Assembly",
    Model: "3D",
    Profile: "Profile",
    Material: "Wallpapers",
    PAssembly: "PAssembly",
    DAssembly: "DAssembly",
    StylerTemplate: "StylerTemplate",
    PAssemblyPackage: "PAssemblyPackage",
    FullRoom: "FullRoom",
    ParamPaintTemplate: "ParamPaintTemplate",
    CAssemblyPackage: "CAssemblyPackage",
    WallFaceAssembly: "WallFaceAssembly"
});
class _ {

    static registerNWTK(e) {

        _.NWTK = e
    }
static registerLog(e) {

    _.log = e
}
static registerHSConstants(e) {

    _.HSConstants = e
}
}
const M = {

    feet: .3048,
    ft: .3048,
    inches: .0254,
    in: .0254,
    cm: .01,
    m: 1,
    km: 1e3,
    mm: .001,
    meters: 1,
    centimeters: .01,
    kilometers: 1e3,
    millimeters: .001
},
v = () => {
},
E = {

    getLogger: () => _.log.logger("HSCatalog.Util"),
    getAttributeById(e, t, i, n) {

        var s = n,
        o = e  &&  e.attributes;
        if (!o  ||  !t) return s;
        i = i  ||  "string";
        for (var r = void 0, a = 0, l = o.length; a < l; a++) {

            var c = o[a];
            if (c  &&  t   == =  c.id) {

                if (c.values  &&  c.values.length > 0) {

                    var h = c.values;
                    switch (i) {

                        case "string":
                        case "bool":
                        case "number":
                        r = h[0]  &&  h[0].value;
                        break;
                        case "array":
                        r = h
                    }
            } else r = c.free;
        break
    }
}
if (void 0   == =  r) return n;
switch (i) {

    case "string":
    case "array":
    s = r;
    break;
    case "bool":
    switch (r.toString().toLowerCase()) {

        case "true":
        s = !0;
        break;
        case "false":
        s = !1
    }
break;
case "number":
r = Number(r),
isNaN(r)  ||  (s = r);
break;
case "json":
try {

    s = JSON.parse(r)
} catch (e) {
}
}
return s
},
getAttribute(e, t, i, n) {

    var s = n,
    o = e  &&  e.attributes;
    if (!o  ||  !t) return s;
    i = i  ||  "string";
    for (var r = void 0, a = 0, l = o.length; a < l; a++) {

        var c = o[a];
        if (c  &&  t   == =  c.name) {

            if (c.values  &&  c.values.length > 0) {

                var h = c.values;
                switch (i) {

                    case "string":
                    case "bool":
                    case "number":
                    r = h[0]  &&  h[0].value;
                    break;
                    case "array":
                    r = h
                }
        } else r = c.free;
    break
}
}
if (void 0   == =  r) return n;
switch (i) {

    case "string":
    case "array":
    s = r;
    break;
    case "bool":
    switch (r.toString().toLowerCase()) {

        case "true":
        s = !0;
        break;
        case "false":
        s = !1
    }
break;
case "number":
r = Number(r),
isNaN(r)  ||  (s = r);
break;
case "json":
try {

    s = JSON.parse(r)
} catch (e) {
}
}
return s
},
buildDefaultProductURL: e => e,
getExtension: (e, t, i = "cm") => e  &&  e.extension ? Promise.all(function(e, t) {

    return e.reference  &&  t ? e.reference.data.references.map((function(e) {

        return t(e.product).then((function(t) {

            return {

                product: t,
                tags: e.tags
            }
    }))
})) : []
}(e.extension, t).map((function(t) {

return t.catch((function() {

    E.getLogger().warning("failed to load the reference for product " + e.seekId)
}))
}))).then((function(t) {

const n = new C(t, e.extension, e.id);
return n.parseExtension(i), n
})) : Promise.resolve(void 0),
getProductType(e, t) {

    var i = S.Unknown;
    switch (e.productType) {

        case "Wallpapers":
        case "FloorTiles":
        i = S.Material;
        break;
        case "3D":
        i = S.Model;
        break;
        default:
        e.productType  &&  (i = e.productType)
    }
return t.isTypeOf(g.ext_material)  &&  (i = S.Material),
i   == =  S.Model  &&  t.isTypeOf(g.WallFaceAssembly)  &&  (i = S.WallFaceAssembly),
i
},
getPAssemblyPackageResourceIDs(e) {

    let t = [];
    return e.assemblies.forEach((e => {

        let i = e.json;
        i  &&  (e.defaultValues  &&  e.defaultValues.forEach((e => {

            e.material  &&  t.push(e.material)
        })), t.concat(i.children.filter((e => "content"   == =  e.type)).map((e => e.seekId))), t = t.concat(i.resources), e.attached  &&  e.attached.children  &&  (t = t.concat(e.attached.children.filter((e => "content"   == =  e.type  &&  e.seekId)).map((e => e.seekId)))))
})),
t
},
removeDuplicateResource: (e, t) => Array.isArray(e)  &&  t ? e.filter((e => !t._isBuildingResultCached(e))) : [],
getIconURIByMetaData(e) {

    if (e) {

        if (e  &&  e.thumbnail) return e.thumbnail;
        if (e.model) return e.model  &&  e.model.textureUrl  &&  !e.model.textureUrl.includes("data:image") ? e.model.textureUrl.indexOf("?") > 0 ? e.model.textureUrl + "&type=icon" : e.model.textureUrl + "?type=icon" : e.model.textureUrl
    }
},
base64Decode: e => i.g  &&  i.g.Buffer ? Buffer.from(e, "base64").toString() : (e => {

    const t = atob(e).split("").map((e => "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2))).join("");
    return decodeURIComponent(t)
})(e),
getCategoryIdFromMeta(e) {

    if (e) return e.categories  &&  Array.isArray(e.categories)  &&  e.categories.length ? e.categories[0] : void 0
},
createMetaFromMaterial(e) {

    if (!e) return null;
    if (e.metadata) return e.metadata;
    const t = E._getMetaDataFromMaterial(e);
    return te.instance().getProductBySeekIdSync(t.id, {

        data: t
    })
},
_getMetaDataFromMaterial: e => ({

    id: e.seekId,
    seekId: e.seekId,
    name: e.name,
    contentType: g.Material,
    textureUrl: e.textureURI,
    textureURI: e.textureURI,
    textureURIDefault: e.textureURIDefault,
    defaultTextureURI: e.textureURIDefault,
    iconSmallURI: e.iconSmallURI,
    iconLargeURI: e.iconLargeURI,
    color: e.color,
    categoryId: e.categoryId,
    categories: [e.categoryId],
    tileSize_x: e.tileSize_x,
    tileSize_y: e.tileSize_y,
    tileSize: e.tileSize_x,
    offsetX: e.offsetX,
    offsetY: e.offsetY,
    flipX: e.flipX,
    flipY: e.flipY,
    rotation: e.rotation,
    textureRotation: e.textureRotation,
    normalTexture: e.normalTexture,
    normalTileSize_x: e.normalTileSize_x,
    normalTileSize_y: e.normalTileSize_y,
    seamFillerSupported: e.seamFillerSupported,
    seamColor: e.seamColor,
    seamWidth: e.seamWidth,
    userDefined: e.userDefined,
    paintData: e.paintData,
    images: [e.textureURI]
}),
hslToRgb(e, t, i) {

    var n,
    s,
    o;
    if (0  ==  t) n = s = o = i;
    else {

        var r = function(e, t, i) {

            return i < 0  &&  (i  +=  1),
            i > 1  &&  (i  -=  1),
            i < 1 / 6 ? e + 6 * (t - e) * i : i < .5 ? t : i < 2 / 3 ? e + (t - e) * (2 / 3 - i) * 6 : e
        },
    a = i < .5 ? i * (1 + t) : i + t - i * t,
    l = 2 * i - a;
    n = r(l, a, e + 1 / 3),
    s = r(l, a, e),
    o = r(l, a, e - 1 / 3)
}
return [Math.round(255 * n),
    Math.round(255 * s),
    Math.round(255 * o)]
},
convertHLSTORGB(e) {

    let t = e[0];
    t  /=  180;
    let i = e[1];
    i  /=  255;
    let n = e[2];
    n  /=  255;
    const s = E.hslToRgb(t, n, i);
    return s[0] << 16 ^ s[1] << 8 ^ s[2] << 0
},
encodedToObj(e) {

    const t = e.replace(/^77u\//, "").split("").map((e => (e => ({

        a: "b",
        b: "a"
    }[e]  ||  e))(e))).join(""),
i = E.base64Decode(t);
let n = {
};
try {

    n = JSON.parse(i)
} catch (e) {
}
return n
},
ConvertToMeter: (e, t) => Number(t) * M[e.toLowerCase()],
addParams: (e, t) => _.NWTK.url.addParams(e, t),
getCNameURL: (e, t) => _.NWTK.cdn.getCNameUrl(e, t),
defineFields(e, t = {
}) {

Object.entries(t).forEach((function(t) {

    const i = t[0],
    n = t[1];
    let s = n.readonly  ||  !1;
    n.get  &&  !n.set  &&  (s = !0), s ? E.defineReadonlyField(e, i, n.get  ||  n.initialValue) : E.defineField(e, i, n)
}))
},
defineReadonlyField(e, t, i) {

    var n = i;
    "function"  !=  typeof i  &&  (n = function() {

        return i
    }),
Object.defineProperty(e, t, {

    enumerable: !1,
    configurable: !0,
    get: n,
    set: function() {

        console.error("trying to assign value to a readonly field: " + t)
    }
})
},
defineField(e, t, i = {
}) {

let n = i.get,
s = i.set;
if (n  ||  s) console.assert(s  &&  n, `field ${
    t
}: getter & setter should be provided in pairs.`);
else {

    const o = i.validate,
    r = i.equals,
    a = i.binaryEqual  ||  function(e, t) {

        return e   == =  t
    };
let l = i.initialValue;
const c = i.willChange  ||  v,
h = i.changed  ||  v;
n = function() {

    return l
},
s = i => {

    if (r) {

        if (r.call(this, i)) return
    } else if (a(l, i)) return;
if (o  &&  !o.call(e, i)) return;
const n = l;
c.call(e, n, i, t, e),
l = i,
h.call(e, n, i, t, e)
}
}
Object.defineProperty(e, t, {

    enumerable: !0,
    configurable: !0,
    get: n,
    set: s
})
},
traverseObject(e, t = null, i = !1, n = null, s = null, o = null) {

    let r = o  ||  e,
    a = typeof e;
    switch (t  &&  (i  &&  e   == =  r  ||  t(e, a, n, s, r)), a) {

        case "number":
        case "string":
        case "boolean":
        case "function":
        break;
        case "object":
        if (e instanceof Array) e.forEach(((e, n, s) => {

            E.traverseObject(e, t, i, n, s, r)
        }));
    else if (e instanceof Map) e.forEach(((e, n, s) => {

        E.traverseObject(e, t, i, n, s, r)
    }));
else
for (let n in e) e.hasOwnProperty(n)  &&  E.traverseObject(e[n], t, i, n, e, r);
break;
default:
for (let n in e) e.hasOwnProperty(n)  &&  E.traverseObject(e[n], t, i, n, e, r)
}
},
getPSegmentLoftContentTypes: () => [g.ParamUpTrack,
    g.ParamDownTrack,
    g.ParamMullion,
    g.ParamUpTransom,
    g.ParamMiddleTransom,
    g.ParamDownTransom]
},
x = function(e, t, i) {

    const n = Array.isArray(t) ? [] : {
    };
if (i) {

    if (t   == =  i.rootObj  &&  (i.keys = [], i.objs = new Set, i.curKey = "root"), i.curKey  &&  i.keys.push(i.curKey), i.objs.has(t)) return console.assert(!1, `Meta ${
        i.rootObj && i.rootObj.id
    }: circular reference found (${
    i.keys.join("->")
})!`),
i.keys.pop(),
void(i.circularRef = !0);
i.objs  &&  i.objs.add(t)
}
return Object.entries(t).forEach((function(s) {

    const o = s[0];
    let r = s[1];
    "function"  !=  typeof r  &&  (r = e(o, r, t), r  &&  r   == =  s[1]  &&  "object"  ==  typeof r  &&  (i  &&  (i.curKey = o), r = x(e, r, i), i  &&  i.circularRef) ? delete i.circularRef : n[o] = r)
})),
i  &&  (i.objs.delete(t), i.keys.pop()),
n
};
class T {

    constructor() {

        this.id = "",
        this.seekId = "",
        this.vr = "",
        this.name = "",
        this.unit = "cm",
        this.productType = "Unknown",
        this.contentType = new m(g.Unknown),
        this.thumbnail = "",
        this.images = [],
        this.iconSmallURI = "",
        this.iconLargeURI = "",
        this.categories = [],
        this.families = [],
        this.userFreeData = {
        },
    this.isUserProduct = !1,
    this.v = "",
    this.vu = "",
    this.dimension = "",
    this.renderpara = {
    },
this.productSpec = {
},
this.heightOffset = 0,
this.aliModelId = "",
this.frontCategories = [],
this.creator = "",
this.zIndex = "0",
this.productStyle = "",
this.ihomeScore = {
},
this.attributes = [],
this.extendedFields = {
}
}
_load(e) {

    const t = Object.assign(this, x((function(t, i) {

        switch (t) {

            case "styles":
            case "productDataById":
            return null;
            case "contentType":
            return new m(i  &&  "string"  !=  typeof i ? i._types : i);
            case "extension":
            if (i) return new C(i.references, i, e.id);
            default:
            return i
        }
}), e));
return t.seekId  ||  (t.seekId = t.id),
t.defineExtendedFields(t.extendedFields),
t
}
toJSON() {

    const e = Object.keys(this.extendedFields),
    t = this;
    return x(((i, n, s) => {

        if (s  ! ==   t  ||  !e.includes(i)) switch (i) {

            case "contentType":
            return n  &&  n.getTypeString ? n.getTypeString() : n;
            case "snapPlaneMesh":
            case "styles":
            case "productDataById":
            return null;
            case "colors":
            return [];
            case "userFreeData":
            return n  &&  "object"  ==  typeof n  &&  0   == =  Object.keys(n).length ? void 0 : n;
            case "extension":
            return n instanceof C ? n.toJSON() : n;
            default:
            return n
        }
}), this, {

rootObj: this
})
}
clone() {

    const e = new T,
    t = this.toJSON();
    return e._load(t),
    e
}
defineExtendedFields(e) {

    if (0   == =  Object.keys(e).length) return;
    for (let t of Object.keys(e)) this.extendedFields[t] = e[t];
    const t = Object.keys(this.extendedFields).reduce(((e, t) => (e[t] = {

        get() {

            return this.extendedFields[t]
        },
    set(e) {

        console.warn(`It is forbidden to modify meta field: ${
            t
        }`), this.extendedFields[t] = e
}
}, e)), {
});
E.defineFields(this, t)
}
static load(e) {

    const t = new T;
    return t._load(e),
    t
}
static create(e) {

    const t = new T;
    return Object.assign(t, T.getMetaProps(e)),
    t
}
static getMetaProps(e) {

    e.attributes  &&  e.attributes.forEach((t => {

        t.id  &&  ("attr-support-platform"   == =  t.id  &&  t.values[0]  &&  "ue4"   == =  t.values[0].value ? e.vr = "vr" : "attr-render-parameters"   == =  t.id  &&  t.free[0] ? (e.renderpara = JSON.parse(t.free[0]), e.renderpara.diffReflect_url = e.renderpara.diffReflect_url  &&  e.model.diffReflectUrl, e.renderpara.reflect_url = e.renderpara.reflect_url  &&  e.model.reflectUrl, e.renderpara.bump_tex_url = e.renderpara.bump_tex_url  &&  e.model.normalTextureUrl, e.renderpara.refract_url = e.renderpara.refract_url  &&  e.model.refractUrl) : "attr-heightOffset"   == =  t.id  &&  t.free  &&  t.free[0] ? e.heightOffset = t.free[0] : "attr-ali-modelId"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (e.aliModelId = t.free[0]), "attr-front-categories"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (e.frontCategories = t.free), "attr-createdBy"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (e.creator = t.free[0]))
    }));
let t = new m(E.getAttribute(e, "ContentType", "string", e.contentType));
const i = E.getProductType(e, t);
t.isTypeOf(g.Unknown)  &&  i   == =  S.Material  &&  (t = new m(g.Material));
let n = e.extension  &&  void 0  ! ==   e.extension.doorPlankRule ? e.extension.doorPlankRule : void 0;
n  ||  (n = e.extension  &&  void 0  ! ==   e.extension["rule-extension"] ? e.extension["rule-extension"] : void 0);
const s = E.getAttribute(e, "isuserproduct", "json", !1);
return {

    id: e.id,
    seekId: e.id,
    vr: e.vr  ||  "",
    name: e.name  ||  "",
    unit: e.unit  ||  "cm",
    productType: i,
    contentType: t,
    thumbnail: e.imagesResize  &&  e.imagesResize[0]  ||  "",
    images: e.images  ||  [],
    iconSmallURI: e.imagesResize  &&  e.imagesResize[0] ? e.imagesResize[0] : E.getIconURIByMetaData(e),
    iconLargeURI: E.getIconURIByMetaData(e),
    categories: e.categories  ||  [],
    families: T.getFamilies(e),
    userFreeData: E.getAttribute(e, "CustomizedProductTag", "json", e.free ? JSON.parse(e.free) : {
    }),
isUserProduct: s,
v: s ? E.getAttribute(e, "用户品牌", "string", "") : e.vendor  ||  "",
vId: e.vendorId,
vu: s ? "" : e.vendorUrl  ||  "",
productURL: E.buildDefaultProductURL(T.getProductUrl(e)),
price: T.getPrice(e),
dimension: E.getAttribute(e, "Dimension", "string"),
sku: e.ticket  &&  e.ticket.sku  ||  void 0,
status: e.status,
scaleRule: n,
couponTypes: T.getCouponTypes(e),
renderpara: e.renderpara,
productSpec: T.getProductSpec(e),
heightOffset: e.heightOffset,
aliModelId: e.aliModelId  ||  "",
frontCategories: e.frontCategories  ||  [],
creator: e.creator  ||  "",
zIndex: e.zIndex  ||  "0",
productStyle: T.getProductStyle(e),
ihomeScore: E.getAttributeById(e, "attr-model-ihomescore", "json"),
attributes: e.attributes
}
}
static getProductUrl(e) {

    const t = e.retailers;
    let i;
    return t ? (t.every((e => !!e.url  &&  (i = e.url, !0))), i) : i
}
static getPrice(e) {

    return e.retailers  &&  e.retailers[0]  &&  e.retailers[0].price  &&  parseFloat(e.retailers[0].price).toFixed(2)  ||  void 0
}
static getFamilies(e) {

    return e.families ? e.families.map((function(e) {

        return e.id
    })) : []
}
static getCouponTypes(e) {

    return E.getAttributeById(e, n.CouponTypes, "array")
}
static getProductStyle(e) {

    return E.getAttributeById(e, n.ProductStyle, "string", "")
}
static getProductSpec(e) {

    return {

        fireprotection: E.getAttribute(e, "Fireprotection", "string", [])[0],
        specification: E.getAttribute(e, "Specification", "string", [])[0],
        serialnum: E.getAttribute(e, "Serialnum", "string", [])[0],
        remark: E.getAttribute(e, "Remark", "string", [])[0],
        materialname: E.getAttribute(e, "Materialname", "string", [])[0],
        modelNO: E.getAttribute(e, "ModelNO", "string", [])[0]
    }
}
}
class w extends T {

    constructor() {

        super(...arguments),
        this.defaultHeight = 0,
        this.ungroupable = !0,
        this.products = [],
        this.XLength = 0,
        this.YLength = 0,
        this.ZLength = 0,
        this.groups = [],
        this.productDataById = {
        }
}
static create(e) {

    const t = new w;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i, n) {

    var s,
    o,
    r;
    const a = _.log.logger("Meta.AssemblyMeta.updateMeta");
    if (e.defaultHeight = E.ConvertToMeter(e.unit, E.getAttribute(t, "defaultHeight", "number", 0)), e.ungroupable = !0, !(null   == =  (s = t.model)  ||  void 0   == =  s ? void 0 : s.modelUrl)) {

        const e = "Failed to update Assembly Meta with error: modelUrl does not exist!";
        return a.error(e, {

            errorStack: new Error(e),
            description: "AssemblyMeta.updateMeta抛错"
        }),
    Promise.reject("modelUrl does not exist!")
}
const l = [_.NWTK.ajax.get(t.model.modelUrl)];
return (null   == =  (o = t.model)  ||  void 0   == =  o ? void 0 : o.replacedMaterialUrl) ? l.push(_.NWTK.ajax.get(t.model.replacedMaterialUrl)) : (null   == =  (r = t.model)  ||  void 0   == =  r ? void 0 : r.materialUrl)  &&  l.push(_.NWTK.ajax.get(t.model.materialUrl)),
Promise.all(l).then((t => {

    const s = t[0];
    if (e.products = s.products  ||  s.Products, !e.products) return Promise.reject("invalid AssemblyMeta JSON data!");
    let o = !1;
    if (e.products.forEach((e => {

        e.variation  &&  (e.id = e.variation, delete e.variation), n  &&  n.includes(e.id)  &&  (o = !0)
    })), o) return Promise.reject("Circle reference detacted!");
s.boundingBox  &&  (e.XLength = E.ConvertToMeter(e.unit, s.boundingBox.xLen), e.YLength = E.ConvertToMeter(e.unit, s.boundingBox.yLen), e.ZLength = E.ConvertToMeter(e.unit, s.boundingBox.zLen)), e.products.forEach((function(t) {

    if (!t.position) return;
    const i = t.position;
    i.x = E.ConvertToMeter(e.unit, t.position.x), i.y = E.ConvertToMeter(e.unit, t.position.y), i.z = E.ConvertToMeter(e.unit, t.position.z)
}));
const r = e.products.map((function(e) {

    return e.id
}));
s.groups  &&  (e.groups = s.groups, e.groups.forEach((function(e) {

    e.metadata  &&  e.metadata.id  &&  "none"  ! ==   e.metadata.id  &&  r.push(e.metadata.id)
})));
const a = t[1];
if (a) {

    e.materialIds = [];
    const t = t => {

        const i = new Map;
        for (let n in t) {

            const s = t[n];
            i.set(n, s), r.includes(s.seekId)  ||  s.seekId.includes("modelMaterial")  ||  s.seekId.includes("local")  ||  (r.push(s.seekId), e.materialIds  &&  e.materialIds.push(s.seekId))
        }
    return i
};
a.materialMap ? e.replacedMaterial = t(a.materialMap  ||  {
}) : Object.keys(a).length > 0  &&  e.products.forEach((e => {

var i;
e.uniqueId  &&  a[e.uniqueId]  &&  (e.replacedMaterial = t((null   == =  (i = a[e.uniqueId])  ||  void 0   == =  i ? void 0 : i.materialMap)  ||  {
}))
}))
}
return i.getProductsBySeekIds(r)
})).then((t => (e.materialIds  &&  e.materialIds.length > 0  &&  e.materialIds.forEach((e => {

delete t[e]
})), e.productDataById = t, e)))
}
}
class P extends T {

    constructor() {

        super(...arguments),
        this.tileSize_x = 0,
        this.tileSize_y = 0,
        this.boundaryType = "",
        this.width = 0,
        this.cornerTileType = "",
        this.boundaryMaterialId = "",
        this.cornerTileMaterialId = ""
    }
static create(e) {

    const t = new P;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t) {

    const i = {
    };
let n = 100,
s = 100;
if (t.tileSize) {

    const e = t.tileSize;
    if (e.includes(", ")) {

        const t = e.split(", "),
        i = Number(t[0]),
        o = Number(t[1]);
        i > 0  &&  o > 0  &&  (n = i, s = o)
    } else {

    const t = Number(e);
    t > 0  &&  (n = s = t)
}
}
i.tileSize_x = E.ConvertToMeter(e.unit, n),
i.tileSize_y = E.ConvertToMeter(e.unit, s),
i.boundaryType = E.getAttribute(t, "boundaryType");
const o = E.getAttribute(t, "boundaryWidth");
return i.width = Number(o[0]),
i.cornerTileType = E.getAttribute(t, "cornerTileType"),
i.boundaryMaterialId = E.getAttribute(t, "boundaryMaterial"),
i.cornerTileMaterialId = E.getAttribute(t, "cornerTileMaterial"),
Object.assign(e, i),
e
}
}
class H extends T {

    constructor() {

        super(...arguments),
        this.XLength = 0,
        this.YLength = 0,
        this.ZLength = 0,
        this.modelTexture = "",
        this.model3d = "",
        this.variations = [],
        this.variationId = "",
        this.isScalable = !1,
        this.isSearchable = !0,
        this.dwgFile = [],
        this.snapPlaneUrl = "",
        this.components = [],
        this.defaultHeight = 0,
        this.normalizedOffset = {

            x: 0,
            y: 0,
            z: 0
        },
    this.hasHandle = !1,
    this.defaultPocketMaterialUrl = "",
    this.model = {
    },
this.colors = [],
this.isFromEnterprise = !1
}
static create(e) {

    const t = new H;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateContentMeta(e, t, i, n, s, o, r) {

    const a = t.boundingBox ? t.boundingBox : {

        xLen: 100,
        yLen: 100,
        zLen: 100
    },
l = t.model ? t.model : {

    modelUrl: "",
    textureUrl: ""
},
c = t.variations  &&  t.variations.color ? t.variations.color : [],
h = [];
c.map((function(t) {

    t.id  ==  e.id ? h.push(e) : $.build(t, s, n, o).then((function(e) {

        h.push(e)
    }))
}));
const d = E.getAttribute(t, "dwgFile");
if (d)
for (let e = 0; e < d.length; e++) {

    const t = d[e];
    t  &&  t.indexOf(":") < 0  &&  (d[e] = "furniture:".concat(t))
}
const u = {

    XLength: E.ConvertToMeter(e.unit, a.xLen),
    YLength: E.ConvertToMeter(e.unit, a.yLen),
    ZLength: E.ConvertToMeter(e.unit, a.zLen),
    colors: h,
    model: l,
    modelTexture: l.textureUrl,
    model3d: l.modelBinaryUrl  ||  l.modelNormalizedUrl  ||  l.modelUrl,
    top: t.top ? t.top : void 0,
    front: t.front,
    variations: c,
    variationId: function(e, t) {

        let i = "";
        return e.length > 0  &&  t  &&  e.every((e => e.id  ! ==   t  ||  (i = e.id, !1))),
        i
    }(c, t.id),
isScalable: E.getAttribute(t, "isScalable", "bool", !1),
isSearchable: E.getAttribute(t, "isSearchable", "bool", !0),
dwgFile: d,
snapPlaneUrl: l.snapPlaneUrl,
components: E.getAttribute(t, "modelComponents", "array", []),
defaultHeight: E.ConvertToMeter(e.unit, E.getAttribute(t, "defaultHeight", "number", 0)),
bomCategoryId: function(e) {

    let t;
    const i = E.getAttribute(e, "materials");
    if (i) {

        const e = new RegExp(".*\\(\\(([0-9]*)\\)\\)").exec(i);
        e  &&  e.length  >=  2  &&  (t = parseInt(e[1]))
    }
return t
}(t),
normalizedOffset: {

    x: 0,
    y: 0,
    z: 0
},
hasHandle: E.getAttribute(t, "hasHandle", "bool", !1),
extension: i,
defaultPocketMaterialUrl: l.defaultPocketMaterialUrl,
isFromEnterprise: E.getAttribute(t, "isFromEnterprise", "bool", !1)
};
if (e.contentType.isTypeOf(g.ext_ConcealedWorkSymboled)) {

    let i = E.getAttribute(t, "svgFile");
    !i  &&  _.HSConstants.Resources  &&  (e.contentType.isTypeOf(g.Switch) ? i = _.HSConstants.Resources.svgs.default_switch_symbol : e.contentType.isTypeOf(g.Socket) ? i = _.HSConstants.Resources.svgs.default_socket_symbol : e.contentType.isTypeOf(g.Water) ? i = _.HSConstants.Resources.svgs.default_water_symbol : e.contentType.isTypeOf([g.WeakBox, g.DistributionBox])  &&  (i = _.HSConstants.Resources.svgs.default_elecbox_symbol)),
    u.top = i
}
if (Object.assign(e, u), r) try {

    e.userFreeData = "string"  ==  typeof r ? JSON.parse(r) : r
} catch (t) {

e.userFreeData = {
}
}
return e
}
static updateMeta(e, t, i, n, s) {

    var o;
    const r = [];
    if (r.push(E.getExtension(t, n, e.unit)), null   == =  (o = t.model)  ||  void 0   == =  o ? void 0 : o.customFileUrl) {

        const e = t.model.customFileUrl;
        r.push(_.NWTK.ajax.get(e))
    }
return Promise.all(r).then((o => {

    var r;
    const a = o[0],
    l = null   == =  (r = o[1])  ||  void 0   == =  r ? void 0 : r.data;
    return H.updateContentMeta(e, t, a, i, n, s, l)
}))
}
}
class b extends H {

    constructor() {

        super(...arguments),
        this.hasPocket = !1
    }
static create(e) {

    const t = new b;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i) {

    let n = super.updateMeta(e, t, i);
    return n = n.then((e => b.updateOpeningMeta(e, t, i))),
    n
}
static updateOpeningMeta(e, t, i) {

    let n;
    try {

        n = function(e, t) {

            if (!Array.isArray(e)  ||  e.length < 1) return;
            const i = e[0];
            if ("string"  !=  typeof i) return;
            const n = i.split(/\s+/),
            s = /^([A-Za-z]*)(-?\d+\.?\d*)/;
            return n.map((function(e) {

                const i = e.split(/\s*, \s*/),
                n = s.exec(i[0]),
                o = n[1];
                return i[0] = n[2], o + i.map((function(e) {

                    return E.ConvertToMeter(t, e)
                })).join(", ")
        })).join(" ")
}(E.getAttribute(t, "ProductProfile", "array"), e.unit)
} catch (e) {

n = void 0
}
const s = E.getAttribute(t, "ProductProfileConfig", "json");
s  &&  function(e, t) {

    e  &&  e.parameters  &&  e.parameters.forEach((function(e) {

        const i = e.defaultValue;
        void 0  ! ==   i  &&  (e.defaultValue = E.ConvertToMeter(t, i))
    }))
}(s, e.unit);
const o = !e.contentType.isTypeOf(g.WallOpening),
r = e.contentType.isTypeOf(g.AirConditionHoleOpening),
a = {

    top: E.getAttribute(t, "svgFile"),
    front: t.front,
    profile: n  ||  t.profile,
    profileConfig: s,
    hasPocket: E.getAttribute(t, "hasPocket", "bool", !r  &&  o),
    isScalable: !r
};
E.getAttribute(t, "wallHole", "bool", !1)  &&  Object.assign(a, {

    modelTexture: "",
    model3d: ""
}),
r  &&  (a.defaultHeight = 2.1),
Object.assign(e, a);
const l = E.getAttribute(t, "pocketMaterial", "string", void 0);
return l  &&  l.length > 0 ? i.getProductBySeekId(l[0]).then((t => (e.defaultPocketMaterial = t, e))) : e
}
}
var A;
! function(e) {

    e.texture = "texture",
    e.color = "color",
    e.blend = "blend"
}(A  ||  (A = {
}));
class D extends T {

    constructor() {

        super(...arguments),
        this.tileSize_x = 0,
        this.tileSize_y = 0,
        this.textureUrl = "",
        this.color = 16777215
    }
static create(e) {

    const t = new D;
    return Object.assign(t, super.getMetaProps(e)),
    t.isTransparent = !1,
    t
}
static updateMeta(e, t) {

    let i = 100,
    n = 100;
    if (t.tileSize) {

        const e = t.tileSize;
        if (e.includes(", ")) {

            const t = e.split(", "),
            s = Number(t[0]),
            o = Number(t[1]);
            s > 0  &&  o > 0  &&  (i = s, n = o)
        } else {

        const t = Number(e);
        t > 0  &&  (i = n = t)
    }
}
const s = {

    tileSize_x: E.ConvertToMeter(e.unit, i),
    tileSize_y: E.ConvertToMeter(e.unit, n),
    textureUrl: t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "",
    color: 16777215
};
if (t.model  &&  t.model.normalTextureUrl  &&  (s.normalTexture = t.model.normalTextureUrl, s.normalTileSize_x = s.tileSize_x, s.normalTileSize_y = s.tileSize_y), e.contentType.isTypeOf(g.ext_wallpaper)) {

    let i = 100,
    n = 100;
    const o = E.getAttribute(t, "unitSize");
    void 0  ! ==   o  &&  2   == =  o.length  &&  (i = Number.parseInt(o[0]), n = Number.parseInt(o[1])),
    s.unitSize_x = E.ConvertToMeter(e.unit, i),
    s.unitSize_y = E.ConvertToMeter(e.unit, n)
}
e.contentType.isTypeOf(g.KitchenCeiling3d)  &&  (s.attrBaseline = t.baseline  &&  Number.parseInt(t.baseline), t.model  &&  t.model.iso3dCeilingView  &&  (s.textureUrl = t.model.iso3dCeilingView), s.tileSize_x = e.XLength, s.tileSize_y = e.YLength);
const o = E.getAttributeById(t, "attr-is-transparent");
s.isTransparent = !(!o  ||  "true"  !=  o);
const r = E.getAttribute(t, "AssetType");
if (r  &&  e.contentType.isTypeOf(g.Paint)) {

    s.color = Number.parseInt(r[0]),
    s.colorGroup = r[1],
    s.colorMode = A.color,
    s.textureUrl = "";
    const e = E.getAttribute(t, "ColorNumber");
    e  &&  (s.colorNumber = Number.parseInt(e[0]));
    const i = E.getAttribute(t, "Color Code");
    i  &&  (s.displayName = i[0])
}
if (r  &&  e.contentType.isTypeOf(g.ext_all_seamfiller)) {

    const i = [g.Sealant];
    if (e.contentType.isTypeOf(i)) {

        let e = E.getAttribute(t, "ModelColorArray");
        if (e) {

            let t = JSON.parse(e[0]);
            s.color = E.convertHLSTORGB(t.color)
        }
} else s.color = Number.parseInt(r[0])  ||  16438391,
s.colorNumber = E.getAttribute(t, "ColorNumber")  ||  "象牙金";
const n = E.getAttribute(t, "Color Code");
n  &&  (s.displayName = n[0])
}
let a = E.getAttribute(t, "铺法", "array");
a  &&  a[0]  &&  a[0].id  &&  (s.patternType = a[0].id);
const l = E.getAttributeById(t, "attr-material-hdtype");
l  &&  (s.hdType = l);
const c = E.getAttribute(t, "multifacetType");
return c  &&  (s.multifacet = c),
Object.assign(e, s),
e
}
}
class I extends T {

    constructor() {

        super(...arguments),
        this.tileSize_x = 0,
        this.tileSize_y = 0,
        this.textureUrl = "",
        this.refSeekIds = [],
        this.refTextureUrls = [],
        this.patternType = ""
    }
static create(e) {

    const t = new I;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t) {

    var i;
    const n = {
    };
let s = 100,
o = 100;
if (t.tileSize) {

    const e = t.tileSize;
    if (e.includes(", ")) {

        const t = e.split(", "),
        i = Number(t[0]),
        n = Number(t[1]);
        i > 0  &&  n > 0  &&  (s = i, o = n)
    } else {

    const t = Number(e);
    t > 0  &&  (s = o = t)
}
}
n.tileSize_x = E.ConvertToMeter(e.unit, s),
n.tileSize_y = E.ConvertToMeter(e.unit, o),
n.textureUrl = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
let r = [],
a = [];
if (t.extension.reference.data.references.forEach((function(e) {

    const t = e.product;
    r.push(t.id);
    const i = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
    a.push(i)
}), this), null   == =  (i = e.userFreeData.pave)  ||  void 0   == =  i ? void 0 : i.continuous) {

const i = e.userFreeData.pave.continuous,
n = [];
t.extension.reference.data.references.forEach((e => {

    const t = E.getAttributeById(e.product, "attr-multiple-tile-orderUid");
    (null  ==  t ? void 0 : t[0])  &&  n.push(t[0])
}));
const s = i.orderIds;
if (s  &&  n.length  &&  s.length) {

    const e = s.map((e => n.indexOf(e)));
    r = e.map((e => r[e])),
    a = e.map((e => a[e])),
    delete i.orderIds
}
}
n.refSeekIds = r,
n.refTextureUrls = a;
let l = E.getAttribute(t, "铺法", "array");
return l  &&  l[0]  &&  l[0].id  &&  (n.patternType = l[0].id),
Object.assign(e, n),
e
}
}
class O extends T {

    constructor() {

        super(...arguments),
        this.normalTexture = "",
        this.normalTextureHigh = "",
        this.profileSizeX = 0,
        this.profileSizeY = 0
    }
static create(e) {

    const t = new O;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i) {

    let n = 10,
    s = 10;
    if (t.profileSize) {

        const e = t.profileSize;
        if (e.includes(", ")) {

            const t = e.split(", "),
            i = Number(t[0]),
            o = Number(t[1]);
            i > 0  &&  o > 0  &&  (n = i, s = o)
        } else {

        const t = Number(e);
        t > 0  &&  (n = t, s = t)
    }
}
const o = {

    profile: t.profile,
    profileHigh: t.profileHigh,
    normalTexture: t.model  &&  t.model.normalTextureUrl  ||  "",
    normalTextureHigh: t.model  &&  t.model.normalHighTextureUrl  ||  "",
    profileSizeX: E.ConvertToMeter(e.unit, n),
    profileSizeY: E.ConvertToMeter(e.unit, s)
};
if (Object.assign(e, o), e.contentType.isTypeOf(g.Cornice)  ||  e.contentType.isTypeOf(g.Baseboard)  ||  e.contentType.isTypeOf(g.WaistlineTiles)  ||  e.contentType.isTypeOf(g.Decoline)  ||  e.contentType.isTypeOf(g.Mitre)) {

    let n = ["extension",
        "reference",
        "data",
        "references",
        "0",
        "product",
        "id"].reduce(((e, t) => e  &&  "object"  ==  typeof e  &&  e[t] ? e[t] : null), t);
    n  &&  i  &&  Object.assign(e.userFreeData, {

        materialMeta: {

            seekId: n
        }
})
}
return e
}
}
class L extends O {

    constructor() {

        super(...arguments),
        this.slotsMap = {
        }
}
static create(e) {

    const t = new L;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t) {

    const i = function(e) {

        return e.split(" ").map((e => {

            const t = e[0],
            i = e.slice(1).split(", ");
            return t + i[0] + ", " + i[1]
        })).join(" ")
};
if (e = super.updateMeta(e, t), t.profileParam) {

    const n = t.profileParam,
    s = {

        x: !0,
        y: !0,
        width: !0,
        height: !0
    };
E.traverseObject(n, ((t, i, n, o) => {

    "number"   == =  i  &&  !0   == =  s[n]  &&  (o[n] = E.ConvertToMeter(e.unit, t))
}));
const o = {

    profile: i(t.profile),
    profileSizeX: n.width,
    profileSizeY: n.height,
    slotsMap: n.slots
};
Object.assign(e, o)
}
return e.profile = i(e.profile),
e
}
}
const k = {

    NoDripEdge: "noDripEdge",
    Backsplash: "backsplash",
    TopLine: "topLine",
    LightLine: "lightLine",
    ToeKick: "toeKick",
    WrapToekick: "wraptoekick"
};
Object.freeze(k);
const R = {

    DOOR: "door",
    HANDLE: "handle",
    SINK: "sink",
    VENTILATION: "ventilation",
    COOKTOP: "cooktop"
};
Object.freeze(R);
class F extends H {

    constructor() {

        super(...arguments),
        this.parts = {

            body: new T,
            doors: {
            },
        handles: {
        },
    attachment: new T
},
this.counterTop = new T,
this.moldings = [],
this.doorPlanes = {
},
this.ungroupable = !1
}
static create(e) {

    const t = new F;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static getLogger() {

    return _.log.logger("Meta.HSCatalog.CustomizedCabinetMeta")
}
static updateMeta(e, t, i, n) {

    let s = super.updateMeta(e, t, i);
    return s = s.then((e => F.updateCustomizedCabinetMeta(e, t, i, n))),
    s
}
static updateCustomizedCabinetMeta(e, t, i, n) {

    const s = JSON.parse(JSON.stringify(t));
    return s.id = "cabinetbody_" + s.id,
    delete s.extension,
    s.attributes.find((function(e) {

        return "ContentType"   == =  e.name
    })).values[0].value = g.CustomizedCabinet + "/" + g.CabinetBody,
Promise.all([n(s), i.getDefaultItem()]).then((function(t) {

    const i = t[0],
    n = e.extension  ||  {
    },
s = t[1],
o = n.references  ||  [],
r = {
};
n.objInfo  &&  n.objInfo.planes  &&  Object.entries(n.objInfo.planes).forEach((e => {

    const t = e[0],
    i = e[1].points;
    r[t] = i
}));
const a = {
},
l = {
};
let c;
o.forEach((function(e) {

    const t = e.tags[1];
    if (t  &&  !r[t]) return;
    const i = e.tags[0],
    n = e.product;
    switch (i) {

        case R.DOOR:
        a[t] = n;
        break;
        case R.HANDLE:
        l[t] = n;
        break;
        case R.SINK:
        case R.VENTILATION:
        case R.COOKTOP:
        c = n
    }
}));
const h = f;
Object.keys(r).forEach((function(t) {

    if (!a[t])
    if (t.startsWith("cbnt_dr")) a[t] = s[h.CabinetDoor];
    else if (t.startsWith("cbnt_dw")) a[t] = s[h.CabinetDrawer];
    else if (t.startsWith("cbnt_fd")) a[t] = s[h.CabinetFlipDoor];
    else if (t.startsWith("cbnt_stlr")) a[t] = s[h.CabinetSterilizer];
    else {

        if (!t.startsWith("cbnt_decopanel")) {

            const i = "Unknown door plane id detected: " + t + " for product " + e.id;
            return void F.getLogger().error(i, {

                errorStack: new Error(i),
                description: "updateCustomizedCabinetMeta抛错"
            })
    }
a[t] = s[h.CabinetDecoPanel]
}!l[t]  &&  F._isNeedHandle(a[t])  &&  (l[t] = s[h.CabinetHandle])
}));
const d = F.sortByKey(a),
u = F.sortByKey(l);
let p;
const m = [];
return e.contentType.isTypeOf(g.ext_CabinetWithCountertop)  &&  (p = s[h.CabinetCounterTop], m.push({

    type: k.Backsplash,
    molding: s[h.CabinetBackSplash]
}), m.push({

type: k.NoDripEdge,
molding: s[h.CabinetNoDripEdge]
})), e.contentType.isTypeOf(g.ext_CabinetWithToeKick)  &&  m.push({

type: k.ToeKick,
molding: s[h.CabinetToeKick],
material: s[h.CabinetToeKickMaterial]
}), Object.assign(e, {

parts: {

    body: i,
    doors: d,
    handles: u,
    attachment: c
},
counterTop: p,
moldings: m,
doorPlanes: r,
ungroupable: !1
}), e
}))
}
static _isNeedHandle(e) {

    return !e.hasHandle  &&  e.contentType.isTypeOf([g.CabinetDoor, g.CabinetDrawer, g.CabinetFlipDoor])
}
static sortByKey(e) {

    const t = {
    };
return Object.entries(e).sort((function(e, t) {

    return e[0] < t[0] ? -1 : e[0]   == =  t[0] ? 0 : 1
})).forEach((function(e) {

t[e[0]] = e[1]
})),
t
}
}
class V extends T {

    static create(e) {

        const t = new V;
        return Object.assign(t, super.getMetaProps(e)),
        t
    }
static updateMeta(e, t, i, n) {

    return new Promise((i => {

        t.model  &&  t.model.baseUrl ? _.NWTK.ajax.get(encodeURI(E.getCNameURL(t.model.baseUrl))).then((t => {

            e.userFreeData.raw = t.raw, i(e)
        })) : i(e)
})).then((e => {

e.userFreeData.raw  &&  (e.userFreeData = n(e.userFreeData.raw));
let t = e.userFreeData.resources;
return t  &&  t instanceof Array ? i.getProductsBySeekIds(t).then((function(t) {

    return e.productDataById = t, Promise.resolve(e)
})) : Promise.resolve(e)
}))
}
}
class N extends H {

    constructor() {

        super(...arguments),
        this.pAssemblyVersion = 0,
        this.productDataById = {
        }
}
static create(e) {

    const t = new N;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i, n, s) {

    let o = super.updateMeta(e, t, i, n, s);
    e.pAssemblyVersion = E.getAttribute(t, "PAssemblyVersion", "number", 0),
    e.packageUrl = t.model.packageUrl;
    const r = t.extension  &&  t.extension.reference ? t.extension.reference.data.references : null;
    return r  &&  2   == =  r.length ? r.forEach((function(t, i, n) {

        "CabinetDoorAssembly"   == =  n[i].tags[0] ? e.doorUrl = t.product.model.baseUrl : "CabinetBodyAssembly"   == =  n[i].tags[0]  &&  (e.bodyUrl = t.product.model.baseUrl)
    })) : r  &&  1   == =  r.length  &&  (e.bodyUrl = t.extension.reference.data.references[0].product.model.baseUrl),
o = o.then((e => {

    let t = [];
    return t.push(_.NWTK.ajax.get(encodeURI(E.getCNameURL(e.packageUrl)))), e.bodyUrl  &&  t.push(_.NWTK.ajax.get(encodeURI(E.getCNameURL(e.bodyUrl)))), e.doorUrl  &&  t.push(_.NWTK.ajax.get(encodeURI(E.getCNameURL(e.doorUrl)))), Promise.all(t).then((t => {

        const n = t[0].raw ? E.encodedToObj(t[0].raw) : t[0];
        e.bodyUrl  &&  n.assemblies[0]  &&  (n.assemblies[0].json = t[1].raw ? E.encodedToObj(t[1].raw) : t[1]), e.doorUrl  &&  n.assemblies[1]  &&  (n.assemblies[1].json = t[2].raw ? E.encodedToObj(t[2].raw) : t[2]);
        let s = E.getPAssemblyPackageResourceIDs(n);
        return i.getProductsBySeekIds(s).then((function(t) {

            e.userFreeData = n, n  &&  n.assemblies  &&  n.assemblies[0].json  &&  n.assemblies[0].json.localId  &&  (e.userFreeData.localId = n.assemblies[0].json.localId), e.productDataById = t;
            const s = n.assemblies[0].peerSnappingObjects;
            if (s) {

                e.userFreeData.peerSnappingObjects = JSON.parse(JSON.stringify(s));
                let t = s.map((e => e.seekId  ||  e));
                return i.getProductsBySeekIds(t).then((function(t) {

                    return n.assemblies[0].peerSnappingObjects.metaById = t, e
                }))
        }
    return e
}))
}))
})),
o
}
}
class U extends H {

    constructor() {

        super(...arguments),
        this.pAssemblyVersion = 0
    }
static create(e) {

    const t = new U;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i, n, s) {

    let o = super.updateMeta(e, t, i, n, s);
    return e.pAssemblyVersion = E.getAttribute(t, "PAssemblyVersion", "number", 0),
    o = o.then((function(e) {

        return e.model  &&  e.model.baseUrl ? _.NWTK.ajax.get(encodeURI(E.getCNameURL(e.model.baseUrl))).then((t => (e.userFreeData  ||  (e.userFreeData = {
        }), e.userFreeData.raw = t.raw, e))) : Promise.resolve(e)
})).then((e => {

if (e.userFreeData  &&  e.userFreeData.raw) {

    const t = E.encodedToObj(e.userFreeData.raw);
    e.userFreeData = t
}
let t = e.userFreeData ? e.userFreeData.resources : void 0;
return t  &&  t instanceof Array ? i.getProductsBySeekIds(t).then((function(t) {

    if (e.productDataById = t, e.userFreeData.assemblies) {

        const t = e.userFreeData.assemblies[0].peerSnappingObjects;
        if (t) {

            let n = t.map((e => e.seekId  ||  e));
            return i.getProductsBySeekIds(n).then((() => e))
        }
}
return e
})) : Promise.resolve(e)
})),
o
}
}

function z(e, t, i, n) {

    return new(i  ||  (i = Promise))((function(s, o) {

        function r(e) {

            try {

                l(n.next(e))
            } catch (e) {

            o(e)
        }
}

function a(e) {

    try {

        l(n.throw(e))
    } catch (e) {

    o(e)
}
}

function l(e) {

    var t;
    e.done ? s(e.value) : (t = e.value, t instanceof i ? t : new i((function(e) {

        e(t)
    }))).then(r, a)
}
l((n = n.apply(e, t  ||  [])).next())
}))
}
var B,
G,
W,
j,
q,
K;
"function"  ==  typeof SuppressedError  &&  SuppressedError,
function(e) {

    e[e.Tile = 0] = "Tile",
    e[e.Stretch = 1] = "Stretch",
    e[e.Mirror = 2] = "Mirror",
    e[e.NotSpecify = 3] = "NotSpecify"
}(B  ||  (B = {
})),
function(e) {

    e[e.BaseNode = 1] = "BaseNode",
    e[e.FlatMesh = 2] = "FlatMesh",
    e[e.PresetModel = 3] = "PresetModel"
}(G  ||  (G = {
})),
function(e) {

    e[e.Extruding = 1] = "Extruding"
}(W  ||  (W = {
})),
function(e) {

    e[e.mm = 1] = "mm"
}(j  ||  (j = {
}));
class X extends T {

    static create(e) {

        const t = new X;
        return Object.assign(t, super.getMetaProps(e)),
        t
    }
static updateMeta(e, t) {

    var i;
    const n = t.boundingBox ? t.boundingBox : {

        xLen: 100,
        yLen: 100,
        zLen: 100
    };
return (null   == =  (i = t.model)  ||  void 0   == =  i ? void 0 : i.productJsonUrl) ? fetch(t.model.productJsonUrl).then((e => e.json())).then((t => z(this, void 0, void 0, (function*() {

    const i = {
    };
i.originData = t;
const s = yield X.resolveOriginData(t);
i.modelMetaInfo = s.modelMetaInfo, i.materialInfo = s.materialInfo;
const o = (i.originData.unit, j.mm, "mm");
return Object.assign(i, {

    XLength: E.ConvertToMeter(o, n.xLen),
    YLength: E.ConvertToMeter(o, n.yLen),
    ZLength: E.ConvertToMeter(o, n.zLen)
}), Object.assign(e, i), Promise.resolve(e)
})))) : (Object.assign(e, {

XLength: E.ConvertToMeter(e.unit, n.xLen),
YLength: E.ConvertToMeter(e.unit, n.yLen),
ZLength: E.ConvertToMeter(e.unit, n.zLen)
}), Promise.resolve(e))
}
static resolveOriginData(e) {

    return z(this, void 0, void 0, (function*() {

        const t = [];
        for (let i = 0; i < e.modelNodes.length; i++) {

            let n = e.modelNodes[i];
            if (n.type   == =  G.BaseNode) {

                const e = {
                };
            e.materialInfo = new Map, yield X.flatMeshes(n.children, e), t.push(e)
        }
}
const i = {

    meta: new Map
},
n = new Map;
return t.forEach((e => {

    var t;
    (null   == =  (t = e.modelMetaInfo)  ||  void 0   == =  t ? void 0 : t.meta)  &&  Array.from(e.modelMetaInfo.meta).forEach((e => {

        i.meta.set(e[0], e[1])
    })), e.materialInfo  &&  Array.from(e.materialInfo).forEach((e => {

    n.set(e[0], e[1])
}))
})), {

modelMetaInfo: i,
materialInfo: n
}
}))
}
static flatMeshes(e, t) {

    var i;
    return z(this, void 0, void 0, (function*() {

        for (let n = 0; n < e.length; n++) {

            const s = e[n];
            if (s.type   == =  G.BaseNode) yield X.flatMeshes(s.children, t);
            else if (s.type   == =  G.PresetModel) yield te.instance().getProductBySeekId(s.modelId).then((e => {

                var i;
                e  &&  ((null   == =  (i = t.modelMetaInfo)  ||  void 0   == =  i ? void 0 : i.meta)  ||  (t.modelMetaInfo = {
                }, t.modelMetaInfo.meta = new Map), t.modelMetaInfo.meta.has(s.modelId)  ||  t.modelMetaInfo.meta.set(s.modelId, e))
        }));
    else if (s.type   == =  G.FlatMesh  &&  (null   == =  (i = s.material)  ||  void 0   == =  i ? void 0 : i.id)) {

        const e = s.material.id;
        if (t.materialInfo.has(e)) continue;
        yield te.instance().getProductBySeekId(e).then((i => {

            i  &&  t.materialInfo.set(e, i)
        }))
}
}
}))
}
}
class Y extends T {

    constructor() {

        super(...arguments),
        this.originalSpaceXLength = 0,
        this.originalSpaceYLength = 0,
        this.originalSpaceZLength = 0,
        this.xSize = 0,
        this.ySize = 0,
        this.zSize = 0,
        this.assets = [],
        this.maxXSize = 1 / 0,
        this.minXSize = 0,
        this.z = 0
    }
static create(e) {

    const t = new Y;
    return Object.assign(t, super.getMetaProps(e)),
    t
}
static updateMeta(e, t, i) {

    return z(this, void 0, void 0, (function*() {

        if (!e.userFreeData.dataUrl) return Promise.reject("dataUrl does not exist!");
        const t = [],
        i = e.userFreeData.dataUrl;
        return t.push(_.NWTK.ajax.get(i)), Promise.all(t).then((t => {

            var i, n, s, o, r;
            const a = t[0];
            return e.xSize = a.xSize, e.ySize = a.ySize, e.zSize = a.zSize, e.originalSpaceXLength = null  ! ==   (i = a.originalSpaceXLength)  &&  void 0  ! ==   i ? i : a.xSize, e.originalSpaceYLength = null  ! ==   (n = a.originalSpaceYLength)  &&  void 0  ! ==   n ? n : a.ySize, e.originalSpaceZLength = null  ! ==   (s = a.originalSpaceZLength)  &&  void 0  ! ==   s ? s : a.zSize, e.assets = a.assets, e.z = a.z, e.maxXSize = null  ! ==   (o = a.maxXSize)  &&  void 0  ! ==   o ? o : 1 / 0, e.minXSize = null  ! ==   (r = a.minXSize)  &&  void 0  ! ==   r ? r : 0, e
        }))
}))
}
}
class Z extends D {

    static updateShapedMeta(e, t, i) {

        var n,
        s;
        const o = super.updateMeta(e, t),
        r = o.userFreeData;
        return (null   == =  (s = null   == =  (n = null  ==  r ? void 0 : r.pave)  ||  void 0   == =  n ? void 0 : n.shaped)  ||  void 0   == =  s ? void 0 : s.pat)  &&  (r.pave.shaped.pat.states = i.map((e => e / 100))),
        o
    }
}
class $ {

    static build(e, t, i, n = []) {

        if (!e) return Promise.reject("missing data");
        if (n.includes(e.id)) return Promise.reject("Circle product reference");
        let s,
        o;
        n.push(e.id);
        const r = _.log.logger("Meta.Builder"),
        a = new m(E.getAttribute(e, "ContentType", "string", e.contentType));
        switch (E.getProductType(e, a)) {

            case S.WallFaceAssembly:
            s = Y.create(e),
            o = Y.updateMeta(s, e, i);
            break;
            case S.PAssemblyPackage:
            s = N.create(e),
            o = Promise.resolve(s),
            o = o.then((s => N.updateMeta(s, e, i, t, n)));
            break;
            case S.PAssembly:
            s = U.create(e),
            o = Promise.resolve(s),
            o = o.then((s => U.updateMeta(s, e, i, t, n)));
            break;
            case S.Assembly:
            s = w.create(e),
            o = w.updateMeta(s, e, i, n);
            break;
            case S.Material:
            if (a.isTypeOf(g.Boundary)) s = P.create(e),
            o = Promise.resolve(s),
            o = o.then((t => P.updateMeta(t, e)));
            else {

                let t = !1;
                if (e.extension  &&  e.extension.reference  &&  e.extension.reference.data  &&  e.extension.reference.data.references) {

                    const i = e.extension.reference.data.references[0];
                    i.tags  &&  "extention_material"   == =  i.tags[0]  &&  (t = !0)
                }
            let i = !1;
            const n = E.getAttributeById(e, "attr-shaped-brick-size");
            n  &&  Array.isArray(n)  &&  n.length > 0  &&  (i = !0),
            t ? (s = I.create(e), o = Promise.resolve(s), o = o.then((t => I.updateMeta(t, e)))) : i ? (s = Z.create(e), o = Promise.resolve(s), o = o.then((t => Z.updateShapedMeta(t, e, n)))) : (s = D.create(e), o = Promise.resolve(s), o = o.then((t => D.updateMeta(t, e))))
        }
    break;
    case S.Profile:
    if (a.isTypeOf(E.getPSegmentLoftContentTypes())) {

        if (e.attributes) {

            let t = e.attributes.find((e => "attr-profile-param"   == =  e.id));
            if (t) {

                let i = JSON.parse(t.free[0]);
                e.profileParam = E.encodedToObj(i.raw)
            }
    }
s = L.create(e),
o = Promise.resolve(s),
o = o.then((t => L.updateMeta(t, e)))
} else s = O.create(e),
o = Promise.resolve(s),
o = o.then((t => O.updateMeta(t, e, i)));
break;
case S.Model:
a.isTypeOf(g.ext_opening) ? (s = b.create(e), o = Promise.resolve(s), o = o.then((function(t) {

    return b.updateMeta(t, e, i)
}))) : a.isTypeOf(g.ext_CabinetBody) ? (s = F.create(e), o = Promise.resolve(s), o = o.then((function(n) {

return F.updateMeta(n, e, i, t)
}))) : a.isTypeOf(g.KitchenCeiling3d) ? (s = H.create(e), o = Promise.resolve(s), o = o.then((s => H.updateMeta(s, e, i, t, n))).then((function(t) {

return D.updateMeta(t, e)
}))) : a.isTypeOf(g.MeshContent) ? (s = X.create(e), o = Promise.resolve(s), o = o.then((t => X.updateMeta(t, e)))) : (s = H.create(e), o = Promise.resolve(s), o = o.then((s => H.updateMeta(s, e, i, t, n))));
break;
case S.ParamPaintTemplate:
s = V.create(e),
o = Promise.resolve(s),
o = o.then((t => V.updateMeta(t, e, i, E.encodedToObj)));
break;
default:
s = T.create(e),
o = Promise.resolve(s)
}
return o = o.then((() => $._metaProcessors.reduce((function(t, i, n) {

    if (!t.contentType) {

        const i = t.toJSON ? JSON.stringify(t.toJSON()) : JSON.stringify(t),
        s = t instanceof T,
        o = `Meta contentType does not exist, meta id is ${
            e.id
        }, meta processor index is ${
        n
    }, constentType is ${
    t.contentType
}, meta is instanceof Meta: ${
s
}, Meta is ${
i
}.`;
r.error(o, {

    errorStack: new Error(o),
    description: "Builder.build.process抛错，meta.contentType不存在"
})
}
return i(t, e)
}), s))).catch((t => {

const i = s.toJSON ? JSON.stringify(s.toJSON()) : JSON.stringify(s),
n = `Meta.Builder.build failed: ${
    t
}, meta id is ${
e.id
}, Meta is ${
i
}.`;
return r.error(n, {

    errorStack: new Error(n),
    description: "Builder.build.process抛错"
}), s
})),
o
}
static addMetaProcessor(e) {

    $._metaProcessors.push(e)
}
}
$._metaProcessors = [],
t.OriginalMetaCreatorType = void 0,
(q = t.OriginalMetaCreatorType  ||  (t.OriginalMetaCreatorType = {
})).Generic = "generic",
q.CustomizedProduct = "customizedProduct",
q.Local = "local",
q.TPZZ = "tpzz",
q.Mesh = "mesh",
t.MetaCreatorType = void 0,
(K = t.MetaCreatorType  ||  (t.MetaCreatorType = {
})).Generic = "generic",
K.LocalMap = "localMap",
K.LocalParse = "localParse",
K.TPZZ = "tpzz",
K.Mesh = "mesh";
class J {

    constructor() {

        this._buildingPromiseById = new Map,
        this._buildingMetasById = new Map,
        this._productMetaBuilder = (e, t) => this.buildProductMeta(e, t)
    }
static instance() {

    return J._instance = J._instance  ||  new J,
    J._instance
}
static registerOriginalMetaCreator(e, t) {

    J._originalMetaCreatorMap.set(e, t)
}
static registerOriginalMetaCreatorSync(e, t) {

    J._originalMetaCreatorSyncMap.set(e, t)
}
static registerMetaCreator(e, t) {

    J._metaCreatorMap.set(e, t)
}
static registerMetaCreatorSync(e, t) {

    J._MetaCreatorSyncMap.set(e, t)
}
_cacheProductMeta(e, t) {

    this._buildingMetasById.set(e, t)
}
deleteBuildingResultCache(e) {

    this._buildingPromiseById.delete(e),
    this._buildingMetasById.delete(e)
}
buildProductMeta(e, t) {

    if (!e) return Promise.reject("failed to build product meta: missing data");
    const i = e.id,
    n = t ? null : this.getBuildingResultCache(i);
    if (n) return n;
    const s = $.build(e, this._productMetaBuilder, te.instance());
    return t  ||  this.cacheBuildingResult(i, s),
    s
}
buildProductMetaById(e, i = {
}, n, s, o = !1) {

const r = o ? null : this.getBuildingResultCache(e);
if (r) return r;
let a,
l;
"string"  ==  typeof n  &&  (a = J._originalMetaCreatorMap.get(n)),
a  ||  (a = J._originalMetaCreatorMap.get(t.OriginalMetaCreatorType.Generic)),
"string"  ==  typeof s  &&  (l = J._metaCreatorMap.get(s)),
l  ||  (l = J._metaCreatorMap.get(t.MetaCreatorType.Generic)),
i.id  ||  (i.id = e);
const c = _.log.logger("Meta.Manager"),
h = a(i).then((t => {

    if (t) return l(t);
    {

        const t = `Failed to get original meta for id: ${
            e
        }`;
    c.error(t, {

        errorStack: new Error(t),
        description: "获取的原始meta为空"
    })
}
}));
return o  &&  !i.updateCache  ||  this.cacheBuildingResult(e, h),
h
}
buildProductMetaByIdSync(e, i, n, s, o = !1) {

    const r = o ? null : this.getBuildingProductMeta(e);
    if (r) return r;
    let a,
    l;
    "string"  ==  typeof n  &&  (a = J._originalMetaCreatorSyncMap.get(n)),
    a  ||  (a = J._originalMetaCreatorSyncMap.get(t.OriginalMetaCreatorType.Local)),
    "string"  ==  typeof s  &&  (l = J._MetaCreatorSyncMap.get(s)),
    l  ||  (l = J._MetaCreatorSyncMap.get(t.MetaCreatorType.LocalMap));
    const c = l(a(i));
    return o  ||  this._cacheProductMeta(e, c),
    c
}
cacheBuildingResult(e, t) {

    this._buildingPromiseById.set(e, t),
    t.then((t => {

        t  &&  this._cacheProductMeta(e, t), this._buildingPromiseById.delete(e)
    })).catch((t => {

    console.error(t.message), this.deleteBuildingResultCache(e)
}))
}
getBuildingResultCache(e) {

    const t = this.getBuildingProductMeta(e);
    return t ? Promise.resolve(t) : this._buildingPromiseById.get(e)
}
getBuildingProductMeta(e) {

    return this._buildingMetasById.get(e)
}
}
J._originalMetaCreatorMap = new Map,
J._originalMetaCreatorSyncMap = new Map,
J._metaCreatorMap = new Map,
J._MetaCreatorSyncMap = new Map,
J.registerOriginalMetaCreator(t.OriginalMetaCreatorType.Generic, (e => _.NWTK.api.catalog.getProductById(e.id))),
J.registerOriginalMetaCreator(t.OriginalMetaCreatorType.CustomizedProduct, (e => _.NWTK.api.catalog.getCustomizedProduct(e.id))),
J.registerOriginalMetaCreator(t.OriginalMetaCreatorType.Local, (e => Promise.resolve(e.data))),
J.registerOriginalMetaCreatorSync(t.OriginalMetaCreatorType.Local, (e => e.data)),
J.registerMetaCreator(t.MetaCreatorType.Generic, (e => J.instance().buildProductMeta(e, !0))),
J.registerMetaCreatorSync(t.MetaCreatorType.LocalMap, (e => {

    let t = new T;
    for (let [i, n] of Object.entries(e)) "contentType"   == =  i ? t.contentType = new m(n) : t[i] = n;
    return t.seekId  ||  (t.seekId = t.id), t
})),
J.registerMetaCreatorSync(t.MetaCreatorType.LocalParse, (e => T.create(e)));
class Q {

    getCategoryTree(e, t) {

        return Promise.resolve()
    }
getProductById(e, t) {

    return Promise.resolve()
}
getRelatedProductsById(e) {

    return Promise.resolve([])
}
filterCategories(e, t) {

    return e
}
}
class ee extends Q {

    getCategoryTree(e, t) {

        return _.NWTK.api.catalog.getCategoryTree(e, t)
    }
getProductById(e, t) {

    return _.NWTK.api.catalog.getProductById(e, t)
}
getCustomizedProductById(e) {

    return _.NWTK.api.catalog.getCustomizedProduct(e)
}
getRelatedProductsById(e) {

    return _.NWTK.api.catalog.getProductVariation(e)
}
filterCategories(e, t) {

    var i = function(e, t) {

        return !!e.categoryTypes  &&  e.categoryTypes.some((function(e) {

            return t.includes(e)
        }))
},
n = function(e, t) {

    i(e, t)  ||  (e.categories.forEach((function(e) {

        n(e, t)
    })), e.categories = e.categories.filter((function(e) {

    return e.categories.length > 0  ||  i(e, t)
})))
},
s = function(e, t, n) {

    var o = e.categories.length;
    e.categories.forEach((function(e) {

        s(e, t, n)
    })),
e.categories = e.categories.filter((function(e) {

    var s = !i(e, t),
    o = n.includes(e.id);
    return s  &&  !o
})),
0   == =  e.categories.length  &&  0  ! ==   o  &&  n.push(e.id)
},
o = function(e) {

    e.categories = e.categories.map((function(e) {

        return o(e), 1   == =  e.categories.length  &&  e.categoryTypes  &&  !e.categoryTypes.includes(r.MyFavorites) ? e.categories[0] : e
    }))
};
if (!e  ||  0   == =  e.length) return e;
var a = {

    categories: e,
    categoryTypes: []
};
return t.include  &&  n(a, t.include),
t.exclude  &&  s(a, t.exclude, []),
a.categories.forEach(o),
a.categories
}
}
class te {

    constructor() {

        this._metaManager = J.instance(),
        this._relatedProductsBySeekId = new Map,
        this._familyDataByFamilyId = new Map,
        this._defaultItemsPromise = void 0,
        this._attributesPromise = void 0,
        this.categoryMapping = new Map,
        this.categoryColorMapping = new Map,
        this.reversedCategoryMapping = new Map,
        this._categoryProductBuilder = void 0
    }
static instance() {

    return te._instance = te._instance  ||  new te,
    te._instance.categoryProductBuilder  ||  (te._instance.categoryProductBuilder = new ee),
    te._instance
}
static getLogger() {

    return _.log.logger("Meta.Catalog.Manager")
}
get categoryProductBuilder() {

    return this._categoryProductBuilder
}
set categoryProductBuilder(e) {

    this._categoryProductBuilder = e
}
getProductBySeekId(e, t = {
}, i, n, s = !1) {

return e ? this._metaManager.buildProductMetaById(e, t, i, n, s) : Promise.reject("invalid seekId")
}
getProductBySeekIdSync(e, t, i, n, s = !1) {

    if (e) return this._metaManager.buildProductMetaByIdSync(e, t, i, n, s);
    {

        const e = "invalid seekId";
        te.getLogger().error(e, {

            errorStack: new Error(e),
            description: "seekId不存在"
        })
}
}
getCustomizedProductById(e) {

    return e ? this._metaManager.buildProductMetaById(e, void 0, t.OriginalMetaCreatorType.CustomizedProduct) : Promise.reject("invalid seekId")
}
getRelatedProductsById(e) {

    if (!e) return Promise.reject("invalid seekId");
    if (this._relatedProductsBySeekId.has(e)) return this._relatedProductsBySeekId.get(e);
    if (this._categoryProductBuilder) {

        const t = this._categoryProductBuilder.getRelatedProductsById(e);
        return this._relatedProductsBySeekId.set(e, t),
        t
    }
}
buildProductMeta(e, t) {

    return this._metaManager.buildProductMeta(e, t)
}
_cacheBuildingResult(e, t) {

    this._metaManager.cacheBuildingResult(e, t)
}
_getBuildingResultCache(e) {

    return this._metaManager.getBuildingResultCache(e)
}
_isBuildingResultCached(e) {

    return !!this._getBuildingResultCache(e)
}
getBuildingProductMeta(e) {

    return this._metaManager.getBuildingProductMeta(e)
}
deleteBuildingResultCache(e) {

    return this._metaManager.deleteBuildingResultCache(e)
}
getProductsBySeekIds(e, i = !1, n = !1) {

    if (!e) return Promise.resolve({
    });
const s = [],
o = [];
for (let r of e) {

    if (!r  ||  "string"  !=  typeof r) continue;
    const e = r.split("/");
    let a = t.OriginalMetaCreatorType.Generic,
    l = t.MetaCreatorType.Generic,
    c = r;
    if (e.length  >=  3) a = e[0],
    l = e[1],
    c = e[2];
    else if (1  ! ==   e.length) {

        const e = i ? Promise.resolve() : Promise.reject("failed to preload product meta: " + c);
        s.push(e)
    }
if (!n) {

    const e = this._getBuildingResultCache(c);
    if (e) {

        s.push(Promise.resolve(e));
        continue
    }
}
if (a   == =  t.OriginalMetaCreatorType.Generic  &&  l   == =  t.MetaCreatorType.Generic) o.push(c);
else {

    const e = this.getProductBySeekId(c, void 0, a, l).catch((e => {

        const t = e.stack  ||  JSON.stringify(e);
        return i ? Promise.resolve() : Promise.reject(`failed to preload product meta: ${
            c
        } with error: ${
        t
    }`)
}));
s.push(e)
}
}
const r = new Map,
a = Date.now(),
l = o.length > 0 ? _.NWTK.api.catalog.getProductsByIds(o).then((e => {

    const t = Date.now() - a;
    te.getLogger().info(`Time of getting product list is: ${
        t
    } ms`, !0), e.forEach((e => {

    r.set(e.id, e)
}))
})).catch((e => {

let t = e.stack  ||  JSON.stringify(e);
throw t = `Failed to get product list with error: ${
    t
}`, te.getLogger().error(t, {

errorStack: new Error(t),
description: "NWTK.api.catalog.getProductsByIds抛错"
}), e
})) : Promise.resolve();
for (let e of o) {

    const t = l.then((() => {

        const t = r.get(e);
        if (!t) return i ? Promise.resolve() : Promise.reject("failed to preload product meta: " + e);
        if (!t.id) {

            const i = `Original meta of ${
                e
            } is invalid, meta is: ${
            JSON.stringify(t)
        }.`;
    te.getLogger().error(i, {

        errorStack: new Error(i),
        description: "获取的原始meta不合法，meta.id不存在"
    })
}
return this.buildProductMeta(t, !0)
}));
this._cacheBuildingResult(e, t),
s.push(t)
}
return Promise.all(s).then((e => {

    var t = {
    };
return e.forEach((e => {

    e  &&  (t[e.seekId] = e)
})), t
}))
}
preloadProducts(e) {

    var t = e.filter((e => !("string"  ==  typeof e  &&  !e.match(/^[A-F0-9]{
        8
    }(-[A-F0-9]{
    4
}){
3
}-[A-F0-9]{
12
}/gi)  ||  this._isBuildingResultCached(e))));
if (0   == =  t.length) return t;
var i = {
};
t.forEach((function(e) {

    i[e] = !0
}));
var n = Object.keys(i),
s = new Map,
o = _.NWTK.api.catalog.getProductsByIds(n).then((function(e) {

    e.forEach((function(e) {

        s.set(e.id, e)
    }))
}));
return n.forEach((e => {

    const t = o.then((() => {

        const t = s.get(e);
        return t ? this.buildProductMeta(t, !0) : Promise.reject("failed to preload product meta: " + e)
    }));
this._cacheBuildingResult(e, t)
})),
n
}
getProductFamilyData(e) {

    return e ? this.getProductBySeekId(e).then((e => {

        if (!e) return Promise.resolve({
        });
    var t = e.families;
    if (!t  ||  0   == =  t.length) return Promise.resolve({
    });
var i = t[0];
if (!this._familyDataByFamilyId.has(i)) {

    var n = {

        familyTree: {
        },
    products: []
};
this._familyDataByFamilyId.set(i, _.NWTK.api.catalog.getFamilyTree(i).then((e => {

    n.familyTree = this._buildFamilyMeta(e);
    var t = [],
    s = function(e) {

        var i = e.families;
        i  &&  0  ! ==   i.length ? i.forEach((function(e) {

            s(e)
        })) : t.push(e.id)
};
return s(n.familyTree), console.assert(this._familyDataByFamilyId.has(i)), t.forEach((e => {

    this._familyDataByFamilyId.set(e, this._familyDataByFamilyId.get(i))
})), _.NWTK.api.catalog.getProductsByFamilyIds(t)
})).then((e => {

var t = n.products,
i = {
};
e.forEach((function(e) {

    e.products.forEach((function(e) {

        i[e.id] = e
    }))
}));
var s = Object.keys(i).map((e => this.buildProductMeta(i[e], void 0).then((e => {

    e  &&  t.push(e)
}))));
return Promise.all(s)
})).then((function() {

return n
})))
}
return this._familyDataByFamilyId.get(i)
})) : Promise.reject("missing seekId")
}
_buildFamilyMeta(e) {

    return {

        id: e.id,
        name: e.name,
        logo: e.logo,
        families: e.categories.map((e => this._buildFamilyMeta(e)))
    }
}
getDefaultItem(e) {

    return this._defaultItemsPromise  ||  (this._defaultItemsPromise = _.NWTK.api.catalog.getDefaultProducts().then((e => {

        var t = {
        };
    return Object.entries(e).forEach((e => {

        t[e[0]] = this.buildProductMeta(e[1], void 0)
    })), t
})).then((e => {

var t = {
},
i = Object.keys(e);
return Promise.all(Object.values(e)).then((function(e) {

    return e.forEach((function(e, n) {

        t[i[n]] = e
    })), t
}))
}))),
this._defaultItemsPromise.then((function(t) {

    return e ? t[e]  ||  Promise.reject("Default item for category type:" + e + " is not found.") : t
}))
}
getAttributes() {

    if (this._attributesPromise) return this._attributesPromise;
    const e = _.NWTK.api.catalog.getAttributes().then((e => this._buildAttributes(e)), (e => (this._attributesPromise = void 0, Promise.reject(e))));
    return this._attributesPromise = e,
    e
}
addProduct(e, t) {

    return t = t  ||  {
    },
this.buildProductMeta(e, t.skipCache)
}
getAttribute(e) {

    return this.getAttributes().then((function(t) {

        return t[e]
    }))
}
_buildAttributes(e) {

    var t = {
    };
return e  &&  e.forEach((function(e) {

    var i = e.internalName  ||  e.name;
    i  &&  (t[i] = e)
})),
t
}
}
class ie {
}
ie.registerProductService = e => {

    _.NWTK.api.catalog.getProductsByIds = t => e.getProductsByIds(t),
    _.NWTK.ajax = {

        get: (t, i) => e.get(t, i),
        post: (t, i, n) => e.post(t, i, n),
        put: (t, i, n) => e.put(t, i, n)
    },
_.NWTK.api.catalog.getProductById = t => e.getProductById(t),
e.getAttributes  &&  (_.NWTK.api.catalog.getAttributes = () => e.getAttributes()),
e.getDefaultProducts  &&  (_.NWTK.api.catalog.getDefaultProducts = () => e.getDefaultProducts())
};
var ne = Object.freeze({

    __proto__: null,
    get Unit() {

        return j
    },
get NodeType() {

    return G
},
get TexturePaveType() {

    return B
}
});
t.Assembly = w,
t.AttributesEnum = n,
t.Boundary = P,
t.Builder = $,
t.CabinetMoldingEnum = k,
t.CategoryProductBuilder = Q,
t.CategoryTypeEnum = r,
t.Content = H,
t.ContentType = m,
t.ContentTypeEnum = g,
t.CustomizedCabinet = F,
t.DefaultItemTypeEnum = f,
t.Extension = C,
t.ExtentionMaterial = I,
t.IMeshContent = ne,
t.Manager = te,
t.Material = D,
t.Meta = T,
t.MetaManager = J,
t.Molding = O,
t.Opening = b,
t.ProductService = ie,
t.ProductTypeEnum = S,
t.RegisterManager = _,
t.SegmentLoft = L,
t.SpaceAssembly = Y,
t.Util = E,
t.VERSION = "0.1.72"
}
