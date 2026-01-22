/**
 * Module: module_455497
 * Original ID: 455497
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
n(19577);
var r = n(518193),
l = a(n(189926)),
s = a(n(738322)),
c = a(n(664005)),
u = a(n(922514)),
p = a(n(813776)),
d = n(697917),
g = n(560175),
f = a(n(303200)),
m = a(n(92121)),
h = n(591207),
y = a(n(899524)),
v = n(612601),
C = a(n(497922)),
_ = n(635589);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._propertyBarV2Handler = new l.default
    }), [{

        key: "init_",
        value: function(e, t) {

            var n = this,
            a = e.app;
            this._app = a;
            var o = t[HSFPConstants.PluginType.ContextualTools];
            this._contextualToolsPlugin = o;
            var i = t[HSFPConstants.PluginType.PropertyBar],
            r = (t[HSFPConstants.PluginType.LeftMenu], a.cmdManager);
            this._cmdMgr = r, this._initDomRoot(), this._registerCommands(r), this._registerRequests(a.transManager), this._registerGizmo(a.getMain2DView()), this._registerGizmo(a.getAux2DView()), this.sizecardIsHidden = !0;
            var l = new _.HSCore.Util.SignalHook(this);
            this._signalHook = l, l.listen(o.signalRetiringStatusBar, this._onRetiringStatusBar).listen(i.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(a.keyboardManager.signalKeyDown, this._onKeyDown).listen(a.selectionManager.signalSelectionChanged, (function(e) {

                return n.resetSelectionType(e.data.newEntities)
            })), this._contentSignalHook = new _.HSCore.Util.SignalHook(this)
    }
}, {

key: "resetSelectionType",
value: function(e) {

    if (e  &&  e[0]) {

        var t = this._app.getMain3DView().gizmoManager.getSelectionType(),
        n = r.HSApp.View.GizmoSelectionType,
        a = n.Reset,
        o = n.Scale,
        i = t,
        l = r.HSApp.App.getApp().cmdManager.current;
        if (l  &&  l.type   == =  HSFPConstants.CommandType.CreateWallFaceAssembly) return;
        if (e[0] instanceof _.HSCore.Model.Entity  &&  ((new _.HSCore.Model.WallFaceAssemblyDecorator).getWallFaceAssemblyParent(e[0])  ||  e[0] instanceof _.HSCore.Model.WallFaceAssembly)) return;
        r.HSApp.Util.Entity.includeCustomization(e[0]) ? i &= ~a : i |= a, e[0] instanceof _.HSCore.Model.NCPBackgroundWallUnit  &&  (i = o), this._app.getActive3DView().gizmoManager.setSelectionType(i)
    }
}
}, {

key: "_onPopulateEnvironmentBar",
value: function(e) {

    e.data;
    var t = this._app.selectionManager.selected();
    if (0  ! ==   t.length  &&  r.HSApp.Util.Entity.isTypeOf(_.HSCore.Model.Content, t)) {

        var n = t.slice(0);
        this._entities = n
    }
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    this._propertyBarV2Handler.onPopulatePropertyBar(e)
}
}, {

key: "hidesizecard_",
value: function() {

    this.sizecardIsHidden = !0
}
}, {

key: "showsizecard_",
value: function() {

    this.sizecardIsHidden = !1
}
}, {

key: "_buildRightProperCard",
value: function(e) {

    return [{

            id: "sizecard",
            label: "",
            items: e
        }]
}
}, {

key: "_buildEnterCabinet",
value: function(e) {

    return {

        id: "cabinetapp",
        label: "",
        items: [{

                type: "cabinetapp",
                data: {

                    label: e
                }
        }]
}
}
}, {

key: "_onContentFlagChanged",
value: function(e) {

    var t = e.data;
    t  &&  t.flag   == =  _.HSCore.Model.EntityFlagEnum.selected  ||  t.notRefresh  ||  this._app.signalContextualtoolRefresh.dispatch()
}
}, {

key: "_initDomRoot",
value: function() {

    var e = document.querySelector("#plugin-container"),
    t = document.createElement("div");
    t.className = "contentmanipulation", e.appendChild(t)
}
}, {

key: "_registerCommands",
value: function(e) {

    var t = HSFPConstants.CommandType;
    e.register([
        [t.NudgeContent, s.default],
        [t.ResizeContent, c.default],
        [t.ResizeContents, p.default],
        [t.Resize3DContent, u.default],
        [t.ChangeNCPBackgroundWallBase, HSFPConstants.CommandType.OpenIndependentPanel, d.ChangeNCPBackgroundWallBaseAdapter],
        [t.ChangeParametricContentBase, HSFPConstants.CommandType.OpenIndependentPanel, g.ChangeParametricContentBaseAdapter]
    ])
}
}, {

key: "_registerRequests",
value: function(e) {

    var t = HSFPConstants.RequestType;
    e.register([
        [t.MoveContent, f.default],
        [t.RenameContent, v.RenameContentRequest],
        [t.ResizeContent, m.default],
        [t.ResizeOpeningProfile, h.ResizeOpeningProfileRequest],
        [t.ChangeComponentMaterial, y.default]
    ])
}
}, {

key: "_registerGizmo",
value: function(e) {

    if (e) {

        var t = new C.default(e, this._app);
        return e.registerGizmoFactory(t), t
    }
return null
}
}, {

key: "_unregisterGizmo",
value: function(e, t) {

    e  &&  e.unregisterGizmoFactory(t)
}
}, {

key: "getPropertyBarV2Handlers",
value: function() {

    return this._propertyBarV2Handler
}
}])
}()
}
