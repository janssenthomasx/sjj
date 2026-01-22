/**
 * Module: module_57640
 * Original ID: 57640
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t)).entity = e,
        n.app = HSApp.App.getApp(),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this.app.floorplan,
            n = [],
            a = [];
            t.forEachOpening((function(t) {

                t instanceof c.HSCore.Model.Door  &&  t.id  ! ==   e.entity.id  &&  (n.push(t), a.push(t.hostFace))
            }));
        HSApp.PaintPluginHelper.Util.MixPaintUtil.disconnectFaceGroupWithPrompt(a, {

            type: "doorstone",
            includeWallFaceGroup: !0,
            includeFloorGroup: !0
        }, this.applyRequest.bind(this), n)  ||  this.applyRequest(n)
}
}, {

key: "applyRequest",
value: function(e) {

    var t = this.entity.bottomFaceMaterial.clone(),
    n = this.app.transManager.createRequest(HSFPConstants.RequestType.ApplyDoorStoneToAllDoorsRequest, [e, t]);
    this.app.transManager.commit(n), LiveHint.show(ResourceManager.getString("plugin_contentstyler_door_stone_applied_all"), 3e3, void 0, {

        canclose: !0
    })
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "过门石应用到其他门"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.CompositeCommand)
}
