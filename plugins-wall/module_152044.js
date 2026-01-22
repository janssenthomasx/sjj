/**
 * Module: module_152044
 * Original ID: 152044
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(190278),
    u = n(346661),
    d = n(905009),
    p = n(597540),
    g = n(265166),
    h = n(109090),
    f = n(981504),
    m = n(498571),
    v = n(540732),
    y = n(885587),
    A = n(984655),
    C = n(416421),
    S = n(692772),
    w = n(444630),
    _ = n(307167),
    M = n(264423),
    b = n(4217),
    P = n(427375),
    x = n(868250),
    E = n(877698),
    k = n(613331),
    H = n(400254),
    T = n(171976),
    I = n(172532),
    R = i(n(50970)),
    F = i(n(913190)),
    L = i(n(957753)),
    D = i(n(946950)),
    B = n(129749),
    W = n(793893),
    U = n(340028),
    O = n(783403),
    N = n(465817),
    z = n(772548),
    V = n(749328),
    G = n(530199),
    j = n(235561),
    q = n(329325),
    Q = n(280245),
    K = n(785261),
    Y = n(771581),
    J = n(764322),
    X = n(627770),
    Z = n(439503),
    $ = n(644658),
    ee = n(201532),
    te = n(156013),
    ne = n(848547),
    ie = n(490541),
    ae = n(439182),
    oe = n(247665),
    re = n(95419),
    le = n(951715),
    se = n(501400),
    ce = n(313424),
    ue = i(n(907095));

    function de(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, pe() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function pe() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (pe = function() {

    return !!e
})()
}
var ge = n(273908).CmdApplyToAllFace,
he = n(648325).ApplyToAllWallFaceMoldingRequest,
fe = n(725843).ApplyToAllWallFacePaperRequest,
me = n(868252).ApplyToAllBeamFacePaperRequest,
ve = n(889977).EditWallFacePaperRequest,
ye = function(e) {

    function t() {

        return (0, a.default)(this, t),
        de(this, t, [{

                name: "wall editing",
                description: "Process wall edit commands and its gizmos.",
                dependencies: [HSFPConstants.PluginType.Ngmmixpaint]
            }])
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.CreateFreeformNGWall, c.CmdCreateFreeformNGWall],
                [HSFPConstants.CommandType.MoveNGWall, u.CmdMoveNGWall],
                [HSFPConstants.CommandType.MoveNGWallPoint, C.CmdMoveNGWallPoint],
                [HSFPConstants.CommandType.DeleteNGWall, d.CmdDeleteNGWall],
                [HSFPConstants.CommandType.DeleteNGWalls, p.CmdDeleteNGWalls],
                [HSFPConstants.CommandType.SplitNGWall, w.CmdSplitNGWall],
                [HSFPConstants.CommandType.MergeNGWallOnPoint, b.CmdMergeNGWallOnPoint],
                [HSFPConstants.CommandType.MergeWall, P.CmdMergeWall],
                [HSFPConstants.CommandType.AlignWall, x.CmdAlignWall],
                [HSFPConstants.CommandType.ChangeNGWallType, q.CmdChangeWallType],
                [HSFPConstants.CommandType.FreeCutWall, _.CmdFreeCutWall],
                [HSFPConstants.CommandType.CutWall, M.CmdCutWall],
                [HSFPConstants.CommandType.CreateRectNGWalls, H.CmdCreateRectWalls],
                [HSFPConstants.CommandType.ChangeWallSagitta, D.default],
                [HSFPConstants.CommandType.ResizeWalls, T.CmdResizeWalls],
                [HSFPConstants.CommandType.ChangeWallsWidth, I.CmdChangeWallsWidth],
                [HSFPConstants.CommandType.ChangeWallAutoConnect, R.default],
                [HSFPConstants.CommandType.HideWall, L.default],
                [HSFPConstants.CommandType.ToArcWall, F.default],
                [HSFPConstants.CommandType.ChangeFaceMoldingType, HSFPConstants.CommandType.OpenIndependentPanel, E.changeMoldingTypeAdapter],
                [HSFPConstants.CommandType.ChangeFaceMoldingTexture, HSFPConstants.CommandType.OpenIndependentPanel, k.changeMoldingTextureAdapter],
                [HSFPConstants.CommandType.AddFaceMolding, O.CmdAddFaceMolding],
                [HSFPConstants.CommandType.DeleteFaceMolding, N.CmdDeleteFaceMolding],
                [HSFPConstants.CommandType.ApplyMoldingToAllFace, ge],
                [HSFPConstants.CommandType.ClearFacesMolding, B.CmdClearFacesMolding],
                [HSFPConstants.CommandType.ApplyMoldingToAllRoomFace, W.CmdApplyToAllRoomFace]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.MoveNGWall, g.MoveNGWallRequest],
            [HSFPConstants.RequestType.MoveTGWall, h.MoveTgWallRequest],
            [HSFPConstants.RequestType.MoveTGWallPoint, f.MoveTGWallPointRequest],
            [HSFPConstants.RequestType.DeleteNGWall, m.DeleteNGWallRequest],
            [HSFPConstants.RequestType.DeleteTGWall, v.DeleteTGWallRequest],
            [HSFPConstants.RequestType.DeleteTGWalls, y.DeleteTGWallsRequest],
            [HSFPConstants.RequestType.DeleteNGWalls, A.DeleteNGWallsRequest],
            [HSFPConstants.RequestType.MoveNGWallPoint, S.MoveNGWallPointRequest],
            [HSFPConstants.RequestType.AddWallFaceMolding, z.AddFaceMoldingRequest],
            [HSFPConstants.RequestType.DeleteWallFaceMolding, V.DeleteFaceMoldingRequest],
            [HSFPConstants.RequestType.ChangeFaceMoldingTexture, G.ChangeFaceMoldingTextureRequest],
            [HSFPConstants.RequestType.ChangeWallMoldingType, j.ChangeMoldingTypeRequest],
            [HSFPConstants.RequestType.ApplyToAllWallFaceMolding, he],
            [HSFPConstants.RequestType.ApplyToAllRoomWallFaceMolding, U.ApplyToAllRoomWallFaceMoldingRequest],
            [HSFPConstants.RequestType.ApplyToAllWallFacePaper, fe],
            [HSFPConstants.RequestType.ApplyToAllBeamFacePaper, me],
            [HSFPConstants.RequestType.EditWallFacePaper, ve],
            [HSFPConstants.RequestType.CreateRectWalls, Q.CreateRectWallsRequest],
            [HSFPConstants.RequestType.CreateFreeformNGWall, K.CreateFreeformNGWallRequest],
            [HSFPConstants.RequestType.SplitNGWall, Y.SplitNGWallRequest],
            [HSFPConstants.RequestType.FreeCutWall, J.FreeCutWallRequest],
            [HSFPConstants.RequestType.CutWall, X.CutWallRequest],
            [HSFPConstants.RequestType.MergeWallOnPoint, Z.MergeWallOnPointRequest],
            [HSFPConstants.RequestType.MergeWall, $.MergeWallRequest],
            [HSFPConstants.RequestType.ChangeWallType, ee.ChangeWallTypeRequest],
            [HSFPConstants.RequestType.ChangeTGWallType, te.ChangeTGWallTypeRequest],
            [HSFPConstants.RequestType.ResizeWalls, re.ResizeWallsRequest],
            [HSFPConstants.RequestType.ChangeWallsWidth, le.ChangeWallsWidthRequest],
            [HSFPConstants.RequestType.ChangeWallAutoConnect, ue.default],
            [HSFPConstants.RequestType.ResizeTgWalls, se.ResizeTgWallsRequest],
            [HSFPConstants.RequestType.ChangeToArcWall, oe.ChangeToArcWallRequest],
            [HSFPConstants.RequestType.ChangeWallSagitta, ie.ChangeWallSagittaRequest],
            [HSFPConstants.RequestType.ChangeTgWallCurve, ae.ChangeTgWallCurveRequest],
            [HSFPConstants.RequestType.ChangeWallCurve, ne.ChangeWallCurveRequest]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "registerWallEditHandler",
value: function(e) {

    ce.WallEditHook.getInstance().addHandler(e)
}
}, {

key: "unRegisterWallEditHandler",
value: function(e) {

    ce.WallEditHook.getInstance().removeHandler(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.WallEdit, ye)
}
