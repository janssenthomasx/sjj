/**
 * Module: module_659838
 * Original ID: 659838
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
c = n(300025);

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
var p = "CMDPASTE_INCOMPLETE_PASTE_NOT_SHOW_LIVEHINT";
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._app = HSApp.App.getApp(),
        n._floorplan = n._app.floorplan,
        n._selectedContents = e.selectedContents,
        n._contentsJSON = n._selectedContents  &&  (0, c.getSelectedInJSON)(n._selectedContents),
        n._contents = [],
        n._altKey = e.altKey,
        n.position = e.position,
        n._localStorage = new HSApp.Util.Storage("hsw.plugin.editor"),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            this._terminated = !1;
            var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
            n = this._contentsJSON ? this._contentsJSON : t.getJSON("editor");
            if (n  ||  (n = t.selectedJSON), n  &&  !n.material) {

                if (this._isNotCurrentViewMode(n.environmentId, n.viewMode)) return this._showCrossViewModeLiveHint(), void this._onTerminate(!0);
                n.isComplete  ||  this._showIncompleteLiveHint();
                for (var a = [], o = 0; o < n.data.length; o++) {

                    var i = n.data[o],
                    r = HSConstants.ClassSNameToLName.get(HSCore.Model.Entity.getDumpedClassName(i));
                    (0, c.isCopyPasteSupported)(r)  &&  a.push(i)
                }
            var l = a.reduce((function(e, t) {

                return e.concat(t.members ? t.members : [])
            }), []);
        a = (a = a.filter((function(e) {

            return void 0   == =  l.find((function(t) {

                return e.id   == =  t
            }))
    }))).filter((function(e) {

    return void 0   == =  n.data.find((function(t) {

        return t.id   == =  e.p[0]
    }))
}));
var s = HSApp.App.getApp().catalogManager,
d = {
},
u = a.map((function(e) {

    return d[e.seekId] = !0, s.getProductBySeekId(e.seekId).catch((function() {

        return Promise.resolve()
    }))
}));
this._contentsJSON  &&  this._contentsJSON.products  &&  this._contentsJSON.products.forEach((function(e) {

    e  &&  e.id  &&  !d[e.id]  &&  (d[e.id] = !0, u.push(s.getProductBySeekId(e.id).catch((function() {

        return Promise.resolve()
    }))))
})), Promise.all(u).then((function(t) {

var o = new Map;
t.forEach((function(e) {

    e  &&  o.set(e.id, e)
})), e._pasteContents(a, n, o)
})).catch((function(t) {

console.assert(!1, "Duplicate content failed! Error: " + t), e._onTerminate(!0)
}))
} else this._onTerminate(!0)
}
}, {

key: "_pasteContents",
value: function(e, t, n) {

    for (var a = e.length - 1; a  >=  0; a--) {

        var o = e[a],
        i = this._altKey  &&  this._selectedContents[a],
        r = this._selectedContents  &&  this._selectedContents[a];
        r instanceof HSCore.Model.Door  ||  r instanceof HSCore.Model.Window  &&  !r.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)  ||  (r = void 0);
        var l = this._pasteContent(o, t, n, i, r);
        this._altKey  &&  i  &&  l.assignTo(i.getHost()), this._contents.push(l)
    }
this._contents = this._contents.filter((function(e) {

    return !e.group
})), this._contents.length > 0 ? (this._altKey  ||  this._selectContents(this._contents), this.output = this._contents, this._onTerminate(!1)) : this._onTerminate(!0)
}
}, {

key: "_isNotCurrentViewMode",
value: function(e, t) {

    return this._getEnvId()  ! ==   e  ||  this._getViewMode()  ! ==   t
}
}, {

key: "_getEnvId",
value: function() {

    return this._app.activeEnvironmentId
}
}, {

key: "_getViewMode",
value: function() {

    return this._app.primaryViewMode
}
}, {

key: "_showIncompleteLiveHint",
value: function() {

    var e = this;
    if (LiveHint.hide(), !this._localStorage.get(p)) {

        var t = ResourceManager.getString("incomplete_paste_livehint");
        LiveHint.show(t, void 0, (function() {

            e._localStorage.set(p, !0), LiveHint.hide()
        }), {

        canclose: !0
    })
}
}
}, {

key: "_showCrossViewModeLiveHint",
value: function() {

    var e = ResourceManager.getString("cross_view_mode_paste_livehint");
    LiveHint.show(e, 3e3, (function() {

        LiveHint.hide()
    }), {

    canclose: !0
})
}
}, {

key: "_pasteContent",
value: function(e, t, n, a, o) {

    var i = this.context.transManager.createRequest(HSFPConstants.RequestType.PasteContent, [{

            dataContent: e,
            selectedContent: a,
            contentsJSON: t,
            floorplan: this._floorplan,
            productsMap: n,
            position: this.position,
            altKey: this._altKey,
            entity: o
        }]);
return this.context.transManager.commit(i), this.content = i.result, this.content
}
}, {

key: "_selectContents",
value: function(e) {

    var t = HSApp.Selection.Manager;
    t.unselectAll(), e.forEach((function(e) {

        t.select(e)
    }))
}
}, {

key: "onCleanup",
value: function() {

    this._contents = [], this._terminated  ||  (this._terminated = !0)
}
}, {

key: "_onTerminate",
value: function(e) {

    this._terminated = !0, e ? this.mgr.cancel(this) : this.mgr.complete(this)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "粘贴物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
