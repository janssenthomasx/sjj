/**
 * Module: module_635300
 * Original ID: 635300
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
c = n(518193);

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
        (n = d(this, t)).templateEntity = void 0,
        n.entities = void 0,
        n.transMgr = void 0,
        n.templateEntity = e,
        n.entities = [],
        n.transMgr = c.HSApp.App.getApp().transManager,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            if (this.templateEntity) {

                this.loadAllCornerWindowExcludeSelf();
                var e = this.transMgr.createRequest(HSFPConstants.RequestType.ApplyParamsToAllWindow, [this.templateEntity, this.entities]);
                this.transMgr.commit(e)
            }
    }
}, {

key: "loadAllCornerWindowExcludeSelf",
value: function() {

    var e = this;
    c.HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

        t.forEachContent((function(t) {

            e.templateEntity.seekId   == =  t.seekId  &&  e.templateEntity.id  ! ==   t.id  &&  e.entities.push(t)
        }))
}))
}
}, {

key: "getDescription",
value: function() {

    return "应用离地高度到所有参数化窗"
}
}])
}(c.HSApp.Cmd.Command)
}
