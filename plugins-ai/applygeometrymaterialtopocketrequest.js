/**
 * Module: ApplyGeometryMaterialToPocketRequest
 * Original ID: 561622
 * Exports: ApplyGeometryMaterialToPocketRequest, Class
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ApplyGeometryMaterialToPocketRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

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
t.ApplyGeometryMaterialToPocketRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t)).templateEntity = e,
        a.entities = n,
        a.savedPocketMap = new Map,
        a.restoredPocketMap = new Map,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this.entities.forEach((function(t) {

                var n = e.templateEntity.getPocket(),
                a = n.metadata,
                o = n.getMaterial(),
                i = t.getPocket();
                e.savedPocketMap.set(t.ID, i), (i = HSCore.Model.Pocket.create(a)).material = HSCore.Material.Material.create(o.clone()), i.height = n.height, i.thickness = n.thickness, i.outerHeight = n.outerHeight, i.outerThickness = n.outerThickness, i.side = n.side, t.addPocket(i), e.restoredPocketMap.set(t.ID, i)
            }))
    }
}, {

key: "onUndo",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        var n = e.savedPocketMap.get(t.ID);
        n ? t.addPocket(n) : t.removePocket()
    }))
}
}, {

key: "onRedo",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        var n = e.restoredPocketMap.get(t.ID);
        n  &&  t.addPocket(n)
    }))
}
}])
}(HSCore.Transaction.Request),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t)).entity = e,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var t = this,
            n = this.entity;
            e  ||  (e = [], HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

                t.forEachOpening((function(t) {

                    t.Class   == =  n.Class  &&  t.canAddPocket()  &&  t.ID  ! ==   n.ID  &&  e.push(t)
                }))
        })));
    if ((e = e.filter((function(e) {

        var t = e.getPocket();
        if (t) {

            var a = t.metadata,
            o = t.getMaterial(),
            i = n.getPocket(),
            r = i.metadata,
            l = i.getMaterial();
            if (a.seekId   == =  r.seekId  &&  o.seekId   == =  l.seekId  &&  o.rotation   == =  l.rotation  &&  t.height   == =  i.height  &&  t.thickness   == =  i.thickness  &&  t.outerHeight   == =  i.outerHeight  &&  t.outerThickness   == =  i.outerThickness  &&  t.side   == =  i.side) return !1
        }
    return !0
}))).length) {

var a = function() {

    var a = t.context.transManager,
    o = a.createRequest(HSFPConstants.RequestType.ApplyGeometryMaterialToPocket, [n, e]);
    a.commit(o)
},
o = HSApp.PaintPluginHelper.Util.MixPaintUtil;
o  &&  !o.disconnectFaceGroupWithPrompt(e, void 0, a.bind(this))  &&  a()
}
this.showLiveHint(), this.mgr.complete(this)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "showLiveHint",
value: function() {

    var e;
    switch (this.entity.Class) {

        case HSConstants.ModelClass.NgDoor:
        e = "plugin_contentstyler_door_pocket_applied_all";
        break;
        case HSConstants.ModelClass.NgWindow:
        e = "plugin_contentstyler_window_pocket_applied_all";
        break;
        case HSConstants.ModelClass.NgHole:
        e = "plugin_contentstyler_hole_pocket_applied_all"
    }
e  &&  LiveHint.show(ResourceManager.getString(e), 8e3, void 0, {

    canclose: !0
})
}
}, {

key: "getDescription",
value: function() {

    return "应用几何材质到套线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
