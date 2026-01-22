/**
 * Module: module_727525
 * Original ID: 727525
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(736073)),
    u = a(n(439151)),
    p = a(n(69833)),
    d = a(n(881944)),
    g = a(n(889127)),
    f = a(n(247453)),
    m = a(n(799567)),
    h = a(n(173526)),
    y = a(n(680089)),
    v = a(n(818300)),
    C = n(979634),
    _ = n(471593),
    S = a(n(415594)),
    b = n(433805),
    M = n(24644),
    P = a(n(988244)),
    x = a(n(469714)),
    w = a(n(83312)),
    T = a(n(777035)),
    H = n(557333),
    k = n(938282),
    E = a(n(409156)),
    R = a(n(357612)),
    A = a(n(939955)),
    I = a(n(251766)),
    z = a(n(624890)),
    O = a(n(338155)),
    F = a(n(750144)),
    B = a(n(698040)),
    D = a(n(309354)),
    N = a(n(333993)),
    L = n(518193),
    U = a(n(927354)),
    V = a(n(726209)),
    W = a(n(616561)),
    j = a(n(445263)),
    q = a(n(929744)),
    G = a(n(796914)),
    Y = a(n(653546)),
    X = a(n(213579)),
    Z = a(n(437232)),
    K = a(n(748689)),
    $ = a(n(649670)),
    J = a(n(77999)),
    Q = a(n(628118)),
    ee = n(352700),
    te = n(992535),
    ne = a(n(257546)),
    ae = n(35183),
    oe = a(n(430213)),
    ie = a(n(722111)),
    re = a(n(558380)),
    le = a(n(711629)),
    se = a(n(639508)),
    ce = a(n(573909)),
    ue = a(n(130523)),
    pe = a(n(882813)),
    de = a(n(721945)),
    ge = n(518313),
    fe = n(350383),
    me = n(161789),
    he = n(862898),
    ye = n(991793),
    ve = n(632048),
    Ce = n(472611),
    _e = n(934901);

    function Se(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, be() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function be() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (be = function() {

    return !!e
})()
}
var Me = function(e) {

    function t() {

        return (0, o.default)(this, t),
        Se(this, t, [{

                name: "content editing",
                description: "Process content edit commands.",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.AddProduct, c.default],
                [HSFPConstants.CommandType.DeleteContent, u.default],
                [HSFPConstants.CommandType.DisplayAllContent, p.default],
                [HSFPConstants.CommandType.DisplayContent, d.default],
                [HSFPConstants.CommandType.DisplayContents, g.default],
                [HSFPConstants.CommandType.DuplicateContent, f.default],
                [HSFPConstants.CommandType.FlipContent, m.default],
                [HSFPConstants.CommandType.FlipOpening, h.default],
                [HSFPConstants.CommandType.MoveContent, y.default],
                [HSFPConstants.CommandType.MoveContents, v.default],
                [HSFPConstants.CommandType.MoveParametricBackgroundWall, C.CmdMoveParametricBackgroundWall],
                [HSFPConstants.CommandType.MoveNCPBackgroundWallUnit, _.CmdMoveNCPBackgroundWallUnit],
                [HSFPConstants.CommandType.ReplaceContent, S.default],
                [HSFPConstants.CommandType.RotateContent, b.CmdRotateContent],
                [HSFPConstants.CommandType.RotateContents, M.CmdRotateContents],
                [HSFPConstants.CommandType.CmdRequestWrap, P.default],
                [HSFPConstants.CommandType.CreateParametricCeiling, x.default],
                [HSFPConstants.CommandType.CmdAlign, w.default],
                [HSFPConstants.CommandType.CmdContentArray, T.default],
                [HSFPConstants.CommandType.CmdContentArcArray, H.CmdContentArcArray],
                [HSFPConstants.CommandType.ApplyParamsToAllOpening, ue.default],
                [HSFPConstants.CommandType.EditParametricBackgroundWallIsAutoFit, ge.CmdEditParametricBackgroundWallIsAutoFit],
                [HSFPConstants.CommandType.CmdReplaceZooWeeRRModel, k.CmdReplaceZooWeeRRModel],
                [HSFPConstants.CommandType.MoveInHardDecoration, he.CmdMoveInHardDecoration],
                [HSFPConstants.CommandType.MoveNCPBgWallInWFA, ye.CmdMoveNCPBgWallInWFA],
                [HSFPConstants.CommandType.RotateInHardDecoration, ve.CmdRotateInHardDecoration],
                [HSFPConstants.CommandType.ResizeInHardDecoration, Ce.CmdResizeInHardDecoration]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.AddAssembly, E.default],
            [HSFPConstants.RequestType.AddBayWindow, R.default],
            [HSFPConstants.RequestType.AddContentNew, I.default],
            [HSFPConstants.RequestType.AddContent, A.default],
            [HSFPConstants.RequestType.PlaceSoftCloth, re.default],
            [HSFPConstants.RequestType.RestoreSoftCloth, le.default],
            [HSFPConstants.RequestType.AddCornerFlatWindow, z.default],
            [HSFPConstants.RequestType.AddCornerWindow, O.default],
            [HSFPConstants.RequestType.AddPAssemblyPackage, F.default],
            [HSFPConstants.RequestType.AddPAssembly, B.default],
            [HSFPConstants.RequestType.AddPOrdinaryWindow, D.default],
            [HSFPConstants.RequestType.AddProduct, N.default],
            [HSFPConstants.RequestType.DeleteAssembly, U.default],
            [HSFPConstants.RequestType.DeleteContent, V.default],
            [HSFPConstants.RequestType.DeleteCornerWindow, W.default],
            [HSFPConstants.RequestType.DeleteCustomizedCabinet, j.default],
            [HSFPConstants.RequestType.DeleteCustomizedModel, q.default],
            [HSFPConstants.RequestType.DeleteNgmOpening, G.default],
            [HSFPConstants.RequestType.DeletePAssembly, Y.default],
            [HSFPConstants.RequestType.DeleteProduct, X.default],
            [HSFPConstants.RequestType.DisplayContent, Z.default],
            [HSFPConstants.RequestType.FlipContent, K.default],
            [HSFPConstants.RequestType.GroupContents, $.default],
            [HSFPConstants.RequestType.MoveContentRequest, J.default],
            [HSFPConstants.RequestType.MoveCeilingContentRequest, Q.default],
            [HSFPConstants.RequestType.MoveParamrtricBackgroundWallRequest, ee.MoveParamrtricBackgroundWallRequest],
            [HSFPConstants.RequestType.MoveNCPBackgroundWallUnitRequest, te.MoveNCPBackgroundWallUnitRequest],
            [HSFPConstants.RequestType.ReplaceProduct, ne.default],
            [HSFPConstants.RequestType.RotateContent, ae.RotateContentRequest],
            [HSFPConstants.RequestType.UngroupContents, oe.default],
            [HSFPConstants.RequestType.DistributionContents, L.HSApp.Request.Implement.DistributionContentsRequest],
            [HSFPConstants.RequestType.OverwriteEntityRequest, ie.default],
            [HSFPConstants.RequestType.FlipOpeningRequest, se.default],
            [HSFPConstants.RequestType.AddProxyModelRequest, ce.default],
            [HSFPConstants.RequestType.ApplyParamsToAllOpeningRequest, pe.default],
            [HSFPConstants.RequestType.DeletePlatform, de.default],
            [HSFPConstants.RequestType.EditParametricBackgroundWallIsAutoFit, fe.EditParametricBackgroundWallIsAutoFitRequest],
            [HSFPConstants.RequestType.AddMeshContent, me.AddMeshContentRequest],
            [HSFPConstants.RequestType.TransformInHardDecoration, _e.TransformInHardDecorationRequest]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(L.HSApp.Plugin.IPlugin);
L.HSApp.Plugin.registerPlugin("hsw.plugin.ContentEdit.Plugin", Me)
}
