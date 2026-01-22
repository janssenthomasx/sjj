/**
 * Module: Opening
 * Original ID: 268
 * Exports: SVGUtil, String, State, SignalEvent, SignalHook, Signal, RoomInfoManager, RoomInfo, ProfileParser, Polygon, PAssemblyRotation, PAssemblyPath, PAssemblyBody, PAssembly, ParametricDIYMaterial, ParametricCeilingHelper, PaintMaterial, Paints, ObjectPool, Object, Matrix3DHandler, Math, Loop, Layer, JSONRetrocycle, JSONDecycle, IDGeneratorType, IDGenerator, Geometry, Flag, Entity, Meta, DocCrypto, CustomizedTile, CustomizedModel, NCustomizedParametricModel, NCParametricModelMaterial, NCPBackgroundWallBase, NCustomizedFeatureModel, CustomizedFeatureModel, CurveInfo, Curve2d, CryptoJS, Constraint, BoundaryUtil, Bound, BrepBound, BackgroundPath, Array, AffineTransform, Molding, Floor, Face, Edge, Content, Ceiling, Pano, EnRoofLoopPositionType, EnRoofLoopType, IRoofLoop, IRoofLoopBaseInfo, Roof, SnapPoint, ExtraordinarySketch2d, FaceMoldingFitHelper, OpeningSnapHelper, MeshTransform, NCPClipTaskManagerState, INCPClipTask, NCPClipTaskManager, Material, SplitSpaceMixpaint, DoorStoneMixpaint, FloorMixpaint, CWContentUtil, NCustomizedFaceGroupLightSlot, NCustomizedFaceGroup, Joint, TgSlab, TgWall, CustomizedPMDwg, NCustomizedDwg, INCustomizedDwgData, FaceDwg, IFaceDwgData, FaceGroup, SameLineFace, RetryUtil, Skybox, DEntityUtils, Grid, Pattern, Sketch2d, WallPathResolver, WallIntersectResolver, Version, Url, Unit, Transform, Transaction, Wall, Slab, Room, Point, Opening
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SVGUtil = t.String = t.State = t.SignalEvent = t.SignalHook = t.Signal = t.RoomInfoManager = t.RoomInfo = t.ProfileParser = t.Polygon = t.PAssemblyRotation = t.PAssemblyPath = t.PAssemblyBody = t.PAssembly = t.ParametricDIYMaterial = t.ParametricCeilingHelper = t.PaintMaterial = t.Paints = t.ObjectPool = t.Object = t.Matrix3DHandler = t.Math = t.Loop = t.Layer = t.JSONRetrocycle = t.JSONDecycle = t.IDGeneratorType = t.IDGenerator = t.Geometry = t.Flag = t.Entity = t.Meta = t.DocCrypto = t.CustomizedTile = t.CustomizedModel = t.NCustomizedParametricModel = t.NCParametricModelMaterial = t.NCPBackgroundWallBase = t.NCustomizedFeatureModel = t.CustomizedFeatureModel = t.CurveInfo = t.Curve2d = t.CryptoJS = t.Constraint = t.BoundaryUtil = t.Bound = t.BrepBound = t.BackgroundPath = t.Array = t.AffineTransform = void 0,
t.Molding = t.Floor = t.Face = t.Edge = t.Content = t.Ceiling = t.Pano = t.EnRoofLoopPositionType = t.EnRoofLoopType = t.IRoofLoop = t.IRoofLoopBaseInfo = t.Roof = t.SnapPoint = t.ExtraordinarySketch2d = t.FaceMoldingFitHelper = t.OpeningSnapHelper = t.MeshTransform = t.NCPClipTaskManagerState = t.INCPClipTask = t.NCPClipTaskManager = t.Material = t.SplitSpaceMixpaint = t.DoorStoneMixpaint = t.FloorMixpaint = t.CWContentUtil = t.NCustomizedFaceGroupLightSlot = t.NCustomizedFaceGroup = t.Joint = t.TgSlab = t.TgWall = t.CustomizedPMDwg = t.NCustomizedDwg = t.INCustomizedDwgData = t.FaceDwg = t.IFaceDwgData = t.FaceGroup = t.SameLineFace = t.RetryUtil = t.Skybox = t.DEntityUtils = t.Grid = t.Pattern = t.Sketch2d = t.WallPathResolver = t.WallIntersectResolver = t.Version = t.Url = t.Unit = t.Transform = t.Transaction = void 0,
t.Wall = t.Slab = t.Room = t.Point = t.Opening = void 0;
const i = o(45424),
n = o(26843),
r = o(19481);
var a = o(26843);
Object.defineProperty(t, "AffineTransform", {

    enumerable: !0,
    get: function () {

        return a.AffineTransform
    }
}),
Object.defineProperty(t, "Array", {

    enumerable: !0,
    get: function () {

        return a.Array
    }
}),
Object.defineProperty(t, "BackgroundPath", {

    enumerable: !0,
    get: function () {

        return a.BackgroundPath
    }
}),
Object.defineProperty(t, "BrepBound", {

    enumerable: !0,
    get: function () {

        return a.BrepBound
    }
}),
Object.defineProperty(t, "Bound", {

    enumerable: !0,
    get: function () {

        return a.Bound
    }
}),
Object.defineProperty(t, "BoundaryUtil", {

    enumerable: !0,
    get: function () {

        return a.BoundaryUtil
    }
}),
Object.defineProperty(t, "Constraint", {

    enumerable: !0,
    get: function () {

        return a.Constraint
    }
}),
Object.defineProperty(t, "CryptoJS", {

    enumerable: !0,
    get: function () {

        return a.CryptoJS
    }
}),
Object.defineProperty(t, "Curve2d", {

    enumerable: !0,
    get: function () {

        return a.Curve2d
    }
}),
Object.defineProperty(t, "CurveInfo", {

    enumerable: !0,
    get: function () {

        return a.CurveInfo
    }
}),
Object.defineProperty(t, "CustomizedFeatureModel", {

    enumerable: !0,
    get: function () {

        return a.CustomizedFeatureModel
    }
}),
Object.defineProperty(t, "NCustomizedFeatureModel", {

    enumerable: !0,
    get: function () {

        return a.NCustomizedFeatureModel
    }
}),
Object.defineProperty(t, "NCPBackgroundWallBase", {

    enumerable: !0,
    get: function () {

        return a.NCPBackgroundWallBase
    }
}),
Object.defineProperty(t, "NCParametricModelMaterial", {

    enumerable: !0,
    get: function () {

        return a.NCParametricModelMaterial
    }
}),
Object.defineProperty(t, "NCustomizedParametricModel", {

    enumerable: !0,
    get: function () {

        return a.NCustomizedParametricModel
    }
}),
Object.defineProperty(t, "CustomizedModel", {

    enumerable: !0,
    get: function () {

        return a.CustomizedModel
    }
}),
Object.defineProperty(t, "CustomizedTile", {

    enumerable: !0,
    get: function () {

        return a.CustomizedTile
    }
}),
Object.defineProperty(t, "DocCrypto", {

    enumerable: !0,
    get: function () {

        return a.DocCrypto
    }
}),
Object.defineProperty(t, "Meta", {

    enumerable: !0,
    get: function () {

        return a.Meta
    }
}),
Object.defineProperty(t, "Entity", {

    enumerable: !0,
    get: function () {

        return a.Entity
    }
}),
Object.defineProperty(t, "Flag", {

    enumerable: !0,
    get: function () {

        return a.Flag
    }
}),
Object.defineProperty(t, "Geometry", {

    enumerable: !0,
    get: function () {

        return a.Geometry
    }
}),
Object.defineProperty(t, "IDGenerator", {

    enumerable: !0,
    get: function () {

        return a.IDGenerator
    }
}),
Object.defineProperty(t, "IDGeneratorType", {

    enumerable: !0,
    get: function () {

        return a.IDGeneratorType
    }
}),
Object.defineProperty(t, "JSONDecycle", {

    enumerable: !0,
    get: function () {

        return a.JSONDecycle
    }
}),
Object.defineProperty(t, "JSONRetrocycle", {

    enumerable: !0,
    get: function () {

        return a.JSONRetrocycle
    }
}),
Object.defineProperty(t, "Layer", {

    enumerable: !0,
    get: function () {

        return a.Layer
    }
}),
Object.defineProperty(t, "Loop", {

    enumerable: !0,
    get: function () {

        return a.Loop
    }
}),
Object.defineProperty(t, "Math", {

    enumerable: !0,
    get: function () {

        return a.Math
    }
}),
Object.defineProperty(t, "Matrix3DHandler", {

    enumerable: !0,
    get: function () {

        return a.Matrix3DHandler
    }
}),
Object.defineProperty(t, "Object", {

    enumerable: !0,
    get: function () {

        return a.Object
    }
}),
Object.defineProperty(t, "ObjectPool", {

    enumerable: !0,
    get: function () {

        return a.ObjectPool
    }
}),
Object.defineProperty(t, "Paints", {

    enumerable: !0,
    get: function () {

        return a.Paints
    }
}),
Object.defineProperty(t, "PaintMaterial", {

    enumerable: !0,
    get: function () {

        return a.PaintMaterial
    }
}),
Object.defineProperty(t, "ParametricCeilingHelper", {

    enumerable: !0,
    get: function () {

        return a.ParametricCeilingHelper
    }
}),
Object.defineProperty(t, "ParametricDIYMaterial", {

    enumerable: !0,
    get: function () {

        return a.ParametricDIYMaterial
    }
}),
Object.defineProperty(t, "PAssembly", {

    enumerable: !0,
    get: function () {

        return a.PAssembly
    }
}),
Object.defineProperty(t, "PAssemblyBody", {

    enumerable: !0,
    get: function () {

        return a.PAssemblyBody
    }
}),
Object.defineProperty(t, "PAssemblyPath", {

    enumerable: !0,
    get: function () {

        return a.PAssemblyPath
    }
}),
Object.defineProperty(t, "PAssemblyRotation", {

    enumerable: !0,
    get: function () {

        return a.PAssemblyRotation
    }
}),
Object.defineProperty(t, "Polygon", {

    enumerable: !0,
    get: function () {

        return a.Polygon
    }
}),
Object.defineProperty(t, "ProfileParser", {

    enumerable: !0,
    get: function () {

        return a.ProfileParser
    }
}),
Object.defineProperty(t, "RoomInfo", {

    enumerable: !0,
    get: function () {

        return a.RoomInfo
    }
}),
Object.defineProperty(t, "RoomInfoManager", {

    enumerable: !0,
    get: function () {

        return a.RoomInfoManager
    }
}),
Object.defineProperty(t, "Signal", {

    enumerable: !0,
    get: function () {

        return a.Signal
    }
}),
Object.defineProperty(t, "SignalHook", {

    enumerable: !0,
    get: function () {

        return a.SignalHook
    }
}),
Object.defineProperty(t, "SignalEvent", {

    enumerable: !0,
    get: function () {

        return a.SignalEvent
    }
}),
Object.defineProperty(t, "State", {

    enumerable: !0,
    get: function () {

        return a.State
    }
}),
Object.defineProperty(t, "String", {

    enumerable: !0,
    get: function () {

        return a.String
    }
}),
Object.defineProperty(t, "SVGUtil", {

    enumerable: !0,
    get: function () {

        return a.SVGUtil
    }
}),
Object.defineProperty(t, "Transaction", {

    enumerable: !0,
    get: function () {

        return a.Transaction
    }
}),
Object.defineProperty(t, "Transform", {

    enumerable: !0,
    get: function () {

        return a.Transform
    }
}),
Object.defineProperty(t, "Unit", {

    enumerable: !0,
    get: function () {

        return a.Unit
    }
}),
Object.defineProperty(t, "Url", {

    enumerable: !0,
    get: function () {

        return a.Url
    }
}),
Object.defineProperty(t, "Version", {

    enumerable: !0,
    get: function () {

        return a.Version
    }
}),
Object.defineProperty(t, "WallIntersectResolver", {

    enumerable: !0,
    get: function () {

        return a.WallIntersectResolver
    }
}),
Object.defineProperty(t, "WallPathResolver", {

    enumerable: !0,
    get: function () {

        return a.WallPathResolver
    }
}),
Object.defineProperty(t, "Sketch2d", {

    enumerable: !0,
    get: function () {

        return a.Sketch2d
    }
}),
Object.defineProperty(t, "Pattern", {

    enumerable: !0,
    get: function () {

        return a.Pattern
    }
}),
Object.defineProperty(t, "Grid", {

    enumerable: !0,
    get: function () {

        return a.Grid
    }
}),
Object.defineProperty(t, "DEntityUtils", {

    enumerable: !0,
    get: function () {

        return a.DEntityUtils
    }
}),
Object.defineProperty(t, "Skybox", {

    enumerable: !0,
    get: function () {

        return a.Skybox
    }
}),
Object.defineProperty(t, "RetryUtil", {

    enumerable: !0,
    get: function () {

        return a.RetryUtil
    }
}),
Object.defineProperty(t, "SameLineFace", {

    enumerable: !0,
    get: function () {

        return a.SameLineFace
    }
}),
Object.defineProperty(t, "FaceGroup", {

    enumerable: !0,
    get: function () {

        return a.FaceGroup
    }
}),
Object.defineProperty(t, "IFaceDwgData", {

    enumerable: !0,
    get: function () {

        return a.IFaceDwgData
    }
}),
Object.defineProperty(t, "FaceDwg", {

    enumerable: !0,
    get: function () {

        return a.FaceDwg
    }
}),
Object.defineProperty(t, "INCustomizedDwgData", {

    enumerable: !0,
    get: function () {

        return a.INCustomizedDwgData
    }
}),
Object.defineProperty(t, "NCustomizedDwg", {

    enumerable: !0,
    get: function () {

        return a.NCustomizedDwg
    }
}),
Object.defineProperty(t, "CustomizedPMDwg", {

    enumerable: !0,
    get: function () {

        return a.CustomizedPMDwg
    }
}),
Object.defineProperty(t, "TgWall", {

    enumerable: !0,
    get: function () {

        return a.TgWall
    }
}),
Object.defineProperty(t, "TgSlab", {

    enumerable: !0,
    get: function () {

        return a.TgSlab
    }
}),
Object.defineProperty(t, "Joint", {

    enumerable: !0,
    get: function () {

        return a.Joint
    }
}),
Object.defineProperty(t, "NCustomizedFaceGroup", {

    enumerable: !0,
    get: function () {

        return a.NCustomizedFaceGroup
    }
}),
Object.defineProperty(t, "NCustomizedFaceGroupLightSlot", {

    enumerable: !0,
    get: function () {

        return a.NCustomizedFaceGroupLightSlot
    }
}),
Object.defineProperty(t, "CWContentUtil", {

    enumerable: !0,
    get: function () {

        return a.CWContentUtil
    }
}),
Object.defineProperty(t, "FloorMixpaint", {

    enumerable: !0,
    get: function () {

        return a.FloorMixpaint
    }
}),
Object.defineProperty(t, "DoorStoneMixpaint", {

    enumerable: !0,
    get: function () {

        return a.DoorStoneMixpaint
    }
}),
Object.defineProperty(t, "SplitSpaceMixpaint", {

    enumerable: !0,
    get: function () {

        return a.SplitSpaceMixpaint
    }
}),
Object.defineProperty(t, "Material", {

    enumerable: !0,
    get: function () {

        return a.Material
    }
}),
Object.defineProperty(t, "NCPClipTaskManager", {

    enumerable: !0,
    get: function () {

        return a.NCPClipTaskManager
    }
}),
Object.defineProperty(t, "INCPClipTask", {

    enumerable: !0,
    get: function () {

        return a.INCPClipTask
    }
}),
Object.defineProperty(t, "NCPClipTaskManagerState", {

    enumerable: !0,
    get: function () {

        return a.NCPClipTaskManagerState
    }
}),
Object.defineProperty(t, "MeshTransform", {

    enumerable: !0,
    get: function () {

        return a.MeshTransform
    }
}),
Object.defineProperty(t, "OpeningSnapHelper", {

    enumerable: !0,
    get: function () {

        return a.OpeningSnapHelper
    }
}),
Object.defineProperty(t, "FaceMoldingFitHelper", {

    enumerable: !0,
    get: function () {

        return a.FaceMoldingFitHelper
    }
}),
Object.defineProperty(t, "ExtraordinarySketch2d", {

    enumerable: !0,
    get: function () {

        return a.ExtraordinarySketch2d
    }
}),
Object.defineProperty(t, "SnapPoint", {

    enumerable: !0,
    get: function () {

        return a.SnapPoint
    }
}),
Object.defineProperty(t, "Roof", {

    enumerable: !0,
    get: function () {

        return a.Roof
    }
}),
Object.defineProperty(t, "IRoofLoopBaseInfo", {

    enumerable: !0,
    get: function () {

        return a.IRoofLoopBaseInfo
    }
}),
Object.defineProperty(t, "IRoofLoop", {

    enumerable: !0,
    get: function () {

        return a.IRoofLoop
    }
}),
Object.defineProperty(t, "EnRoofLoopType", {

    enumerable: !0,
    get: function () {

        return a.EnRoofLoopType
    }
}),
Object.defineProperty(t, "EnRoofLoopPositionType", {

    enumerable: !0,
    get: function () {

        return a.EnRoofLoopPositionType
    }
});
var s = o(19481);
Object.defineProperty(t, "Pano", {

    enumerable: !0,
    get: function () {

        return s.Pano
    }
});
const l = (0, i.mergeObject)(n.Ceiling, r.Ceiling);
t.Ceiling = l;
const c = (0, i.mergeObject)(n.Content, r.Content);
t.Content = c;
const d = (0, i.mergeObject)(n.Face, r.Face);
t.Face = d;
const h = (0, i.mergeObject)(n.Edge, r.Edge);
t.Edge = h;
const u = (0, i.mergeObject)(n.Floor, r.Floor);
t.Floor = u;
const g = (0, i.mergeObject)(n.Molding, r.Molding);
t.Molding = g;
const p = (0, i.mergeObject)(n.Opening, r.Opening);
t.Opening = p;
const f = (0, i.mergeObject)(n.Point, r.Point);
t.Point = f;
const m = (0, i.mergeObject)(n.Room, r.Room);
t.Room = m;
const y = (0, i.mergeObject)(n.Slab, r.Slab);
t.Slab = y;
const _ = (0, i.mergeObject)(n.Wall, r.Wall);
if (t.Wall = _, [n.Ceiling, n.Content, n.Face, n.Edge, n.Floor, n.Molding, n.Opening, n.Point, n.Room, n.Slab, n.Wall].some((e => !e))) throw new Error("文件循环依赖，引起类型丢失错误！！！请排查！！！")
}
