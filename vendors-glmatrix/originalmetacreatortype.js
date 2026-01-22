/**
 * Module: OriginalMetaCreatorType
 * Original ID: 484838
 * Exports: OriginalMetaCreatorType, MetaCreatorType, Assembly, AttributesEnum, Boundary, Builder, CabinetMoldingEnum, CategoryProductBuilder, CategoryTypeEnum, Content, ContentType, ContentTypeEnum, CustomizedCabinet, DefaultItemTypeEnum, Extension, ExtentionMaterial, IMeshContent, Manager, Material, Meta, MetaManager, Molding, Opening, ProductService, ProductTypeEnum, RegisterManager, SegmentLoft, SpaceAssembly, Util, VERSION
 */

(A, t, e) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const g = Object.freeze({

    CouponTypes: "55d5456e-a5d9-4725-970d-1404f8a8f6ab",
    ProductStyle: "9221463d-18ca-4b63-b09b-a2000585a00b"
});
const I = {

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
    AIResult: "airesult",
    AIStyler: "aistyler",
    AIModeler: "aimodeler",
    AIMoodboard: "aimoodboard",
    AIMaterial: "aimaterial",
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
i = {

    ext_material: [I.Color,
        I.Floor,
        I.Tile,
        I.Mosaic,
        I.WallPaper,
        I.Pinhua,
        I.Marble,
        I.SC_2D],
    ext_mixpaint_material: [I.Color,
        I.Floor,
        I.Tile,
        I.Mosaic,
        I.WallPaper,
        I.Pinhua,
        I.Marble,
        I.SC_Advanced2D],
    ext_ceiling_material: [I.SC_Ceiling],
    ext_diy_material: [I.Color,
        I.Floor,
        I.WallPaper,
        I.Marble,
        I.DoorThreshold,
        I.Tile,
        I.Mosaic,
        I.MirrorAndGlass,
        I.SC_DIY_Material,
        I.AIMaterial,
        I.SC_2D],
    ext_mixpaint_mydata_material: [I.Color,
        I.Floor,
        I.WallPaper,
        I.Marble,
        I.DoorThreshold,
        I.Tile,
        I.Mosaic,
        I.MirrorAndGlass,
        I.SC_DIY_Material,
        I.AIMaterial,
        I.SC_MixPaint_Paint_Plan,
        I.SC_2D],
    ext_diy_cornice_material: [I.Color,
        I.BaseboardMaterial,
        I.Tile,
        I.Floor,
        I.Marble,
        I.SC_Cornice_Material],
    ext_pinhua_material: [I.SC_Pinhua],
    ext_customized_pinhua_material: [I.SC_Customized_Pinhua],
    ext_doorThreshold: [I.DoorThreshold,
        I.SC_Door_Threshold],
    ext_opening_pocket: [I.Pocket,
        I.SC_Pocket],
    ext_opening_pocket_material: [I.PocketMaterial,
        I.SC_Pocket_Material],
    ext_baseboard: [I.Baseboard,
        I.SC_Baseboard],
    ext_baseboard_material: [I.SC_Baseboard_Material],
    ext_cornice: [I.Cornice,
        I.SC_Cornice],
    ext_diy_molding: [I.SC_DIY],
    ext_diy_content: [I.SC_DIY_ENV],
    ext_curtain: [I.CurtainCloth,
        I.SC_Curtain],
    ext_curtain_cloth: [I.CurtainCloth,
        I.SC_Curtain_Cloth],
    ext_curtain_screen: [I.CurtainScreen,
        I.SC_Curtain_Screen],
    ext_curtain_rail: [I.CurtainRail,
        I.SC_Curtain_Rail],
    ext_window_sill: [I.SC_WindowSill_Material],
    ext_window_frame: [I.CurtainRail,
        I.SC_Curtain_Rail],
    ext_wainscot: [I.SC_Wainscot_Material],
    ext_cabinet_body_material: [I.SC_Cbnt_Material],
    ext_cabinet_body_material_zb: [I.SC_Cbnt_Material_ZB],
    ext_cabinet_body_material_sjj: [I.SC_Cbnt_Material_SJJ],
    ext_cabinet_door: [I.SC_Cbnt_Door],
    ext_cabinet_door_zb: [I.SC_Cbnt_Door_ZB],
    ext_cabinet_door_sjj: [I.SC_Cbnt_Door_SJJ],
    ext_cabinet_door_material: [I.SC_Cbnt_Material,
        I.SC_Cbnt_Door_Material],
    ext_cabinet_door_material_zb: [I.SC_Cbnt_Door_Material_ZB],
    ext_cabinet_door_material_sjj: [I.SC_Cbnt_Door_Material_SJJ],
    ext_cabinet_countertop_material: [I.SC_Cbnt_Countertop],
    ext_cabinet_countertop_material_zb: [I.SC_Cbnt_Countertop_ZB],
    ext_cabinet_countertop_material_sjj: [I.SC_Cbnt_Countertop_SJJ],
    ext_cabinet_drawer: [I.SC_Cbnt_Drawer],
    ext_cabinet_drawer_zb: [I.SC_Cbnt_Drawer_ZB],
    ext_cabinet_drawer_sjj: [I.SC_Cbnt_Drawer_SJJ],
    ext_cabinet_flipdoor: [I.SC_Cbnt_FlipDoor],
    ext_cabinet_flipdoor_zb: [I.SC_Cbnt_FlipDoor_ZB],
    ext_cabinet_flipdoor_sjj: [I.SC_Cbnt_FlipDoor_SJJ],
    ext_cabinet_handle: [I.SC_Cbnt_Handle],
    ext_cabinet_handle_zb: [I.SC_Cbnt_Handle_ZB],
    ext_cabinet_handle_sjj: [I.SC_Cbnt_Handle_SJJ],
    ext_cabinet_molding_material_zb: [I.SC_Cbnt_Base_Molding_Material_ZB],
    ext_cabinet_molding_material_sjj: [I.SC_Cbnt_Base_Molding_Material_SJJ],
    ext_cabinet_molding_style_zb: [I.SC_Cbnt_Base_Molding_Style_ZB],
    ext_cabinet_molding_style_sjj: [I.SC_Cbnt_Base_Molding_Style_SJJ],
    ext_cabinet_topline_material_sjj: [I.SC_Cbnt_Topline_Material_SJJ],
    ext_cabinet_topline_material_zb: [I.SC_Cbnt_Topline_Material_ZB],
    ext_cabinet_topline_molding_sjj: [I.SC_Cbnt_Topline_Molding_SJJ],
    ext_cabinet_topline_molding_zb: [I.SC_Cbnt_Topline_Molding_ZB],
    ext_cabinet_lightline_molding_sjj: [I.SC_Cbnt_Lightline_Molding_SJJ],
    ext_cabinet_lightline_molding_zb: [I.SC_Cbnt_Lightline_Molding_ZB],
    ext_cabinet_nodripedge_zb: [I.SC_Cbnt_NoDripEdge_ZB],
    ext_cabinet_nodripedge_sjj: [I.SC_Cbnt_NoDripEdge_SJJ],
    ext_cabinet_backsplash_zb: [I.SC_Cbnt_Backsplash_ZB],
    ext_cabinet_backsplash_sjj: [I.SC_Cbnt_Backsplash_SJJ],
    ext_cabinet_appliance: [I.SC_Cbnt_Appliance,
        I.SC_Cbnt_Sink],
    ext_cabinet_appliance_zb: [I.SC_Cbnt_Appliance_ZB],
    ext_cabinet_appliance_sjj: [I.SC_Cbnt_Appliance_SJJ],
    ext_cabinet_barleg: [I.SC_Cbnt_BarLeg],
    ext_cabinet_barleg_sjj: [I.SC_Cbnt_BarLeg],
    ext_basket_sjj: [I.SC_Cbnt_Basket_SJJ],
    ext_wardrobe_slidingdoorleaf_style: [I.SC_Wardrobe_SlidingDoorLeaf],
    ext_wardrobe_mullion_style_sjj: [I.SC_Wardrobe_VFrame_SJJ],
    ext_wardrobe_uptransom_style_sjj: [I.SC_Wardrobe_HFrame_Top_SJJ],
    ext_wardrobe_middletransom_style_sjj: [I.SC_Wardrobe_HFrame_Midlle_SJJ],
    ext_wardrobe_downtransom_style_sjj: [I.SC_Wardrobe_HFrame_Bottom_SJJ],
    ext_wardrobe_uptrack_style_sjj: [I.SC_Wardrobe_Track_Top_SJJ],
    ext_wardrobe_downtrack_style_sjj: [I.SC_Wardrobe_Track_Bottom_SJJ],
    ext_wardrobe_doorcore_style_sjj: [I.SC_Wardrobe_DoorCore_SJJ],
    ext_wardrobe_waistline_style_sjj: [I.SC_Wardrobe_WaistLine_SJJ],
    ext_replace_exclude: [I.SC_Replace_Exclude,
        I.SC_2D],
    ext_replace_cabinet: [I.SC_Cbnt],
    ext_replace_water_electric: [I.SC_Replace_Water_Electric],
    ext_hide_categorys: [I.DoorThreshold,
        I.BaseboardMaterial,
        I.CorniceMaterial,
        I.Pocket,
        I.PocketMaterial,
        I.CurtainScreen,
        I.CurtainRail,
        I.CurtainCloth,
        I.MirrorAndGlass,
        I.SC_Exclude],
    ext_plantmode_exclude: [I.Pocket,
        I.PocketMaterial,
        I.Ceiling,
        I.CeilingLight,
        I.Distributionbox,
        I.Switch,
        I.Socketstrong,
        I.Socketweak,
        I.Water,
        I.SC_PlaneMode_Exclude],
    ext_rcpmode_include: [I.Ceiling,
        I.CeilingLight,
        I.Downlight,
        I.SC_RCPMode],
    ext_concealedwork: [I.Distributionbox,
        I.Switch,
        I.Socketstrong,
        I.Socketweak,
        I.Water,
        I.SC_Water_Electric_Mode],
    ext_cabinet_material: [I.SC_Cbnt_Material_ZB,
        I.SC_Cbnt_Material_SJJ,
        I.SC_Cbnt_Door_Material_ZB,
        I.SC_Cbnt_Door_Material_SJJ,
        I.SC_Cbnt_Countertop,
        I.SC_Cbnt_Countertop_ZB,
        I.SC_Cbnt_Countertop_SJJ,
        I.SC_Cbnt_Base_Molding_Material,
        I.SC_Cbnt_Base_Molding_Material_ZB,
        I.SC_Cbnt_Base_Molding_Material_SJJ,
        "sc_crown_molding"],
    ext_wardrobe_material: ["sc_wardrobe_door_mtl_sjj",
        "sc_wardrobe_glass_sjj",
        "sc_wardrobe_body_mtl_sjj",
        "sc_wardrobe_base_molding_mtl_sjj"],
    ext_normal3D_material: [I.SC_2D,
        I.SC_Advanced2D,
        I.SC_Ceiling,
        I.SC_DIY_Material,
        I.SC_Cornice_Material,
        I.SC_Customized_Pinhua,
        I.SC_Pinhua,
        I.SC_Door_Threshold,
        I.SC_Baseboard_Material,
        I.SC_Pocket_Material,
        I.SC_Curtain,
        I.SC_Curtain_Screen,
        I.SC_Curtain_Rail,
        I.SC_Replace_Exclude],
    ext_recent_material: [I.MyRecent,
        I.SC_2D,
        I.SC_Advanced2D,
        I.SC_Ceiling,
        I.SC_DIY_Material,
        I.SC_Cornice_Material,
        I.SC_Customized_Pinhua,
        I.SC_Pinhua,
        I.SC_Door_Threshold,
        I.SC_Baseboard_Material,
        I.SC_Pocket_Material,
        I.SC_Curtain,
        I.SC_Curtain_Screen,
        I.SC_Curtain_Rail,
        I.SC_Replace_Exclude,
        I.SC_Cbnt_Material_ZB,
        I.SC_Cbnt_Material_SJJ,
        I.SC_Cbnt_Door_Material_ZB,
        I.SC_Cbnt_Door_Material_SJJ,
        I.SC_Cbnt_Countertop,
        I.SC_Cbnt_Countertop_ZB,
        I.SC_Cbnt_Countertop_SJJ,
        I.SC_Cbnt_Base_Molding_Material,
        I.SC_Cbnt_Base_Molding_Material_ZB,
        I.SC_Cbnt_Base_Molding_Material_SJJ,
        "sc_crown_molding",
        "sc_wardrobe_door_mtl_sjj",
        "sc_wardrobe_glass_sjj",
        "sc_wardrobe_body_mtl_sjj",
        "sc_wardrobe_base_molding_mtl_sjj"],
    ext_mixpaint_material_exclude: [I.SC_MixPaint_Exclude,
        I.CeilingOnly,
        I.SC_Mixpaint_WaterjetTiles,
        I.SC_Mixpaint_Floor_Panel,
        I.SC_MixPaint_PaintProject],
    ext_mixpaint_replace_material_exclude: [I.CeilingOnly,
        I.SC_Mixpaint_WaterjetTiles,
        I.SC_Mixpaint_Floor_Panel,
        I.SC_MixPaint_PaintProject],
    ext_mixpaint_free_mode_include: [I.SC_Mixpaint_Free_Material,
        I.SC_Mixpaint_Floor_Panel,
        I.SC_MixPaint_CeilingPanels]
},
o = Object.freeze((r = I, C = i, Object.assign({
}, r, C)));
var r,
C;

function n(A, t) {

    return Object.assign({
    }, A, t)
}
const s = {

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
a = {

    ext_not2DMaterialTexture: [s.Paint,
        s.AntiqueTiles,
        s.Tiles,
        s.MattTiles,
        s.WoodGrainTiles,
        s.PlankHardwood,
        s.PlankReinforced,
        s.PlankSoftwood,
        s.MarbleTiles,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone,
        s.Wallwrap,
        s.CustomizedMaterial,
        s.KitchenCeiling2d],
    ext_knob: [s.CabinetHandleType0,
        s.CabinetHandleType1],
    ext_wallpaper: [s.Wallpaper,
        s.Wallwrap],
    ext_frabic: [s.FrabicMatt,
        s.FrabicLinen,
        s.FrabicSheen,
        s.CurtainScreenCloth,
        s.ClothMattFinish,
        s.CurtainCloth,
        s.FrabicFlannel,
        s.FrabicSmooth,
        s.OrdinaryCloth,
        s.CottonLinen,
        s.Cotton,
        s.Silk,
        s.CoarseFlax,
        s.FineLinen,
        s.Flannel,
        s.PatternFlannel,
        s.Lace,
        s.TechnologyCloth,
        s.PatternedCarpet,
        s.ShorthairedCarpet,
        s.Lampshade,
        s.Gauze,
        s.VOrdinaryCloth,
        s.VCottonLinen,
        s.VCotton,
        s.VSilk,
        s.VCoarseFlax,
        s.VFineLinen,
        s.VFlannel,
        s.VPatternFlannel,
        s.VLace,
        s.VTechnologyCloth,
        s.VPatternedCarpet,
        s.VShorthairedCarpet,
        s.VLampshade,
        s.VGauze],
    ext_woodPanel: [s.FinishedWoodGrainHighGloss,
        s.FinishedWoodGrainMatte,
        s.FinishedWoodGrainSuperMatte,
        s.FinishEmbossedHighGloss,
        s.EmbossedMatteFinish,
        s.FinishEmbossedSuperMatte,
        s.NoEmbossedHighGlossOnFacingPaper,
        s.FinishingPaperNonembossedMatte,
        s.FinishingPaperNonembossedSuperMatte,
        s.CoatedWoodGrainSynchronouslyToTheGrainHighGloss,
        s.LaminatedWoodGrainSynchronouslyMatte,
        s.LaminatedWoodGrainSynchronizedToTheGrainSuperMatte,
        s.FilmEmbossedHighGloss,
        s.LaminateEmbossedMatte,
        s.FilmEmbossedSuperMatte,
        s.LaminatedNonembossedHighGloss,
        s.NonembossedMatteCoating,
        s.LaminatedNonembossedSuperMatte,
        s.SolidWoodSealingPaint,
        s.SolidWoodOpenPaint,
        s.SolidColorSealPaint,
        s.SolidColorOpenPaint,
        s.SolidWoodClosedPaintBlack,
        s.SolidWoodOpenLacqueredBlack,
        s.SolidColorClosedPaintRubbedGold,
        s.SolidColorOpenPaintRubbedGold,
        s.TexturePaint,
        s.SolidColorPaint,
        s.LeatherBoard,
        s.ClothPatternBoard,
        s.Slate,
        s.VFinishedWoodGrainHighGloss,
        s.VFinishedWoodGrainMatte,
        s.VFinishedWoodGrainSuperMatte,
        s.VFinishEmbossedHighGloss,
        s.VEmbossedMatteFinish,
        s.VFinishEmbossedSuperMatte,
        s.VNoEmbossedHighGlossOnFacingPaper,
        s.VFinishingPaperNonembossedMatte,
        s.VFinishingPaperNonembossedSuperMatte,
        s.VCoatedWoodGrainSynchronouslyToTheGrainHighGloss,
        s.VLaminatedWoodGrainSynchronouslyMatte,
        s.VLaminatedWoodGrainSynchronizedToTheGrainSuperMatte,
        s.VFilmEmbossedHighGloss,
        s.VLaminateEmbossedMatte,
        s.VFilmEmbossedSuperMatte,
        s.VLaminatedNonembossedHighGloss,
        s.VNonembossedMatteCoating,
        s.VLaminatedNonembossedSuperMatte,
        s.VSolidWoodSealingPaint,
        s.VSolidWoodOpenPaint,
        s.VSolidColorSealPaint,
        s.VSolidColorOpenPaint,
        s.VSolidWoodClosedPaintBlack,
        s.VSolidWoodOpenLacqueredBlack,
        s.VSolidColorClosedPaintRubbedGold,
        s.VSolidColorOpenPaintRubbedGold,
        s.VTexturePaint,
        s.VSolidColorPaint,
        s.VLeatherBoard,
        s.VClothPatternBoard,
        s.VSlate],
    ext_wood: [s.WoodHighGloss,
        s.WoodLowGloss,
        s.PaintMattFinish,
        s.WoodMattFinish,
        s.Log,
        s.Rattan,
        s.BambooWeaving,
        s.DensityBoard,
        s.OuSongBoard,
        s.HighGlossWoodGrain,
        s.MatteWoodGrain,
        s.ParticleBoard,
        s.Fiberboard,
        s.PaintedWood,
        s.VLog,
        s.VRattan,
        s.VBambooWeaving,
        s.VDensityBoard,
        s.VOuSongBoard,
        s.VHighGlossWoodGrain,
        s.VMatteWoodGrain,
        s.VParticleBoard,
        s.VFiberboard,
        s.VPaintedWood],
    ext_metal: [s.MetalSteel,
        s.MetalSteelMatt,
        s.MetalAlluminum,
        s.MetalCopper,
        s.MetalGold,
        s.MetalBlack,
        s.MetalSilver,
        s.Gold,
        s.Silver,
        s.Bronze,
        s.Iron,
        s.Brass,
        s.RedCopper,
        s.RoseGold,
        s.AluminumAlloy,
        s.FrostedSilver,
        s.StainlessSteel,
        s.BrushedStainlessSteel,
        s.EmbossedStainlessSteel,
        s.WireMeshScreen,
        s.MetalMirror,
        s.AluminumWoodHighLightIntensityBump,
        s.AluminumWoodHighGlossWeakBump,
        s.AluminumWoodMatte,
        s.AluminumAlloySprayHighGloss,
        s.AluminumAlloySprayMatte,
        s.VGold,
        s.VIron,
        s.VSilver,
        s.VFrostedSilver,
        s.VBrass,
        s.VBrushedStainlessSteel,
        s.VBronze,
        s.vEmbossedStainlessSteel,
        s.VRoseGold,
        s.VGold,
        s.VSilver,
        s.VBronze,
        s.VIron,
        s.VBrass,
        s.VRedCopper,
        s.VRoseGold,
        s.VAluminumAlloy,
        s.VFrostedSilver,
        s.VStainlessSteel,
        s.VBrushedStainlessSteel,
        s.VEmbossedStainlessSteel,
        s.VWireMeshScreen,
        s.VMetalMirror,
        s.VAluminumWoodHighLightIntensityBump,
        s.VAluminumWoodHighGlossWeakBump,
        s.VAluminumWoodMatte,
        s.VAluminumAlloySprayHighGloss,
        s.VAluminumAlloySprayMatte],
    ext_mirror: [s.GoldenMirror,
        s.MirrorMaterial,
        s.BlackMirror],
    ext_glass: [s.Glass,
        s.GlassFrosted,
        s.VCrystal,
        s.VClearGlass,
        s.VBlueGlass,
        s.VWhiteGlass,
        s.VFlowerGlass,
        s.VGlassMetalFilm,
        s.VCorrugatedGlass,
        s.BlackPaintedGlass,
        s.WiredGlass,
        s.FrostedGlass,
        s.ChanghongGlass,
        s.CorrugatedGlass,
        s.WhiteGlass,
        s.ClearGlass,
        s.BlueGlass,
        s.TeaGlass,
        s.FlowerGlass,
        s.GlassmetalFilm,
        s.GlassfrostedFilm,
        s.TeaMirror,
        s.Mirror,
        s.Crystal,
        s.VBlackPaintedGlass,
        s.VWiredGlass,
        s.VFrostedGlass,
        s.VChanghongGlass,
        s.VCorrugatedGlass,
        s.VWhiteGlass,
        s.VClearGlass,
        s.VBlueGlass,
        s.VTeaGlass,
        s.VFlowerGlass,
        s.VGlassmetalFilm,
        s.VGlassfrostedFilm,
        s.VTeaMirror,
        s.VMirror,
        s.VCrystal],
    ext_plastic: [s.PlasticMatt,
        s.PlasticLowGloss,
        s.PlasticHighGloss,
        s.PlasticSubsurface,
        s.HighglossPlastic,
        s.MattePlastic,
        s.RoughPlastic,
        s.HighglossAcrylicTranslucent,
        s.HighglossAcrylicSolidColor,
        s.FrostedAcrylic,
        s.Resin,
        s.FloorRubber,
        s.Foam,
        s.Rubber,
        s.VHighglossPlastic,
        s.VMattePlastic,
        s.VRoughPlastic,
        s.VHighglossAcrylicTranslucent,
        s.VHighglossAcrylicSolidColor,
        s.VFrostedAcrylic,
        s.VResin,
        s.VFloorRubber,
        s.VFoam,
        s.VRubber],
    ext_leather: [s.Leather,
        s.Leatherette,
        s.LeatherSuede,
        s.LargeLitchiPatternLeather,
        s.SmallLycheeLeather,
        s.Cowhide,
        s.LeatherHighGloss,
        s.LeatherMatte,
        s.CrocodileSkin,
        s.SnakeSkin,
        s.VLargeLitchiPatternLeather,
        s.VSmallLycheeLeather,
        s.VCowhide,
        s.VLeatherHighGloss,
        s.VLeatherMatte,
        s.VCrocodileSkin,
        s.VSnakeSkin],
    ext_stone: [s.MarbleTiles,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone,
        s.Quartz,
        s.Marble,
        s.Granite,
        s.DarkMarble,
        s.MirrorMarble,
        s.Terrazzo,
        s.Concrete,
        s.Jade,
        s.CultureStone,
        s.TranslucentStone,
        s.VQuartz,
        s.VMarble,
        s.VGranite,
        s.VDarkMarble,
        s.VMirrorMarble,
        s.VTerrazzo,
        s.VConcrete,
        s.VJade,
        s.VCultureStone,
        s.VTranslucentStone],
    ext_paint: [s.Paint,
        s.ArtisticPaint,
        s.Diatommud,
        s.Concrete,
        s.LatexPaintHighGloss,
        s.LatexPaintMatte,
        s.TexturePaint,
        s.ImitationStonePaint,
        s.ShellPowder,
        s.WallBaseCloth,
        s.DiatomMud,
        s.GooseDown,
        s.ColorFilm,
        s.CeramicStone,
        s.Ennis,
        s.Caccino,
        s.Symphony,
        s.RunCai,
        s.Velvet,
        s.OrdinaryArtPaint,
        s.VLatexPaintHighGloss,
        s.VLatexPaintMatte,
        s.VTexturePaint,
        s.VImitationStonePaint,
        s.VShellPowder,
        s.VWallBaseCloth,
        s.VDiatomMud,
        s.VGooseDown,
        s.VColorFilm,
        s.VCeramicStone,
        s.VEnnis,
        s.VCaccino,
        s.VSymphony,
        s.VRunCai,
        s.VVelvet,
        s.VOrdinaryArtPaint],
    ext_curtain: [s.GussetHighGloss,
        s.GussetMatte,
        s.GussetSoftLight,
        s.Chenille,
        s.CurtainFlannel,
        s.CurtainCotton,
        s.CurtainLinen,
        s.PureColorYarn,
        s.Chiffon,
        s.EmbroideryYarn,
        s.TwocolorEmbroideryYarn],
    ext_wallFabric: [s.GoldFoil,
        s.WallFabric,
        s.PlainPaperWallpaper,
        s.NonwovenFabric,
        s.MicaSlice,
        s.PvcWallCovering,
        s.Flocking,
        s.HighPrecision,
        s.EmbroideryWallCovering,
        s.VPlainPaperWallpaper,
        s.VNonwovenFabric,
        s.VMicaSlice,
        s.VPvcWallCovering,
        s.VFlocking,
        s.VHighPrecision,
        s.VEmbroideryWallCovering,
        s.VChenille,
        s.VCurtainFlannel,
        s.VCurtainCotton,
        s.VCurtainLinen,
        s.VPureColorYarn,
        s.VChiffon,
        s.VEmbroideryYarn,
        s.VTwocolorEmbroideryYarn],
    ext_wallwrap: [s.Wallwrap],
    ext_floor: [s.HandgrainedFloorHighGloss,
        s.HandgrainedFloorMatte,
        s.ParquetHighGloss,
        s.ParquetMatt,
        s.HighGlossSolidWoodFloor,
        s.SolidWoodFlooringMatte,
        s.LaminateFloorHighGloss,
        s.LaminateFlooringMatte,
        s.CorkFloorHighGloss,
        s.CorkFloorMatte,
        s.BambooFloorHighGloss,
        s.BambooWoodFloorMatte,
        s.HighGlossFloor,
        s.MattFloor,
        s.SoftLightFloor,
        s.VHandgrainedFloorHighGloss,
        s.VHandgrainedFloorMatte,
        s.VParquetHighGloss,
        s.VParquetMatt,
        s.VHighGlossSolidWoodFloor,
        s.VSolidWoodFlooringMatte,
        s.VLaminateFloorHighGloss,
        s.VLaminateFlooringMatte,
        s.VCorkFloorHighGloss,
        s.VCorkFloorMatte,
        s.VBambooFloorHighGloss,
        s.VBambooWoodFloorMatte,
        s.VHighGlossFloor,
        s.VMattFloor,
        s.VSoftLightFloor],
    ext_tile: [s.PolishedTiles,
        s.GlazedTiles,
        s.MatteBrick,
        s.AntiqueBrick,
        s.CementBrick,
        s.WoodGrainBrick,
        s.LeatherBrick,
        s.Tiles,
        s.Mosaic,
        s.PatternBrick,
        s.HalfthrownRough,
        s.HalfthrownFine,
        s.CandyGlazeCoarseParticles,
        s.GranulesInCandyGlaze,
        s.CandyGlazeFineParticles,
        s.SemipolishedMatte,
        s.ThereIsABumpInTheMiddleOfTheSideOfTheBeggar,
        s.ThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar,
        s.VPolishedTiles,
        s.VGlazedTiles,
        s.VMatteBrick,
        s.VAntiqueBrick,
        s.VCementBrick,
        s.VWoodGrainBrick,
        s.VLeatherBrick,
        s.VTiles,
        s.VMosaic,
        s.VPatternBrick,
        s.VHalfthrownRough,
        s.VHalfthrownFine,
        s.VCandyGlazeCoarseParticles,
        s.VGranulesInCandyGlaze,
        s.VCandyGlazeFineParticles,
        s.VSemipolishedMatte,
        s.VThereIsABumpInTheMiddleOfTheSideOfTheBeggar,
        s.VThereIsNoBumpInTheMiddleOfTheSideOfTheBeggar],
    ext_gusset: [s.VGussetHighGloss,
        s.VGussetMatte,
        s.VGussetSoftLight],
    ext_qualityother: [s.MuddyRoad,
        s.Sand,
        s.Snowfield,
        s.Asphalt,
        s.Track,
        s.Grassland,
        s.ExteriorWallTiles,
        s.Watt,
        s.CementFloor,
        s.StoneRoad,
        s.Shimizu,
        s.Poolwater,
        s.Lakewater,
        s.Seawater,
        s.Flame,
        s.Candle,
        s.Smoke,
        s.Location,
        s.CeramicHighlights,
        s.CeramicMatte,
        s.VMuddyRoad,
        s.VSand,
        s.VSnowfield,
        s.VAsphalt,
        s.VTrack,
        s.VGrassland,
        s.VExteriorWallTiles,
        s.VWatt,
        s.VCementFloor,
        s.VStoneRoad,
        s.VShimizu,
        s.VPoolwater,
        s.VLakewater,
        s.VSeawater,
        s.VFlame,
        s.VCandle,
        s.VSmoke,
        s.VLocation,
        s.VCeramicHighlights],
    ext_tubeLamp: [s.Downlight,
        s.SingleSpotlightCeilingAttached],
    ext_support_rotation_1080: [s.Art,
        s.ArtStone,
        s.ArtificalStone,
        s.ArtisticPaint,
        s.ArtWallAttached,
        s.Pillow,
        s.ClockWallAttached,
        s.AccessoryCeilingAttached,
        s.AccessoryFloorBased,
        s.AccessoryOnTopOfOthers,
        s.AccessoryWallAttached,
        s.BathroomAccessoryCeilingAttached,
        s.BathroomAccessoryFloorBased,
        s.BathroomAccessoryOnTopOthers,
        s.GeneralOnTopOfOthers,
        s.GeneralRug,
        s.Rug,
        s.WallAttachedMirror,
        s.CabinetHandleType0,
        s.CabinetHandleType1,
        s.JiaoHua,
        s.AirConditionerVent,
        s.CustomizedPersonalizedModel,
        s.CustomizedFixedFurniture,
        s.CustomizedFurniture],
    ext_defaultSnapPlane: [s.Bed,
        s.GeneralOnTopOfOthers,
        s.Sofa,
        s.Table,
        s.StorageUnit,
        s.MediaUnit,
        s.Cabinet,
        s.Shelf],
    ext_material: [s.Material,
        s.AntiqueTiles,
        s.BaseboardMarble,
        s.BaseboardAntiqueTiles,
        s.BaseboardTiles,
        s.BaseboardWood,
        s.CurtainCloth,
        s.CurtainScreenCloth,
        s.CurtainRail,
        s.DecorativeTiles,
        s.DoorThresholdMarble,
        s.FlooringHardwood,
        s.FlooringSoftwood,
        s.Paint,
        s.Wood,
        s.KitchenCeiling2d,
        s.SeamFiller],
    ext_MaterialWithSeam: [s.WoodGrainTiles,
        s.MattTiles,
        s.DoorThresholdMarble,
        s.MarbleTiles,
        s.AntiqueTiles,
        s.Tiles,
        s.GlazedTiles,
        s.PorcelainTiles,
        s.WaistlineTiles,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone,
        s.PlankHardwood,
        s.PlankReinforced,
        s.PlankSoftwood],
    ext_Accessory: [s.PlantsOnTopOfOthers,
        s.GeneralOnTopOfOthers,
        s.ArtWallAttached,
        s.AccessoryDecoration,
        s.AccessoryWallAttached,
        s.ClockWallAttached,
        s.ClockFloorBased,
        s.ClockOnTopOfOthers,
        s.Fireplace,
        s.AccessoryOnTopOfOthers,
        s.Mirror,
        s.AccessoryFloorBased,
        s.AccessoryCeilingAttached,
        s.Recreation,
        s.KitchenDecorationHorizontal,
        s.KitchenDecorationWallAttached,
        s.Pillow],
    ext_AccessoryFixZ: [s.PlantsOnTopOfOthers,
        s.AccessoryDecoration,
        s.ClockOnTopOfOthers,
        s.AccessoryOnTopOfOthers,
        s.KitchenDecorationHorizontal,
        s.KitchenDecorationWallAttached],
    ext_ingoreSnapToWall: [s.Plants,
        s.AccessoryDecoration,
        s.ClockOnTopOfOthers,
        s.KitchenDecorationHorizontal],
    ext_TilesWithSeam: [s.WoodGrainTiles,
        s.MattTiles,
        s.AntiqueTiles,
        s.Tiles,
        s.GlazedTiles,
        s.PorcelainTiles,
        s.WaistlineTiles],
    ext_TilesWithClip: [s.WoodGrainTiles,
        s.MattTiles,
        s.AntiqueTiles,
        s.Tiles,
        s.MarbleTiles,
        s.DoorThresholdMarble,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone],
    ext_stoneMaterial: [s.MarbleTiles,
        s.DoorThresholdMarble,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone],
    ext_wallOpening: [s.Door,
        s.Window,
        s.POrdinaryWindow,
        s.WallOpening,
        s.ArchWallOpening,
        s.AdjustableArchWallOpening,
        s.WallNiche,
        s.RoundWallNiche,
        s.AdjustableArchWallNiche,
        s.AirConditionHoleOpening],
    ext_slabOpening: [s.SlabOpening,
        s.SlabNiche],
    ext_window: [s.Window,
        s.POrdinaryWindow,
        s.BayWindow,
        s.CornerWindow,
        s.CornerFlatWindow,
        s.FloorBasedWindow],
    ext_customized: [s.CustomizedPMInstanceModel,
        s.CustomizedContent,
        s.CustomizedCeiling,
        s.SmartCustomizedCeiling,
        s.CustomizedFeaturewall,
        s.CustomizedPersonalizedModel,
        s.CustomizedFloor,
        s.CustomizedFixedFurniture,
        s.CustomizedPlatform,
        s.CustomizedFurniture,
        s.CustomizedMaterial,
        s.CustomizedTiles,
        s.CustomizedWainscot,
        s.ExtrusionCustomizedBackgroundWall,
        s.ExtrusionCustomizedCeilingModel,
        s.ExtrusionCustomizedPlatform],
    ext_ncustomized: [s.ExtrusionCustomizedPMBackgroundWall,
        s.ExtrusionCustomizedPMCeilingModel,
        s.ExtrusionCustomizedPMPlatform],
    ext_Ceiling: [s.CustomizedCeiling,
        s.CustomizedPMCeiling,
        s.CustomizedPMInstanceCeiling,
        s.GypsumCeiling,
        s.SmartCustomizedCeiling,
        s.SmartCustomizedPMCeiling,
        s.CeilingMolding,
        s.ExtrusionCustomizedCeilingModel,
        s.ExtrusionCustomizedPMCeilingModel],
    ext_ElectricalCeilingAppliances: [s.ApplianceCeilingAttached,
        s.BathroomHeaterWithLight,
        s.CeilingLight,
        s.AirConditionerVent],
    ext_ElectricalAppliances: [s.ApplianceCeilingAttached,
        s.BathroomHeaterWithLight,
        s.AirConditionerVent,
        s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.EmbeddedAppliances,
        s.EmbeddedOven,
        s.EmbeddedSteamingoven,
        s.EmbeddedDishwasher,
        s.EmbeddedSterilizationCabinet,
        s.EmbeddedMicrowaveOven,
        s.EmbeddedWasher,
        s.EmbeddedDryer,
        s.ApplianceWallAttached,
        s.ApplianceFloorBased,
        s.ApplianceOnTopOfOthers],
    ext_FurnitureLight: [s.SmartHomeController,
        s.LightMolding,
        s.CabinetLighting,
        s.Lighting,
        s.CeilingLight,
        s.Downlight,
        s.PendantLight,
        s.SingleSpotlightCeilingAttached,
        s.Skylight,
        s.TrackMountedSpotlightCeilingAttached,
        s.Chandelier,
        s.AccessoryCeilingAttached,
        s.JiaoHua,
        s.GeneralAttachToCeiling,
        s.CeilingDecoration],
    ext_CeilingAttachedLighting: [s.BathroomHeaterWithLight,
        s.CeilingLight,
        s.Downlight,
        s.PendantLight,
        s.SingleSpotlightCeilingAttached,
        s.Skylight,
        s.TrackMountedSpotlightCeilingAttached,
        s.Chandelier,
        s.AccessoryCeilingAttached,
        s.JiaoHua,
        s.GeneralAttachToCeiling,
        s.CeilingDecoration],
    ext_CeilingPanelAttached: [s.BathroomHeater,
        s.BathroomHeaterWithLight,
        s.CeilingLight,
        s.SingleSpotlightCeilingAttached,
        s.Downlight,
        s.AirConditionerVent,
        s.ApplianceCeilingAttached],
    ext_kitchenVentilation: [s.VentilationWallAttached,
        s.VentilationCeilingAttached],
    ext_CabinetBody: [s.BaseCabinet,
        s.BaseArcCabinet,
        s.CornerBaseCabinet,
        s.CornerWallCabinet,
        s.HighCabinet,
        s.WallCabinet,
        s.WallArcCabinet,
        s.OpenCabinet,
        s.BaseWardrobe,
        s.TopWardrobe,
        s.TopCornerWardrobe,
        s.TopArcCornerWardrobe,
        s.TopOpenWardrobe,
        s.BaseCornerWardrobe,
        s.BaseArcCornerWardrobe,
        s.WardrobeFrame,
        s.UnitWardrobe],
    ext_FloorBasedCabinet: [s.BaseCabinet,
        s.BaseArcCabinet,
        s.CornerBaseCabinet,
        s.BaseWardrobe,
        s.BaseCornerWardrobe,
        s.BaseArcCornerWardrobe,
        s.WardrobeFrame],
    ext_WallBasedCabinet: [s.CornerWallCabinet,
        s.WallCabinet,
        s.WallArcCabinet],
    ext_CabinetWithCountertop: [s.BaseCabinet,
        s.CornerBaseCabinet],
    ext_CabinetWithToeKick: [s.BaseCabinet,
        s.BaseArcCabinet,
        s.CornerBaseCabinet,
        s.HighCabinet],
    ext_CabinetWithTopLine: [s.HighCabinet,
        s.WallCabinet,
        s.WallArcCabinet,
        s.CornerWallCabinet,
        s.TopWardrobe,
        s.TopCornerWardrobe,
        s.TopArcCornerWardrobe,
        s.TopOpenWardrobe],
    ext_FloorBasedWardrobe: [s.BaseWardrobe,
        s.BaseCornerWardrobe,
        s.BaseArcCornerWardrobe,
        s.WardrobeFrame],
    ext_TopWardrobe: [s.TopWardrobe,
        s.TopCornerWardrobe,
        s.TopArcCornerWardrobe,
        s.TopOpenWardrobe],
    ext_CustomizedFurniture: [s.CustomizedCabinet,
        s.CustomizedWardrobe,
        s.CabinetLightBoard,
        s.CabinetZipBoardI,
        s.CabinetZipBoardL,
        s.BarCounter],
    ext_CustomizedCabinetModel: [s.CustomizedCabinet,
        s.CustomizedWardrobe,
        s.CabinetLightBoard,
        s.CabinetZipBoardI,
        s.CabinetZipBoardL,
        s.BarCounter,
        s.ParamDrawer,
        s.ParamSwingDoor,
        s.ParamSwingDoorLeaf,
        s.ParamSlidingDoor,
        s.ParamSlidingDoorLeaf],
    ext_TilesWithMixedPanel: [s.WoodGrainTiles,
        s.MattTiles,
        s.AntiqueTiles,
        s.Tiles,
        s.MarbleTiles,
        s.DoorThresholdMarble,
        s.ArtStone,
        s.Quartz,
        s.ArtificalStone,
        s.GlassMosaic,
        s.Mosaic,
        s.CeramicMosic],
    ext_all_seamfiller: [s.SeamFiller,
        s.Sealant],
    ext_SoftCloth: [s.SoftCloth,
        s.SoftClothPillow,
        s.SoftClothTableCloth,
        s.SoftClothBedding,
        s.SoftClothCurtain]
},
B = {

    ext_AdjustableArch: [s.AdjustableArchWallOpening,
        s.AdjustableArchWallNiche],
    ext_opening: [a.ext_window,
        a.ext_wallOpening,
        a.ext_slabOpening],
    ext_CeilingAttached: [s.GeneralAttachToCeiling,
        s.AccessoryCeilingAttached,
        s.ApplianceCeilingAttached,
        s.BathroomAccessoryCeilingAttached,
        s.BathroomHeater,
        s.Beam,
        s.CeilingAttachedShowerHead,
        s.CeilingAttachedStorageUnit,
        s.Cornice,
        s.GypsumCeiling,
        s.CustomizedCeiling,
        s.SmartCustomizedCeiling,
        s.CustomizedPMCeiling,
        s.SmartCustomizedPMCeiling,
        s.KitchenCeiling,
        s.ToyCeilingAttached,
        a.ext_CeilingAttachedLighting,
        s.CeilingFixHole,
        s.CeilingMolding,
        s.AirConditionerVent,
        s.CeilingDecoration,
        s.ExtrusionCustomizedCeilingModel,
        s.ExtrusionCustomizedPMCeilingModel],
    ext_WallFloorAttached: [s.Fireplace],
    ext_WallAttached: [s.BarnDoor,
        s.GeneralAttachToWall,
        s.AccessoryWallAttached,
        s.AirConditionerWallAttached,
        s.ArtWallAttached,
        s.ApplianceWallAttached,
        s.BackgroundWall,
        s.ExtrusionCustomizedBackgroundWall,
        s.ExtrusionCustomizedPMBackgroundWall,
        s.SmartCustomizedBackgroundWall,
        s.BackgroundWallUnit,
        s.ParamBackgroundWall,
        s.Baseboard,
        s.BathroomAccessoryWallAttached,
        s.ClockWallAttached,
        s.ColdWater,
        s.ColdHotWater,
        s.CorneredBath,
        s.Curtain,
        s.CustomizedFeaturewall,
        s.CustomizedWainscot,
        s.Wainscot,
        s.CustomizedFloor,
        s.CustomizedFixedFurniture,
        s.DistributionBox,
        s.Fireplace,
        s.HotWater,
        s.HutchBuffet,
        s.Molding,
        s.OutdoorFurnitureWallAttached,
        s.ShelfWallAttached,
        s.SingleVanityWallAttached,
        s.SocketStrongAirConditioningOutlet,
        s.SocketStrongFiveHoleSocket,
        s.SocketStrongFiveHoleSocketWithSwitch,
        s.SocketStrongMultifunctionSocket,
        s.SocketStrongThreeHoleSocket,
        s.SocketStrongThreeHoleSocketWithSwitch,
        s.SocketStrongWaterproofSocket,
        s.SocketWeakTelephoneJack,
        s.SocketWeakTelephoneJackNetwork,
        s.SocketWeakTVCable,
        s.SocketWeakTVCableNetwork,
        s.SwitchQuadrupleSwitch,
        s.SwitchSingleSwitch,
        s.SwitchTandemSwitch,
        s.SwitchTripleSwitch,
        s.SwitchWaterproofSwitch,
        s.SwitchYubaSwitch,
        s.DPDTswitch,
        s.DPSTswitch,
        s.TPSTswitch,
        s.TPDTswitch,
        s.DPTTswitch,
        s.DPQTswitch,
        s.TelevisionWallAttached,
        s.ToyWallAttached,
        s.WallUpholstery,
        s.WallAttachedCabinet,
        s.WallAttachedMediaUnit,
        s.WallAttachedMirror,
        s.WallAttachedRecreation,
        s.WallAttachedShowerHead,
        s.WallAttachedShowerRoom,
        s.WallAttachedStorageUnit,
        s.WallAttachedToilet,
        s.WallLamp,
        s.WaterHeaterElectrical,
        s.WaterHeaterGas,
        s.WaterProofPanel,
        s.WeakBox,
        s.WallCabinet,
        s.WallArcCabinet,
        s.CornerWallCabinet,
        s.SmartHomeSecurity,
        s.SmartHomeSwitch,
        s.SmartHomeController,
        s.SmartHomeSocket,
        s.SmartHomeWater,
        s.ShelfDecorative,
        s.KitchenDecorationWallAttached,
        s.RoomHeater,
        s.WaterMeter,
        s.GassMeter,
        s.SoftClothCurtain],
    ext_OnTopOfOthers: [s.GeneralOnTopOfOthers,
        s.AccessoryOnTopOfOthers,
        s.ApplianceOnTopOfOthers,
        s.BathroomAccessoryOnTopOthers,
        s.Computer,
        s.Countertop,
        s.DeskLamp,
        s.DoubleBasinOnTopOfOthers,
        s.Matress,
        s.Pillow,
        s.PlantsOnTopOfOthers,
        s.ShelfOnTopOfOthers,
        s.SingleBasinOnTopOfOthers,
        s.StackableStorageUnit,
        s.Taps,
        s.TelevisionOnTopOfOthers,
        s.ToyOnTopOfOthers,
        s.CabinetComponent,
        s.WarDrobeBox,
        s.SmartHomeCurtainAcc,
        s.SmartHomeSensor,
        s.SmartHomeLighting,
        s.SmartHomeOverallConnection,
        s.AccessoryDecoration,
        s.ClockOnTopOfOthers,
        s.KitchenDecorationHorizontal,
        s.SoftCloth,
        s.SoftClothPillow,
        s.SoftClothTableCloth,
        s.SoftClothBedding],
    ext_wardrobeMetals: [s.ClothesRail,
        s.LiftingClothesHanger,
        s.WarDrobeMirror,
        s.GlassDrawer,
        s.HangingBuckets,
        s.CellsDrawer,
        s.AdaptivePantsDrawer,
        s.RightPantsDrawer,
        s.LeftPantsDrawer,
        s.ClothesRackOnTop,
        s.ClothesRackOnBottom,
        s.SideBucket,
        s.ShoeRack,
        s.RibbonLamp,
        s.RightAngleRibbonLampTop,
        s.RightAngleRibbonLampBottom,
        s.SpotLight],
    ext_ConcealedWork: [s.Electric,
        s.Water,
        s.FloorDrain,
        s.GassMeter,
        s.RoomHeater,
        s.WaterHeaterElectrical,
        s.WaterHeaterGas,
        s.SewerPipeRound,
        s.SewerPipeSquare,
        s.Lighting],
    ext_ConcealedWorkSymboled: [s.Electric,
        s.Water],
    ext_Tiles: [s.MarbleTiles,
        s.AntiqueTiles,
        s.Tiles,
        s.MattTiles,
        s.WoodGrainTiles,
        s.GlazedTiles,
        s.WaistlineTiles,
        s.DecorativeTiles,
        s.CustomizedTiles],
    ext_Location_Compare_Content: [s.Bed,
        s.Sofa,
        s.Table,
        s.StorageUnit,
        s.MediaUnit,
        s.Cabinet,
        s.Chair,
        s.CustomizedContent,
        s.WallAttachedShowerRoom,
        s.FloorBasedShowerRoom,
        s.FloorDrain,
        s.Basin,
        s.Vanity,
        s.Shower,
        s.Bath,
        s.Toilet,
        s.CustomizedCabinet,
        s.Flue,
        s.Riser,
        s.Outlet,
        s.SewerPipeRound,
        s.SewerPipeSquare,
        s.ColumnDiyRound,
        s.ColumnDiySquare,
        s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.PlantsBasedFloor,
        a.ext_slabOpening,
        s.Rug,
        s.FloorLamp,
        s.SoftCloth,
        s.SoftClothPillow,
        s.SoftClothTableCloth,
        s.SoftClothBedding,
        s.SoftClothCurtain,
        s.Washer,
        s.Refrigerator,
        s.TelevisionOnTopOfOthers],
    ext_AutoRotate: [/wall-attached/,
        s.AccessoryWallAttached,
        s.BathroomAccessoryWallAttached,
        s.ApplianceWallAttached,
        s.Refrigerator,
        s.VentilationWallAttached,
        s.ArtWallAttached,
        s.RoomHeater,
        s.FloorBasedDoubleBasinWithCabinet,
        s.FloorBasedSingleBasinWithCabinet,
        s.FloorBasedCabinet,
        s.FloorBasedKitchenCabinet,
        s.FloorBasedMediaUnit,
        s.WallAttachedCabinet,
        s.AirConditionerWallAttached,
        s.TelevisionWallAttached,
        s.WallAttachedMediaUnit,
        s.WallAttachedMirror,
        s.OutdoorFurnitureWallAttached,
        s.ToyWallAttached,
        s.WallAttachedRecreation,
        s.WallAttachedShowerRoom,
        s.DoubleSeatSofa,
        s.ShelfWallAttached,
        s.WallAttachedStorageUnit,
        s.FloorBasedToilet,
        s.WallAttachedToilet,
        s.SingleSeatSofa,
        s.SingleVanityWallAttached,
        s.WaterHeaterElectrical,
        s.WaterHeaterGas,
        s.Washer,
        s.HutchBuffet,
        s.WallLamp,
        s.CeilingAttachedStorageUnit,
        s.Dresser,
        s.Curtain,
        s.Electric,
        s.Water,
        s.CustomizedFeaturewall,
        s.Wainscot,
        s.CustomizedWainscot,
        s.CustomizedFloor,
        s.CustomizedFixedFurniture,
        s.BaseCabinet,
        s.HighCabinet,
        s.WallCabinet,
        s.WallArcCabinet,
        s.CustomizedCabinet,
        s.CustomizedWardrobe,
        s.BaseWardrobe,
        s.TopWardrobe,
        s.TopCornerWardrobe,
        s.TopArcCornerWardrobe,
        s.TopOpenWardrobe,
        s.WardrobeFrame,
        s.Door,
        s.Window,
        s.WallOpening,
        s.AdjustableArchWallOpening,
        s.WallNiche,
        s.AdjustableArchWallNiche,
        s.AirConditionHoleOpening,
        s.CabinetLightBoard,
        s.SmartHomeSecurity,
        s.SmartHomeSwitch,
        s.SmartHomeController,
        s.SmartHomeSocket,
        s.SmartHomeWater,
        s.KitchenDecorationWallAttached,
        s.Beam,
        s.Bed,
        s.Sofa,
        s.Cabinet,
        s.StorageUnit,
        s.FloorBasedShowerRoom],
    ext_OnTopCenterOfContent: [s.RangeCooktop,
        s.Sink],
    ext_Wainscot: [s.Wainscot,
        s.CustomizedWainscot],
    ext_Obstacle: [s.ColumnDiyRound,
        s.ColumnDiySquare,
        s.Flue,
        s.Riser,
        s.Outlet]
},
E = {

    ext_unshowInSecondSVGView: [s.Recreation,
        s.Mirror,
        s.Appliance,
        s.Art,
        s.Plants,
        s.Curtain,
        s.Pillow,
        s.WallLamp,
        s.FloorLamp,
        s.DeskLamp,
        s.Lighting,
        s.Accessory,
        s.Electric,
        s.Electronics,
        B.ext_ConcealedWork,
        a.ext_Ceiling,
        a.ext_CeilingAttachedLighting],
    ext_NoShadow: [s.CabinetDoor,
        s.CabinetDrawer,
        s.DrawerDoor,
        s.CabinetFlipDoor,
        s.CabinetHandleType0,
        s.CabinetHandleType1],
    ext_Uncopyable: [s.CabinetDoor,
        s.CabinetBody,
        s.CabinetDrawer,
        s.DrawerDoor,
        s.CabinetFlipDoor,
        s.CabinetDecoPanel],
    ext_Uncuttable: [s.CabinetDoor,
        s.CabinetBody,
        s.CabinetDrawer,
        s.DrawerDoor,
        s.CabinetFlipDoor,
        s.CabinetDecoPanel],
    ext_Undeletable: [s.CabinetDoor,
        s.CabinetHandleType0,
        s.CabinetHandleType1,
        s.CabinetBody,
        s.CabinetDrawer,
        s.DrawerDoor,
        s.CabinetFlipDoor,
        s.CabinetDrawerBody],
    ext_SnapedToOthers: [s.AccessoryClothes,
        s.CabinetLightBoard,
        s.CabinetZipBoardI,
        s.CabinetZipBoardL,
        s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.ApplianceFloorBased,
        ...B.ext_OnTopOfOthers,
        ...B.ext_wardrobeMetals,
        s.Accessory,
        s.Plants,
        s.HangingClothes,
        s.EmbeddedAppliances,
        s.CnbtAppliances],
    ext_ShouldBeRemovedWithHost: [s.CabinetLightBoard,
        s.DropInSingleKitchenSink,
        s.DropInDoubleKitchenSink,
        s.RangeCooktop,
        s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.CabinetComponent,
        s.ApplianceOnTopOfOthers,
        s.ApplianceFloorBased,
        s.WarDrobeBox,
        s.ParamDrawerKBCombo,
        s.RibbonLamp,
        s.RightAngleRibbonLampTop,
        s.RightAngleRibbonLampBottom,
        s.SpotLight,
        ...B.ext_wardrobeMetals],
    ext_ForceKeepZAxis: [s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.BaseWardrobe,
        s.TopWardrobe,
        s.TopCornerWardrobe,
        s.TopArcCornerWardrobe,
        s.TopOpenWardrobe,
        s.WardrobeFrame,
        s.BarCounter],
    ext_Ventilation: [s.VentilationWallAttached,
        s.VentilationCeilingAttached],
    ext_CabinetAppliance: [s.DropInSingleKitchenSink,
        s.DropInDoubleKitchenSink,
        s.ApplianceOnTopOfOthers,
        s.RangeCooktop,
        s.VentilationWallAttached,
        s.VentilationCeilingAttached,
        s.ApplianceFloorBased,
        s.WaterHeaterElectrical,
        s.WaterHeaterGas,
        s.Washer],
    ext_FloorBasedContent: [s.ApplianceFloorBased,
        s.Washer],
    ext_CabinetMolding: [s.BaseMolding,
        s.BaseWrapMolding,
        s.CrownMolding,
        s.LightMolding],
    ext_CabinetComponent: [s.CustomizedCabinet,
        s.Countertop,
        s.BaseMolding,
        s.CrownMolding,
        s.CabinetZipBoardL,
        s.CabinetZipBoardI,
        s.CabinetLightBoard,
        s.BarCounter],
    ext_WardrobeComponent: [s.CustomizedWardrobe,
        s.BaseWrapMolding,
        s.CloseBoardL],
    ext_WallPanelMaterial: [s.Log,
        s.Rattan,
        s.BambooWeaving,
        s.DensityBoard,
        s.OuSongBoard,
        s.HighGlossWoodGrain,
        s.MatteWoodGrain,
        s.ParticleBoard,
        s.Fiberboard,
        s.PaintedWood,
        s.Quartz,
        s.Marble,
        s.Granite,
        s.DarkMarble,
        s.MirrorMarble,
        s.Terrazzo,
        s.Concrete,
        s.Jade,
        s.CultureStone,
        s.TranslucentStone,
        s.Gold,
        s.Silver,
        s.Bronze,
        s.Iron,
        s.Brass,
        s.RedCopper,
        s.RoseGold,
        s.AluminumAlloy,
        s.FrostedSilver,
        s.StainlessSteel,
        s.BrushedStainlessSteel,
        s.EmbossedStainlessSteel,
        s.WireMeshScreen,
        s.MetalMirror,
        s.AluminumWoodHighLightIntensityBump,
        s.AluminumWoodHighGlossWeakBump,
        s.AluminumWoodMatte,
        s.AluminumAlloySprayHighGloss,
        s.AluminumAlloySprayMatte,
        s.OrdinaryCloth,
        s.CottonLinen,
        s.Cotton,
        s.Silk,
        s.CoarseFlax,
        s.FineLinen,
        s.Flannel,
        s.PatternFlannel,
        s.Lace,
        s.TechnologyCloth,
        s.PatternedCarpet,
        s.ShorthairedCarpet,
        s.Lampshade,
        s.Gauze,
        s.LargeLitchiPatternLeather,
        s.SmallLycheeLeather,
        s.Cowhide,
        s.LeatherHighGloss,
        s.LeatherMatte,
        s.CrocodileSkin,
        s.SnakeSkin,
        s.LatexPaintHighGloss,
        s.LatexPaintMatte,
        s.TexturePaint,
        s.ImitationStonePaint,
        s.ShellPowder,
        s.WallBaseCloth,
        s.DiatomMud,
        s.GooseDown,
        s.ColorFilm,
        s.CeramicStone,
        s.Ennis,
        s.Caccino,
        s.Symphony,
        s.RunCai,
        s.Velvet,
        s.OrdinaryArtPaint,
        s.BlackPaintedGlass,
        s.WiredGlass,
        s.FrostedGlass,
        s.ChanghongGlass,
        s.CorrugatedGlass,
        s.WhiteGlass,
        s.ClearGlass,
        s.BlueGlass,
        s.TeaGlass,
        s.FlowerGlass,
        s.GlassmetalFilm,
        s.GlassfrostedFilm,
        s.TeaMirror,
        s.Mirror,
        s.Crystal,
        s.HighglossPlastic,
        s.MattePlastic,
        s.RoughPlastic,
        s.HighglossAcrylicTranslucent,
        s.HighglossAcrylicSolidColor,
        s.FrostedAcrylic,
        s.Resin,
        s.FloorRubber,
        s.Foam,
        s.Rubber]
},
Q = n(n(n(s, a), B), E);
class c {

    constructor(A) {

        this._types = [Q.Unknown],
        this._init(A)
    }
_init(A) {

    "string"  ==  typeof A  &&  A.length > 0 ? this._types = A.trim().split("/") : A instanceof Array  &&  A.length > 0  &&  A.every((function(A) {

        return "string"  ==  typeof A
    }))  &&  (this._types = A)
}
isTypeOf(A) {

    const t = function(A, e) {

        return "string"  ==  typeof e  &&  e.length > 0 ? A.includes(e) : e instanceof RegExp ? A.some((function(A) {

            return -1  ! ==   A.search(e)
        })) : e instanceof Array  &&  e.some((e => t(A, e)))
};
return t(this._types, A)
}
getTypeString() {

    return this._types.join("/")
}
isSame(A) {

    return this.getTypeString()   == =  A.getTypeString()
}
}
const h = Object.freeze({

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
l = (A, t) => A ? ((A = A.data  ||  {
}).planes  &&  Object.entries(A.planes).forEach((function(A) {

A[1].points.forEach((function(A) {

    const e = {

        x: A.x,
        y: A.y,
        z: A.z
    };
A.x = w.ConvertToMeter(t, e.x), A.y = -w.ConvertToMeter(t, e.z), A.z = w.ConvertToMeter(t, e.y)
}))
})), A) : {
};
class u {

    constructor(A, t, e) {

        this._references = A,
        this._extension = t,
        this._t3dObjInfo = this._extension.t3dObjInfo,
        this._objInfo = this._extension.objInfo,
        this._seekId = e
    }
static useT3dModel({
}) {

return !1
}
parseExtension(A) {

    this._t3dObjInfo = l(this._extension.t3dObjInfo, A),
    this._objInfo = l(this._extension.objInfo, A)
}
get objInfo() {

    return this._useT3dModel()  &&  this._extension.t3dObjInfo ? this._t3dObjInfo : this._objInfo
}
toJSON() {

    const A = this._extension.t3dObjInfo ? this._t3dObjInfo : void 0;
    return {

        references: this._references,
        t3dObjInfo: A,
        objInfo: this._objInfo
    }
}
get references() {

    return this._references
}
set references(A) {

    this._references = A
}
_useT3dModel() {

    return void 0   == =  this._t3dModelEnabled  &&  (this._t3dModelEnabled = u.useT3dModel(this._seekId)),
    this._t3dModelEnabled
}
}
const D = Object.freeze({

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
class d {

    static registerNWTK(A) {

        d.NWTK = A
    }
static registerLog(A) {

    d.log = A
}
static registerHSConstants(A) {

    d.HSConstants = A
}
}
const f = {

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
p = () => {
},
w = {

    getLogger: () => d.log.logger("HSCatalog.Util"),
    getAttributeById(A, t, e, g) {

        var I = g,
        i = A  &&  A.attributes;
        if (!i  ||  !t) return I;
        e = e  ||  "string";
        for (var o = void 0, r = 0, C = i.length; r < C; r++) {

            var n = i[r];
            if (n  &&  t   == =  n.id) {

                if (n.values  &&  n.values.length > 0) {

                    var s = n.values;
                    switch (e) {

                        case "string":
                        case "bool":
                        case "number":
                        o = s[0]  &&  s[0].value;
                        break;
                        case "array":
                        o = s
                    }
            } else o = n.free;
        break
    }
}
if (void 0   == =  o) return g;
switch (e) {

    case "string":
    case "array":
    I = o;
    break;
    case "bool":
    switch (o.toString().toLowerCase()) {

        case "true":
        I = !0;
        break;
        case "false":
        I = !1
    }
break;
case "number":
o = Number(o),
isNaN(o)  ||  (I = o);
break;
case "json":
try {

    I = JSON.parse(o)
} catch (A) {
}
}
return I
},
getAttribute(A, t, e, g) {

    var I = g,
    i = A  &&  A.attributes;
    if (!i  ||  !t) return I;
    e = e  ||  "string";
    for (var o = void 0, r = 0, C = i.length; r < C; r++) {

        var n = i[r];
        if (n  &&  t   == =  n.name) {

            if (n.values  &&  n.values.length > 0) {

                var s = n.values;
                switch (e) {

                    case "string":
                    case "bool":
                    case "number":
                    o = s[0]  &&  s[0].value;
                    break;
                    case "array":
                    o = s
                }
        } else o = n.free;
    break
}
}
if (void 0   == =  o) return g;
switch (e) {

    case "string":
    case "array":
    I = o;
    break;
    case "bool":
    switch (o.toString().toLowerCase()) {

        case "true":
        I = !0;
        break;
        case "false":
        I = !1
    }
break;
case "number":
o = Number(o),
isNaN(o)  ||  (I = o);
break;
case "json":
try {

    I = JSON.parse(o)
} catch (A) {
}
}
return I
},
buildDefaultProductURL: A => A,
getExtension: (A, t, e = "cm") => A  &&  A.extension ? Promise.all(function(A, t) {

    return A.reference  &&  t ? A.reference.data.references.map((function(A) {

        return t(A.product).then((function(t) {

            return {

                product: t,
                tags: A.tags
            }
    }))
})) : []
}(A.extension, t).map((function(t) {

return t.catch((function() {

    w.getLogger().warning("failed to load the reference for product " + A.seekId)
}))
}))).then((function(t) {

const g = new u(t, A.extension, A.id);
return g.parseExtension(e), g
})) : Promise.resolve(void 0),
getProductType(A, t) {

    var e = D.Unknown;
    switch (A.productType) {

        case "Wallpapers":
        case "FloorTiles":
        e = D.Material;
        break;
        case "3D":
        e = D.Model;
        break;
        default:
        A.productType  &&  (e = A.productType)
    }
return t.isTypeOf(Q.ext_material)  &&  (e = D.Material),
e   == =  D.Model  &&  t.isTypeOf(Q.WallFaceAssembly)  &&  (e = D.WallFaceAssembly),
e
},
getPAssemblyPackageResourceIDs(A) {

    let t = [];
    return A.assemblies.forEach((A => {

        let e = A.json;
        e  &&  (A.defaultValues  &&  A.defaultValues.forEach((A => {

            A.material  &&  t.push(A.material)
        })), t.concat(e.children.filter((A => "content"   == =  A.type)).map((A => A.seekId))), t = t.concat(e.resources), A.attached  &&  A.attached.children  &&  (t = t.concat(A.attached.children.filter((A => "content"   == =  A.type  &&  A.seekId)).map((A => A.seekId)))))
})),
t
},
removeDuplicateResource(A, t) {

    if (Array.isArray(A)  &&  t) {

        return A.filter((A => !t._isBuildingResultCached(A)))
    }
return []
},
getIconURIByMetaData(A) {

    if (A) {

        if (A  &&  A.thumbnail) return A.thumbnail;
        if (A.model) return A.model  &&  A.model.textureUrl  &&  !A.model.textureUrl.includes("data:image") ? A.model.textureUrl.indexOf("?") > 0 ? A.model.textureUrl + "&type=icon" : A.model.textureUrl + "?type=icon" : A.model.textureUrl
    }
},
base64Decode(A) {

    if (e.g  &&  e.g.Buffer) return Buffer.from(A, "base64").toString();
    return (A => {

        const t = atob(A).split("").map((A => "%" + ("00" + A.charCodeAt(0).toString(16)).slice(-2))).join("");
        return decodeURIComponent(t)
    })(A)
},
getCategoryIdFromMeta(A) {

    if (A) return A.categories  &&  Array.isArray(A.categories)  &&  A.categories.length ? A.categories[0] : void 0
},
createMetaFromMaterial(A) {

    if (!A) return null;
    if (A.metadata) return A.metadata;
    const t = w._getMetaDataFromMaterial(A);
    return tA.instance().getProductBySeekIdSync(t.id, {

        data: t
    })
},
_getMetaDataFromMaterial: A => ({

    id: A.seekId,
    seekId: A.seekId,
    name: A.name,
    contentType: Q.Material,
    textureUrl: A.textureURI,
    textureURI: A.textureURI,
    textureURIDefault: A.textureURIDefault,
    defaultTextureURI: A.textureURIDefault,
    iconSmallURI: A.iconSmallURI,
    iconLargeURI: A.iconLargeURI,
    color: A.color,
    categoryId: A.categoryId,
    categories: [A.categoryId],
    tileSize_x: A.tileSize_x,
    tileSize_y: A.tileSize_y,
    tileSize: A.tileSize_x,
    offsetX: A.offsetX,
    offsetY: A.offsetY,
    flipX: A.flipX,
    flipY: A.flipY,
    rotation: A.rotation,
    textureRotation: A.textureRotation,
    normalTexture: A.normalTexture,
    normalTileSize_x: A.normalTileSize_x,
    normalTileSize_y: A.normalTileSize_y,
    seamFillerSupported: A.seamFillerSupported,
    seamColor: A.seamColor,
    seamWidth: A.seamWidth,
    userDefined: A.userDefined,
    paintData: A.paintData,
    images: [A.textureURI]
}),
hslToRgb(A, t, e) {

    var g,
    I,
    i;
    if (0  ==  t) g = I = i = e;
    else {

        var o = function(A, t, e) {

            return e < 0  &&  (e  +=  1),
            e > 1  &&  (e  -=  1),
            e < 1 / 6 ? A + 6 * (t - A) * e : e < .5 ? t : e < 2 / 3 ? A + (t - A) * (2 / 3 - e) * 6 : A
        },
    r = e < .5 ? e * (1 + t) : e + t - e * t,
    C = 2 * e - r;
    g = o(C, r, A + 1 / 3),
    I = o(C, r, A),
    i = o(C, r, A - 1 / 3)
}
return [Math.round(255 * g),
    Math.round(255 * I),
    Math.round(255 * i)]
},
convertHLSTORGB(A) {

    let t = A[0];
    t  /=  180;
    let e = A[1];
    e  /=  255;
    let g = A[2];
    g  /=  255;
    const I = w.hslToRgb(t, g, e);
    return I[0] << 16 ^ I[1] << 8 ^ I[2] << 0
},
encodedToObj(A) {

    const t = A.replace(/^77u\//, "").split("").map((A => (A => ({

        a: "b",
        b: "a"
    }[A]  ||  A))(A))).join(""),
e = w.base64Decode(t);
let g = {
};
try {

    g = JSON.parse(e)
} catch (A) {
}
return g
},
ConvertToMeter: (A, t) => Number(t) * f[A.toLowerCase()],
addParams: (A, t) => d.NWTK.url.addParams(A, t),
getCNameURL: (A, t) => d.NWTK.cdn.getCNameUrl(A, t),
defineFields(A, t = {
}) {

Object.entries(t).forEach((function(t) {

    const e = t[0],
    g = t[1];
    let I = g.readonly  ||  !1;
    g.get  &&  !g.set  &&  (I = !0), I ? w.defineReadonlyField(A, e, g.get  ||  g.initialValue) : w.defineField(A, e, g)
}))
},
defineReadonlyField(A, t, e) {

    var g = e;
    "function"  !=  typeof e  &&  (g = function() {

        return e
    }),
Object.defineProperty(A, t, {

    enumerable: !1,
    configurable: !0,
    get: g,
    set: function() {

        console.error("trying to assign value to a readonly field: " + t)
    }
})
},
defineField(A, t, e = {
}) {

let g = e.get,
I = e.set;
if (g  ||  I) console.assert(I  &&  g, `field ${
    t
}: getter & setter should be provided in pairs.`);
else {

    const i = e.validate,
    o = e.equals,
    r = e.binaryEqual  ||  function(A, t) {

        return A   == =  t
    };
let C = e.initialValue;
const n = e.willChange  ||  p,
s = e.changed  ||  p;
g = function() {

    return C
},
I = e => {

    if (o) {

        if (o.call(this, e)) return
    } else if (r(C, e)) return;
if (i  &&  !i.call(A, e)) return;
const g = C;
n.call(A, g, e, t, A),
C = e,
s.call(A, g, e, t, A)
}
}
Object.defineProperty(A, t, {

    enumerable: !0,
    configurable: !0,
    get: g,
    set: I
})
},
traverseObject(A, t = null, e = !1, g = null, I = null, i = null) {

    let o = i  ||  A,
    r = typeof A;
    switch (t  &&  (e  &&  A   == =  o  ||  t(A, r, g, I, o)), r) {

        case "number":
        case "string":
        case "boolean":
        case "function":
        break;
        case "object":
        if (A instanceof Array) A.forEach(((A, g, I) => {

            w.traverseObject(A, t, e, g, I, o)
        }));
    else if (A instanceof Map) A.forEach(((A, g, I) => {

        w.traverseObject(A, t, e, g, I, o)
    }));
else
for (let g in A) A.hasOwnProperty(g)  &&  w.traverseObject(A[g], t, e, g, A, o);
break;
default:
for (let g in A) A.hasOwnProperty(g)  &&  w.traverseObject(A[g], t, e, g, A, o)
}
},
getPSegmentLoftContentTypes: () => [Q.ParamUpTrack,
    Q.ParamDownTrack,
    Q.ParamMullion,
    Q.ParamUpTransom,
    Q.ParamMiddleTransom,
    Q.ParamDownTransom]
},
M = function(A, t, e) {

    const g = Array.isArray(t) ? [] : {
    };
if (e) {

    if (t   == =  e.rootObj  &&  (e.keys = [], e.objs = new Set, e.curKey = "root"), e.curKey  &&  e.keys.push(e.curKey), e.objs.has(t)) return console.assert(!1, `Meta ${
        e.rootObj && e.rootObj.id
    }: circular reference found (${
    e.keys.join("->")
})!`),
e.keys.pop(),
void(e.circularRef = !0);
e.objs  &&  e.objs.add(t)
}
return Object.entries(t).forEach((function(I) {

    const i = I[0];
    let o = I[1];
    "function"  !=  typeof o  &&  (o = A(i, o, t), o  &&  o   == =  I[1]  &&  "object"  ==  typeof o  &&  (e  &&  (e.curKey = i), o = M(A, o, e), e  &&  e.circularRef) ? delete e.circularRef : g[i] = o)
})),
e  &&  (e.objs.delete(t), e.keys.pop()),
g
};
class y {

    constructor() {

        this.id = "",
        this.seekId = "",
        this.vr = "",
        this.name = "",
        this.unit = "cm",
        this.productType = "Unknown",
        this.contentType = new c(Q.Unknown),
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
_load(A) {

    const t = Object.assign(this, M((function(t, e) {

        switch (t) {

            case "styles":
            case "productDataById":
            return null;
            case "contentType":
            return new c(e  &&  "string"  !=  typeof e ? e._types : e);
            case "extension":
            if (e) return new u(e.references, e, A.id);
            default:
            return e
        }
}), A));
return t.seekId  ||  (t.seekId = t.id),
t.defineExtendedFields(t.extendedFields),
t
}
toJSON() {

    const A = Object.keys(this.extendedFields),
    t = this;
    return M(((e, g, I) => {

        if (I  ! ==   t  ||  !A.includes(e)) switch (e) {

            case "contentType":
            return g  &&  g.getTypeString ? g.getTypeString() : g;
            case "snapPlaneMesh":
            case "styles":
            case "productDataById":
            return null;
            case "colors":
            return [];
            case "userFreeData":
            return g  &&  "object"  ==  typeof g  &&  0   == =  Object.keys(g).length ? void 0 : g;
            case "extension":
            return g instanceof u ? g.toJSON() : g;
            default:
            return g
        }
}), this, {

rootObj: this
})
}
clone() {

    const A = new y,
    t = this.toJSON();
    return A._load(t),
    A
}
defineExtendedFields(A) {

    if (0   == =  Object.keys(A).length) return;
    for (let t of Object.keys(A)) this.extendedFields[t] = A[t];
    const t = Object.keys(this.extendedFields).reduce(((A, t) => (A[t] = {

        get() {

            return this.extendedFields[t]
        },
    set(A) {

        console.warn(`It is forbidden to modify meta field: ${
            t
        }`), this.extendedFields[t] = A
}
}, A)), {
});
w.defineFields(this, t)
}
static load(A) {

    const t = new y;
    return t._load(A),
    t
}
static create(A) {

    const t = new y;
    return Object.assign(t, y.getMetaProps(A)),
    t
}
static getMetaProps(A) {

    A.attributes  &&  A.attributes.forEach((t => {

        t.id  &&  ("attr-support-platform"   == =  t.id  &&  t.values[0]  &&  "ue4"   == =  t.values[0].value ? A.vr = "vr" : "attr-render-parameters"   == =  t.id  &&  t.free[0] ? (A.renderpara = JSON.parse(t.free[0]), A.renderpara.diffReflect_url = A.renderpara.diffReflect_url  &&  A.model.diffReflectUrl, A.renderpara.reflect_url = A.renderpara.reflect_url  &&  A.model.reflectUrl, A.renderpara.bump_tex_url = A.renderpara.bump_tex_url  &&  A.model.normalTextureUrl, A.renderpara.refract_url = A.renderpara.refract_url  &&  A.model.refractUrl) : "attr-heightOffset"   == =  t.id  &&  t.free  &&  t.free[0] ? A.heightOffset = t.free[0] : "attr-ali-modelId"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (A.aliModelId = t.free[0]), "attr-front-categories"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (A.frontCategories = t.free), "attr-createdBy"   == =  t.id  &&  t.free  &&  t.free[0]  &&  (A.creator = t.free[0]))
    }));
let t = new c(w.getAttribute(A, "ContentType", "string", A.contentType));
const e = w.getProductType(A, t);
t.isTypeOf(Q.Unknown)  &&  e   == =  D.Material  &&  (t = new c(Q.Material));
let g = A.extension  &&  void 0  ! ==   A.extension.doorPlankRule ? A.extension.doorPlankRule : void 0;
g  ||  (g = A.extension  &&  void 0  ! ==   A.extension["rule-extension"] ? A.extension["rule-extension"] : void 0);
const I = w.getAttribute(A, "isuserproduct", "json", !1);
return {

    id: A.id,
    seekId: A.id,
    vr: A.vr  ||  "",
    name: A.name  ||  "",
    unit: A.unit  ||  "cm",
    productType: e,
    contentType: t,
    thumbnail: A.imagesResize  &&  A.imagesResize[0]  ||  "",
    images: A.images  ||  [],
    iconSmallURI: A.imagesResize  &&  A.imagesResize[0] ? A.imagesResize[0] : w.getIconURIByMetaData(A),
    iconLargeURI: w.getIconURIByMetaData(A),
    categories: A.categories  ||  [],
    families: y.getFamilies(A),
    userFreeData: w.getAttribute(A, "CustomizedProductTag", "json", A.free ? JSON.parse(A.free) : {
    }),
isUserProduct: I,
v: I ? w.getAttribute(A, "用户品牌", "string", "") : A.vendor  ||  "",
vId: A.vendorId,
vu: I ? "" : A.vendorUrl  ||  "",
productURL: w.buildDefaultProductURL(y.getProductUrl(A)),
price: y.getPrice(A),
dimension: w.getAttribute(A, "Dimension", "string"),
sku: A.ticket  &&  A.ticket.sku  ||  void 0,
status: A.status,
scaleRule: g,
couponTypes: y.getCouponTypes(A),
renderpara: A.renderpara,
productSpec: y.getProductSpec(A),
heightOffset: A.heightOffset,
aliModelId: A.aliModelId  ||  "",
frontCategories: A.frontCategories  ||  [],
creator: A.creator  ||  "",
zIndex: A.zIndex  ||  "0",
productStyle: y.getProductStyle(A),
ihomeScore: w.getAttributeById(A, "attr-model-ihomescore", "json"),
attributes: A.attributes
}
}
static getProductUrl(A) {

    const t = A.retailers;
    let e;
    return t ? (t.every((A => !!A.url  &&  (e = A.url, !0))), e) : e
}
static getPrice(A) {

    return A.retailers  &&  A.retailers[0]  &&  A.retailers[0].price  &&  parseFloat(A.retailers[0].price).toFixed(2)  ||  void 0
}
static getFamilies(A) {

    return A.families ? A.families.map((function(A) {

        return A.id
    })) : []
}
static getCouponTypes(A) {

    return w.getAttributeById(A, g.CouponTypes, "array")
}
static getProductStyle(A) {

    return w.getAttributeById(A, g.ProductStyle, "string", "")
}
static getProductSpec(A) {

    return {

        fireprotection: w.getAttribute(A, "Fireprotection", "string", [])[0],
        specification: w.getAttribute(A, "Specification", "string", [])[0],
        serialnum: w.getAttribute(A, "Serialnum", "string", [])[0],
        remark: w.getAttribute(A, "Remark", "string", [])[0],
        materialname: w.getAttribute(A, "Materialname", "string", [])[0],
        modelNO: w.getAttribute(A, "ModelNO", "string", [])[0]
    }
}
}
class m extends y {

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
static create(A) {

    const t = new m;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e, g) {

    var I,
    i,
    o;
    const r = d.log.logger("Meta.AssemblyMeta.updateMeta");
    if (A.defaultHeight = w.ConvertToMeter(A.unit, w.getAttribute(t, "defaultHeight", "number", 0)), A.ungroupable = !0, !(null   == =  (I = t.model)  ||  void 0   == =  I ? void 0 : I.modelUrl)) {

        const A = "Failed to update Assembly Meta with error: modelUrl does not exist!";
        return r.error(A, {

            errorStack: new Error(A),
            description: "AssemblyMeta.updateMeta抛错"
        }),
    Promise.reject("modelUrl does not exist!")
}
const C = [d.NWTK.ajax.get(t.model.modelUrl)];
return (null   == =  (i = t.model)  ||  void 0   == =  i ? void 0 : i.replacedMaterialUrl) ? C.push(d.NWTK.ajax.get(t.model.replacedMaterialUrl)) : (null   == =  (o = t.model)  ||  void 0   == =  o ? void 0 : o.materialUrl)  &&  C.push(d.NWTK.ajax.get(t.model.materialUrl)),
Promise.all(C).then((t => {

    const I = t[0];
    if (A.products = I.products  ||  I.Products, !A.products) return Promise.reject("invalid AssemblyMeta JSON data!");
    let i = !1;
    if (A.products.forEach((A => {

        A.variation  &&  (A.id = A.variation, delete A.variation), g  &&  g.includes(A.id)  &&  (i = !0)
    })), i) return Promise.reject("Circle reference detacted!");
I.boundingBox  &&  (A.XLength = w.ConvertToMeter(A.unit, I.boundingBox.xLen), A.YLength = w.ConvertToMeter(A.unit, I.boundingBox.yLen), A.ZLength = w.ConvertToMeter(A.unit, I.boundingBox.zLen)), A.products.forEach((function(t) {

    if (!t.position) return;
    const e = t.position;
    e.x = w.ConvertToMeter(A.unit, t.position.x), e.y = w.ConvertToMeter(A.unit, t.position.y), e.z = w.ConvertToMeter(A.unit, t.position.z)
}));
const o = A.products.map((function(A) {

    return A.id
}));
I.groups  &&  (A.groups = I.groups, A.groups.forEach((function(A) {

    A.metadata  &&  A.metadata.id  &&  "none"  ! ==   A.metadata.id  &&  o.push(A.metadata.id)
})));
const r = t[1];
if (r) {

    A.materialIds = [];
    const t = t => {

        const e = new Map;
        for (let g in t) {

            const I = t[g];
            e.set(g, I), o.includes(I.seekId)  ||  I.seekId.includes("modelMaterial")  ||  I.seekId.includes("local")  ||  (o.push(I.seekId), A.materialIds  &&  A.materialIds.push(I.seekId))
        }
    return e
};
r.materialMap ? A.replacedMaterial = t(r.materialMap  ||  {
}) : Object.keys(r).length > 0  &&  A.products.forEach((A => {

var e;
A.uniqueId  &&  r[A.uniqueId]  &&  (A.replacedMaterial = t((null   == =  (e = r[A.uniqueId])  ||  void 0   == =  e ? void 0 : e.materialMap)  ||  {
}))
}))
}
return e.getProductsBySeekIds(o)
})).then((t => (A.materialIds  &&  A.materialIds.length > 0  &&  A.materialIds.forEach((A => {

delete t[A]
})), A.productDataById = t, A)))
}
}
class N extends y {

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
static create(A) {

    const t = new N;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t) {

    const e = {
    };
let g = 100,
I = 100;
if (t.tileSize) {

    const A = t.tileSize;
    if (A.includes(", ")) {

        const t = A.split(", "),
        e = Number(t[0]),
        i = Number(t[1]);
        e > 0  &&  i > 0  &&  (g = e, I = i)
    } else {

    const t = Number(A);
    t > 0  &&  (g = I = t)
}
}
e.tileSize_x = w.ConvertToMeter(A.unit, g),
e.tileSize_y = w.ConvertToMeter(A.unit, I),
e.boundaryType = w.getAttribute(t, "boundaryType");
const i = w.getAttribute(t, "boundaryWidth");
return e.width = Number(i[0]),
e.cornerTileType = w.getAttribute(t, "cornerTileType"),
e.boundaryMaterialId = w.getAttribute(t, "boundaryMaterial"),
e.cornerTileMaterialId = w.getAttribute(t, "cornerTileMaterial"),
Object.assign(A, e),
A
}
}
class S extends y {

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
static create(A) {

    const t = new S;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateContentMeta(A, t, e, g, I, i, o) {

    const r = t.boundingBox ? t.boundingBox : {

        xLen: 100,
        yLen: 100,
        zLen: 100
    },
C = t.model ? t.model : {

    modelUrl: "",
    textureUrl: ""
},
n = t.variations  &&  t.variations.color ? t.variations.color : [],
s = [];
n.map((function(t) {

    t.id  ==  A.id ? s.push(A) : W.build(t, I, g, i).then((function(A) {

        s.push(A)
    }))
}));
const a = w.getAttribute(t, "dwgFile");
if (a)
for (let A = 0; A < a.length; A++) {

    const t = a[A];
    t  &&  t.indexOf(":") < 0  &&  (a[A] = "furniture:".concat(t))
}
const B = {

    XLength: w.ConvertToMeter(A.unit, r.xLen),
    YLength: w.ConvertToMeter(A.unit, r.yLen),
    ZLength: w.ConvertToMeter(A.unit, r.zLen),
    colors: s,
    model: C,
    modelTexture: C.textureUrl,
    model3d: C.modelBinaryUrl  ||  C.modelNormalizedUrl  ||  C.modelUrl,
    top: t.top ? t.top : void 0,
    front: t.front,
    variations: n,
    variationId: function(A, t) {

        let e = "";
        return A.length > 0  &&  t  &&  A.every((A => A.id  ! ==   t  ||  (e = A.id, !1))),
        e
    }(n, t.id),
isScalable: w.getAttribute(t, "isScalable", "bool", !1),
isSearchable: w.getAttribute(t, "isSearchable", "bool", !0),
dwgFile: a,
snapPlaneUrl: C.snapPlaneUrl,
components: w.getAttribute(t, "modelComponents", "array", []),
defaultHeight: w.ConvertToMeter(A.unit, w.getAttribute(t, "defaultHeight", "number", 0)),
bomCategoryId: function(A) {

    let t;
    const e = w.getAttribute(A, "materials");
    if (e) {

        const A = new RegExp(".*\\(\\(([0-9]*)\\)\\)").exec(e);
        A  &&  A.length  >=  2  &&  (t = parseInt(A[1]))
    }
return t
}(t),
normalizedOffset: {

    x: 0,
    y: 0,
    z: 0
},
hasHandle: w.getAttribute(t, "hasHandle", "bool", !1),
extension: e,
defaultPocketMaterialUrl: C.defaultPocketMaterialUrl,
isFromEnterprise: w.getAttribute(t, "isFromEnterprise", "bool", !1)
};
if (A.contentType.isTypeOf(Q.ext_ConcealedWorkSymboled)) {

    let e = w.getAttribute(t, "svgFile");
    !e  &&  d.HSConstants.Resources  &&  (A.contentType.isTypeOf(Q.Switch) ? e = d.HSConstants.Resources.svgs.default_switch_symbol : A.contentType.isTypeOf(Q.Socket) ? e = d.HSConstants.Resources.svgs.default_socket_symbol : A.contentType.isTypeOf(Q.Water) ? e = d.HSConstants.Resources.svgs.default_water_symbol : A.contentType.isTypeOf([Q.WeakBox, Q.DistributionBox])  &&  (e = d.HSConstants.Resources.svgs.default_elecbox_symbol)),
    B.top = e
}
if (Object.assign(A, B), o) try {

    A.userFreeData = "string"  ==  typeof o ? JSON.parse(o) : o
} catch (t) {

A.userFreeData = {
}
}
return A
}
static updateMeta(A, t, e, g, I) {

    var i;
    const o = [];
    if (o.push(w.getExtension(t, g, A.unit)), null   == =  (i = t.model)  ||  void 0   == =  i ? void 0 : i.customFileUrl) {

        const A = t.model.customFileUrl;
        o.push(d.NWTK.ajax.get(A))
    }
return Promise.all(o).then((i => {

    var o;
    const r = i[0],
    C = null   == =  (o = i[1])  ||  void 0   == =  o ? void 0 : o.data;
    return S.updateContentMeta(A, t, r, e, g, I, C)
}))
}
}
class R extends S {

    constructor() {

        super(...arguments),
        this.hasPocket = !1
    }
static create(A) {

    const t = new R;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e) {

    let g = super.updateMeta(A, t, e);
    return g = g.then((A => R.updateOpeningMeta(A, t, e))),
    g
}
static updateOpeningMeta(A, t, e) {

    let g;
    try {

        g = function(A, t) {

            if (!Array.isArray(A)  ||  A.length < 1) return;
            const e = A[0];
            if ("string"  !=  typeof e) return;
            const g = e.split(/\s+/),
            I = /^([A-Za-z]*)(-?\d+\.?\d*)/;
            return g.map((function(A) {

                const e = A.split(/\s*, \s*/),
                g = I.exec(e[0]),
                i = g[1];
                return e[0] = g[2], i + e.map((function(A) {

                    return w.ConvertToMeter(t, A)
                })).join(", ")
        })).join(" ")
}(w.getAttribute(t, "ProductProfile", "array"), A.unit)
} catch (A) {

g = void 0
}
const I = w.getAttribute(t, "ProductProfileConfig", "json");
I  &&  function(A, t) {

    if (!A  ||  !A.parameters) return;
    A.parameters.forEach((function(A) {

        const e = A.defaultValue;
        void 0  ! ==   e  &&  (A.defaultValue = w.ConvertToMeter(t, e))
    }))
}(I, A.unit);
const i = !A.contentType.isTypeOf(Q.WallOpening),
o = A.contentType.isTypeOf(Q.AirConditionHoleOpening),
r = {

    top: w.getAttribute(t, "svgFile"),
    front: t.front,
    profile: g  ||  t.profile,
    profileConfig: I,
    hasPocket: w.getAttribute(t, "hasPocket", "bool", !o  &&  i),
    isScalable: !o
};
w.getAttribute(t, "wallHole", "bool", !1)  &&  Object.assign(r, {

    modelTexture: "",
    model3d: ""
});
o  &&  (r.defaultHeight = 2.1),
Object.assign(A, r);
const C = w.getAttribute(t, "pocketMaterial", "string", void 0);
return C  &&  C.length > 0 ? e.getProductBySeekId(C[0]).then((t => (A.defaultPocketMaterial = t, A))) : A
}
}
var G;
! function(A) {

    A.texture = "texture",
    A.color = "color",
    A.blend = "blend"
}(G  ||  (G = {
}));
class _ extends y {

    constructor() {

        super(...arguments),
        this.tileSize_x = 0,
        this.tileSize_y = 0,
        this.textureUrl = "",
        this.color = 16777215
    }
static create(A) {

    const t = new _;
    return Object.assign(t, super.getMetaProps(A)),
    t.isTransparent = !1,
    t
}
static updateMeta(A, t) {

    let e = 100,
    g = 100;
    if (t.tileSize) {

        const A = t.tileSize;
        if (A.includes(", ")) {

            const t = A.split(", "),
            I = Number(t[0]),
            i = Number(t[1]);
            I > 0  &&  i > 0  &&  (e = I, g = i)
        } else {

        const t = Number(A);
        t > 0  &&  (e = g = t)
    }
}
const I = {

    tileSize_x: w.ConvertToMeter(A.unit, e),
    tileSize_y: w.ConvertToMeter(A.unit, g),
    textureUrl: t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "",
    color: 16777215
};
if (t.model  &&  t.model.normalTextureUrl  &&  (I.normalTexture = t.model.normalTextureUrl, I.normalTileSize_x = I.tileSize_x, I.normalTileSize_y = I.tileSize_y), A.contentType.isTypeOf(Q.ext_wallpaper)) {

    let e = 100,
    g = 100;
    const i = w.getAttribute(t, "unitSize");
    void 0  ! ==   i  &&  2   == =  i.length  &&  (e = Number.parseInt(i[0]), g = Number.parseInt(i[1])),
    I.unitSize_x = w.ConvertToMeter(A.unit, e),
    I.unitSize_y = w.ConvertToMeter(A.unit, g)
}
A.contentType.isTypeOf(Q.KitchenCeiling3d)  &&  (I.attrBaseline = t.baseline  &&  Number.parseInt(t.baseline), t.model  &&  t.model.iso3dCeilingView  &&  (I.textureUrl = t.model.iso3dCeilingView), I.tileSize_x = A.XLength, I.tileSize_y = A.YLength);
const i = w.getAttributeById(t, "attr-is-transparent");
I.isTransparent = !(!i  ||  "true"  !=  i);
const o = w.getAttribute(t, "AssetType");
if (o  &&  A.contentType.isTypeOf(Q.Paint)) {

    I.color = Number.parseInt(o[0]),
    I.colorGroup = o[1],
    I.colorMode = G.color,
    I.textureUrl = "";
    const A = w.getAttribute(t, "ColorNumber");
    A  &&  (I.colorNumber = Number.parseInt(A[0]));
    const e = w.getAttribute(t, "Color Code");
    e  &&  (I.displayName = e[0])
}
if (o  &&  A.contentType.isTypeOf(Q.ext_all_seamfiller)) {

    const e = [Q.Sealant];
    if (A.contentType.isTypeOf(e)) {

        let A = w.getAttribute(t, "ModelColorArray");
        if (A) {

            let t = JSON.parse(A[0]);
            I.color = w.convertHLSTORGB(t.color)
        }
} else I.color = Number.parseInt(o[0])  ||  16438391,
I.colorNumber = w.getAttribute(t, "ColorNumber")  ||  "象牙金";
const g = w.getAttribute(t, "Color Code");
g  &&  (I.displayName = g[0])
}
let r = w.getAttribute(t, "铺法", "array");
r  &&  r[0]  &&  r[0].id  &&  (I.patternType = r[0].id);
const C = w.getAttributeById(t, "attr-material-hdtype");
C  &&  (I.hdType = C);
const n = w.getAttribute(t, "multifacetType");
return n  &&  (I.multifacet = n),
Object.assign(A, I),
A
}
}
class Y extends y {

    constructor() {

        super(...arguments),
        this.tileSize_x = 0,
        this.tileSize_y = 0,
        this.textureUrl = "",
        this.refSeekIds = [],
        this.refTextureUrls = [],
        this.patternType = ""
    }
static create(A) {

    const t = new Y;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t) {

    var e;
    const g = {
    };
let I = 100,
i = 100;
if (t.tileSize) {

    const A = t.tileSize;
    if (A.includes(", ")) {

        const t = A.split(", "),
        e = Number(t[0]),
        g = Number(t[1]);
        e > 0  &&  g > 0  &&  (I = e, i = g)
    } else {

    const t = Number(A);
    t > 0  &&  (I = i = t)
}
}
g.tileSize_x = w.ConvertToMeter(A.unit, I),
g.tileSize_y = w.ConvertToMeter(A.unit, i),
g.textureUrl = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
let o = [],
r = [];
if (t.extension.reference.data.references.forEach((function(A) {

    const t = A.product;
    o.push(t.id);
    const e = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
    r.push(e)
}), this), null   == =  (e = A.userFreeData.pave)  ||  void 0   == =  e ? void 0 : e.continuous) {

const e = A.userFreeData.pave.continuous,
g = [];
t.extension.reference.data.references.forEach((A => {

    const t = w.getAttributeById(A.product, "attr-multiple-tile-orderUid");
    (null  ==  t ? void 0 : t[0])  &&  g.push(t[0])
}));
const I = e.orderIds;
if (I  &&  g.length  &&  I.length) {

    const A = I.map((A => g.indexOf(A)));
    o = A.map((A => o[A])),
    r = A.map((A => r[A])),
    delete e.orderIds
}
}
g.refSeekIds = o,
g.refTextureUrls = r;
let C = w.getAttribute(t, "铺法", "array");
return C  &&  C[0]  &&  C[0].id  &&  (g.patternType = C[0].id),
Object.assign(A, g),
A
}
}
class K extends y {

    constructor() {

        super(...arguments),
        this.normalTexture = "",
        this.normalTextureHigh = "",
        this.profileSizeX = 0,
        this.profileSizeY = 0
    }
static create(A) {

    const t = new K;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e) {

    let g = 10,
    I = 10;
    if (t.profileSize) {

        const A = t.profileSize;
        if (A.includes(", ")) {

            const t = A.split(", "),
            e = Number(t[0]),
            i = Number(t[1]);
            e > 0  &&  i > 0  &&  (g = e, I = i)
        } else {

        const t = Number(A);
        t > 0  &&  (g = t, I = t)
    }
}
const i = {

    profile: t.profile,
    profileHigh: t.profileHigh,
    normalTexture: t.model  &&  t.model.normalTextureUrl  ||  "",
    normalTextureHigh: t.model  &&  t.model.normalHighTextureUrl  ||  "",
    profileSizeX: w.ConvertToMeter(A.unit, g),
    profileSizeY: w.ConvertToMeter(A.unit, I)
};
if (Object.assign(A, i), A.contentType.isTypeOf(Q.Cornice)  ||  A.contentType.isTypeOf(Q.Baseboard)  ||  A.contentType.isTypeOf(Q.WaistlineTiles)  ||  A.contentType.isTypeOf(Q.Decoline)  ||  A.contentType.isTypeOf(Q.Mitre)) {

    let g = ["extension",
        "reference",
        "data",
        "references",
        "0",
        "product",
        "id"].reduce(((A, t) => A  &&  "object"  ==  typeof A  &&  A[t] ? A[t] : null), t);
    g  &&  e  &&  Object.assign(A.userFreeData, {

        materialMeta: {

            seekId: g
        }
})
}
return A
}
}
class F extends K {

    constructor() {

        super(...arguments),
        this.slotsMap = {
        }
}
static create(A) {

    const t = new F;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t) {

    const e = function(A) {

        return A.split(" ").map((A => {

            const t = A[0],
            e = A.slice(1).split(", ");
            return t + e[0] + ", " + e[1]
        })).join(" ")
};
if (A = super.updateMeta(A, t), t.profileParam) {

    const g = t.profileParam,
    I = {

        x: !0,
        y: !0,
        width: !0,
        height: !0
    };
w.traverseObject(g, ((t, e, g, i) => {

    "number"   == =  e  &&  !0   == =  I[g]  &&  (i[g] = w.ConvertToMeter(A.unit, t))
}));
const i = {

    profile: e(t.profile),
    profileSizeX: g.width,
    profileSizeY: g.height,
    slotsMap: g.slots
};
Object.assign(A, i)
}
return A.profile = e(A.profile),
A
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
const v = {

    DOOR: "door",
    HANDLE: "handle",
    SINK: "sink",
    VENTILATION: "ventilation",
    COOKTOP: "cooktop"
};
Object.freeze(v);
class x extends S {

    constructor() {

        super(...arguments),
        this.parts = {

            body: new y,
            doors: {
            },
        handles: {
        },
    attachment: new y
},
this.counterTop = new y,
this.moldings = [],
this.doorPlanes = {
},
this.ungroupable = !1
}
static create(A) {

    const t = new x;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static getLogger() {

    return d.log.logger("Meta.HSCatalog.CustomizedCabinetMeta")
}
static updateMeta(A, t, e, g) {

    let I = super.updateMeta(A, t, e);
    return I = I.then((A => x.updateCustomizedCabinetMeta(A, t, e, g))),
    I
}
static updateCustomizedCabinetMeta(A, t, e, g) {

    const I = JSON.parse(JSON.stringify(t));
    I.id = "cabinetbody_" + I.id,
    delete I.extension;
    return I.attributes.find((function(A) {

        return "ContentType"   == =  A.name
    })).values[0].value = Q.CustomizedCabinet + "/" + Q.CabinetBody,
Promise.all([g(I), e.getDefaultItem()]).then((function(t) {

    const e = t[0],
    g = A.extension  ||  {
    },
I = t[1],
i = g.references  ||  [],
o = {
};
g.objInfo  &&  g.objInfo.planes  &&  Object.entries(g.objInfo.planes).forEach((A => {

    const t = A[0],
    e = A[1].points;
    o[t] = e
}));
const r = {
},
C = {
};
let n;
i.forEach((function(A) {

    const t = A.tags[1];
    if (t  &&  !o[t]) return;
    const e = A.tags[0],
    g = A.product;
    switch (e) {

        case v.DOOR:
        r[t] = g;
        break;
        case v.HANDLE:
        C[t] = g;
        break;
        case v.SINK:
        case v.VENTILATION:
        case v.COOKTOP:
        n = g
    }
}));
const s = h;
Object.keys(o).forEach((function(t) {

    if (!r[t])
    if (t.startsWith("cbnt_dr")) r[t] = I[s.CabinetDoor];
    else if (t.startsWith("cbnt_dw")) r[t] = I[s.CabinetDrawer];
    else if (t.startsWith("cbnt_fd")) r[t] = I[s.CabinetFlipDoor];
    else if (t.startsWith("cbnt_stlr")) r[t] = I[s.CabinetSterilizer];
    else {

        if (!t.startsWith("cbnt_decopanel")) {

            const e = "Unknown door plane id detected: " + t + " for product " + A.id;
            return void x.getLogger().error(e, {

                errorStack: new Error(e),
                description: "updateCustomizedCabinetMeta抛错"
            })
    }
r[t] = I[s.CabinetDecoPanel]
}!C[t]  &&  x._isNeedHandle(r[t])  &&  (C[t] = I[s.CabinetHandle])
}));
const a = x.sortByKey(r),
B = x.sortByKey(C);
let E;
const c = [];
return A.contentType.isTypeOf(Q.ext_CabinetWithCountertop)  &&  (E = I[s.CabinetCounterTop], c.push({

    type: k.Backsplash,
    molding: I[s.CabinetBackSplash]
}), c.push({

type: k.NoDripEdge,
molding: I[s.CabinetNoDripEdge]
})), A.contentType.isTypeOf(Q.ext_CabinetWithToeKick)  &&  c.push({

type: k.ToeKick,
molding: I[s.CabinetToeKick],
material: I[s.CabinetToeKickMaterial]
}), Object.assign(A, {

parts: {

    body: e,
    doors: a,
    handles: B,
    attachment: n
},
counterTop: E,
moldings: c,
doorPlanes: o,
ungroupable: !1
}), A
}))
}
static _isNeedHandle(A) {

    return !A.hasHandle  &&  A.contentType.isTypeOf([Q.CabinetDoor, Q.CabinetDrawer, Q.CabinetFlipDoor])
}
static sortByKey(A) {

    const t = {
    };
return Object.entries(A).sort((function(A, t) {

    return A[0] < t[0] ? -1 : A[0]   == =  t[0] ? 0 : 1
})).forEach((function(A) {

t[A[0]] = A[1]
})),
t
}
}
class P extends y {

    static create(A) {

        const t = new P;
        return Object.assign(t, super.getMetaProps(A)),
        t
    }
static updateMeta(A, t, e, g) {

    return new Promise((e => {

        t.model  &&  t.model.baseUrl ? d.NWTK.ajax.get(encodeURI(w.getCNameURL(t.model.baseUrl))).then((t => {

            A.userFreeData.raw = t.raw, e(A)
        })) : e(A)
})).then((A => {

A.userFreeData.raw  &&  (A.userFreeData = g(A.userFreeData.raw));
let t = A.userFreeData.resources;
return t  &&  t instanceof Array ? e.getProductsBySeekIds(t).then((function(t) {

    return A.productDataById = t, Promise.resolve(A)
})) : Promise.resolve(A)
}))
}
}
class L extends S {

    constructor() {

        super(...arguments),
        this.pAssemblyVersion = 0,
        this.productDataById = {
        }
}
static create(A) {

    const t = new L;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e, g, I) {

    let i = super.updateMeta(A, t, e, g, I);
    A.pAssemblyVersion = w.getAttribute(t, "PAssemblyVersion", "number", 0),
    A.packageUrl = t.model.packageUrl;
    const o = t.extension  &&  t.extension.reference ? t.extension.reference.data.references : null;
    return o  &&  2   == =  o.length ? o.forEach((function(t, e, g) {

        "CabinetDoorAssembly"   == =  g[e].tags[0] ? A.doorUrl = t.product.model.baseUrl : "CabinetBodyAssembly"   == =  g[e].tags[0]  &&  (A.bodyUrl = t.product.model.baseUrl)
    })) : o  &&  1   == =  o.length  &&  (A.bodyUrl = t.extension.reference.data.references[0].product.model.baseUrl),
i = i.then((A => {

    let t = [];
    return t.push(d.NWTK.ajax.get(encodeURI(w.getCNameURL(A.packageUrl)))), A.bodyUrl  &&  t.push(d.NWTK.ajax.get(encodeURI(w.getCNameURL(A.bodyUrl)))), A.doorUrl  &&  t.push(d.NWTK.ajax.get(encodeURI(w.getCNameURL(A.doorUrl)))), Promise.all(t).then((t => {

        const g = t[0].raw ? w.encodedToObj(t[0].raw) : t[0];
        A.bodyUrl  &&  g.assemblies[0]  &&  (g.assemblies[0].json = t[1].raw ? w.encodedToObj(t[1].raw) : t[1]), A.doorUrl  &&  g.assemblies[1]  &&  (g.assemblies[1].json = t[2].raw ? w.encodedToObj(t[2].raw) : t[2]);
        let I = w.getPAssemblyPackageResourceIDs(g);
        return e.getProductsBySeekIds(I).then((function(t) {

            A.userFreeData = g, g  &&  g.assemblies  &&  g.assemblies[0].json  &&  g.assemblies[0].json.localId  &&  (A.userFreeData.localId = g.assemblies[0].json.localId), A.productDataById = t;
            const I = g.assemblies[0].peerSnappingObjects;
            if (I) {

                A.userFreeData.peerSnappingObjects = JSON.parse(JSON.stringify(I));
                let t = I.map((A => A.seekId  ||  A));
                return e.getProductsBySeekIds(t).then((function(t) {

                    return g.assemblies[0].peerSnappingObjects.metaById = t, A
                }))
        }
    return A
}))
}))
})),
i
}
}
class U extends S {

    constructor() {

        super(...arguments),
        this.pAssemblyVersion = 0
    }
static create(A) {

    const t = new U;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e, g, I) {

    let i = super.updateMeta(A, t, e, g, I);
    return A.pAssemblyVersion = w.getAttribute(t, "PAssemblyVersion", "number", 0),
    i = i.then((function(A) {

        return A.model  &&  A.model.baseUrl ? d.NWTK.ajax.get(encodeURI(w.getCNameURL(A.model.baseUrl))).then((t => (A.userFreeData  ||  (A.userFreeData = {
        }), A.userFreeData.raw = t.raw, A))) : Promise.resolve(A)
})).then((A => {

if (A.userFreeData  &&  A.userFreeData.raw) {

    const t = w.encodedToObj(A.userFreeData.raw);
    A.userFreeData = t
}
let t = A.userFreeData ? A.userFreeData.resources : void 0;
return t  &&  t instanceof Array ? e.getProductsBySeekIds(t).then((function(t) {

    if (A.productDataById = t, A.userFreeData.assemblies) {

        const t = A.userFreeData.assemblies[0].peerSnappingObjects;
        if (t) {

            let g = t.map((A => A.seekId  ||  A));
            return e.getProductsBySeekIds(g).then((() => A))
        }
}
return A
})) : Promise.resolve(A)
})),
i
}
}

function b(A, t, e, g) {

    return new(e  ||  (e = Promise))((function(I, i) {

        function o(A) {

            try {

                C(g.next(A))
            } catch (A) {

            i(A)
        }
}

function r(A) {

    try {

        C(g.throw(A))
    } catch (A) {

    i(A)
}
}

function C(A) {

    var t;
    A.done ? I(A.value) : (t = A.value, t instanceof e ? t : new e((function(A) {

        A(t)
    }))).then(o, r)
}
C((g = g.apply(A, t  ||  [])).next())
}))
}
var J,
T,
j,
q,
H,
O;
"function"  ==  typeof SuppressedError  &&  SuppressedError,
function(A) {

    A[A.Tile = 0] = "Tile",
    A[A.Stretch = 1] = "Stretch",
    A[A.Mirror = 2] = "Mirror",
    A[A.NotSpecify = 3] = "NotSpecify"
}(J  ||  (J = {
})),
function(A) {

    A[A.BaseNode = 1] = "BaseNode",
    A[A.FlatMesh = 2] = "FlatMesh",
    A[A.PresetModel = 3] = "PresetModel"
}(T  ||  (T = {
})),
function(A) {

    A[A.Extruding = 1] = "Extruding"
}(j  ||  (j = {
})),
function(A) {

    A[A.mm = 1] = "mm"
}(q  ||  (q = {
}));
class V extends y {

    static create(A) {

        const t = new V;
        return Object.assign(t, super.getMetaProps(A)),
        t
    }
static updateMeta(A, t) {

    var e;
    const g = t.boundingBox ? t.boundingBox : {

        xLen: 100,
        yLen: 100,
        zLen: 100
    };
if (null   == =  (e = t.model)  ||  void 0   == =  e ? void 0 : e.productJsonUrl) {

    return fetch(t.model.productJsonUrl).then((A => A.json())).then((t => b(this, void 0, void 0, (function*() {

        const e = {
        };
    e.originData = t;
    const I = yield V.resolveOriginData(t);
    e.modelMetaInfo = I.modelMetaInfo, e.materialInfo = I.materialInfo;
    const i = (e.originData.unit, q.mm, "mm");
    return Object.assign(e, {

        XLength: w.ConvertToMeter(i, g.xLen),
        YLength: w.ConvertToMeter(i, g.yLen),
        ZLength: w.ConvertToMeter(i, g.zLen)
    }), Object.assign(A, e), Promise.resolve(A)
}))))
}
return Object.assign(A, {

    XLength: w.ConvertToMeter(A.unit, g.xLen),
    YLength: w.ConvertToMeter(A.unit, g.yLen),
    ZLength: w.ConvertToMeter(A.unit, g.zLen)
}),
Promise.resolve(A)
}
static resolveOriginData(A) {

    return b(this, void 0, void 0, (function*() {

        const t = [];
        for (let e = 0; e < A.modelNodes.length; e++) {

            let g = A.modelNodes[e];
            if (g.type   == =  T.BaseNode) {

                const A = {
                };
            A.materialInfo = new Map, yield V.flatMeshes(g.children, A), t.push(A)
        }
}
const e = {

    meta: new Map
},
g = new Map;
return t.forEach((A => {

    var t;
    (null   == =  (t = A.modelMetaInfo)  ||  void 0   == =  t ? void 0 : t.meta)  &&  Array.from(A.modelMetaInfo.meta).forEach((A => {

        e.meta.set(A[0], A[1])
    })), A.materialInfo  &&  Array.from(A.materialInfo).forEach((A => {

    g.set(A[0], A[1])
}))
})), {

modelMetaInfo: e,
materialInfo: g
}
}))
}
static flatMeshes(A, t) {

    var e;
    return b(this, void 0, void 0, (function*() {

        for (let g = 0; g < A.length; g++) {

            const I = A[g];
            if (I.type   == =  T.BaseNode) yield V.flatMeshes(I.children, t);
            else if (I.type   == =  T.PresetModel) yield tA.instance().getProductBySeekId(I.modelId).then((A => {

                var e;
                A  &&  ((null   == =  (e = t.modelMetaInfo)  ||  void 0   == =  e ? void 0 : e.meta)  ||  (t.modelMetaInfo = {
                }, t.modelMetaInfo.meta = new Map), t.modelMetaInfo.meta.has(I.modelId)  ||  t.modelMetaInfo.meta.set(I.modelId, A))
        }));
    else if (I.type   == =  T.FlatMesh  &&  (null   == =  (e = I.material)  ||  void 0   == =  e ? void 0 : e.id)) {

        const A = I.material.id;
        if (t.materialInfo.has(A)) continue;
        yield tA.instance().getProductBySeekId(A).then((e => {

            e  &&  t.materialInfo.set(A, e)
        }))
}
}
}))
}
}
class z extends y {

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
static create(A) {

    const t = new z;
    return Object.assign(t, super.getMetaProps(A)),
    t
}
static updateMeta(A, t, e) {

    return b(this, void 0, void 0, (function*() {

        if (!A.userFreeData.dataUrl) return Promise.reject("dataUrl does not exist!");
        const t = [],
        e = A.userFreeData.dataUrl;
        return t.push(d.NWTK.ajax.get(e)), Promise.all(t).then((t => {

            var e, g, I, i, o;
            const r = t[0];
            return A.xSize = r.xSize, A.ySize = r.ySize, A.zSize = r.zSize, A.originalSpaceXLength = null  ! ==   (e = r.originalSpaceXLength)  &&  void 0  ! ==   e ? e : r.xSize, A.originalSpaceYLength = null  ! ==   (g = r.originalSpaceYLength)  &&  void 0  ! ==   g ? g : r.ySize, A.originalSpaceZLength = null  ! ==   (I = r.originalSpaceZLength)  &&  void 0  ! ==   I ? I : r.zSize, A.assets = r.assets, A.z = r.z, A.maxXSize = null  ! ==   (i = r.maxXSize)  &&  void 0  ! ==   i ? i : 1 / 0, A.minXSize = null  ! ==   (o = r.minXSize)  &&  void 0  ! ==   o ? o : 0, A
        }))
}))
}
}
class X extends _ {

    static updateShapedMeta(A, t, e) {

        var g,
        I;
        const i = super.updateMeta(A, t),
        o = i.userFreeData;
        return (null   == =  (I = null   == =  (g = null  ==  o ? void 0 : o.pave)  ||  void 0   == =  g ? void 0 : g.shaped)  ||  void 0   == =  I ? void 0 : I.pat)  &&  (o.pave.shaped.pat.states = e.map((A => A / 100))),
        i
    }
}
class W {

    static build(A, t, e, g = []) {

        if (!A) return Promise.reject("missing data");
        if (g.includes(A.id)) return Promise.reject("Circle product reference");
        let I,
        i;
        g.push(A.id);
        const o = d.log.logger("Meta.Builder"),
        r = new c(w.getAttribute(A, "ContentType", "string", A.contentType));
        switch (w.getProductType(A, r)) {

            case D.WallFaceAssembly:
            I = z.create(A),
            i = z.updateMeta(I, A, e);
            break;
            case D.PAssemblyPackage:
            I = L.create(A),
            i = Promise.resolve(I),
            i = i.then((I => L.updateMeta(I, A, e, t, g)));
            break;
            case D.PAssembly:
            I = U.create(A),
            i = Promise.resolve(I),
            i = i.then((I => U.updateMeta(I, A, e, t, g)));
            break;
            case D.Assembly:
            I = m.create(A),
            i = m.updateMeta(I, A, e, g);
            break;
            case D.Material:
            if (r.isTypeOf(Q.Boundary)) I = N.create(A),
            i = Promise.resolve(I),
            i = i.then((t => N.updateMeta(t, A)));
            else {

                let t = !1;
                if (A.extension  &&  A.extension.reference  &&  A.extension.reference.data  &&  A.extension.reference.data.references) {

                    const e = A.extension.reference.data.references[0];
                    e.tags  &&  "extention_material"   == =  e.tags[0]  &&  (t = !0)
                }
            let e = !1;
            const g = w.getAttributeById(A, "attr-shaped-brick-size");
            g  &&  Array.isArray(g)  &&  g.length > 0  &&  (e = !0),
            t ? (I = Y.create(A), i = Promise.resolve(I), i = i.then((t => Y.updateMeta(t, A)))) : e ? (I = X.create(A), i = Promise.resolve(I), i = i.then((t => X.updateShapedMeta(t, A, g)))) : (I = _.create(A), i = Promise.resolve(I), i = i.then((t => _.updateMeta(t, A))))
        }
    break;
    case D.Profile:
    if (r.isTypeOf(w.getPSegmentLoftContentTypes())) {

        if (A.attributes) {

            let t = A.attributes.find((A => "attr-profile-param"   == =  A.id));
            if (t) {

                let e = JSON.parse(t.free[0]);
                A.profileParam = w.encodedToObj(e.raw)
            }
    }
I = F.create(A),
i = Promise.resolve(I),
i = i.then((t => F.updateMeta(t, A)))
} else I = K.create(A),
i = Promise.resolve(I),
i = i.then((t => K.updateMeta(t, A, e)));
break;
case D.Model:
r.isTypeOf(Q.ext_opening) ? (I = R.create(A), i = Promise.resolve(I), i = i.then((function(t) {

    return R.updateMeta(t, A, e)
}))) : r.isTypeOf(Q.ext_CabinetBody) ? (I = x.create(A), i = Promise.resolve(I), i = i.then((function(g) {

return x.updateMeta(g, A, e, t)
}))) : r.isTypeOf(Q.KitchenCeiling3d) ? (I = S.create(A), i = Promise.resolve(I), i = i.then((I => S.updateMeta(I, A, e, t, g))).then((function(t) {

return _.updateMeta(t, A)
}))) : r.isTypeOf(Q.MeshContent) ? (I = V.create(A), i = Promise.resolve(I), i = i.then((t => V.updateMeta(t, A)))) : (I = S.create(A), i = Promise.resolve(I), i = i.then((I => S.updateMeta(I, A, e, t, g))));
break;
case D.ParamPaintTemplate:
I = P.create(A),
i = Promise.resolve(I),
i = i.then((t => P.updateMeta(t, A, e, w.encodedToObj)));
break;
default:
I = y.create(A),
i = Promise.resolve(I)
}
return i = i.then((() => W._metaProcessors.reduce((function(t, e, g) {

    if (!t.contentType) {

        const e = t.toJSON ? JSON.stringify(t.toJSON()) : JSON.stringify(t),
        I = t instanceof y,
        i = `Meta contentType does not exist, meta id is ${
            A.id
        }, meta processor index is ${
        g
    }, constentType is ${
    t.contentType
}, meta is instanceof Meta: ${
I
}, Meta is ${
e
}.`;
o.error(i, {

    errorStack: new Error(i),
    description: "Builder.build.process抛错，meta.contentType不存在"
})
}
return e(t, A)
}), I))).catch((t => {

const e = I.toJSON ? JSON.stringify(I.toJSON()) : JSON.stringify(I),
g = `Meta.Builder.build failed: ${
    t
}, meta id is ${
A.id
}, Meta is ${
e
}.`;
return o.error(g, {

    errorStack: new Error(g),
    description: "Builder.build.process抛错"
}), I
})),
i
}
static addMetaProcessor(A) {

    W._metaProcessors.push(A)
}
}
W._metaProcessors = [],
t.OriginalMetaCreatorType = void 0,
(H = t.OriginalMetaCreatorType  ||  (t.OriginalMetaCreatorType = {
})).Generic = "generic",
H.CustomizedProduct = "customizedProduct",
H.Local = "local",
H.TPZZ = "tpzz",
H.Mesh = "mesh",
t.MetaCreatorType = void 0,
(O = t.MetaCreatorType  ||  (t.MetaCreatorType = {
})).Generic = "generic",
O.LocalMap = "localMap",
O.LocalParse = "localParse",
O.TPZZ = "tpzz",
O.Mesh = "mesh";
class Z {

    constructor() {

        this._buildingPromiseById = new Map,
        this._buildingMetasById = new Map,
        this._productMetaBuilder = (A, t) => this.buildProductMeta(A, t)
    }
static instance() {

    return Z._instance = Z._instance  ||  new Z,
    Z._instance
}
static registerOriginalMetaCreator(A, t) {

    Z._originalMetaCreatorMap.set(A, t)
}
static registerOriginalMetaCreatorSync(A, t) {

    Z._originalMetaCreatorSyncMap.set(A, t)
}
static registerMetaCreator(A, t) {

    Z._metaCreatorMap.set(A, t)
}
static registerMetaCreatorSync(A, t) {

    Z._MetaCreatorSyncMap.set(A, t)
}
_cacheProductMeta(A, t) {

    this._buildingMetasById.set(A, t)
}
deleteBuildingResultCache(A) {

    this._buildingPromiseById.delete(A),
    this._buildingMetasById.delete(A)
}
buildProductMeta(A, t) {

    if (!A) return Promise.reject("failed to build product meta: missing data");
    const e = A.id,
    g = t ? null : this.getBuildingResultCache(e);
    if (g) return g;
    const I = W.build(A, this._productMetaBuilder, tA.instance());
    return t  ||  this.cacheBuildingResult(e, I),
    I
}
buildProductMetaById(A, e = {
}, g, I, i = !1) {

const o = i ? null : this.getBuildingResultCache(A);
if (o) return o;
let r,
C;
"string"  ==  typeof g  &&  (r = Z._originalMetaCreatorMap.get(g)),
r  ||  (r = Z._originalMetaCreatorMap.get(t.OriginalMetaCreatorType.Generic)),
"string"  ==  typeof I  &&  (C = Z._metaCreatorMap.get(I)),
C  ||  (C = Z._metaCreatorMap.get(t.MetaCreatorType.Generic)),
e.id  ||  (e.id = A);
const n = d.log.logger("Meta.Manager"),
s = r(e).then((t => {

    if (t) return C(t);
    {

        const t = `Failed to get original meta for id: ${
            A
        }`;
    n.error(t, {

        errorStack: new Error(t),
        description: "获取的原始meta为空"
    })
}
}));
return i  &&  !e.updateCache  ||  this.cacheBuildingResult(A, s),
s
}
buildProductMetaByIdSync(A, e, g, I, i = !1) {

    const o = i ? null : this.getBuildingProductMeta(A);
    if (o) return o;
    let r,
    C;
    "string"  ==  typeof g  &&  (r = Z._originalMetaCreatorSyncMap.get(g)),
    r  ||  (r = Z._originalMetaCreatorSyncMap.get(t.OriginalMetaCreatorType.Local)),
    "string"  ==  typeof I  &&  (C = Z._MetaCreatorSyncMap.get(I)),
    C  ||  (C = Z._MetaCreatorSyncMap.get(t.MetaCreatorType.LocalMap));
    const n = C(r(e));
    return i  ||  this._cacheProductMeta(A, n),
    n
}
cacheBuildingResult(A, t) {

    this._buildingPromiseById.set(A, t),
    t.then((t => {

        t  &&  this._cacheProductMeta(A, t), this._buildingPromiseById.delete(A)
    })).catch((t => {

    console.error(t.message), this.deleteBuildingResultCache(A)
}))
}
getBuildingResultCache(A) {

    const t = this.getBuildingProductMeta(A);
    return t ? Promise.resolve(t) : this._buildingPromiseById.get(A)
}
getBuildingProductMeta(A) {

    return this._buildingMetasById.get(A)
}
}
Z._originalMetaCreatorMap = new Map,
Z._originalMetaCreatorSyncMap = new Map,
Z._metaCreatorMap = new Map,
Z._MetaCreatorSyncMap = new Map,
Z.registerOriginalMetaCreator(t.OriginalMetaCreatorType.Generic, (A => d.NWTK.api.catalog.getProductById(A.id))),
Z.registerOriginalMetaCreator(t.OriginalMetaCreatorType.CustomizedProduct, (A => d.NWTK.api.catalog.getCustomizedProduct(A.id))),
Z.registerOriginalMetaCreator(t.OriginalMetaCreatorType.Local, (A => Promise.resolve(A.data))),
Z.registerOriginalMetaCreatorSync(t.OriginalMetaCreatorType.Local, (A => A.data)),
Z.registerMetaCreator(t.MetaCreatorType.Generic, (A => Z.instance().buildProductMeta(A, !0))),
Z.registerMetaCreatorSync(t.MetaCreatorType.LocalMap, (A => {

    let t = new y;
    for (let [e, g] of Object.entries(A)) "contentType"   == =  e ? t.contentType = new c(g) : t[e] = g;
    return t.seekId  ||  (t.seekId = t.id), t
})),
Z.registerMetaCreatorSync(t.MetaCreatorType.LocalParse, (A => y.create(A)));
class $ {

    getCategoryTree(A, t) {

        return Promise.resolve()
    }
getProductById(A, t) {

    return Promise.resolve()
}
getRelatedProductsById(A) {

    return Promise.resolve([])
}
filterCategories(A, t) {

    return A
}
}
class AA extends $ {

    getCategoryTree(A, t) {

        return d.NWTK.api.catalog.getCategoryTree(A, t)
    }
getProductById(A, t) {

    return d.NWTK.api.catalog.getProductById(A, t)
}
getCustomizedProductById(A) {

    return d.NWTK.api.catalog.getCustomizedProduct(A)
}
getRelatedProductsById(A) {

    return d.NWTK.api.catalog.getProductVariation(A)
}
filterCategories(A, t) {

    var e = function(A, t) {

        return !!A.categoryTypes  &&  A.categoryTypes.some((function(A) {

            return t.includes(A)
        }))
},
g = function(A, t) {

    e(A, t)  ||  (A.categories.forEach((function(A) {

        g(A, t)
    })), A.categories = A.categories.filter((function(A) {

    return A.categories.length > 0  ||  e(A, t)
})))
},
I = function(A, t, g) {

    var i = A.categories.length;
    A.categories.forEach((function(A) {

        I(A, t, g)
    })),
A.categories = A.categories.filter((function(A) {

    var I = !e(A, t),
    i = g.includes(A.id);
    return I  &&  !i
})),
0   == =  A.categories.length  &&  0  ! ==   i  &&  g.push(A.id)
},
i = function(A) {

    A.categories = A.categories.map((function(A) {

        return i(A), 1   == =  A.categories.length  &&  A.categoryTypes  &&  !A.categoryTypes.includes(o.MyFavorites) ? A.categories[0] : A
    }))
};
if (!A  ||  0   == =  A.length) return A;
var r = {

    categories: A,
    categoryTypes: []
};
return t.include  &&  g(r, t.include),
t.exclude  &&  I(r, t.exclude, []),
r.categories.forEach(i),
r.categories
}
}
class tA {

    constructor() {

        this._metaManager = Z.instance(),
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

    return tA._instance = tA._instance  ||  new tA,
    tA._instance.categoryProductBuilder  ||  (tA._instance.categoryProductBuilder = new AA),
    tA._instance
}
static getLogger() {

    return d.log.logger("Meta.Catalog.Manager")
}
get categoryProductBuilder() {

    return this._categoryProductBuilder
}
set categoryProductBuilder(A) {

    this._categoryProductBuilder = A
}
getProductBySeekId(A, t = {
}, e, g, I = !1) {

if (!A) return Promise.reject("invalid seekId");
return this._metaManager.buildProductMetaById(A, t, e, g, I)
}
getProductBySeekIdSync(A, t, e, g, I = !1) {

    if (!A) {

        const A = "invalid seekId";
        return void tA.getLogger().error(A, {

            errorStack: new Error(A),
            description: "seekId不存在"
        })
}
return this._metaManager.buildProductMetaByIdSync(A, t, e, g, I)
}
getCustomizedProductById(A) {

    if (!A) return Promise.reject("invalid seekId");
    return this._metaManager.buildProductMetaById(A, void 0, t.OriginalMetaCreatorType.CustomizedProduct)
}
getRelatedProductsById(A) {

    if (!A) return Promise.reject("invalid seekId");
    if (this._relatedProductsBySeekId.has(A)) return this._relatedProductsBySeekId.get(A);
    if (this._categoryProductBuilder) {

        const t = this._categoryProductBuilder.getRelatedProductsById(A);
        return this._relatedProductsBySeekId.set(A, t),
        t
    }
}
buildProductMeta(A, t) {

    return this._metaManager.buildProductMeta(A, t)
}
_cacheBuildingResult(A, t) {

    this._metaManager.cacheBuildingResult(A, t)
}
_getBuildingResultCache(A) {

    return this._metaManager.getBuildingResultCache(A)
}
_isBuildingResultCached(A) {

    return !!this._getBuildingResultCache(A)
}
getBuildingProductMeta(A) {

    return this._metaManager.getBuildingProductMeta(A)
}
deleteBuildingResultCache(A) {

    return this._metaManager.deleteBuildingResultCache(A)
}
getProductsBySeekIds(A, e = !1, g = !1) {

    if (!A) return Promise.resolve({
    });
const I = [],
i = [];
for (let o of A) {

    if (!o  ||  "string"  !=  typeof o) continue;
    const A = o.split("/");
    let r = t.OriginalMetaCreatorType.Generic,
    C = t.MetaCreatorType.Generic,
    n = o;
    if (A.length  >=  3) r = A[0],
    C = A[1],
    n = A[2];
    else if (1  ! ==   A.length) {

        const A = e ? Promise.resolve() : Promise.reject("failed to preload product meta: " + n);
        I.push(A)
    }
if (!g) {

    const A = this._getBuildingResultCache(n);
    if (A) {

        I.push(Promise.resolve(A));
        continue
    }
}
if (r   == =  t.OriginalMetaCreatorType.Generic  &&  C   == =  t.MetaCreatorType.Generic) i.push(n);
else {

    const A = this.getProductBySeekId(n, void 0, r, C).catch((A => {

        const t = A.stack  ||  JSON.stringify(A);
        return e ? Promise.resolve() : Promise.reject(`failed to preload product meta: ${
            n
        } with error: ${
        t
    }`)
}));
I.push(A)
}
}
const o = new Map,
r = Date.now(),
C = i.length > 0 ? d.NWTK.api.catalog.getProductsByIds(i).then((A => {

    const t = Date.now() - r;
    tA.getLogger().info(`Time of getting product list is: ${
        t
    } ms`, !0), A.forEach((A => {

    o.set(A.id, A)
}))
})).catch((A => {

let t = A.stack  ||  JSON.stringify(A);
throw t = `Failed to get product list with error: ${
    t
}`, tA.getLogger().error(t, {

errorStack: new Error(t),
description: "NWTK.api.catalog.getProductsByIds抛错"
}), A
})) : Promise.resolve();
for (let A of i) {

    const t = C.then((() => {

        const t = o.get(A);
        if (!t) return e ? Promise.resolve() : Promise.reject("failed to preload product meta: " + A);
        if (!t.id) {

            const e = `Original meta of ${
                A
            } is invalid, meta is: ${
            JSON.stringify(t)
        }.`;
    tA.getLogger().error(e, {

        errorStack: new Error(e),
        description: "获取的原始meta不合法，meta.id不存在"
    })
}
return this.buildProductMeta(t, !0)
}));
this._cacheBuildingResult(A, t),
I.push(t)
}
return Promise.all(I).then((A => {

    var t = {
    };
return A.forEach((A => {

    A  &&  (t[A.seekId] = A)
})), t
}))
}
preloadProducts(A) {

    var t = A.filter((A => !("string"  ==  typeof A  &&  !A.match(/^[A-F0-9]{
        8
    }(-[A-F0-9]{
    4
}){
3
}-[A-F0-9]{
12
}/gi))  &&  !this._isBuildingResultCached(A)));
if (0   == =  t.length) return t;
var e = {
};
t.forEach((function(A) {

    e[A] = !0
}));
var g = Object.keys(e),
I = new Map,
i = d.NWTK.api.catalog.getProductsByIds(g).then((function(A) {

    A.forEach((function(A) {

        I.set(A.id, A)
    }))
}));
return g.forEach((A => {

    const t = i.then((() => {

        const t = I.get(A);
        return t ? this.buildProductMeta(t, !0) : Promise.reject("failed to preload product meta: " + A)
    }));
this._cacheBuildingResult(A, t)
})),
g
}
getProductFamilyData(A) {

    return A ? this.getProductBySeekId(A).then((A => {

        if (!A) return Promise.resolve({
        });
    var t = A.families;
    if (!t  ||  0   == =  t.length) return Promise.resolve({
    });
var e = t[0];
if (!this._familyDataByFamilyId.has(e)) {

    var g = {

        familyTree: {
        },
    products: []
};
this._familyDataByFamilyId.set(e, d.NWTK.api.catalog.getFamilyTree(e).then((A => {

    g.familyTree = this._buildFamilyMeta(A);
    var t = [],
    I = function(A) {

        var e = A.families;
        e  &&  0  ! ==   e.length ? e.forEach((function(A) {

            I(A)
        })) : t.push(A.id)
};
return I(g.familyTree), console.assert(this._familyDataByFamilyId.has(e)), t.forEach((A => {

    this._familyDataByFamilyId.set(A, this._familyDataByFamilyId.get(e))
})), d.NWTK.api.catalog.getProductsByFamilyIds(t)
})).then((A => {

var t = g.products,
e = {
};
A.forEach((function(A) {

    A.products.forEach((function(A) {

        e[A.id] = A
    }))
}));
var I = Object.keys(e).map((A => this.buildProductMeta(e[A], void 0).then((A => {

    A  &&  t.push(A)
}))));
return Promise.all(I)
})).then((function() {

return g
})))
}
return this._familyDataByFamilyId.get(e)
})) : Promise.reject("missing seekId")
}
_buildFamilyMeta(A) {

    return {

        id: A.id,
        name: A.name,
        logo: A.logo,
        families: A.categories.map((A => this._buildFamilyMeta(A)))
    }
}
getDefaultItem(A) {

    return this._defaultItemsPromise  ||  (this._defaultItemsPromise = d.NWTK.api.catalog.getDefaultProducts().then((A => {

        var t = {
        };
    return Object.entries(A).forEach((A => {

        t[A[0]] = this.buildProductMeta(A[1], void 0)
    })), t
})).then((A => {

var t = {
},
e = Object.keys(A);
return Promise.all(Object.values(A)).then((function(A) {

    return A.forEach((function(A, g) {

        t[e[g]] = A
    })), t
}))
}))),
this._defaultItemsPromise.then((function(t) {

    if (!A) return t;
    var e = t[A];
    return e  ||  Promise.reject("Default item for category type:" + A + " is not found.")
}))
}
getAttributes() {

    if (this._attributesPromise) return this._attributesPromise;
    const A = d.NWTK.api.catalog.getAttributes().then((A => this._buildAttributes(A)), (A => (this._attributesPromise = void 0, Promise.reject(A))));
    return this._attributesPromise = A,
    A
}
addProduct(A, t) {

    return t = t  ||  {
    },
this.buildProductMeta(A, t.skipCache)
}
getAttribute(A) {

    return this.getAttributes().then((function(t) {

        return t[A]
    }))
}
_buildAttributes(A) {

    var t = {
    };
return A  &&  A.forEach((function(A) {

    var e = A.internalName  ||  A.name;
    e  &&  (t[e] = A)
})),
t
}
}
class eA {
}
eA.registerProductService = A => {

    d.NWTK.api.catalog.getProductsByIds = t => A.getProductsByIds(t),
    d.NWTK.ajax = {

        get: (t, e) => A.get(t, e),
        post: (t, e, g) => A.post(t, e, g),
        put: (t, e, g) => A.put(t, e, g)
    },
d.NWTK.api.catalog.getProductById = t => A.getProductById(t),
A.getAttributes  &&  (d.NWTK.api.catalog.getAttributes = () => A.getAttributes()),
A.getDefaultProducts  &&  (d.NWTK.api.catalog.getDefaultProducts = () => A.getDefaultProducts())
};
var gA = Object.freeze({

    __proto__: null,
    get Unit() {

        return q
    },
get NodeType() {

    return T
},
get TexturePaveType() {

    return J
}
});
t.Assembly = m,
t.AttributesEnum = g,
t.Boundary = N,
t.Builder = W,
t.CabinetMoldingEnum = k,
t.CategoryProductBuilder = $,
t.CategoryTypeEnum = o,
t.Content = S,
t.ContentType = c,
t.ContentTypeEnum = Q,
t.CustomizedCabinet = x,
t.DefaultItemTypeEnum = h,
t.Extension = u,
t.ExtentionMaterial = Y,
t.IMeshContent = gA,
t.Manager = tA,
t.Material = _,
t.Meta = y,
t.MetaManager = Z,
t.Molding = K,
t.Opening = R,
t.ProductService = eA,
t.ProductTypeEnum = D,
t.RegisterManager = d,
t.SegmentLoft = F,
t.SpaceAssembly = z,
t.Util = w,
t.VERSION = "0.1.73"
}
