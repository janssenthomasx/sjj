/**
 * Module: Constants
 * Original ID: 470769
 * Exports: Config, GraphicsObjectType, TemplateRenderBinding, RenderTemplate, RenderType, TEMPLATE_EMPTY_SET, EMPTY_TEMPLATE, TEMPLATE_NAME_V3, TEMPLATE_V3_SET, TEMPERATURE_NAME, ClassSNameToLName, ClassLNameToSName, ModelClass, Constants, ColorModeEnum, REALISTIC_DECORATE_SPOT_INTENSITY, REALISTIC_SPOT_TEMPERATURE, REALISTIC_SPOT_INTENSITY, CHILLY_3_SPOT_TEMPERATURE, CHILLY_3_SPOT_INTENSITY, NATURE_3_SPOT_TEMPERATURE, NATURE_3_DECORATE_SPOT_INTENSITY, NATURE_3_SPOT_INTENSITY, NIGHT_SPOT_TEMPERATURE, NIGHT_SPOT_INTENSITY, SAFE_HEIGHT_SCALE, DESK_LIGHTING_CONTENT_TYPES, CELLING_LIGHTING_WITHOUT_DOWNLIGHT_CONTENT_TYPES, CELLING_LIGHTING_CONTENT_TYPES, FILL_LIGHT_NUM_7, FILL_LIGHT_NUM_6, FILL_LIGHT_NUM_5, FILL_LIGHT_NUM_4, FILL_LIGHT_NUM_3, FILL_LIGHT_NUM_2, FILL_LIGHT_NUM_1, SPOT_LIGHT_NUM_15, SPOT_LIGHT_NUM_14, SPOT_LIGHT_NUM_13, SPOT_LIGHT_NUM_12, SPOT_LIGHT_NUM_11, SPOT_LIGHT_NUM_10, SPOT_LIGHT_NUM_9, SPOT_LIGHT_NUM_8, SPOT_LIGHT_NUM_7, SPOT_LIGHT_NUM_6, SPOT_LIGHT_NUM_5, SPOT_LIGHT_NUM_4, SPOT_LIGHT_NUM_3, SPOT_LIGHT_NUM_2, SPOT_LIGHT_NUM_1, Position, ParametricDoorWindowSystemVariablesName, CustomizationContentType, Resources, RenderLight, Render, RequestType
 */

