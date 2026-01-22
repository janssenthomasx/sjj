/**
 * Module: IRoofLoopBaseInfo
 * Original ID: 26843
 * Exports: ObjectPool, Object, Molding, Matrix3DHandler, Math, Loop, Layer, JSONRetrocycle, JSONDecycle, IDGeneratorType, IDGenerator, Geometry, Floor, Flag, NCustomizedFaceGroupLightSlot, NCustomizedFaceGroup, CustomizedPMDwg, NCustomizedDwg, FaceDwg, INCustomizedDwgData, IFaceDwgData, FaceGroup, SameLineFace, Face, Entity, Edge, Meta, DocCrypto, CustomizedTile, CustomizedModel, NCPClipTaskManagerState, INCPClipTask, NCPClipTaskManager, NCustomizedParametricModel, NCParametricModelMaterial, NCPBackgroundWallBase, NCustomizedFeatureModel, CustomizedFeatureModel, CurveInfo, Curve2d, CryptoJS, Content, Constraint, Ceiling, BoundaryUtil, Bound, BrepBound, BackgroundPath, Array, AffineTransform, Roof, FaceMoldingFitHelper, OpeningSnapHelper, MeshTransform, Material, CWContentUtil, RetryUtil, Skybox, DEntityUtils, SplitSpaceMixpaint, FloorMixpaint, DoorStoneMixpaint, Grid, Pattern, SnapPoint, ExtraordinarySketch2d, Sketch2d, WallPathResolver, WallIntersectResolver, Joint, TgSlab, TgWall, Wall, Version, Url, Unit, Transform, Transaction, SVGUtil, String, State, Slab, SignalEvent, SignalHook, Signal, RoomInfoManager, RoomInfo, Room, ProfileParser, Polygon, Point, PAssemblyRotation, PAssemblyPath, PAssemblyBody, PAssembly, ParametricDIYMaterial, ParametricCeilingHelper, PaintMaterial, Paints, Opening, EnRoofLoopPositionType, EnRoofLoopType, IRoofLoop, IRoofLoopBaseInfo
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ObjectPool = t.Object = t.Molding = t.Matrix3DHandler = t.Math = t.Loop = t.Layer = t.JSONRetrocycle = t.JSONDecycle = t.IDGeneratorType = t.IDGenerator = t.Geometry = t.Floor = t.Flag = t.NCustomizedFaceGroupLightSlot = t.NCustomizedFaceGroup = t.CustomizedPMDwg = t.NCustomizedDwg = t.FaceDwg = t.INCustomizedDwgData = t.IFaceDwgData = t.FaceGroup = t.SameLineFace = t.Face = t.Entity = t.Edge = t.Meta = t.DocCrypto = t.CustomizedTile = t.CustomizedModel = t.NCPClipTaskManagerState = t.INCPClipTask = t.NCPClipTaskManager = t.NCustomizedParametricModel = t.NCParametricModelMaterial = t.NCPBackgroundWallBase = t.NCustomizedFeatureModel = t.CustomizedFeatureModel = t.CurveInfo = t.Curve2d = t.CryptoJS = t.Content = t.Constraint = t.Ceiling = t.BoundaryUtil = t.Bound = t.BrepBound = t.BackgroundPath = t.Array = t.AffineTransform = void 0,
t.Roof = t.FaceMoldingFitHelper = t.OpeningSnapHelper = t.MeshTransform = t.Material = t.CWContentUtil = t.RetryUtil = t.Skybox = t.DEntityUtils = t.SplitSpaceMixpaint = t.FloorMixpaint = t.DoorStoneMixpaint = t.Grid = t.Pattern = t.SnapPoint = t.ExtraordinarySketch2d = t.Sketch2d = t.WallPathResolver = t.WallIntersectResolver = t.Joint = t.TgSlab = t.TgWall = t.Wall = t.Version = t.Url = t.Unit = t.Transform = t.Transaction = t.SVGUtil = t.String = t.State = t.Slab = t.SignalEvent = t.SignalHook = t.Signal = t.RoomInfoManager = t.RoomInfo = t.Room = t.ProfileParser = t.Polygon = t.Point = t.PAssemblyRotation = t.PAssemblyPath = t.PAssemblyBody = t.PAssembly = t.ParametricDIYMaterial = t.ParametricCeilingHelper = t.PaintMaterial = t.Paints = t.Opening = void 0,
t.EnRoofLoopPositionType = t.EnRoofLoopType = t.IRoofLoop = t.IRoofLoopBaseInfo = void 0;
const i = o(39078);
Object.defineProperty(t, "PaintMaterial", {

    enumerable: !0,
    get: function () {

        return i.MaterialUtil
    }
});
const n = o(62786);
Object.defineProperty(t, "Paints", {

    enumerable: !0,
    get: function () {

        return n.PaintsUtil
    }
});
const r = o(20799);
Object.defineProperty(t, "AffineTransform", {

    enumerable: !0,
    get: function () {

        return r.AffineTransform
    }
}),
Object.defineProperty(t, "Array", {

    enumerable: !0,
    get: function () {

        return r.ArrayUtil
    }
}),
Object.defineProperty(t, "Bound", {

    enumerable: !0,
    get: function () {

        return r.Bound
    }
}),
Object.defineProperty(t, "BrepBound", {

    enumerable: !0,
    get: function () {

        return r.BrepBound
    }
}),
Object.defineProperty(t, "CryptoJS", {

    enumerable: !0,
    get: function () {

        return r.Cryptojs
    }
}),
Object.defineProperty(t, "Flag", {

    enumerable: !0,
    get: function () {

        return r.Flag
    }
}),
Object.defineProperty(t, "IDGenerator", {

    enumerable: !0,
    get: function () {

        return r.IDGenerator
    }
}),
Object.defineProperty(t, "IDGeneratorType", {

    enumerable: !0,
    get: function () {

        return r.IDGeneratorType
    }
}),
Object.defineProperty(t, "JSONDecycle", {

    enumerable: !0,
    get: function () {

        return r.JSONDecycle
    }
}),
Object.defineProperty(t, "JSONRetrocycle", {

    enumerable: !0,
    get: function () {

        return r.JSONRetrocycle
    }
}),
Object.defineProperty(t, "Math", {

    enumerable: !0,
    get: function () {

        return r.MathUtil
    }
}),
Object.defineProperty(t, "ProfileParser", {

    enumerable: !0,
    get: function () {

        return r.ProfileParser
    }
}),
Object.defineProperty(t, "Signal", {

    enumerable: !0,
    get: function () {

        return r.Signal
    }
}),
Object.defineProperty(t, "SignalHook", {

    enumerable: !0,
    get: function () {

        return r.SignalHook
    }
}),
Object.defineProperty(t, "SignalEvent", {

    enumerable: !0,
    get: function () {

        return r.SignalEvent
    }
}),
Object.defineProperty(t, "SVGUtil", {

    enumerable: !0,
    get: function () {

        return r.SVGUtil
    }
}),
Object.defineProperty(t, "Unit", {

    enumerable: !0,
    get: function () {

        return r.Unit
    }
}),
Object.defineProperty(t, "Url", {

    enumerable: !0,
    get: function () {

        return r.Url
    }
}),
Object.defineProperty(t, "Version", {

    enumerable: !0,
    get: function () {

        return r.Version
    }
}),
Object.defineProperty(t, "String", {

    enumerable: !0,
    get: function () {

        return r.String
    }
});
const a = o(32441);
Object.defineProperty(t, "BackgroundPath", {

    enumerable: !0,
    get: function () {

        return a.BackgroundPathUtil
    }
});
const s = o(50271);
Object.defineProperty(t, "BoundaryUtil", {

    enumerable: !0,
    get: function () {

        return s.BoundaryUtil
    }
});
const l = o(55098);
Object.defineProperty(t, "Ceiling", {

    enumerable: !0,
    get: function () {

        return l.CeilingUtil
    }
});
const c = o(96982);
Object.defineProperty(t, "Constraint", {

    enumerable: !0,
    get: function () {

        return c.ConstraintUtil
    }
});
const d = o(64144);
Object.defineProperty(t, "Content", {

    enumerable: !0,
    get: function () {

        return d.ContentUtil
    }
});
const h = o(23448);
Object.defineProperty(t, "Curve2d", {

    enumerable: !0,
    get: function () {

        return h.Curve2dUtil
    }
}),
Object.defineProperty(t, "CurveInfo", {

    enumerable: !0,
    get: function () {

        return h.CurveInfoUtil
    }
});
const u = o(41607);
Object.defineProperty(t, "CustomizedFeatureModel", {

    enumerable: !0,
    get: function () {

        return u.CustomizedFeatureModelUtil
    }
});
const g = o(72517);
Object.defineProperty(t, "NCustomizedFeatureModel", {

    enumerable: !0,
    get: function () {

        return g.NCustomizedFeatureModelUtil
    }
});
const p = o(11577);
Object.defineProperty(t, "NCPBackgroundWallBase", {

    enumerable: !0,
    get: function () {

        return p.NCPBackgroundWallBaseUtil
    }
});
const f = o(89527);
Object.defineProperty(t, "NCParametricModelMaterial", {

    enumerable: !0,
    get: function () {

        return f.NCParametricModelMaterialUtil
    }
});
const m = o(86260);
Object.defineProperty(t, "NCustomizedParametricModel", {

    enumerable: !0,
    get: function () {

        return m.NCustomizedParametricModelUtil
    }
});
const y = o(81439);
t.CustomizedModel = y;
const _ = o(88644);
Object.defineProperty(t, "CustomizedTile", {

    enumerable: !0,
    get: function () {

        return _.CustomizedTileUtil
    }
});
const C = o(47341);
t.DEntityUtils = C;
const S = o(56022);
Object.defineProperty(t, "DocCrypto", {

    enumerable: !0,
    get: function () {

        return S.DocCrypto
    }
});
const P = o(78224);
Object.defineProperty(t, "Meta", {

    enumerable: !0,
    get: function () {

        return P.MetaUtil
    }
});
const E = o(40504);
Object.defineProperty(t, "Edge", {

    enumerable: !0,
    get: function () {

        return E.EdgeUtil
    }
});
const M = o(15150);
Object.defineProperty(t, "Entity", {

    enumerable: !0,
    get: function () {

        return M.EntityUtil
    }
});
const v = o(98790);
Object.defineProperty(t, "Face", {

    enumerable: !0,
    get: function () {

        return v.FaceUtil
    }
});
const b = o(60138);
Object.defineProperty(t, "SameLineFace", {

    enumerable: !0,
    get: function () {

        return b.SameLineFaceUtil
    }
});
const T = o(70947);
Object.defineProperty(t, "Floor", {

    enumerable: !0,
    get: function () {

        return T.FloorUtil
    }
});
const x = o(8013);
Object.defineProperty(t, "Geometry", {

    enumerable: !0,
    get: function () {

        return x.GeometryUtil
    }
});
const I = o(82400);
Object.defineProperty(t, "Layer", {

    enumerable: !0,
    get: function () {

        return I.LayerUtil
    }
});
const w = o(62412);
Object.defineProperty(t, "Loop", {

    enumerable: !0,
    get: function () {

        return w.LoopUtil
    }
});
const D = o(18506);
Object.defineProperty(t, "Matrix3DHandler", {

    enumerable: !0,
    get: function () {

        return D.Matrix3DHandler
    }
});
const H = o(67342);
Object.defineProperty(t, "Grid", {

    enumerable: !0,
    get: function () {

        return H.GridUtil
    }
});
const O = o(27974);
Object.defineProperty(t, "FloorMixpaint", {

    enumerable: !0,
    get: function () {

        return O.FloorMixpaintUtil
    }
});
const L = o(73441);
Object.defineProperty(t, "DoorStoneMixpaint", {

    enumerable: !0,
    get: function () {

        return L.DoorStoneMixpaintUtil
    }
});
const F = o(81936);
Object.defineProperty(t, "SplitSpaceMixpaint", {

    enumerable: !0,
    get: function () {

        return F.SplitSpaceMixpaintUtil
    }
});
const R = o(85493);
Object.defineProperty(t, "Molding", {

    enumerable: !0,
    get: function () {

        return R.MoldingUtil
    }
});
const A = o(97842);
t.Object = A;
const B = o(25779);
Object.defineProperty(t, "ObjectPool", {

    enumerable: !0,
    get: function () {

        return B.ObjectPool
    }
});
const U = o(77181);
Object.defineProperty(t, "Opening", {

    enumerable: !0,
    get: function () {

        return U.OpeningUtil
    }
});
const k = o(78893);
t.ParametricCeilingHelper = k;
const W = o(54046);
t.ParametricDIYMaterial = W;
const j = o(34732);
Object.defineProperty(t, "PAssemblyBody", {

    enumerable: !0,
    get: function () {

        return j.PAssemblyBody
    }
});
const z = o(69623);
Object.defineProperty(t, "PAssemblyPath", {

    enumerable: !0,
    get: function () {

        return z.PAssemblyPath
    }
});
const N = o(2410);
Object.defineProperty(t, "PAssemblyRotation", {

    enumerable: !0,
    get: function () {

        return N.PAssemblyRotation
    }
});
const V = o(23408);
Object.defineProperty(t, "PAssembly", {

    enumerable: !0,
    get: function () {

        return V.PAssemblyUtil
    }
});
const G = o(20327);
Object.defineProperty(t, "Pattern", {

    enumerable: !0,
    get: function () {

        return G.PatternUtil
    }
});
const Y = o(96843);
Object.defineProperty(t, "Point", {

    enumerable: !0,
    get: function () {

        return Y.PointUtil
    }
});
const X = o(37627);
Object.defineProperty(t, "Polygon", {

    enumerable: !0,
    get: function () {

        return X.PolygonUtil
    }
});
const q = o(92910);
Object.defineProperty(t, "Room", {

    enumerable: !0,
    get: function () {

        return q.RoomUtil
    }
});
const Z = o(45585);
Object.defineProperty(t, "RoomInfo", {

    enumerable: !0,
    get: function () {

        return Z.RoomInfo
    }
}),
Object.defineProperty(t, "RoomInfoManager", {

    enumerable: !0,
    get: function () {

        return Z.RoomInfoManager
    }
});
const $ = o(90279);
Object.defineProperty(t, "Sketch2d", {

    enumerable: !0,
    get: function () {

        return $.Sketch2dUtil
    }
});
const K = o(33082);
Object.defineProperty(t, "ExtraordinarySketch2d", {

    enumerable: !0,
    get: function () {

        return K.ExtraordinarySketch2d
    }
}),
Object.defineProperty(t, "SnapPoint", {

    enumerable: !0,
    get: function () {

        return K.SnapPoint
    }
});
const J = o(19879);
Object.defineProperty(t, "Skybox", {

    enumerable: !0,
    get: function () {

        return J.Skybox
    }
});
const Q = o(3565);
Object.defineProperty(t, "Slab", {

    enumerable: !0,
    get: function () {

        return Q.SlabUtil
    }
});
const ee = o(46129);
Object.defineProperty(t, "State", {

    enumerable: !0,
    get: function () {

        return ee.StateUtil
    }
});
const te = o(85828);
Object.defineProperty(t, "Transaction", {

    enumerable: !0,
    get: function () {

        return te.Transaction
    }
});
const oe = o(93596);
Object.defineProperty(t, "Transform", {

    enumerable: !0,
    get: function () {

        return oe.TransUtil
    }
});
const ie = o(76233);
Object.defineProperty(t, "Wall", {

    enumerable: !0,
    get: function () {

        return ie.WallUtil
    }
});
const ne = o(85492);
Object.defineProperty(t, "TgWall", {

    enumerable: !0,
    get: function () {

        return ne.TgWallUtil
    }
});
const re = o(59256);
Object.defineProperty(t, "TgSlab", {

    enumerable: !0,
    get: function () {

        return re.TgSlabUtil
    }
});
const ae = o(48217);
Object.defineProperty(t, "Joint", {

    enumerable: !0,
    get: function () {

        return ae.JointUtil
    }
});
const se = o(23114);
Object.defineProperty(t, "WallIntersectResolver", {

    enumerable: !0,
    get: function () {

        return se.WallIntersectResolver
    }
});
const le = o(2024);
Object.defineProperty(t, "WallPathResolver", {

    enumerable: !0,
    get: function () {

        return le.WallPathResolver
    }
});
const ce = o(79723);
t.RetryUtil = ce;
const de = o(66315);
Object.defineProperty(t, "IFaceDwgData", {

    enumerable: !0,
    get: function () {

        return de.IFaceDwgData
    }
}),
Object.defineProperty(t, "INCustomizedDwgData", {

    enumerable: !0,
    get: function () {

        return de.INCustomizedDwgData
    }
});
const he = o(70465);
Object.defineProperty(t, "FaceDwg", {

    enumerable: !0,
    get: function () {

        return he.FaceDwgUtil
    }
});
const ue = o(88861);
Object.defineProperty(t, "NCustomizedDwg", {

    enumerable: !0,
    get: function () {

        return ue.NCustomizedDwgUtil
    }
});
const ge = o(97396);
Object.defineProperty(t, "CustomizedPMDwg", {

    enumerable: !0,
    get: function () {

        return ge.CustomizedPMDwgUtil
    }
});
const pe = o(74098);
Object.defineProperty(t, "FaceGroup", {

    enumerable: !0,
    get: function () {

        return pe.FaceGroupUtil
    }
});
const fe = o(77237);
Object.defineProperty(t, "NCustomizedFaceGroup", {

    enumerable: !0,
    get: function () {

        return fe.NCustomizedFaceGroupUtil
    }
});
const me = o(38021);
Object.defineProperty(t, "NCustomizedFaceGroupLightSlot", {

    enumerable: !0,
    get: function () {

        return me.NCustomizedFaceGroupLightSlotUtil
    }
});
const ye = o(87004);
Object.defineProperty(t, "CWContentUtil", {

    enumerable: !0,
    get: function () {

        return ye.CWContentUtil
    }
});
const _e = o(39562);
Object.defineProperty(t, "Material", {

    enumerable: !0,
    get: function () {

        return _e.MaterialUtil
    }
});
const Ce = o(46559);
Object.defineProperty(t, "INCPClipTask", {

    enumerable: !0,
    get: function () {

        return Ce.INCPClipTask
    }
}),
Object.defineProperty(t, "NCPClipTaskManagerState", {

    enumerable: !0,
    get: function () {

        return Ce.TaskManagerState
    }
}),
Object.defineProperty(t, "NCPClipTaskManager", {

    enumerable: !0,
    get: function () {

        return Ce.NCPClipTaskManager
    }
});
const Se = o(97740);
Object.defineProperty(t, "MeshTransform", {

    enumerable: !0,
    get: function () {

        return Se.MeshTransformUtil
    }
});
const Pe = o(12137);
Object.defineProperty(t, "OpeningSnapHelper", {

    enumerable: !0,
    get: function () {

        return Pe.OpeningSnapHelper
    }
});
const Ee = o(40295);
Object.defineProperty(t, "FaceMoldingFitHelper", {

    enumerable: !0,
    get: function () {

        return Ee.FaceMoldingFitHelper
    }
});
const Me = o(55483);
Object.defineProperty(t, "Roof", {

    enumerable: !0,
    get: function () {

        return Me.RoofUtil
    }
}),
Object.defineProperty(t, "IRoofLoopBaseInfo", {

    enumerable: !0,
    get: function () {

        return Me.IRoofLoopBaseInfo
    }
}),
Object.defineProperty(t, "IRoofLoop", {

    enumerable: !0,
    get: function () {

        return Me.IRoofLoop
    }
}),
Object.defineProperty(t, "EnRoofLoopType", {

    enumerable: !0,
    get: function () {

        return Me.EnRoofLoopType
    }
}),
Object.defineProperty(t, "EnRoofLoopPositionType", {

    enumerable: !0,
    get: function () {

        return Me.EnRoofLoopPositionType
    }
})
}
