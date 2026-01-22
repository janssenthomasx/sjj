/**
 * Module: CommunityInspirationAction
 * Original ID: 786073
 * Exports: CommunityInspirationAction
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CommunityInspirationAction = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(713688)),
d = o(n(690294)),
p = n(635589),
g = n(536544),
m = n(518193),
h = n(41905),
f = n(884459);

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

function b(e, t, n, o) {

    var a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CommunityInspirationAction = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = v(this, t))._signalHook = void 0,
        e._aux2DView = void 0,
        e._app = void 0,
        e.executeCmd = function() {

            var t = (0, i.default)(a.default.mark((function t(n) {

                var o, i, r, l;
                return a.default.wrap((function(t) {

                    for (;;) switch (t.prev = t.next) {

                        case 0:
                        if (!((o = e._app.selectionManager.selected(!0)).length  &&  o[0] instanceof p.HSCore.Model.Face)) {

                            t.next = 1;
                            break
                        }
                    if (r = null   == =  (i = o[0].roomInfos[0])  ||  void 0   == =  i ? void 0 : i.floors[0], !(l = r ? e._app.cmdManager.createCommand(HSFPConstants.CommandType.StartUpAction.InspirationAction, [r, n]) : void 0)) {

                        t.next = 1;
                        break
                    }
                return e._app.selectionManager.unselectAll(), e._app.cmdManager.execute(l), t.abrupt("return", !0);
                case 1:
                return t.abrupt("return", !1);
                case 2:
                case "end":
                return t.stop()
            }
    }), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(),
e._signalHook = new p.HSCore.Util.SignalHook(e),
e._app = m.HSApp.App.getApp(),
e
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            b(t, "onExecute", this, 3)([]);
            var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
            e  &&  this._signalHook.listen(e.signalStatusChanged, this._onWelcomeStatusChanged);
            var n = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.DesignTemplates);
            n  &&  this._signalHook.listen(n.signalStatusChanged, this._onDesignTemplatesStatusChanged);
            var o = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
            o  &&  this._signalHook.listen(o.signalStatusChanged, this._onUnderlayImgStatusChanged);
            var a = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.WallAutoBuilder);
            a  &&  this._signalHook.listen(a.signalStatusChanged, this._onWallAutoBuilderStatusChanged)
        }
}, {

key: "onDestroy",
value: function() {

    b(t, "onDestroy", this, 3)([]), this._removeWindowUrlParams(), this._signalHook.dispose(), this.destroyAux2DView()
}
}, {

key: "_removeWindowUrlParams",
value: function() {

    var e = window.location.href;
    e = m.HSApp.Util.Url.deleteParamInUrl(e, "actionType"), e = m.HSApp.Util.Url.deleteParamInUrl(e, "templateId"), m.HSApp.Util.Url.addWindowHistoryState("CommunityInspirationAction", "", e)
}
}, {

key: "_onWelcomeStatusChanged",
value: function(e) {

    switch (e.data.status) {

        case "loadDesignData":
        this._signalHook.listen(this._app.signalDocumentOpened, this._onDocumentOpened);
        break;
        case "cancel":
        this.manager.cancel()
    }
}
}, {

key: "_onDesignTemplatesStatusChanged",
value: function(e) {

    switch (e.data.status) {

        case "loadDesignDataTemplate":
        this._signalHook.listen(this._app.signalDocumentOpened, this._onDocumentOpened);
        break;
        case "loadDesignDataTemplateError":
        case "cancel":
        this.manager.cancel()
    }
}
}, {

key: "_onUnderlayImgStatusChanged",
value: function(e) {

    switch (e.data.status) {

        case "showRecognitionStep":
        this._setImageAutoRecognitionOnce();
        break;
        case "buildFloorplanByImg":
        case "buildFloorplanByCadMultiLayer":
        this._showSelectRoom();
        break;
        case "uploadImgFileCancel":
        case "importImgError":
        case "importImgCancel":
        case "importCadError":
        case "cancelImportCad":
        case "cancelBuildFloorplan":
        this.manager.cancel()
    }
}
}, {

key: "_setImageAutoRecognitionOnce",
value: function() {

    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
    e  &&  e.setImageAutoRecognitionOnce(!0)
}
}, {

key: "_onWallAutoBuilderStatusChanged",
value: function(e) {

    switch (e.data.status) {

        case "cancelBuildFloorplan":
        this.manager.cancel();
        break;
        case "buildFloorplan":
        this._showSelectRoom()
    }
}
}, {

key: "_onDocumentOpened",
value: function() {

    this._signalHook.unlisten(this._app.signalDocumentOpened), this._showSelectRoom()
}
}, {

key: "_showSelectRoom",
value: function() {

    this._app.selectionManager.unselectAll(), (0, h.showSelectRoomDialog)(this, {

        disableOkButton: !0,
        executeCmd: this.executeCmd
    }), this._signalHook.listen(this._app.selectionManager.signalSelectionChanged, this._onSelectionChanged)
}
}, {

key: "_onSelectionChanged",
value: function() {

    var e = !0,
    t = this._app.selectionManager.selected(!0);
    t.length  &&  t[0] instanceof p.HSCore.Model.Face  &&  (e = !1), (0, h.showSelectRoomDialog)(this, {

        disableOkButton: e,
        executeCmd: this.executeCmd
    })
}
}, {

key: "createAux2DView",
value: function(e) {

    if (!this._aux2DView) {

        this._aux2DView = new m.HSApp.View.SVG.AuxCanvas(e), this._aux2DView.registerGizmoFactory(new f.GizmoFactory(this._aux2DView));
        var t = {

            canCreateEntity: function(e) {

                return e instanceof p.HSCore.Model.Layer  ||  e instanceof p.HSCore.Model.Wall  ||  e instanceof p.HSCore.Model.Slab  ||  e instanceof p.HSCore.Model.Face
            },
        overrideViewSettings: {

            face: {

                useMixpaint: !1,
                style: {

                    getNormal: function(e) {

                        return {

                            fill: "#D7D7D7",
                            opacity: 1
                        }
                },
            getHover: function(e) {

                return {

                    fill: "#9CB7FE",
                    opacity: .6
                }
        },
    getSelected: function(e) {

        return {

            fill: "#9CB7FE",
            opacity: 1
        }
}
}
}
}
};
this._aux2DView.setupCanvas(t), this._aux2DView.activate(), this._aux2DView.show()
}
}
}, {

key: "destroyAux2DView",
value: function() {

    var e;
    null   == =  (e = this._aux2DView)  ||  void 0   == =  e  ||  e.clear(), this._aux2DView = void 0
}
}, {

key: "resizeAux2DView",
value: function() {

    this._aux2DView  &&  (this._aux2DView.onResized(), this._aux2DView.fit())
}
}])
}(g.Action)
}