(e, t, o) => {

    var i;
    o.g,
    i = (e, t) => (() => {

        "use strict";
        var o = {

            4526: (e, t) => {

                Object.defineProperty(t, "__esModule", {

                    value: !0
                }), t.Config = void 0, t.Config = {

                FgiEnable: !0,
                ClipBackgroundWallEnable: !0
            }
    },
15342: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.GraphicsObjectType = void 0, t.GraphicsObjectType = Object.freeze({

    Mesh: 1,
    Model: 2
})
},
19140: (e, t) => {

    var o, i;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.TemplateRenderBinding = t.RenderTemplate = t.RenderType = t.TEMPLATE_EMPTY_SET = t.EMPTY_TEMPLATE = t.TEMPLATE_NAME_V3 = t.TEMPLATE_V3_SET = t.TEMPERATURE_NAME = void 0,
function (e) {

    e.IMAGE = "image", e.PANORAMA = "panorama", e.AERIAL = "aerial", e.TOPVIEW = "topview", e.VIDEO = "video"
}(o  ||  (o = {
})), t.RenderType = o,
function (e) {

    e[e.Common = 0] = "Common", e[e.AerialAndTopview = 1] = "AerialAndTopview"
}(i  ||  (i = {
})), t.TemplateRenderBinding = i;
const n = "empty-3",
r = {

    NATURE_3: "day-nature-3",
    OUTDOOR: "day-outdoor",
    NIGHT: "night",
    CHILLY_3: "day-chilly-3",
    REALISTIC: "day-realistic",
    GENERAL: "general",
    ASSEMBLY: "assembly",
    VIFA: "vifa",
    VIFA_DUSK: "vifa-dusk",
    VIFA_NIGHT: "vifa-night",
    ACESCG: "acescg",
    SPECIAL_EMPTY_V3: "special-empty-3",
    REALISTIC_V2: "day-realistic-2"
};
Object.freeze(r);
const a = Object.assign({

    NATURE: "day-nature",
    WARM: "day-warm",
    WARMWHITE: "day-warm-white",
    CHILLY: "day-chilly",
    NIGHT_WARM: "night-warm",
    NIGHT_WARMWHITE: "night-warm-white",
    NIGHT_CHILLY: "night-chilly",
    NIGHT_COLD: "night-cold",
    CUSTOMIZED: "customized",
    NATURE_2: "day-nature-2"
}, r);
t.TEMPERATURE_NAME = a, Object.freeze(a);
const s = {

    Default: "empty",
    V3: n
};
t.EMPTY_TEMPLATE = s, Object.freeze(s);
const l = new Set(Object.values(s));
t.TEMPLATE_EMPTY_SET = l;
const c = Object.assign({

    EMPTY_3: n
}, r);
t.TEMPLATE_NAME_V3 = c, Object.freeze(c);
const d = new Set(Object.values(c));
t.TEMPLATE_V3_SET = d;
const h = {

    [a.NATURE]: {

        value: "5500",
        isNight: !1
    },
[a.WARM]: {

    value: "3900",
    isNight: !1
},
[a.WARMWHITE]: {

    value: "4500",
    isNight: !1
},
[a.CHILLY]: {

    value: "7400",
    isNight: !1
},
[a.NATURE_2]: {

    value: "4500",
    isNight: !1
},
[a.NIGHT_WARM]: {

    value: "3900",
    isNight: !0
},
[a.NIGHT_WARMWHITE]: {

    value: "4500",
    isNight: !0
},
[a.NIGHT_CHILLY]: {

    value: "7400",
    isNight: !0
},
[a.NIGHT_COLD]: {

    value: "5000",
    isNight: !0
},
[a.NATURE_3]: {

    value: "5500",
    isNight: !1
},
[a.OUTDOOR]: {

    value: "5500",
    isNight: !1
},
[a.NIGHT]: {

    value: "5500",
    isNight: !0
},
[a.CHILLY_3]: {

    value: "5500",
    isNight: !1
},
[a.REALISTIC]: {

    value: "5500",
    isNight: !1
},
[a.GENERAL]: {

    value: "5500",
    isNight: !1
},
[a.ASSEMBLY]: {

    value: "5500",
    isNight: !1
},
[a.VIFA]: {

    value: "5500",
    isNight: !1
},
[a.VIFA_DUSK]: {

    value: "5500",
    isNight: !1
},
[a.VIFA_NIGHT]: {

    value: "5500",
    isNight: !0
},
[a.SPECIAL_EMPTY_V3]: {

    value: "5500",
    isNight: !1
},
[a.REALISTIC_V2]: {

    value: "5500",
    isNight: !1
}
};
t.RenderTemplate = h, Object.freeze(h)
},
20198: t => {

    t.exports = e
},
23142: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.ClassSNameToLName = t.ClassLNameToSName = t.ModelClass = void 0;
const o = {

    Association: "HSCore.Model.Association",
    PointOnLineAssociation: "HSCore.Model.PointOnLineAssociation",
    EdgeOnLineAssociation: "HSCore.Model.EdgeOnLineAssociation",
    PointOnPointAssociation: "HSCore.Model.PointOnPointAssociation",
    ArcCurve: "HSCore.Model.ArcCurve",
    AuxiliaryLine: "HSCore.Model.AuxiliaryLine",
    NgVertex: "HSCore.Model.Vertex",
    NgWall: "HSCore.Model.Wall",
    NgFloorplan: "HSCore.Model.Floorplan",
    NgEntity: "HSCore.Model.Entity",
    NgEdge: "HSCore.Model.Edge",
    NgCoEdge: "HSCore.Model.CoEdge",
    NgFace: "HSCore.Model.Face",
    NgLoop: "HSCore.Model.Loop",
    NgHole: "HSCore.Model.Hole",
    NgDoor: "HSCore.Model.Door",
    NgWindow: "HSCore.Model.Window",
    NgOpening: "HSCore.Model.Opening",
    NgContent: "HSCore.Model.Content",
    NgSoftCloth: "HSCore.Model.SoftCloth",
    NgCamera: "HSCore.Model.Camera",
    Slab: "HSCore.Model.Slab",
    SlabFace: "HSCore.Model.SlabFace",
    BaseProfile: "HSCore.Model.BaseProfile",
    SideFace: "HSCore.Model.SideFace",
    Layer: "HSCore.Model.Layer",
    Scene: "HSCore.Model.Scene",
    NgPocket: "HSCore.Model.Pocket",
    NgCustomizedModel: "HSCore.Model.CustomizedModel",
    CustomizedModelMolding: "HSCore.Model.CustomizedModelMolding",
    CustomizedModelLightSlot: "HSCore.Model.CustomizedModelLightSlot",
    CustomizedModelLightBand: "HSCore.Model.CustomizedModelLightBand",
    CustomizedPMModel: "HSCore.Model.CustomizedPMModel",
    CustomizedPMInstanceModel: "HSCore.Model.CustomizedPMInstanceModel",
    NCustomizedModelMolding: "HSCore.Model.NCustomizedModelMolding",
    NCustomizedModelLightSlot: "HSCore.Model.NCustomizedModelLightSlot",
    NCustomizedModelLightBand: "HSCore.Model.NCustomizedModelLightBand",
    NCustomizedStructure: "HSCore.Model.NCustomizedStructure",
    NCustomizedSquareColumn: "HSCore.Model.NCustomizedSquareColumn",
    NCustomizedCircleColumn: "HSCore.Model.NCustomizedCircleColumn",
    NCustomizedFlue: "HSCore.Model.NCustomizedFlue",
    NCustomizedRiser: "HSCore.Model.NCustomizedRiser",
    NCustomizedOutlet: "HSCore.Model.NCustomizedOutlet",
    NCustomizedBeam: "HSCore.Model.NCustomizedBeam",
    NgMolding: "HSCore.Model.Molding",
    NgWallMolding: "HSCore.Model.WallMolding",
    NgCornice: "HSCore.Model.Cornice",
    NgBaseboard: "HSCore.Model.Baseboard",
    Mitre: "HSCore.Model.Mitre",
    NgFloor: "HSCore.Model.Floor",
    NgCeiling: "HSCore.Model.Ceiling",
    NgMaterial: "HSCore.Model.Material",
    NgGroup: "HSCore.Model.Group",
    NgPModel: "HSCore.Model.PModel",
    NgPBox: "HSCore.Model.PBox",
    NgPExtruding: "HSCore.Model.PExtruding",
    NgPContent: "HSCore.Model.PContent",
    NgPMolding: "HSCore.Model.PMolding",
    DSweep: "HSCore.Model.DSweep",
    NgPAssembly: "HSCore.Model.PAssembly",
    NgPSegmentLoft: "HSCore.Model.PSegmentLoft",
    NgPSlidingDoor: "HSCore.Model.PSlidingDoor",
    NgPSlidingDoorLeaf: "HSCore.Model.PSlidingDoorLeaf",
    NgCornerWindow: "HSCore.Model.CornerWindow",
    NgBayWindow: "HSCore.Model.BayWindow",
    NgCornerFlatWindow: "HSCore.Model.CornerFlatWindow",
    NgPOrdinaryWindow: "HSCore.Model.POrdinaryWindow",
    NgParametricModel: "HSCore.Model.ParametricModel",
    NgParametricExtrudedBody: "HSCore.Model.Parametrization.ExtrudedBody",
    NgParametricWall: "HSCore.Model.Parametrization.Wall",
    NgParametricWindow: "HSCore.Model.Parametrization.Window",
    NgParametricWindowCeiling: "HSCore.Model.Parametrization.WindowCeiling",
    NgParametricWindowSill: "HSCore.Model.Parametrization.WindowSill",
    NgParametricWindowHole: "HSCore.Model.Parametrization.WindowHole",
    NgParametricWindowPocket: "HSCore.Model.Parametrization.WindowPocket",
    NgBeam: "HSCore.Model.Beam",
    NgObstacle: "HSCore.Model.Obstacle",
    NgColumn: "HSCore.Model.Column",
    NgFlue: "HSCore.Model.Flue",
    NgCurtain: "HSCore.Model.Curtain",
    NgLight: "HSCore.Model.Light",
    NgGrid: "HSCore.Model.Grid",
    NgDirectionLight: "HSCore.Model.DirectionLight",
    NgVirtualAreaLight: "HSCore.Model.VirtualAreaLight",
    NgFlatLight: "HSCore.Model.FlatLight",
    NgEllipseLight: "HSCore.Model.EllipseLight",
    NgPointLight: "HSCore.Model.PointLight",
    NgSpotLight: "HSCore.Model.SpotLight",
    NgAttenuatedSpotLight: "HSCore.Model.AttenuatedSpotLight",
    NgMeshLight: "HSCore.Model.MeshLight",
    NgPhysicalLight: "HSCore.Model.PhysicalLight",
    NgAsmPhysicalLight: "HSCore.Model.AsmPhysicalLight",
    NgSpotPhysicalLight: "HSCore.Model.SpotPhysicalLight",
    NgLightSubGroup: "HSCore.Model.NgLightSubGroup",
    NgAsmLightSubGroup: "HSCore.Model.NgAsmLightSubGroup",
    NgLightGroup: "HSCore.Model.LightGroup",
    NgSewerPipe: "HSCore.Model.SewerPipe",
    NgUnderlay: "HSCore.Model.Underlay",
    NgWallBoardBaseboard: "HSCore.Model.WallBoardBaseboard",
    NgWallBoardWaistLine: "HSCore.Model.WallBoardWaistLine",
    NgPattern: "HSCore.Model.Pattern",
    NgBlock: "HSCore.Model.Block",
    Point2D: "HSCore.Model.Point2D",
    Curve2d: "HSCore.Model.Curve2d",
    Line2d: "HSCore.Model.Line2d",
    Face2d: "HSCore.Model.Face2d",
    GuideLine2d: "HSCore.Model.GuideLine2d",
    Sketch2d: "HSCore.Model.Sketch2d",
    Circle2d: "HSCore.Model.Circle2d",
    CircleArc2d: "HSCore.Model.CircleArc2d",
    Shape: "HSCore.Model.Shape",
    Region: "HSCore.Model.Region",
    Waistline: "HSCore.Model.Waistline",
    Polygon: "HSCore.Model.Polygon",
    Wire: "HScore.Model.Wire",
    MixPaint: "HSCore.Model.Mixpaint",
    MixPaintDecorator: "HSCore.Model.MixPaintDecorator",
    Boundary: "HSCore.Model.Boundary",
    Grid: "HSCore.Model.Grid",
    MixGrid: "HSCore.Model.MixGrid",
    MixBlock: "HSCore.Model.MixBlock",
    BoundaryBlock: "HSCore.Model.BoundaryBlock",
    PatternGrid: "HSCore.Model.PatternGrid",
    PatternBlock: "HSCore.Model.PatternBlock",
    FreePatternGrid: "HSCore.Model.FreePatternGrid",
    FreePatternBlock: "HSCore.Model.FreePatternBlock",
    GussetBlock: "HSCore.Model.GussetBlock",
    GussetSurface: "HSCore.Model.GussetSurface",
    GussetGroup: "HSCore.Model.GussetGroup",
    WaterJetTile: "HSCore.Model.WaterJetTile",
    MixSketch2d: "HSCore.Model.MixSketch2d",
    DecorateSketch2d: "HSCore.Model.DecorateSketch2d",
    CustomizedFeatureModel: "HSCore.Model.CustomizedFeatureModel",
    CustomizedCeilingModel: "HSCore.Model.CustomizedCeilingModel",
    CustomizedBackgroundWall: "HSCore.Model.CustomizedBackgroundWall",
    CustomizedPlatform: "HSCore.Model.CustomizedPlatform",
    NCustomizedFeatureModel: "HSCore.Model.NCustomizedFeatureModel",
    NCustomizedSketchModel: "HSCore.Model.NCustomizedSketchModel",
    NCustomizedCeilingModel: "HSCore.Model.NCustomizedCeilingModel",
    NCustomizedBackgroundWall: "HSCore.Model.NCustomizedBackgroundWall",
    NCustomizedPlatform: "HSCore.Model.NCustomizedPlatform",
    NCustomizedParametricModel: "HSCore.Model.NCustomizedParametricModel",
    NCustomizedParametricCeiling: "HSCore.Model.NCustomizedParametricCeiling",
    NCustomizedParametricRoof: "HSCore.Model.NCustomizedParametricRoof",
    NCustomizedParametricStairs: "HSCore.Model.NCustomizedParametricStairs",
    ParametricOpening: "HSCore.Model.ParametricOpening",
    NCPBackgroundWallBase: "HSCore.Model.NCPBackgroundWallBase",
    ParametricContentBase: "HSCore.Model.ParametricContentBase",
    ParametricCurtain: "HSCore.Model.ParametricCurtain",
    ParametricBathroomCabinet: "HSCore.Model.ParametricBathroomCabinet",
    ParametricDoor: "HSCore.Model.ParametricDoor",
    ParametricModelArray: "HSCore.Model.ParametricModelArray",
    ParametricContentSubpart: "HSCore.Model.ParametricContentSubpart",
    NCustomizedParametricBackgroundWall: "HSCore.Model.NCustomizedParametricBackgroundWall",
    NCPBackgroundWallUnit: "HSCore.Model.NCPBackgroundWallUnit",
    NCPBackgroundWallSubpart: "HSCore.Model.NCPBackgroundWallSubpart",
    NCPBackgroundWallContent: "HSCore.Model.NCPBackgroundWallContent",
    ParametricModelContent: "HSCore.Model.ParametricModelContent",
    NCPBackgroundWallArray: "HSCore.Model.NCPBackgroundWallArray",
    DAssembly: "HSCore.Model.DAssembly",
    DOpening: "HSCore.Model.DOpening",
    DExtruding: "HSCore.Model.DExtruding",
    SpaceHole: "HSCore.Model.SpaceHole",
    DMolding: "HSCore.Model.DMolding",
    DContent: "HSCore.Model.DContent",
    DHole: "HSCore.Model.DHole",
    DWindow: "HSCore.Model.DWindow",
    Skybox: "HSCore.Model.Skybox",
    MaterialData: "HSCore.Material.MaterialData",
    State: "HSCore.State",
    PointState: "HSCore.State.PointState",
    Point2DState: "HSCore.State.Point2DState",
    ArrayState: "HSCore.State.ArrayState",
    Arc2DState: "HSCore.State.Arc2DState",
    Constraint: "HSCore.Constraint",
    EquationConstraint: "HSCore.Constraint.EquationConstraint",
    PositionConstraint: "HSCore.Constraint.PositionConstraint",
    ConcealedWork: "HSCore.Model.ConcealedWork",
    ConcealedWorkCompEntity: "HSCore.Model.ConcealedWorkCompEntity",
    ConcealedWorkNode: "HSCore.Model.ConcealedWorkNode",
    ConcealedWorkTree: "HSCore.Model.ConcealedWorkTree",
    ConcealedWorkLightTree: "HSCore.Model.ConcealedWorkLightTree",
    ConcealedWorkTubeTree: "HSCore.Model.ConcealedWorkTubeTree",
    ConcealedWorkLightWire: "HSCore.Model.ConcealedWorkLightWire",
    ConcealedWorkTube: "HSCore.Model.ConcealedWorkTube",
    ConcealedWorkPowerSys: "HSCore.Model.ConcealedWorkPowerSys",
    ConcealedWorkCircuit: "HSCore.Model.ConcealedWorkCircuit",
    ConcealedWorkLightControlSys: "HSCore.Model.ConcealedWorkLightControlSys",
    ConcealedWorkLightLogic: "HSCore.Model.ConcealedWorkLightLogic",
    MeshContent: "HSCore.Model.MeshContent",
    WallFaceAssembly: "HSCore.Model.WallFaceAssembly",
    RoofsDrawing: "HSCore.Model.RoofsDrawing",
    RoofDrawingRegion: "HSCore.Model.RoofDrawingRegion"
},
i = {

    Association: "Assoc",
    PointOnLineAssociation: "PtOLAssoc",
    EdgeOnLineAssociation: "EgOLAssoc",
    PointOnPointAssociation: "PtOPtAssoc",
    ArcCurve: "ArcCurve",
    AuxiliaryLine: "HSCore.Model.AuxiliaryLine",
    NgVertex: "Vertex",
    NgWall: "Wall",
    NgFloorplan: "Floorplan",
    NgEntity: "Entity",
    NgEdge: "Edge",
    NgCoEdge: "CoEdge",
    NgFace: "Face",
    NgLoop: "Loop",
    NgHole: "Hole",
    NgDoor: "Door",
    NgWindow: "Window",
    NgOpening: "Opening",
    NgContent: "Content",
    NgSoftCloth: "SoftCloth",
    NgCamera: "Camera",
    Slab: "Slab",
    SlabFace: "SlabFace",
    BaseProfile: "BaseProf",
    SideFace: "SideFace",
    Layer: "Layer",
    Scene: "Scene",
    NgPocket: "Pocket",
    NgCustomizedModel: "CModel",
    CustomizedModelMolding: "CMMolding",
    NCustomizedModelMolding: "NCMMolding",
    CustomizedModelLightSlot: "CMLSlot",
    NCustomizedModelLightSlot: "NCMLSlot",
    CustomizedModelLightBand: "CMLBand",
    NCustomizedModelLightBand: "NCMLBand",
    CustomizedPMModel: "CPModel",
    CustomizedPMInstanceModel: "CPMIModel",
    NgMolding: "Molding",
    NgWallMolding: "WMolding",
    NgCornice: "Cornice",
    NgBaseboard: "Baseboard",
    Mitre: "Mitre",
    NgFloor: "Floor",
    NgCeiling: "Ceiling",
    NgMaterial: "Material",
    NgGroup: "Group",
    NgPModel: "PModel",
    NgPBox: "PBox",
    NgPExtruding: "PExtruding",
    NgPContent: "PContent",
    NgPMolding: "PMolding",
    DSweep: "DSweep",
    NgPAssembly: "PAssembly",
    NgPSegmentLoft: "SegLoft",
    NgPSlidingDoor: "PSlDoor",
    NgPSlidingDoorLeaf: "PSlDoorLf",
    NgCornerWindow: "CorWindow",
    NgBayWindow: "BayWindow",
    NgCornerFlatWindow: "CorFWindow",
    NgPOrdinaryWindow: "POrdWindow",
    NgParametricModel: "ParmModel",
    NgParametricExtrudedBody: "ExtBody",
    NgParametricWall: "ParmWall",
    NgParametricWindow: "ParmWindow",
    NgParametricWindowCeiling: "ParmWinCeil",
    NgParametricWindowSill: "ParmWinSill",
    NgParametricWindowHole: "ParmWinHole",
    NgParametricWindowPocket: "ParmWinPoc",
    NgBeam: "Beam",
    NgObstacle: "Obstacle",
    NgColumn: "Column",
    NgFlue: "Flue",
    NgCurtain: "Curtain",
    NgLight: "Light",
    NgGrid: "Grid",
    NgDirectionLight: "DirLight",
    NgFlatLight: "FLight",
    NgEllipseLight: "EllipseLight",
    NgPointLight: "PtLight",
    NgSpotLight: "SLight",
    NgAttenuatedSpotLight: "ASLight",
    NgMeshLight: "MeshLight",
    NgPhysicalLight: "PhyLight",
    NgAsmPhysicalLight: "AsmPhyLight",
    NgSpotPhysicalLight: "SPhyLight",
    NgLightGroup: "LightGroup",
    NgLightSubGroup: "LSubGroup",
    NgAsmLightSubGroup: "AsmLSubGroup",
    NgSewerPipe: "SewerPipe",
    NgUnderlay: "Underlay",
    NgWallBoardBaseboard: "WBBboard",
    NgWallBoardWaistLine: "WBWaist",
    NgPattern: "Pattern",
    NgBlock: "Block",
    Point2D: "Point2d",
    Curve2d: "Curve2d",
    Line2d: "Line2d",
    Face2d: "Face2d",
    GuideLine2d: "GLine2d",
    Sketch2d: "Sketch2d",
    Circle2d: "Circle2d",
    CircleArc2d: "CirArc2d",
    Shape: "Shape",
    Region: "Region",
    Waistline: "Waist",
    Polygon: "Polygon",
    Wire: "Wire",
    MixPaint: "Mixpaint",
    Boundary: "Boundary",
    Grid: "Grid",
    MixGrid: "MixGrid",
    MixBlock: "MixBlock",
    MixSketch2d: "MixSketch2d",
    BoundaryBlock: "BoundBlock",
    PatternGrid: "PatGrid",
    PatternBlock: "PatBlock",
    FreePatternGrid: "FPatGrid",
    FreePatternBlock: "FPatBlock",
    GussetBlock: "GusBlock",
    GussetSurface: "GusSurf",
    GussetGroup: "GusGroup",
    WaterJetTile: "WatJTile",
    DecorateSketch2d: "DSketch2d",
    CustomizedFeatureModel: "CMFModel",
    CustomizedCeilingModel: "CMCModel",
    CustomizedBackgroundWall: "CMBWall",
    CustomizedPlatform: "CMPlatform",
    NCustomizedFeatureModel: "NCMFModel",
    NCustomizedSketchModel: "NCMSModel",
    NCustomizedCeilingModel: "NCMCModel",
    NCustomizedBackgroundWall: "NCMBWall",
    NCustomizedPlatform: "NCMPlatform",
    NCustomizedParametricModel: "NCPModel",
    NCustomizedParametricCeiling: "NCPCeiling",
    NCustomizedParametricRoof: "NCPRoof",
    NCustomizedParametricStairs: "NCPStairs",
    ParametricOpening: "PMOpening",
    ParametricDoor: "PMDoor",
    NCustomizedStructure: "NCS",
    NCustomizedFlue: "NF",
    NCustomizedRiser: "NR",
    NCustomizedOutlet: "NO",
    NCustomizedBeam: "NB",
    NCustomizedSquareColumn: "NCSC",
    NCustomizedCircleColumn: "NCC",
    NCPBackgroundWallBase: "NCPBWallBase",
    NCPBackgroundWallUnit: "NCPBWallUnit",
    NCPBackgroundWallSubpart: "NCPBWSubpart",
    NCPBackgroundWallContent: "NCPBWallContent",
    NCPBackgroundWallArray: "NCPBWallArray",
    NCustomizedParametricBackgroundWall: "NCPBWall",
    DAssembly: "DAssembly",
    DExtruding: "DExtrud",
    SpaceHole: "SHole",
    DMolding: "DMolding",
    DContent: "DContent",
    DOpening: "DOpening",
    DHole: "DHole",
    DWindow: "DWindow",
    Skybox: "Skybox",
    MaterialData: "MatData",
    State: "State",
    PointState: "PtState",
    Point2DState: "Pt2dState",
    ArrayState: "ArrState",
    Arc2DState: "Arc2dState",
    Constraint: "Cstr",
    EquationConstraint: "EqCstr",
    PositionConstraint: "PosCstr",
    ConcealedWork: "CWork",
    ConcealedWorkCompEntity: "CWComp",
    ConcealedWorkNode: "CWNd",
    ConcealedWorkTree: "CWTr",
    ConcealedWorkLightTree: "CWLtTr",
    ConcealedWorkTubeTree: "CWTbTr",
    ConcealedWorkLightWire: "CWLtWr",
    ConcealedWorkTube: "CWTb",
    ConcealedWorkPowerSys: "CWPSys",
    ConcealedWorkCircuit: "CWCrt",
    ConcealedWorkLightControlSys: "CWLCSys",
    ConcealedWorkLightLogic: "CWLlc",
    MeshContent: "MeshContent",
    ParametricContentBase: "PMCBase",
    ParametricModelContent: "PMContent",
    ParametricContentSubpart: "PCSubpart",
    ParametricModelArray: "PMArray",
    ParametricCurtain: "PCurtain",
    ParametricBathroomCabinet: "PBCabinet",
    WallFaceAssembly: "WFAssembly",
    RoofsDrawing: "RfsDw",
    RoofDrawingRegion: "RfDwRg"
},
n = new Map;
t.ClassLNameToSName = n;
const r = new Map;
t.ClassSNameToLName = r;
for (const e in i)
if (Object.prototype.hasOwnProperty.call(i, e)) {

    const t = o[e],
    a = i[e];
    n.set(t, a), r.set(a, t)
}
const a = Object.freeze(o);
t.ModelClass = a
},
26668: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.Constants = t.ColorModeEnum = void 0;
const i = o(20198),
n = "c53afd8f-6b30-4d1b-8454-0138ff5d7147",
r = "9437af46-1820-432b-b882-a1455d4d1be9";
var a;
! function (e) {

    e.texture = "texture", e.color = "color", e.blend = "blend"
}(a  ||  (a = {
})), t.ColorModeEnum = a;
const s = {

    TOLERANCE: .001,
    SKETCH2D_LENGTH_TOL: 8e-4,
    Canvas_Width: 500,
    Canvas_Height: 500,
    Max_Vertex_Value: 250,
    Grid_Spacing: .5,
    Major_Lines_Every_Nth_Grid_Line: 5,
    LAYER_HEIGHT: 3,
    SLAB_THICKNESS: .1,
    MIN_SLAB_THICKNESS: .03,
    MAX_SLAB_THICKNESS: 1,
    OUTDOOR_TOP_FACE_Z: -.001,
    DOOR_SHIFT_OFFSET: .06,
    DEFAULT_DOOR_BODY_THICKNESS: .045,
    MAX_OPENING_SIZE: 1e6,
    MIN_OPENING_SIZE: 1e-4,
    DEFAULT_WALL_THICKNESS: .24,
    DEFAULT_WALL_3D_HEIGHT: 2.8,
    DEFAULT_PARTIAL_WALL_3D_HEIGHT: 1.3,
    DEFAULT_WALL_WIDTH: .1524,
    DEFAULT_INTERIOR_WALL_WIDTH: .1524,
    MIN_WALL_THICKNESS: .03,
    MAX_WALL_THICKNESS: 1,
    MIN_WALL_LENGTH: 0,
    MAX_WALL_LENGTH: 100,
    MIN_WALL_3D_HEIGHT: 1.5,
    MAX_WALL_3D_HEIGHT: 20,
    MINIMUM_ROOMSIZE: .1,
    DEFAULT_WINDOW_ELEVATION: .7,
    MIN_CEILING_OFFSET: 0,
    MAX_CEILING_RELATIVE_OFFSET: 2,
    DEFAULT_CEILING_OFFSET: .3,
    DEFAULT_MOLDING_PARAM: {

        MIN_HEIGHT: 0,
        MAX_HEIGHT: 4
    },
CABINET_COUNTER_TOP_THICKNESS: .015,
MAX_CABINET_COUNTER_TOP_THICKNESS: .05,
MIN_CABINET_COUNTER_TOP_THICKNESS: .015,
MAX_COUNTER_TOP_EXTEND: 10,
MIN_COUNTER_TOP_EXTEND: 0,
CABINET_COUNTER_TOP_DOOR_THICKNESS: .024,
CABINET_DOOR_THICKNESS: .02,
CABINET_TOP_LINE_OFFSET: .005,
CABINET_TOE_KICK_OFFSET: .04,
CABINET_HEIGHT_EQUAL_TOL: .001,
CABINET_VIRTUAL_PATH_DEFAULT_DEPTH: .556,
MAX_CABINET_TOEKICK_HEIGHT: .15,
MIN_CABINET_TOEKICK_HEIGHT: .05,
DEFAULT_VENTILATION_Z: 1.5,
POCKET_FRAME_THICKNESS: .002,
FIRSTPERSON_CAMERA_HEIGHT: 1.4,
FIRSTPERSON_CAMERA_PITCH: 0,
FIRSTPERSON_CAMERA_TARGET_X: .56,
FIRSTPERSON_CAMERA_TARGET_Y: .56,
FIRSTPERSON_CAMERA_HORIZONTAL_FOV: 55,
FIRSTPERSON_CAMERA_HORIZONTAL_FOV_MIN: 40,
FIRSTPERSON_CAMERA_HORIZONTAL_FOV_MAX: 120,
FIRSTPERSON_CAMERA_CLIP: !1,
FIRSTPERSON_CAMERA_NEAR: .1,
FIRSTPERSON_CAMERA_NEAR_MAX: 5,
FIRSTPERSON_CAMERA_TARGETPOINT_HEIGHT: 1.4,
ORBITVIEW_CAMERA_HEIGHT: 12,
ORBITVIEW_CAMERA_PITCH: -45,
ORBITVIEW_CAMERA_DISTANCE: 10,
ORBITVIEW_CAMERA_TARGET_X: 0,
ORBITVIEW_CAMERA_TARGET_Y: 0,
ORBITVIEW_CAMERA_X: -5,
ORBITVIEW_CAMERA_Y: -5,
ORBITVIEW_CAMERA_Z: 7,
ORBITVIEW_CAMERA_HORIZONTAL_FOV: 55,
ORBITVIEW_CAMERA_HORIZONTAL_FOV_MIN: 40,
ORBITVIEW_CAMERA_HORIZONTAL_FOV_MAX: 120,
ORBITVIEW_CAMERA_TARGETPOINT_HEIGHT: 1.4,
CAMERA_DEFAULT_NEAR: .001,
CAMERA_DEFAULT_FAR: 200,
VCAMERA_DIST_SCALE: 1.5,
EXTRUDER_DEAULT_HEIGHT: 200,
CLIP_DEAFULT_OFFSET: 20,
DEFAULT_ENVIRONMENT_COLOR: 16777215,
DEFAULT_ENVIRONMENT_BACKGROUND_COLOR: 15329769,
OpeningType: 1,
ParametricOpeningType: 2,
DEFAULT_WALL_MATERIAL: {

    textureURI: "res/wall_stucco.jpg",
    seekId: "local",
    colorMode: a.texture
},
DEFAULT_WALL_INNER_MATERIAL: {

    seekId: n,
    color: 16316923,
    colorMode: a.color
},
DEFAULT_WALL_AUXFACE_MATERIAL: {

    seekId: n,
    color: 15066598,
    colorMode: a.color
},
DEFAULT_FLOOR_MATERIAL: {

    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/9437af46-1820-432b-b882-a1455d4d1be9/wallfloor.jpg",
    tileSize: 3,
    tileSize_x: 3,
    tileSize_y: 3,
    seekId: r,
    colorMode: a.texture
},
DEFAULT_OUTDOORFLOOR_MATERIAL: {

    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/dd1bf529-3301-4cea-a527-ccbefb9078f9/wallfloor.jpg",
    tileSize: 3,
    tileSize_x: 3,
    tileSize_y: 3,
    seekId: "dd1bf529-3301-4cea-a527-ccbefb9078f9",
    colorMode: a.texture
},
DEFAULT_CEILING_MATERIAL: {

    seekId: n,
    color: 16316923,
    colorMode: a.color
},
DEFAULT_POCKET_MATERIAL: {

    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/66a5d6cd-d839-4486-802f-dd7150fe7032/wallfloor.jpg",
    tileSize_x: 1,
    tileSize_y: 1,
    seekId: "66a5d6cd-d839-4486-802f-dd7150fe7032",
    colorMode: a.texture
},
DEFAULT_WALL_WHITE_PAINT: {

    seekId: n,
    color: 16316923,
    colorMode: a.color
},
DEFAULT_CUSTOMIZEDMODEL_MATERIAL: {

    seekId: n,
    color: 16316923,
    colorMode: a.color
},
DEFAULT_WALL_COLOR: "#96969B",
DEFAULT_SEAM_MATERIAL: {

    seekId: "8b14b534-b1c2-47e3-aa67-d3980aefea87",
    categoryId: "c2e7b355-8e23-4344-8798-699fda0755ec",
    color: 16777215,
    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor_mini.png",
    textureURIDefault: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor_mini.png",
    tileSize_x: .01,
    tileSize_y: .01,
    iconSmallURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/8b14b534-b1c2-47e3-aa67-d3980aefea87/resized/iso_w160_h160.jpg",
    iconLargeURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor.png?type=icon",
    normalTexture: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/8b14b534-b1c2-47e3-aa67-d3980aefea87/material-normal.png",
    normalTileSize_x: .01,
    normalTileSize_y: .01,
    colorMode: a.texture
},
GRAY_SEAM_MATERIAL: {

    seekId: "16807240-b36e-4777-aca4-03ea45f7bf9c",
    categoryId: "c2e7b355-8e23-4344-8798-699fda0755ec",
    color: 6842470,
    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png",
    textureURIDefault: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png",
    tileSize_x: .01,
    tileSize_y: 1,
    iconSmallURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/16807240-b36e-4777-aca4-03ea45f7bf9c/resized/iso_w160_h160.jpg",
    iconLargeURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png?type=icon",
    normalTexture: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/16807240-b36e-4777-aca4-03ea45f7bf9c/material-normal.png",
    normalTileSize_x: .01,
    normalTileSize_y: .01,
    colorMode: a.texture
},
DEFAULT_WINDOWSILL_MODEL_META: {

    concretHeight: .1,
    concretWidth: 0,
    edgeProfile: {

        profile: "M0.0, 1.0 L0.7, 1.0 L1.0, 0.7 L1.0, 0.0",
        XSize: .03,
        YSize: .05
    },
height: .05,
materialData: {

    color: 16777215,
    defaultTextureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/4e8506de-27a6-47a2-9f56-d58bab8c263a/wallfloor.jpg",
    flipX: !1,
    flipY: !0,
    isCustomized: !1,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    seamColor: 16777215,
    seamFillerSupported: !0,
    seamWidth: 2,
    seekId: "4e8506de-27a6-47a2-9f56-d58bab8c263a",
    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/4e8506de-27a6-47a2-9f56-d58bab8c263a/wallfloor.jpg",
    tileSize_x: .6,
    tileSize_y: .6,
    userDefined: null,
    uvConsistentInfo: {
    },
wrap: 1e3
},
name: "windowSill",
partName: "Sill",
type: "windowSill",
unit: "m"
},
DEFAULT_WINDOWSILL_EAR_WIDTH: .066,
DEFAULT_WINDOWSILL_EAR_THICKNESS: .002,
MAX_WINDOWSILL_EAR_EXTEND: .5,
CUSTOMIZEDMODEL_LINE_DEFAULT_COLOR: 9474192,
CUSTOMIZEDMODEL_FACE_DEFAULT_COLOR: 15264489,
CUSTOMIZEDMODEL_FACE_DEFAULT_COLOR_CeilingEnv: 16777215,
CUSTOMIZEDMODEL_LIGHTSLOT_DEFAULT_WIDTH: 15,
CUSTOMIZEDMODEL_LIGHTSLOT_DEFAULT_HEIGHT: 8,
DEFAULT_PRELOAD_SEEKIDS: [r, n, i.PatternTypeSeekId.AlignRect, "66a5d6cd-d839-4486-802f-dd7150fe7032", "16807240-b36e-4777-aca4-03ea45f7bf9c", "4e8506de-27a6-47a2-9f56-d58bab8c263a", "03074124-f58a-49b3-a79e-ea2f2597158e", "8b14b534-b1c2-47e3-aa67-d3980aefea87", "3c966d5c-bd84-4858-af32-1c2ad731e2e7", "437be1dc-054e-45ec-9d8e-dee8fd521c6d", "55f844be-611d-4a3c-9186-54998eed6b97", "0680b488-edcf-493c-908b-aa136129c6b7", "a7eb3f1f-d395-4bac-b14f-f363648389dd", "96287e41-80b3-48e6-8104-ab50f992d40d", "4030320e-ac58-4da6-ab02-142ca3df5f4c", "5e824767-deef-49c6-8785-e7cd4e9a3cf4", "bf32d97d-4881-48f2-ac5f-dca69f409312", "7310d06c-993c-45cc-b375-071640c6c368", "dc78a018-50b7-47aa-9767-d8742e323bf1", "5c5523c7-fc70-4775-825c-c8b8b1ac0c8b"],
PARAMETRIC_MODEL_DEFAULT_MOLDING_SEEKID: "0ed2aed0-e598-46fe-83de-ce1a6430d523"
};
t.Constants = s
},
46558: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.REALISTIC_DECORATE_SPOT_INTENSITY = t.REALISTIC_SPOT_TEMPERATURE = t.REALISTIC_SPOT_INTENSITY = t.CHILLY_3_SPOT_TEMPERATURE = t.CHILLY_3_SPOT_INTENSITY = t.NATURE_3_SPOT_TEMPERATURE = t.NATURE_3_DECORATE_SPOT_INTENSITY = t.NATURE_3_SPOT_INTENSITY = t.NIGHT_SPOT_TEMPERATURE = t.NIGHT_SPOT_INTENSITY = t.SAFE_HEIGHT_SCALE = t.DESK_LIGHTING_CONTENT_TYPES = t.CELLING_LIGHTING_WITHOUT_DOWNLIGHT_CONTENT_TYPES = t.CELLING_LIGHTING_CONTENT_TYPES = t.FILL_LIGHT_NUM_7 = t.FILL_LIGHT_NUM_6 = t.FILL_LIGHT_NUM_5 = t.FILL_LIGHT_NUM_4 = t.FILL_LIGHT_NUM_3 = t.FILL_LIGHT_NUM_2 = t.FILL_LIGHT_NUM_1 = t.SPOT_LIGHT_NUM_15 = t.SPOT_LIGHT_NUM_14 = t.SPOT_LIGHT_NUM_13 = t.SPOT_LIGHT_NUM_12 = t.SPOT_LIGHT_NUM_11 = t.SPOT_LIGHT_NUM_10 = t.SPOT_LIGHT_NUM_9 = t.SPOT_LIGHT_NUM_8 = t.SPOT_LIGHT_NUM_7 = t.SPOT_LIGHT_NUM_6 = t.SPOT_LIGHT_NUM_5 = t.SPOT_LIGHT_NUM_4 = t.SPOT_LIGHT_NUM_3 = t.SPOT_LIGHT_NUM_2 = t.SPOT_LIGHT_NUM_1 = void 0;
const i = o(67171);
t.SPOT_LIGHT_NUM_1 = "spot_9.ies", t.SPOT_LIGHT_NUM_2 = "spot_14.ies", t.SPOT_LIGHT_NUM_3 = "spot_16.ies", t.SPOT_LIGHT_NUM_4 = "spot_20.ies", t.SPOT_LIGHT_NUM_5 = "spot_29.ies", t.SPOT_LIGHT_NUM_6 = "spot_61.ies", t.SPOT_LIGHT_NUM_7 = "4_home.ies", t.SPOT_LIGHT_NUM_8 = "13_home.ies", t.SPOT_LIGHT_NUM_9 = "furniture.ies", t.SPOT_LIGHT_NUM_10 = "spot_100.ies", t.SPOT_LIGHT_NUM_11 = "spot_101.ies", t.SPOT_LIGHT_NUM_12 = "spot_102.ies", t.SPOT_LIGHT_NUM_13 = "spot_103.ies", t.SPOT_LIGHT_NUM_14 = "spot_104.ies", t.SPOT_LIGHT_NUM_15 = "spot_105.ies", t.FILL_LIGHT_NUM_1 = "fill_light_1.ies", t.FILL_LIGHT_NUM_2 = "fill_light_2.ies", t.FILL_LIGHT_NUM_3 = "fill_light_3.ies", t.FILL_LIGHT_NUM_4 = "fill_light_4.ies", t.FILL_LIGHT_NUM_5 = "fill_light_5.ies", t.FILL_LIGHT_NUM_6 = "fill_light_6.ies", t.FILL_LIGHT_NUM_7 = "fill_light_7.ies", t.CELLING_LIGHTING_CONTENT_TYPES = [i.ContentTypeEnum.BathroomHeaterWithLight, i.ContentTypeEnum.PendantLight, i.ContentTypeEnum.CeilingLight, i.ContentTypeEnum.Downlight, i.ContentTypeEnum.Chandelier], t.CELLING_LIGHTING_WITHOUT_DOWNLIGHT_CONTENT_TYPES = [i.ContentTypeEnum.BathroomHeaterWithLight, i.ContentTypeEnum.PendantLight, i.ContentTypeEnum.CeilingLight, i.ContentTypeEnum.Chandelier], t.DESK_LIGHTING_CONTENT_TYPES = [i.ContentTypeEnum.DeskLamp], t.SAFE_HEIGHT_SCALE = .667, t.NIGHT_SPOT_INTENSITY = 1200, t.NIGHT_SPOT_TEMPERATURE = 4700, t.NATURE_3_SPOT_INTENSITY = 3e3, t.NATURE_3_DECORATE_SPOT_INTENSITY = 1500, t.NATURE_3_SPOT_TEMPERATURE = 5500, t.CHILLY_3_SPOT_INTENSITY = 3e3, t.CHILLY_3_SPOT_TEMPERATURE = 5500, t.REALISTIC_SPOT_INTENSITY = 600, t.REALISTIC_SPOT_TEMPERATURE = 5500, t.REALISTIC_DECORATE_SPOT_INTENSITY = 800
},
48755: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.Position = void 0, t.Position = Object.freeze({

    Center: "center",
    Left: "left",
    Right: "right",
    Middle: "middle",
    Top: "top",
    Bottom: "bottom",
    TopLeft: "topLeft",
    TopRight: "topRight",
    BottomLeft: "bottomLeft",
    BottomRight: "bottomRight",
    TopCenter: "topCenter",
    BottomCenter: "bottomCenter",
    LeftMiddle: "leftMiddle",
    CenterMiddle: "centerMiddle",
    RightMiddle: "rightMiddle"
})
},
57678: (e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.ParametricDoorWindowSystemVariablesName = t.CustomizationContentType = t.Resources = t.Config = t.RenderLight = t.Render = t.Position = t.GraphicsObjectType = t.RequestType = t.ClassSNameToLName = t.ClassLNameToSName = t.ModelClass = t.ColorModeEnum = t.Constants = void 0;
const i = o(26668);
Object.defineProperty(t, "Constants", {

    enumerable: !0,
    get: function () {

        return i.Constants
    }
}), Object.defineProperty(t, "ColorModeEnum", {

enumerable: !0,
get: function () {

    return i.ColorModeEnum
}
});
const n = o(23142);
Object.defineProperty(t, "ModelClass", {

    enumerable: !0,
    get: function () {

        return n.ModelClass
    }
}), Object.defineProperty(t, "ClassLNameToSName", {

enumerable: !0,
get: function () {

    return n.ClassLNameToSName
}
}), Object.defineProperty(t, "ClassSNameToLName", {

enumerable: !0,
get: function () {

    return n.ClassSNameToLName
}
});
const r = o(73003);
Object.defineProperty(t, "RequestType", {

    enumerable: !0,
    get: function () {

        return r.RequestType
    }
});
const a = o(15342);
Object.defineProperty(t, "GraphicsObjectType", {

    enumerable: !0,
    get: function () {

        return a.GraphicsObjectType
    }
});
const s = o(48755);
Object.defineProperty(t, "Position", {

    enumerable: !0,
    get: function () {

        return s.Position
    }
});
const l = o(19140);
t.Render = l;
const c = o(46558);
t.RenderLight = c;
const d = o(4526);
Object.defineProperty(t, "Config", {

    enumerable: !0,
    get: function () {

        return d.Config
    }
});
const h = o(75056);
Object.defineProperty(t, "CustomizationContentType", {

    enumerable: !0,
    get: function () {

        return h.CustomizationContentType
    }
});
const u = o(88321);
Object.defineProperty(t, "ParametricDoorWindowSystemVariablesName", {

    enumerable: !0,
    get: function () {

        return u.ParametricDoorWindowSystemVariablesName
    }
}), t.Resources = {

svgs: {
}
}
},
67171: e => {

    e.exports = t
},
73003: (e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.RequestType = void 0, t.RequestType = Object.freeze({

    Composite: "HSCore.Transaction.Common.CompositeRequest",
    CompositeState: "HSCore.Transaction.Common.CompositeStateRequest",
    Data: "HSCore.Transaction.Common.DataRequest",
    ChangeFlag: "HSCore.Transaction.Entity.ChangeFlagRequest",
    Batch: "HSCore.Transaction.BatchRequest"
})
},
75056: (e, t) => {

    var o;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.CustomizationContentType = void 0, (o = t.CustomizationContentType  ||  (t.CustomizationContentType = {
})).FunctionCabinet = "functionCabinet", o.SlidingDoorSideBoard = "slidingDoorSideBoard", o.SideDecoration = "sideDecoration", o.Drawer_Fascias = "drawer_fascias", o.Cooktop = "cooktop", o.Refrigerator = "refrigerator", o.EmbeddedLight = "embeddedLight", o.Countertop = "countertop", o.NoDripEdge = "noDripEdge", o.Backsplash = "backsplash", o.CabLightStrip = "cabLightStrip", o.Hinge = "hinge", o.WBTopLine = "wallboardTopLine", o.WBToeKick = "wallboardToekick", o.WBWaistLine = "wallboardWaistLine", o.WBFrame = "wallboardFrame", o.WBDecoration = "wallboardDecoration", o.ParametricModel = "parametricModel", o.ThreeDModel = "threeDModel", o.Other = "other", o.Group = "group", o.TopLayer = "topLayer", o.Function = "function", o.Component = "component", o.Appendix = "appendix", o.EmbeddedElectronics = "embedded_electronics", o.Hardware = "hardware", o.Hardware_Small = "hardware_Small", o.Hardware_Function = "hardware_Function", o.BoardBase = "boardBase", o.CustomDoorsAndWindows = "customDoorsAndWindows", o.Func_ClothesRail = "func_ClothesRail", o.Func_HorizontalBoard = "func_HorizontalBoard", o.Func_VerticalBoard = "func_VerticalBoard", o.Func_BackBoard = "func_BackBoard", o.Ornament = "ornament", o.Func_Unkown = "func_Unkown", o.ProtectWallBoard = "protectWallBoard", o.Func_Drawer = "func_Drawer", o.Func_Drawer_Outer = "func_Drawer_Outer", o.Func_Drawer_Inner = "func_Drawer_Inner", o.Func_Drawer_Box = "func_Drawer_Box", o.Func_Drawer_Face = "func_Drawer_Face", o.Wardrobe = "wardrobe", o.Cupboard = "cupboard", o.BathroomCabinet = "bathroomCabinet", o.SystemCabinet = "systemCabinet", o.Handle = "handle", o.Hardware_Tail = "hardware_tail", o.RoomDoor = "RoomDoor", o.CabinetDoor = "CabinetDoor", o.RoomWindow = "roomWindow", o.Tatami = "tatami", o.VentilationWallAttached = "ventilation_wallattached", o.VentilationCeilingAttached = "ventilation_ceilingattached", o.VentilationBottomAttached = "ventilation_bottomattached", o.EmbeddedSterilizationCabinet = "embedded_sterilization_cabinet", o.EmbeddedDishwasher = "embedded_dishwasher", o.EmbeddedOven = "embedded_oven", o.EmbeddedSteamingoven = "embedded_steamingoven", o.CommonBoard = "board", o.CutBoard = "cutBoard", o.MoveBoard = "moveBoard", o.GlassBoard = "glassBoard", o.VerticalBoard = "verticalBoard", o.WallCabinet = "wallCabinet", o.FloorCabinet = "floorCabinet", o.HightCabinet = "hightCabinet", o.HalfHightCabinet = "halfHightCabinet", o.UpCabinet = "upCabinet", o.CabinetSkirting = "cabinetSkirting", o.DoorLeftHand = "leftHand", o.DoorRightHand = "rightHand", o.Wardrobe_WallCabinet = "wardrobe_WallCabinet", o.Wardrobe_UpCabinet = "wardrobe_UpCabinet", o.Wardrobe_DownCabinet = "wardrobe_DownCabinet", o.Wardrobe_Fundation = "wardrobe_Fundation", o.Cupboard_FloorCabinet = "cupboard_FloorCabinet", o.Cupboard_WallCabinet = "cupboard_WallCabinet", o.Cupboard_OnStageCabinet = "cupboard_OnStageCabinet", o.Cupboard_HightCabinet = "cupboard_HightCabinet", o.Cupboard_HalfHightCabinet = "cupboard_HalfHightCabinet", o.Cupboard_WallMountedSystem = "cupboard_WallMountedSystem", o.BathroomCabinet_GroundFloorCabine = "bathroomCabinet_GroundFloorCabinet", o.BathroomCabinet_WallFloorCabinet = "bathroomCabinet_WallFloorCabinet", o.BathroomCabinet_MirrorCabinet = "bathroomCabinet_MirrorCabinet", o.SystemCabinet_Tatami = "tatami", o.SystemCabinet_DeskCabinet = "systemCabinet_DeskCabinet", o.SystemCabinet_DressingTableCabinet = "systemCabinet_DressingTableCabinet", o.SystemCabinet_FoldingDesk = "systemCabinet_FoldingDesk", o.SystemCabinet_HouseHoldCabinet = "systemCabinet_HouseHoldCabinet", o.SystemCabinet_BetweenHallCabinet = "systemCabinet_BetweenHallCabinet", o.SystemCabinet_TVStandCabinet = "systemCabinet_TVStandCabinet", o.SystemCabinet_Cellarette = "systemCabinet_Cellarette", o.SystemCabinet_BalconyCabinet = "systemCabinet_BalconyCabinet", o.SystemCabinet_BayCabinet = "systemCabinet_BayCabinet", o.Rail = "rail", o.SlidingDoor = "SlidingDoor", o.EmbeddedSlidingDoor = "EmbeddedSlidingDoor", o.ExternalSlidingDoor = "ExternalSlidingDoor", o.SlidingDoorLeaf = "SlidingDoorLeaf", o.SideHungDoor = "SideHungDoor", o.TatamiDoor = "TatamiDoor", o.WBConcaveCorner = "wallboardConcaveCorner", o.WBExporsedCorner = "wallboardExporsedCorner", o.FrontCloseBoardWithFrame = "frontCloseBoardWithFrame", o.TopCloseBoardBetweenTwo = "topCloseBoardBetweenTwo", o.UpCloseBoard = "upCloseBoard", o.TopCloseBoard = "topCloseBoard", o.CeilingCloseBoard = "ceilingCloseBoard", o.FrontCloseBoard = "frontCloseBoard", o.RoomSingleSideHungDoor = "RoomSingleSideHungDoor", o.RoomDoubleSideHungDoor = "RoomDoubleSideHungDoor", o.RoomParentChildDoor = "RoomParentChildDoor", o.RoomSlidingDoor = "RoomSlidingDoor", o.RoomDoorPocket = "RoomDoorPocket", o.KitchenWaterCabinet = "kitchenWaterCabinet", o.ShowerRoomWaterCabinet = "showerRoomWaterCabinet", o.HoodTopCabinet = "hoodTopCabinet", o.CookTopFloorCabinet = "cookTopFloorCabinet", o.EmbeddedElectronicsCabinet = "EmbeddedElectronicsCabinet", o.BackBoard = "backBoard", o.BackgroundBoard = "backgroundBoard", o.StorageBoard = "storageBoard", o.CeilingOrnament = "ceilingOrnament", o.WallOrnament = "wallOrnament", o.AboveOrnament = "aboveOrnament", o.Sink = "sink", o.TopLine = "topLine", o.Skirting = "skirting", o.LightLine = "lightLine", o.ShowerRoom = "showerRoom", o.CountertopWaterStopper = "countertopWaterStopper", o.CountertopEdge = "countertopEdge", o.FasciaBoard = "fasciaBoard", o.Normal = "normal", o.CupboardCabinetFloor = "cupboardCabinetFloor", o.CupboardCabinetUpper = "cupboardCabinetUpper", o.CupboardCabinetWall = "cupboardCabinetWall", o.WardrobeCabinetFloor = "wardrobeCabinetFloor", o.WardrobeCabinetUpper = "wardrobeCabinetUpper", o.WardrobeCabinetSlidingDoorFrame = "wardrobeCabinetSlidingDoorFrame", o.SystemCabinetFloor = "systemCabinetFloor", o.SystemCabinetUpper = "systemCabinetUpper", o.SystemCabinetWall = "systemCabinetWall"
},
88321: (e, t) => {

    var o;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }), t.ParametricDoorWindowSystemVariablesName = void 0, (o = t.ParametricDoorWindowSystemVariablesName  ||  (t.ParametricDoorWindowSystemVariablesName = {
})).SingleDoorWidth = "W", o.SingleDoorDepth = "D", o.SingleDoorHeight = "H", o.SingleDoorMaterial = "CZ", o.SingleDoorLeftRightDoorOpenDirection = "ZYKM", o.SingleDoorInsideOutsideDoorOpenDirection = "NWKM", o.SingleDoorGroundClearance = "LD", o.OrdinaryWindowWidth = "W", o.OrdinaryWindowDepth = "D", o.Indent = "d", o.OrdinaryWindowHeight = "H", o.OrdinaryWindowMaterial = "CZ", o.OrdinaryWindowGroundClearance = "LD", o.BayWindowWidth = "W", o.BayWindowDepth = "D", o.BayWindowHeight = "H", o.BayWindowMaterial = "CZ", o.BayWindowGroundClearance = "LD", o.FloorBasedWindowWidth = "W", o.FloorBasedWindowDepth = "D", o.FloorBasedWindowHeight = "H", o.FloorBasedWindowMaterial = "CZ", o.FloorBasedWindowGroundClearance = "LD", o.CornerWindowLeftWidth = "W1", o.CornerWindowRightWidth = "W2", o.CornerWindowLeftDepth = "D1", o.CornerWindowRightDepth = "D2", o.CornerWindowHeight = "H", o.CornerWindowMaterial = "CZ", o.CornerWindowGroundClearance = "LD", o.CornerBayWindowLeftWidth = "W1", o.CornerBayWindowRightWidth = "W2", o.CornerBayWindowLeftDepth = "D1", o.CornerBayWindowRightDepth = "D2", o.CornerBayWindowHeight = "H", o.CornerBayWindowMaterial = "CZ", o.CornerBayWindowGroundClearance = "LD", o.InnerBayWindowWidth = "W", o.InnerBayWindowDepth = "D", o.InnerBayWindowHeight = "H", o.InnerBayWindowMaterial = "CZ", o.InnerBayWindowGroundClearance = "LD", o.SpecialShapedInnerBayWindowWidth = "W", o.SpecialShapedInnerBayWindowLeftDepth = "D1", o.SpecialShapedInnerBayWindowRightDepth = "D2", o.SpecialShapedInnerBayWindowHeight = "H", o.SpecialShapedInnerBayWindowMaterial = "CZ", o.SpecialShapedInnerBayWindowGroundClearance = "LD", o.CurvedBayWindowWidth = "W", o.CurvedBayWindowDepth = "D", o.CurvedBayWindowHeight = "H", o.CurvedBayWindowMaterial = "CZ", o.CurvedBayWindowGroundClearance = "LD", o.CurvedBayWindowChordHeight = "XH", o.DoorWindowWidth = "W", o.DoorWindowDepth = "D", o.DoorWindowHeight = "H", o.DoorWindowMaterial = "CZ", o.DoorWindowGroundClearance = "LD", o.DoorWindowLeftRightDoorOpenDirection = "ZYKM", o.SpecialShapedWindowWidth = "W", o.SpecialShapedWindowDepth = "D", o.SpecialShapedWindowHeight = "H", o.SpecialShapedWindowMaterial = "CZ", o.SpecialShapedWindowGroundClearance = "LD", o.CurvedWindowSashWidth = "W", o.CurvedWindowSashDepth = "D", o.CurvedWindowSashHeight = "H", o.CurvedWindowSashMaterial = "CZ", o.CurvedWindowSashChordHeight = "XH", o.StraightWindowSashWidth = "W", o.StraightWindowSashDepth = "D", o.StraightWindowSashHeight = "H", o.StraightWindowSashMaterial = "CZ", o.LShapedWindowSashLeftWidth = "W1", o.LShapedWindowSashRightWidth = "W2", o.LShapedWindowSashLeftDepth = "D1", o.LShapedWindowSashRightDepth = "D2", o.LShapedWindowSashHeight = "H", o.LShapedWindowSashMaterial = "CZ", o.LShapedWindowSashAngle = "A1", o.UShapedWindowSashWidth = "W", o.UShapedWindowSashLeftWidth = "W1", o.UShapedWindowSashRightWidth = "W2", o.UShapedWindowSashDepth = "D", o.UShapedWindowSashLeftDepth = "D1", o.UShapedWindowSashRightDepth = "D2", o.UShapedWindowSashHeight = "H", o.UShapedWindowSashMaterial = "CZ", o.UShapedWindowSashLeftAngle = "A1", o.UShapedWindowSashRightAngle = "A2", o.PolygonalWindowSashLeftWidth = "W1", o.PolygonalWindowSashRightWidth = "W2", o.PolygonalWindowSashWidth1 = "W3", o.PolygonalWindowSashWidth2 = "W4", o.PolygonalWindowSashLeftDepth = "D1", o.PolygonalWindowSashRightDepth = "D2", o.PolygonalWindowSashDepth1 = "D3", o.PolygonalWindowSashDepth2 = "D4", o.PolygonalWindowSashHeight = "H", o.PolygonalWindowSashMaterial = "CZ", o.PolygonalWindowSashLeftAngle = "A1", o.PolygonalWindowSashRightAngle = "A2", o.PolygonalWindowSashAngle = "A3"
},
96714: function (e, t, o) {

    var i = this  &&  this.__createBinding  ||  (Object.create ? function (e, t, o, i) {

        void 0   == =  i  &&  (i = o);
        var n = Object.getOwnPropertyDescriptor(t, o);
        n  &&  !("get" in n ? !t.__esModule : n.writable  ||  n.configurable)  ||  (n = {

            enumerable: !0,
            get: function () {

                return t[o]
            }
    }), Object.defineProperty(e, i, n)
} : function (e, t, o, i) {

void 0   == =  i  &&  (i = o), e[i] = t[o]
}),
n = this  &&  this.__exportStar  ||  function (e, t) {

    for (var o in e) "default"   == =  o  ||  Object.prototype.hasOwnProperty.call(t, o)  ||  i(t, e, o)
};
Object.defineProperty(t, "__esModule", {

    value: !0
}), n(o(57678), t)
}
},
i = {
};
return function e(t) {

    var n = i[t];
    if (void 0  ! ==   n) return n.exports;
    var r = i[t] = {

        exports: {
        }
};
return o[t].call(r.exports, r, r.exports, e), r.exports
}(96714)
})(),
e.exports = i(o(857121), o(223720))
}
