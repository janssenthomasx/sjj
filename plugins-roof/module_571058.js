/**
 * Module: module_571058
 * Original ID: 571058
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = a(n(704795)),
    c = a(n(974840)),
    d = a(n(217863)),
    p = a(n(157715)),
    f = a(n(495690)),
    g = n(178682),
    h = n(476644),
    v = n(40202),
    m = n(321247),
    y = n(413590),
    S = a(n(789607)),
    b = a(n(984462)),
    _ = a(n(493453)),
    C = n(298054),
    k = a(n(808697)),
    P = n(256255),
    w = n(937718),
    M = n(400460),
    x = n(575302);

    function H(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, R() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function R() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (R = function() {

    return !!e
})()
}
var E = function(e) {

    function t() {

        return (0, r.default)(this, t),
        H(this, t, [{

                name: "molding editing",
                description: "Process molding edit commands.",
                dependencies: []
            }])
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.AddWallMolding, u.default],
                [HSFPConstants.CommandType.ChangeMoldingAutoFit, c.default],
                [HSFPConstants.CommandType.ChangeMoldingHeight, d.default],
                [HSFPConstants.CommandType.ChangeMoldingOffset, p.default],
                [HSFPConstants.CommandType.ChangeMoldingWidth, f.default],
                [HSFPConstants.CommandType.ResetWallMolding, k.default],
                [HSFPConstants.CommandType.DeleteMitreMolding, g.CmdDeleteMitreMolding],
                [HSFPConstants.CommandType.CutMolding, h.CmdCutMolding],
                [HSFPConstants.CommandType.ConnectMolding, v.CmdConnectMolding]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.AddWallMolding, m.AddWallMoldingRequest],
            [HSFPConstants.RequestType.AddMiterMolding, y.AddMitreMoldingRequest],
            [HSFPConstants.RequestType.ChangeMoldingTexture, S.default],
            [HSFPConstants.RequestType.ChangeMoldingType, b.default],
            [HSFPConstants.RequestType.ChangeMoldingSize, _.default],
            [HSFPConstants.RequestType.ChangeMoldingOffset, P.ChangeMoldingOffsetRequest],
            [HSFPConstants.RequestType.ChangeMoldingAutofit, w.ChangeMoldingAutofitRequest],
            [HSFPConstants.RequestType.DeleteMitreMolding, C.DeleteMitreMoldingRequest],
            [HSFPConstants.RequestType.CutMolding, M.CutMoldingRequest],
            [HSFPConstants.RequestType.ConnectMolding, x.ConnectMoldingRequest]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.MoldingEdit.Plugin", E)
}
