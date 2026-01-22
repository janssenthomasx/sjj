/**
 * Module: module_957753
 * Original ID: 957753
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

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
        return (0, a.default)(this, t),
        (n = c(this, t, [e])).cowall = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            HSApp.Selection.Manager.unselect(this.cowall), this.cowall.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.cowall.partner  &&  this.cowall.partner.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), 1   == =  Object.keys(this.cowall.from.parents).length  &&  this.cowall.from.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), 1   == =  Object.keys(this.cowall.to.parents).length  &&  this.cowall.to.setFlagOn(HSCore.Model.EntityFlagEnum.hidden);
            var e = function(e) {

                if (e) {

                    var t = HSCore.Util.Wall.getRoomWallIn(e);
                    t  &&  t.onEntityDirty()
                }
        };
    this.cowall.updateConnectedEdges(), e(this.cowall), e(this.cowall.partner), this.mgr.complete(this)
}
}, {

key: "onUndo",
value: function() {

    this.cowall.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.cowall.from.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.cowall.to.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.cowall.partner  &&  this.cowall.partner.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.cowall.updateConnectedEdges()
}
}, {

key: "onRedo",
value: function() {

    this.cowall.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.cowall.partner  &&  this.cowall.partner.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), this.cowall.updateConnectedEdges()
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "隐藏墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
