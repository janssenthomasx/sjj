/**
 * Module: CmdContentMaterialMoveReplace
 * Original ID: 63497
 * Exports: CmdContentMaterialMoveReplace
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdContentMaterialMoveReplace = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589),
p = n(518193);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.CmdContentMaterialMoveReplace = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._entity = e,
        i._updateMetaData = n,
        i._handler = a,
        i.miniImagePreviewCtrl = void 0,
        i._lastPickResult = void 0,
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._createMiniImagePreview(this._updateMetaData)
        }
}, {

key: "onCleanup",
value: function() {

    this._destroyMiniImagePreview()
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        return this.onMouseMove(n);
        case "mousedown":
        return this.onMouseDown(n), !1;
        case "dragMove":
        return this._renderMiniImagePreview(n), !0;
        case "dragEnd":
        return this.onDragEnd(), !0;
        default:
        return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var a, o, i, r, c
}
}, {

key: "onMouseMove",
value: function(e) {

    this.miniImagePreviewCtrl  &&  this._renderMiniImagePreview(e);
    var t = e.pickResults[0];
    return this._lastPickResult = t, !0
}
}, {

key: "onMouseDown",
value: function(e) {

    if (3   == =  e.event.which) this.mgr  &&  this.mgr.cancel();
    else {

        var t = e.pickResults[0];
        t  &&  t.meshName  &&  this._replaceMaterial(t.meshName)
    }
}
}, {

key: "onDragEnd",
value: function() {

    var e = this._lastPickResult;
    e  &&  e.meshName ? (this._replaceMaterial(e.meshName), p.HSApp.Selection.Manager.select(this._entity, e)) : this.mgr  &&  this.mgr.cancel()
}
}, {

key: "_replaceMaterial",
value: function(e) {

    if (e) {

        var t = this._updateMetaData,
        n = u.HSCore.Material.Util.getMaterialData(t),
        a = this.context.transManager,
        o = p.HSApp.Util.Entity.getEntityCustomizeSize(this._entity.metadata),
        i = a.createRequest(HSFPConstants.RequestType.ContentMaterialReplaceRequest, [this._entity, e, n, o]);
        a.commit(i);
        this._handler.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery", "plugin_contentmaterialreplace_toobar_origin_material"], [!0, !0]), this.mgr  &&  this.mgr.complete()
    }
}
}, {

key: "_createMiniImagePreview",
value: function(e) {

    e.iconImg  &&  (e.icon = e.iconImg), this._destroyMiniImagePreview(), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()
}
}, {

key: "_renderMiniImagePreview",
value: function(e) {

    if (this.miniImagePreviewCtrl  &&  e  &&  e.event) {

        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    return this.miniImagePreviewCtrl.render(n), !0
}
return !1
}
}, {

key: "_destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}])
}(p.HSApp.Cmd.Command)
}
