/**
 * Module: CmdAddRoofByDrawing
 * Original ID: 248192
 * Exports: CmdAddRoofByDrawing
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAddRoofByDrawing = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589),
c = n(815362);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.CmdAddRoofByDrawing = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t))._params = e,
        n
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp().transManager,
            t = e.startSession(),
            n = {

                relations: []
            };
        this._params.roofs.forEach((function(t) {

            var a = t.drawingRegion.outerLoop;
            if (a) {

                var r = new c.Loop(u.HSCore.Util.Roof.mergeCurves(a.getAllCurves())),
                o = e.createRequest(HSFPConstants.RequestType.AddRoof, [{

                        meta: t.meta,
                        layer: t.layer,
                        loop: r,
                        roomHeight: u.HSCore.Util.Unit.ConvertMeterToCustom("mm", t.layer.height),
                        linkWallIds: [],
                        generatedType: u.HSCore.Model.ParametricRoofGeneratedTypeEnum.DRAW,
                        isPreview: !1,
                        updateParams: {

                            offset: 0
                        }
                }]);
        e.commit(o);
        var i = o.result;
        if (n.relations.push({

            drawingRegion: t.drawingRegion,
            roof: i
        }), t.drawingRegion.roof) {

        var s = e.createRequest(HSFPConstants.RequestType.DeleteRoof, [t.drawingRegion.roof]);
        e.commit(s)
    }
}
}));
var a = e.createRequest(HSFPConstants.RequestType.RoofsDrawing.UpdateRoofRelation, [n]);
e.commit(a), t.commit(), this.mgr.complete(this)
}
}, {

key: "getDescription",
value: function() {

    return "手动画化屋顶"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.RoofsDrawing
}
}])
}(HSApp.Cmd.Command)
}
