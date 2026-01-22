/**
 * Module: OpRenameRoom
 * Original ID: 116448
 * Exports: OpRenameRoom
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpRenameRoom = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(75631);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.OpRenameRoom = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n = this;
            e.isFuncDone = !0;
            var i = [];
            this.app.floorplan.scene.activeLayer.forEachFloor((function(e) {

                return !e.roomType  &&  i.push({

                    floor: e
                })
        })), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout).handleEstimateRoomType(i).then((function(i) {

        var o = n.app.transManager.startSession();
        i.forEach((function(e) {

            var t = n.app.transManager.createRequest(HSFPConstants.RequestType.ChangeRoomType, [e.floor, {

                    roomType: e.estimatedRoomType,
                    roomTypeDisplayName: e.estimatedRoomType
                }]);
        n.app.transManager.commit(t)
    })), o.commit();
var a = t.getRecommendedOperationTypes(t.getId());
e.recommendedOperationTypes = a, n.onFinish("success", e.reply, e)
})).catch((function() {

n.onFinish("fail", e.reply, e)
}))
}
}], [{

key: "getId",
value: function() {

    return c.OperationId.RenameRooms
}
}])
}(c.BaseOperation)
}
