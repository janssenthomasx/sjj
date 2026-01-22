/**
 * Module: Handler
 * Original ID: 896919
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(122950);
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.leftMenuPlugin = void 0, this.app = void 0, this.context = void 0
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.context.app, this.context = e.context, this.registerCommands(), this.registerRequests(), this.leftMenuPlugin = e.dependencies[HSFPConstants.PluginType.LeftMenu], this._registerLeftMenuStrategies(), this._registerExSketch2dCmd(), this._registerExSketch2dReq()
        }
}, {

key: "_registerLeftMenuStrategies",
value: function() {

    var e = this;
    r.DataBuilder.getInstance().getStrategies().forEach((function(t) {

        e.leftMenuPlugin.registerStrategy(t)
    }))
}
}, {

key: "registerCommands",
value: function() {

    var e = HSApp.Sketch2d.Cmd,
    t = e.CmdDrawLines,
    n = e.CmdDrawRegularPolygon,
    o = e.CmdDrawCircle,
    a = e.CmdDrawRectangle,
    i = e.CmdDelete,
    r = e.CmdMovePoint,
    l = e.CmdMoveCurve,
    s = e.CmdMoveFaces,
    c = e.CmdChangeArcSagitta,
    u = e.CmdChangeCircleRadius,
    d = e.CmdConvertLineToArc,
    p = e.CmdOffsetTool,
    g = e.CmdCopyFaces,
    m = e.CmdAxialArray,
    h = e.CmdLinearArray,
    f = e.CmdDrawFillet,
    v = e.CmdAddGuideLines,
    y = e.CmdClearGuideLines;
    this.app.cmdManager.register([
        [HSFPConstants.CommandType.Sketch2d.DrawLines, t],
        [HSFPConstants.CommandType.Sketch2d.DrawRectangle, a],
        [HSFPConstants.CommandType.Sketch2d.DrawRegularPolygon, n],
        [HSFPConstants.CommandType.Sketch2d.DrawCircle, o],
        [HSFPConstants.CommandType.Sketch2d.Delete, i],
        [HSFPConstants.CommandType.Sketch2d.MovePoint, r],
        [HSFPConstants.CommandType.Sketch2d.MoveCurve, l],
        [HSFPConstants.CommandType.Sketch2d.MoveFaces, s],
        [HSFPConstants.CommandType.Sketch2d.ChangeCircleRadius, u],
        [HSFPConstants.CommandType.Sketch2d.ChangeArcSagitta, c],
        [HSFPConstants.CommandType.Sketch2d.ConvertLineToArc, d],
        [HSFPConstants.CommandType.Sketch2d.OffsetTool, p],
        [HSFPConstants.CommandType.Sketch2d.CopyFaces, g],
        [HSFPConstants.CommandType.Sketch2d.AxialArray, m],
        [HSFPConstants.CommandType.Sketch2d.LinearArray, h],
        [HSFPConstants.CommandType.Sketch2d.DrawFillet, f],
        [HSFPConstants.CommandType.Sketch2d.AddGuideLines, v],
        [HSFPConstants.CommandType.Sketch2d.ClearGuideLines, y]
    ])
}
}, {

key: "registerRequests",
value: function() {

    var e = HSApp.Sketch2d.Request,
    t = e.ChangeArcSagittaRequest,
    n = e.ChangeCircleRadiusRequest,
    o = e.ConvertLineToArcRequest,
    a = e.CopyFacesRequest,
    i = e.DeleteFaceRequest,
    r = e.DeletePointReuqest,
    l = e.DeleteCurveRequest,
    s = e.DrawLinesRequest,
    c = e.DrawRectangleRequest,
    u = e.DrawCircleRequest,
    d = e.DrawRegularPolygonRequest,
    p = e.MoveCurveRequest,
    g = e.MovePointRequest,
    m = e.MoveFacesRequest,
    h = e.OffsetPathRequest,
    f = e.ArrayRequest,
    v = e.AxialArrayRequest,
    y = e.LinearArrayRequest,
    b = e.FilletRequest,
    _ = e.AddGuideLineRequest,
    S = e.DeleteGuideLineRequest;
    this.app.transManager.register([
        [HSFPConstants.RequestType.Sketch2d.DrawRectangle, c],
        [HSFPConstants.RequestType.Sketch2d.DrawLines, s],
        [HSFPConstants.RequestType.Sketch2d.DrawRegularPolygon, d],
        [HSFPConstants.RequestType.Sketch2d.DrawCircle, u],
        [HSFPConstants.RequestType.Sketch2d.DeletePoint, r],
        [HSFPConstants.RequestType.Sketch2d.DeleteCurve, l],
        [HSFPConstants.RequestType.Sketch2d.DeleteFace, i],
        [HSFPConstants.RequestType.Sketch2d.MovePoint, g],
        [HSFPConstants.RequestType.Sketch2d.MoveCurve, p],
        [HSFPConstants.RequestType.Sketch2d.MoveFaces, m],
        [HSFPConstants.RequestType.Sketch2d.ChangeCircleRadius, n],
        [HSFPConstants.RequestType.Sketch2d.ChangeArcSagitta, t],
        [HSFPConstants.RequestType.Sketch2d.ConvertLineToArc, o],
        [HSFPConstants.RequestType.Sketch2d.CopyFaces, a],
        [HSFPConstants.RequestType.Sketch2d.OffsetPath, h],
        [HSFPConstants.RequestType.Sketch2d.Array, f],
        [HSFPConstants.RequestType.Sketch2d.AxialArray, v],
        [HSFPConstants.RequestType.Sketch2d.LinearArray, y],
        [HSFPConstants.RequestType.Sketch2d.DrawFillet, b],
        [HSFPConstants.RequestType.Sketch2d.AddGuideLine, _],
        [HSFPConstants.RequestType.Sketch2d.DeleteGuideLine, S]
    ])
}
}, {

key: "_registerExSketch2dCmd",
value: function() {

    var e = HSApp.ExtraordinarySketch2d.Cmd,
    t = e.CmdMoveFaces,
    n = e.CmdMoveCurve,
    o = e.CmdMovePoint,
    a = e.CmdConvertLineToArc,
    i = e.CmdDelete,
    r = e.CmdChangeCircleRadius,
    l = e.CmdChangeArcSagitta,
    s = e.CmdDrawFillet,
    c = HSFPConstants.CommandType.ExtraordinarySketch2d,
    u = c.ConvertLineToArc,
    d = c.MoveFaces,
    p = c.MoveCurve,
    g = c.MovePoint,
    m = c.Delete,
    h = c.ChangeCircleRadius,
    f = c.ChangeArcSagitta,
    v = c.DrawFillet;
    this.app.cmdManager.register([
        [u, a],
        [d, t],
        [p, n],
        [g, o],
        [m, i],
        [h, r],
        [f, l],
        [v, s]
    ])
}
}, {

key: "_registerExSketch2dReq",
value: function() {

    var e = HSApp.ExtraordinarySketch2d.Request,
    t = e.MoveFacesRequest,
    n = e.MoveCurveRequest,
    o = e.MovePointRequest,
    a = e.ConvertLineToArcRequest,
    i = e.DeleteRequest,
    r = e.ChangeCircleRadiusRequest,
    l = e.ChangeArcSagittaRequest,
    s = e.DrawFilletRequest,
    c = HSFPConstants.RequestType.ExtraordinarySketch2d,
    u = c.MoveFaces,
    d = c.MoveCurve,
    p = c.MovePoint,
    g = c.ConvertLineToArc,
    m = c.Delete,
    h = c.ChangeCircleRadius,
    f = c.ChangeArcSagitta,
    v = c.DrawFillet;
    this.app.transManager.register([
        [g, a],
        [u, t],
        [d, n],
        [p, o],
        [m, i],
        [h, r],
        [f, l],
        [v, s]
    ])
}
}])
}()
}
