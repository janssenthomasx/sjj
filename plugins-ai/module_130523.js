/**
 * Module: module_130523
 * Original ID: 130523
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
c = n(635589),
u = n(518193);

function p(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t)).templateEntity = void 0,
        n.entities = void 0,
        n.transMgr = void 0,
        n.templateEntity = e,
        n.entities = [],
        n.transMgr = u.HSApp.App.getApp().transManager,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            if (Array.isArray(this.entities)  &&  this.templateEntity) {

                this.entities = this._getAllOpeningsExcludeSelf();
                var e = this.transMgr.createRequest(HSFPConstants.RequestType.ApplyParamsToAllOpeningRequest, [this.templateEntity, this.entities]);
                this.transMgr.commit(e)
            }
    }
}, {

key: "_getAllOpeningsExcludeSelf",
value: function() {

    var e = this,
    t = [];
    return u.HSApp.App.getApp().floorplan.scene.forEachLayer((function(n) {

        n.forEachOpening((function(n) {

            n.id   == =  e.templateEntity.id  ||  n.seekId  ! ==   e.templateEntity.seekId  ||  n.isFlagOn(c.HSCore.Model.EntityFlagEnum.hidden | c.HSCore.Model.EntityFlagEnum.removed)  ||  t.push(n)
        }))
})), t
}
}, {

key: "canUndoRedo",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "应用离地高度到所有Opening"
}
}])
}(u.HSApp.Cmd.Command)
}
