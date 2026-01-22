/**
 * Module: CmdEditMaterial
 * Original ID: 833730
 * Exports: CmdEditMaterial
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditMaterial = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
g = HSApp.Util.Core.define("hsw.plugin.doorstone"),
h = t.CmdEditMaterial = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t)).entity = e,
        r.faceType = n  ||  c.HSCore.Material.Util.getFaceType(e),
        r._app = HSApp.App.getApp(),
        r.contextualToolPlugin = i,
        r.signalTextureLoadSuccess = o,
        r.PaintCmdMessageEnum = HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum,
        r
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getSelectedPicutureMaterialData",
        value: function() {

            var e = c.HSCore.Material.Util.getEntityMaterial(this.entity, this.faceType);
            return e  ||  {
            }
    }
}, {

key: "onExecute",
value: function() {
}
}, {

key: "onReceive",
value: function(e, t) {

    var n = {
    },
i = e;
switch (e) {

    case this.PaintCmdMessageEnum.material:
    this.createRequest(e, t), this.faceType   == =  c.HSCore.Model.RoomSurfaceTypeEnum.ceiling  &&  (n.entity = this.entity, n.ceilingHeight = c.HSCore.Util.Room.computeCeilingHeight(this.entity, t), i = "ceilingHeight");
    break;
    case this.PaintCmdMessageEnum.rotation:
    case this.PaintCmdMessageEnum.offset:
    case this.PaintCmdMessageEnum.backgroundMaterial:
    case this.PaintCmdMessageEnum.editMaterial:
    case this.PaintCmdMessageEnum.resetPavingPoint:
    case this.PaintCmdMessageEnum.clearMaterial:
    case g.EditDoorStoneMessageEnum.resetDoorStone:
    this.createRequest(e, t)
}
return [i, n]
}
}, {

key: "createRequest",
value: function(e, t) {

    if (this.entity) {

        var n = {

            msg: e,
            data: t,
            contextualToolPlugin: this.contextualToolPlugin,
            signalTextureLoadSuccess: this.signalTextureLoadSuccess
        },
    i = [this.entity, this.faceType, n],
    a = this._app.transManager.startSession();
    if (e   == =  this.PaintCmdMessageEnum.material  &&  this.entity instanceof c.HSCore.Model.Face  &&  !c.HSCore.Util.FaceGroup.isFaceGroup(this.entity)) {

        var o = [this.entity],
        r = this._app.transManager.createRequest(HSFPConstants.RequestType.ApplyAutoFaceGroupMixPaint, [o]);
        this._app.transManager.commit(r)
    }
var l = this._app.transManager.createRequest(HSFPConstants.RequestType.EditMaterial, i);
this._app.transManager.commit(l), a.commit()
}
}
}, {

key: "getDescription",
value: function() {

    return "编辑材质"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command);
p.CmdEditMaterial = h
}
