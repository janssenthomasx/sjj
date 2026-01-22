/**
 * Module: module_644007
 * Original ID: 644007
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
s = a(n(713688)),
c = a(n(690294)),
u = n(635589);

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

    function t(e, n, a) {

        var i,
        r = a.productSelectedHandler,
        l = void 0   == =  r ? function() {
        } : r,
    s = a.panelShownHandler,
    c = void 0   == =  s ? function() {
    } : s,
u = a.panelHiddenHandler,
d = void 0   == =  u ? function() {
} : u,
g = a.undoRedoHandler,
f = void 0   == =  g ? function() {
} : g,
m = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : "";
return (0, o.default)(this, t),
(i = p(this, t)).treeId = void 0,
i.catalogPlugin = void 0,
i.openOption = void 0,
i.productSelectedHandler = void 0,
i.panelShownHandler = void 0,
i.panelHiddenHandler = void 0,
i.undoRedoHandler = void 0,
i.treeId = m,
i.catalogPlugin = e,
i.openOption = n,
i.productSelectedHandler = l,
i.panelShownHandler = c,
i.panelHiddenHandler = d,
i.undoRedoHandler = f,
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = HSApp.App.getApp();
            t.transManager.signalUndone.listen(this.handleUndoInCommand, this), t.transManager.signalRedone.listen(this.handleRedoInCommand, this), this.catalogPlugin.signalIndependentHidden.listen(this.onPanelHidden, this);
            var n = [u.HSCore.Material.MaterialIdEnum.local, u.HSCore.Material.MaterialIdEnum.customized];
            this.openOption.seekId  &&  !n.includes(this.openOption.seekId) ? t.catalogManager.getProductBySeekId(this.openOption.seekId).then((function(t) {

                var n = {

                    seekId: e.openOption.seekId,
                    categoryId: t  &&  t.categories ? t.categories[0] : ""
                };
            e.openOption.query ? Object.assign(e.openOption.query, n) : e.openOption.query = n, e.catalogPlugin.openIndependentPanel(e.openOption, e.treeId)
        })).catch((function() {

        e.catalogPlugin.openIndependentPanel(e.openOption, e.treeId)
    })) : this.catalogPlugin.openIndependentPanel(this.openOption, this.treeId), this.panelShownHandler(this.context)
}
}, {

key: "onCleanup",
value: function() {

    var e = HSApp.App.getApp();
    e.transManager.signalUndone.unlisten(this.handleUndoInCommand, this), e.transManager.signalRedone.unlisten(this.handleRedoInCommand, this), this.catalogPlugin.signalIndependentHidden.unlisten(this.onPanelHidden, this), this.undoRedoHandler  ||  (this.catalogPlugin.closeIndependent(), this.panelHiddenHandler(this.context))
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, u = !1;
    if (e   == =  HSFPConstants.CommandMessage.Content) {

        var p = {

            cmdMgr: this.mgr
        };
    Object.assign(p, this.context), this.productSelectedHandler(n, p), u = !0
} else u = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

return c.apply(i, e)
} : c)([e, n]);
return u
}
}, {

key: "onPanelHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this.undoRedoHandler = function() {
    }, this.panelHiddenHandler(this.context), this.mgr.complete(this))
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canUndoRedoInCommand",
value: function() {

    return !0
}
}, {

key: "handleUndoInCommand",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.request;
    n  &&  this.undoRedoHandler(n)
}
}, {

key: "handleRedoInCommand",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.request;
    n  &&  this.undoRedoHandler(n, !0)
}
}])
}(HSApp.Cmd.Command)
}
