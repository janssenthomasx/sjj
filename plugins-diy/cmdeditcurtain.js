/**
 * Module: CmdEditCurtain
 * Original ID: 402929
 * Exports: EditCurtainCommandMessageEnum, CmdEditCurtain
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditCurtainCommandMessageEnum = t.CmdEditCurtain = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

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
var p = t.EditCurtainCommandMessageEnum = {

    Cancel: "cancel",
    Complete: "complete",
    Reset: "reset",
    EditComponent: "editcomponent",
    ShowComponent: "showcomponent",
    HideComponent: "hidecomponent"
};
t.CmdEditCurtain = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t)).curtain = e,
        a._catalogPlugin = n,
        a._editingComponent = void 0,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "onExecute",
value: function() {

    this.context.app;
    this._session = this.context.transManager.startSession()
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = !1;
    switch (e) {

        case "keydown":
        n.keyCode   == =  HSApp.Util.Keyboard.KeyCodes.ESC ? this._cancelEdit() : n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.DELETE  &&  n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.TAB  ||  this._applyEdit();
        break;
        case p.Complete:
        this._applyEdit();
        break;
        case p.EditComponent:
        this._editingComponent = n.component, d = !0;
        break;
        case p.HideComponent:
        this._isHideComponent(n.component, !0), d = !0;
        break;
        case p.ShowComponent:
        this._isHideComponent(n.component, !1), d = !0;
        break;
        case HSFPConstants.CommandMessage.Content:
        n.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (this._applyComponentMaterial(n), d = !0);
        break;
        default:
        d = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
return d
}
}, {

key: "_cancelEdit",
value: function() {

    this._session.abort(), this.mgr.complete(this)
}
}, {

key: "_applyEdit",
value: function() {

    this._session.commit(), this.mgr.complete(this)
}
}, {

key: "_applyComponentMaterial",
value: function(e) {

    var t = this.curtain.getMaterial(this._editingComponent);
    if (!t  ||  !t.isSame(e)) {

        var n = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeComponentMaterial, [this.curtain, this._editingComponent, e]);
        this.context.transManager.commit(n)
    }
}
}, {

key: "_isHideComponent",
value: function(e, t) {

    var n = this.context.transManager.createRequest(HSFPConstants.RequestType.ShowHideCurtainComponent, [this.curtain, e, t]);
    this.context.transManager.commit(n)
}
}])
}(HSApp.Cmd.Command)
}
