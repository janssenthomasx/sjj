/**
 * Module: GeometryFactory
 * Original ID: 32002
 * Exports: GeometryFactory
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GeometryFactory = void 0;
const i = o(62193),
n = o(1316),
r = o(13264),
a = o(99856),
s = o(79668),
l = o(17123),
c = o(50265),
d = o(81634),
h = o(97088),
u = o(96482),
g = o(69712),
p = o(99044),
f = o(79699),
m = o(36851),
y = o(2164),
_ = o(44540),
C = o(47391),
S = o(7782),
P = o(21766),
E = o(75806),
M = o(91808),
v = o(61526),
b = o(2066),
T = o(36881),
x = o(55944),
I = o(78453),
w = o(63417),
D = o(62947),
H = o(90241),
O = o(49449),
L = o(81063),
F = o(17004),
R = o(61602);
t.GeometryFactory = class {

    createViewModel(e, t, o) {

        let A = null;
        const B = HSConstants.ModelClass;
        switch (e.Class) {

            case B.Layer:
            A = new i.Layer(e, t, o);
            break;
            case B.NgWindow:
            A = new S.Window(e, t, o);
            break;
            case B.NgHole:
            case B.NgDoor:
            A = new r.Hole(e, t, o);
            break;
            case B.Scene:
            A = new n.Scene(e, t, o);
            break;
            case B.NgBaseboard:
            case B.NgCornice:
            case B.NgWallBoardWaistLine:
            case B.NgWallBoardBaseboard:
            case B.Mitre:
            A = new a.WallMolding(e, t, o);
            break;
            case B.NgPocket:
            A = new s.Pocket(e, void 0, t, o);
            break;
            case B.NgCornerWindow:
            case B.NgCornerFlatWindow:
            case B.NgBayWindow:
            case B.NgPOrdinaryWindow:
            A = new l.CornerWindow(e, t, o);
            break;
            case B.NgPMolding:
            A = new u.PMolding(e, t, o);
            break;
            case B.DSweep:
            A = new v.DSweep(e, t, o);
            break;
            case B.NgPSegmentLoft:
            A = new g.PSegmentLoft(e, t, o);
            break;
            case B.NgPExtruding:
            A = new p.PExtruding(e, t, o);
            break;
            case B.NgPBox:
            A = new f.PBox(e, t, o);
            break;
            case B.NgPContent:
            A = new m.PContent(e, t, o);
            break;
            case B.NgPAssembly:
            case B.NgPSlidingDoor:
            case B.NgPSlidingDoorLeaf:
            A = new y.PAssembly(e, t, o);
            break;
            case B.NgCustomizedModel:
            case B.NgBeam:
            case B.NgColumn:
            case B.NgObstacle:
            case B.NgFlue:
            case B.NgSewerPipe:
            case B.CustomizedBackgroundWall:
            case B.CustomizedCeilingModel:
            case B.CustomizedPlatform:
            A = new d.CustomizedModel(e, t, o);
            break;
            case B.NCustomizedCeilingModel:
            case B.NCustomizedParametricCeiling:
            case B.NCustomizedParametricRoof:
            case B.NCustomizedParametricStairs:
            case B.NCustomizedParametricBackgroundWall:
            case B.NCPBackgroundWallUnit:
            case B.NCPBackgroundWallSubpart:
            case B.NCustomizedBackgroundWall:
            case B.NCustomizedPlatform:
            case B.ParametricContentBase:
            case B.ParametricCurtain:
            case B.ParametricBathroomCabinet:
            case B.ParametricContentSubpart:
            A = new w.NCustomizedFeatureModel(e, t, o);
            break;
            case B.ParametricOpening:
            case B.ParametricDoor:
            A = new I.ParametricOpening(e, t, o);
            break;
            case B.NCPBackgroundWallContent:
            case B.ParametricModelContent:
            A = new F.NCPContent(e, t, o);
            break;
            case B.NgContent:
            case B.NgCurtain:
            A = new c.Content(e, t, o);
            break;
            case B.NgSoftCloth:
            A = new _.SoftCloth(e, t, o);
            break;
            case B.DOpening:
            case B.DAssembly:
            case B.DMolding:
            A = new y.PAssembly(e, t, o);
            break;
            case B.CustomizedPMModel:
            A = new h.CustomizedPMModel(e, t, o);
            break;
            case B.DExtruding:
            A = new M.DExtruding(e, t, o);
            break;
            case B.DContent:
            A = new C.DContent(e, t, o);
            break;
            case B.DHole:
            A = new P.DHole(e, t, o);
            break;
            case B.DWindow:
            A = new x.DWindow(e, t, o);
            break;
            case B.NgParametricWindowSill:
            A = new T.WindowSill(e, void 0, t, o);
            break;
            case B.GussetGroup:
            A = new E.GussetGroup(e, t, o);
            break;
            case B.NgFace:
            case B.NgCeiling:
            case B.NgFloor:
            A = new b.TgFaceGeometry(e, t, o);
            break;
            case B.ConcealedWork:
            A = new D.ConcealedWork(e, t, o);
            break;
            case B.ConcealedWorkTubeTree:
            A = new H.ConcealedWorkTubeTree(e, t, o);
            break;
            case B.ConcealedWorkTube:
            A = new O.ConcealedWorkTube(e, t, o);
            break;
            case B.ConcealedWorkNode:
            A = new L.JunctionBox(e, t, o);
            break;
            case B.MeshContent:
            A = new R.MeshContent(e, t, o)
        }
    return A
}
}
}
