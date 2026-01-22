/**
 * Module: module_777035
 * Original ID: 777035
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
c = n(300025),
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

    function t(e, n) {

        return (0, o.default)(this, t),
        p(this, t, [e, n])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "pasteEntityArray",
        value: function() {

            var e = this,
            t = (0, c.getSelectedInJSON)(this.entities);
            if (t)
            if (this.isNotCurrentViewMode(t.environmentId, t.viewMode)) LiveHint.show(ResourceManager.getString("cross_view_mode_paste_livehint"), 3e3, void 0, {

                canclose: !1
            });
        else {

            var n = t.data;
            n = n.filter((function(t) {

                return e.entities.find((function(e) {

                    return t.id   == =  e.id
                }))
        }));
    var a = u.HSApp.App.getApp().catalogManager,
    o = n.map((function(e) {

        return a.getProductBySeekId(e.seekId).catch((function() {

            return Promise.resolve()
        }))
}));
Promise.all(o).then((function(a) {

    var o = new Map;
    a.forEach((function(e) {

        e  &&  o.set(e.id, e)
    })), e.addContents(n, t, o)
})).catch((function(e) {

console.assert(!1, "array content failed! Error: " + e)
}))
}
}
}, {

key: "addContents",
value: function(e, t, n) {

    for (var a = this, o = this.app.floorplan, i = this.context.transManager.startSession(), r = function() {

        var i = a.getOffset(a.offset, l + 1);
        e.forEach((function(e) {

            var r = a.offsetPosition(e, i);
            a.addContent(e, t, o, n, r)
        }))
}, l = 0; l < this.arrayNum; l++) r();
i.commit(), this.mgr.complete(this)
}
}, {

key: "addContent",
value: function(e, t, n, a, o) {

    var i = this.context.transManager.createRequest(HSFPConstants.RequestType.PasteContent, [{

            dataContent: e,
            contentsJSON: t,
            floorplan: n,
            productsMap: a,
            position: o,
            entity: this.entities[0]
        }]);
this.context.transManager.commit(i)
}
}, {

key: "offsetPosition",
value: function(e, t) {

    return {

        x: e.x + t.x,
        y: e.y + t.y,
        z: e.z
    }
}
}, {

key: "getOffset",
value: function(e, t) {

    return {

        x: e.x * t,
        y: e.y * t
    }
}
}, {

key: "isNotCurrentViewMode",
value: function(e, t) {

    return this.getEnvId()  ! ==   e  ||  this.getViewMode()  ! ==   t
}
}, {

key: "getEnvId",
value: function() {

    return this.app.activeEnvironmentId
}
}, {

key: "getViewMode",
value: function() {

    return this.app.primaryViewMode
}
}, {

key: "getDescription",
value: function() {

    return "阵列灯具"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSApp.Cmd.Implement.CmdBaseArray)
}
