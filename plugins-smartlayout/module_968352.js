/**
 * Module: module_968352
 * Original ID: 968352
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(688200),
    u = n(996852),
    d = n(406323),
    p = n(348642),
    g = n(716332),
    m = n(839512),
    h = n(948450),
    f = n(700418),
    v = n(177676),
    y = n(394069),
    b = n(866153),
    _ = n(571299),
    S = n(483367),
    w = n(955741),
    C = n(466835),
    k = n(880925),
    x = n(356876),
    P = n(829407),
    E = n(284949),
    T = n(29969),
    M = n(310727),
    A = n(701359),
    R = n(735781),
    H = n(470958),
    I = n(623402),
    D = n(186573),
    O = n(799393);

    function L(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, B() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function B() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (B = function() {

    return !!e
})()
}
var F = function(e) {

    function t() {

        return (0, a.default)(this, t),
        L(this, t, [{

                name: "structure edit",
                description: "process structure edit commands and its gizmos.",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.AddStructure, c.CmdAddStructure],
                [HSFPConstants.CommandType.MoveStructure, m.CmdMoveStructure],
                [HSFPConstants.CommandType.MoveBeam, h.CmdMoveBeam],
                [HSFPConstants.CommandType.RotateStructure, f.CmdRotateStructure],
                [HSFPConstants.CommandType.RotateBeam, v.CmdRotateBeam],
                [HSFPConstants.CommandType.CopyPasteStructure, y.CmdCopyPasteStructure],
                [HSFPConstants.CommandType.CopyPasteBeam, b.CmdCopyPasteBeam],
                [HSFPConstants.CommandType.DeleteStructure, p.CmdDeleteStructure],
                [HSFPConstants.CommandType.DeleteBeam, g.CmdDeleteBeam],
                [HSFPConstants.CommandType.ChangeStructureMode, u.CmdChangeStructureMode],
                [HSFPConstants.CommandType.ChangeBeamType, d.CmdChangeBeamType],
                [HSFPConstants.CommandType.ResizeStructure, _.CmdResizeStructure],
                [HSFPConstants.CommandType.ResizeBeam, S.CmdResizeBeam]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.AddStructure, w.AddStructureRequest],
            [HSFPConstants.RequestType.MoveStructure, T.MoveStructureRequest],
            [HSFPConstants.RequestType.MoveBeam, M.MoveBeamRequest],
            [HSFPConstants.RequestType.RotateStructure, A.RotateStructureRequest],
            [HSFPConstants.RequestType.RotateBeam, R.RotateBeamRequest],
            [HSFPConstants.RequestType.CopyPasteStructure, H.CopyPasteStructureRequest],
            [HSFPConstants.RequestType.CopyPasteBeam, I.CopyPasteBeamRequest],
            [HSFPConstants.RequestType.DeleteStructure, P.DeleteStructureRequest],
            [HSFPConstants.RequestType.DeleteBeam, E.DeleteBeamRequest],
            [HSFPConstants.RequestType.ChangeStructureMode, k.ChangeStructureModeRequest],
            [HSFPConstants.RequestType.ChangeBeamType, x.ChangeBeamTypeRequest],
            [HSFPConstants.RequestType.AddBeam, C.AddBeamRequest],
            [HSFPConstants.RequestType.ResizeStructure, D.ResizeStructureRequest],
            [HSFPConstants.RequestType.ResizeBeam, O.ResizeBeamRequest]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Structure, F)
}
