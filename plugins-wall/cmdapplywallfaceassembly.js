/**
 * Module: CmdApplyWallFaceAssembly
 * Original ID: 12294
 * Exports: CmdApplyWallFaceAssembly
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdApplyWallFaceAssembly = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(518193),
g = n(635589),
h = n(944200),
f = n(153837),
m = n(203706);

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.CmdApplyWallFaceAssembly = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = v(this, t))._meta = e,
        n._miniImagePreviewCtrl = void 0,
        n._canvas3d = void 0,
        n._lastFace3ds = [],
        n._validFaceTypes = [g.HSCore.Model.WallFaceType.left,
            g.HSCore.Model.WallFaceType.right],
        n._app = void 0,
        n._app = p.HSApp.App.getApp(),
        n._miniImagePreviewCtrl = void 0,
        n._canvas3d = n._app.getActive3DView(),
        n._app.selectionManager.unselectAll(),
        n
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            if (!this._app.is3DView(this._app.activeView)) return !1;
            switch (e) {

                case "mousemove":
                return this._onMouseMove(n);
                case "mouseout":
                return this._onMouseOut(n);
                case "click":
                return this._onMouseClick(n);
                case "keydown":
                return n  &&  n.keyCode  &&  27   == =  n.keyCode  &&  this._onCancel(), !0;
                default:
                return !!(i = t, a = "onReceive", o = this, r = 3, l = (0, u.default)((0, c.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof l ? function(e) {

                    return l.apply(o, e)
                } : l)([e, n])
        }
    var i, a, o, r, l
}
}, {

key: "onCleanup",
value: function() {

    this._lastFace3ds.length > 0  &&  this._lastFace3ds.forEach((function(e) {

        return e.hideOutline()
    })), this._lastFace3ds.length = 0, this._miniImagePreviewCtrl  &&  (this._miniImagePreviewCtrl.destroy(), this._miniImagePreviewCtrl = void 0)
}
}, {

key: "_onCancel",
value: function() {

    this.mgr.cancel()
}
}, {

key: "_onMouseClick",
value: function(e) {

    var t = this,
    n = e.entity;
    if (this._isValidFace(n)) {

        this._clearHighlight();
        var i = new Set(g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(n)),
        a = Array.from(i),
        o = h.WallFaceAssemblyUtil.getFacesVaildAreaOuter(n, a, e.modelPos);
        if (o.length) {

            var r = m.ClipTaskIntergration.getInstance();
            r.listenClipTaskSignal(ResourceManager.getString("plugin_wallface_assembly_loading_tip")), r.runClipTaskDefer((function() {

                return t._doRequest(n, a, o)
            }), !0)
    }
}
return !0
}
}, {

key: "_onMouseMove",
value: function(e) {

    var t = e.entity;
    if (this._isValidFace(t)) {

        var n = g.HSCore.Util.SameLineFace.getSameLineConnectedFaces(t);
        this._highlightFace(n)
    }
return this._renderMiniImagePreview(e), !0
}
}, {

key: "_onMouseOut",
value: function(e) {

    var t = e.entity;
    return this._isValidFace(t)  &&  this._clearHighlight(), this._renderMiniImagePreview(e), !0
}
}, {

key: "_isCtrl",
value: function(e) {

    return p.HSApp.Util.UserAgent.isMAC() ? e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_LEFT  ||  e   == =  p.HSApp.Util.Keyboard.KeyCodes.MAC_WK_CMD_RIGHT : e   == =  p.HSApp.Util.Keyboard.KeyCodes.CTRL
}
}, {

key: "_highlightFace",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        var n = t._canvas3d.displayList[e.id];
        t._lastFace3ds.includes(n)  ||  (n.drawOutline(), t._lastFace3ds.push(n))
    }))
}
}, {

key: "_clearHighlight",
value: function() {

    this._lastFace3ds.forEach((function(e) {

        return e.hideOutline()
    })), this._lastFace3ds.length = 0
}
}, {

key: "_isValidFace",
value: function(e) {

    return e  &&  e instanceof g.HSCore.Model.Face  &&  this._validFaceTypes.includes(g.HSCore.Util.Face.getFaceType(e))  &&  e.surfaceObj.surface.isPlane()
}
}, {

key: "_renderMiniImagePreview",
value: function(e) {

    if (!this._miniImagePreviewCtrl) {

        var t = ResourceManager.getString("plugin_wallface_assembly_apply_select_face_tip"),
        n = this._meta.thumbnail;
        this._miniImagePreviewCtrl = new MiniImagePreviewCtrl({

            title: t,
            icon: n
        }), this._miniImagePreviewCtrl.init()
}
if (e  &&  e.event) {

    var i = e.event,
    a = {

        x: i.clientX,
        y: i.clientY
    };
this._miniImagePreviewCtrl.render(a)
}
}
}, {

key: "_doRequest",
value: (n = (0, o.default)(a.default.mark((function e(t, n, i) {

    var o, r, l, s, c, u, d, g, m, v, y, A, C, S, w, _, M, b;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, f.WFAAssetUtil.handleAssemblyAssets(this._meta.assets);
            case 1:
            o = e.sent, r = o.ncpBgWallAssets, l = o.windowAssets, s = o.doorAssets, c = h.WallFaceAssemblyUtil.getTargetContents(n, i), u = c.ncpBgWalls, d = c.windows, g = c.doors, m = h.WallFaceAssemblyUtil.getToTargetFaceMatrix4(this._meta, t, i), v = this.context.app.transManager, y = v.startSession(), A = [], l.length > 0  &&  A.xPushCollection(this._createDoorWindow(l, d, n, m)), s.length > 0  &&  A.xPushCollection(this._createDoorWindow(s, g, n, m)), C = p.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock"), S = C ? m : h.WallFaceAssemblyUtil.getToTargetFaceMatrix4(this._meta, t, i, !C), w = v.createRequest(HSFPConstants.RequestType.CreateNCPBgWallsInWFA, [{

                    sameLineFaces: n,
                    matrix4: S,
                    assets: r,
                    contents: u
                }]), A.xPushCollection(v.commit(w)), _ = [t, A], M = v.createRequest(HSFPConstants.RequestType.CreateWallFaceAssembly, _), b = v.commit(M), y.commit(), this._app.selectionManager.select(b, {
        }), this._showLiveHint(!m.getScale().equals(S.getScale())), this.mgr.complete(this);
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, t, i) {

return n.apply(this, arguments)
})
}, {

key: "_createDoorWindow",
value: function(e, t, n, i) {

    var a, o = e.length,
    r = [],
    l = this._app.transManager,
    s = [];
    return 0   == =  t.length ? a = l.createRequest(HSFPConstants.RequestType.UpdateDoorWindowInWFA, [{

            sameLineFaces: n,
            matrix4: i,
            assets: e,
            contents: []
        }]) : (t.forEach((function(t, n) {

    var i, a = null  ! ==   (i = e[n])  &&  void 0  ! ==   i ? i : e[o - 1],
    c = l.createRequest(HSFPConstants.RequestType.ReplaceProduct, [t, a.meta, {

            isSmartReplace: !0
        }]),
u = l.commit(c);
r.push(u), s.push(a)
})), a = l.createRequest(HSFPConstants.RequestType.UpdateDoorWindowInWFA, [{

    matrix4: i,
    assets: s,
    contents: r
}])), l.commit(a)
}
}, {

key: "_showLiveHint",
value: function(e) {

    var t = new Map;
    e  &&  t.set("plugin_wallface_assembly_backgroundwall_limittip", {

        status: LiveHint.statusEnum.warning,
        duration: 5e3,
        callback: void 0,
        canclose: !0
    });
var n = "plugin_wallface_assembly_select_sub_tip",
i = new p.HSApp.Util.Storage(HSFPConstants.PluginType.WallFaceAssembly);
!0  ! ==   i.get(n)  &&  t.set(n, {

    status: LiveHint.statusEnum.completed,
    duration: 5e3,
    callback: function() {

        LiveHint.hide(), i.set(n, !0)
    },
canclose: !0
});
var a = function(e) {

    var n = t.get(e);
    n  &&  LiveHint.show(ResourceManager.getString(e), n.duration, n.callback, {

        canclose: n.canclose,
        status: n.status,
        onClose: function() {

            t.delete(e), 0  ! ==   t.size  &&  a(t.keys().next().value)
        }
})
};
a("plugin_wallface_assembly_backgroundwall_limittip")
}
}]);
var n
}(p.HSApp.Cmd.Command)
}
