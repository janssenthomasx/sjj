/**
 * Module: module_367334
 * Original ID: 367334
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._parametricmodels = e,
        n._editingComponent = void 0,
        n._actionType = "",
        n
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

    var e = this;
    this._session = this.context.transManager.startSession(), this._parametricmodels  &&  this._parametricmodels.forEach((function(t) {

        t  &&  t.parameters  &&  t instanceof HSCore.Model.Parametrization.Window  &&  (e._oldWidth = t.parameters.frame.width)
    }))
}
}, {

key: "getCornerWindow",
value: function() {

    return this._parametricmodels.length > 0 ? this._parametricmodels[0].getUniqueParent() : null
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = !1;
    switch (e) {

        case "keydown":
        n.keyCode   == =  HSApp.Util.Keyboard.KeyCodes.ESC ? this._cancelEdit() : n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.DELETE  &&  n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.TAB  ||  this._applyEdit();
        break;
        case "hideChild":
        this._isHideCornerWindow(!0), d = !0, this._actionType = "隐藏窗台石/窗套";
        break;
        case "showChild":
        this._isHideCornerWindow(!1), d = !0, this._actionType = "显示窗台石/窗套";
        break;
        case "materialSameToHost":
        this._changeMaterialTohost(!0), d = !0, this._actionType = "材质跟墙一致";
        break;
        case "changeWindowFrameNumber":
        this._changeWindowFrameNumber(n), d = !0, this._actionType = "单元数";
        break;
        case "changeWindowFrameWidth":
        this._changeWindowFrameWidth(n), d = !0, this._actionType = "宽度";
        break;
        case "changeWindowFrameWidthOnValueChange":
        this._changeWindowFrameWidthOnValueChange(n), d = !0;
        break;
        case "changeMaterialRotation":
        this._changeMaterialRotation(), d = !0, this._actionType = "材质旋转";
        break;
        case "changeCornerWindowPocketWidth":
        this._changeCornerWindowPocketWidth(n), d = !0, this._actionType = "窗洞宽度";
        break;
        case "changeCornerWindowPocketThickness":
        this._changeCornerWindowPocketThickness(n), d = !0, this._actionType = "窗洞厚度";
        break;
        case "changeCornerWindowPocketOuterWidth":
        this._changeCornerWindowPocketOuterWidth(n), d = !0, this._actionType = "窗洞宽度";
        break;
        case "changeCornerWindowPocketOuterThickness":
        this._changeCornerWindowPocketOuterThickness(n), d = !0, this._actionType = "窗洞厚度";
        break;
        case "complete":
        this._applyEdit();
        break;
        case HSFPConstants.CommandMessage.Content:
        if (n.productType   == =  HSCatalog.ProductTypeEnum.Material) this._applyMaterial(n), d = !0;
        else if (n.productType   == =  HSCatalog.ProductTypeEnum.Profile) {

            var u = this._parametricmodels[0].parameters.profileData.seekId;
            if (n.seekId  ! ==   u) {

                var p = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowPocketStyleRequest, [this._parametricmodels, n]);
                this.context.transManager.commit(p)
            }
        d = !0
    }
this.context.app.signalContextualtoolRefresh.dispatch(), this.context.app.signalPropertyBarRefresh.dispatch();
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

key: "_applyMaterial",
value: function(e) {

    var t = null;
    if (!(t = this._parametricmodels[0].instanceOf(HSConstants.ModelClass.NgParametricWindow) ? this._parametricmodels[0].parameters.frame.materialData : this._parametricmodels[0].parameters.materialData)  ||  !e  ||  t.seekId  ! ==   e.seekId) {

        var n = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowMaterial, [this._parametricmodels, e]);
        this.context.transManager.commit(n)
    }
}
}, {

key: "_isHideCornerWindow",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ShowHideCornerWindowChild, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeMaterialTohost",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeMaterialTohost, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeMaterialRotation",
value: function() {

    var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowMaterialRotation, [this._parametricmodels]);
    this.context.transManager.commit(e)
}
}, {

key: "_changeWindowFrameNumber",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWindowFrameNumber, [this._parametricmodels, 1e3 * e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeWindowFrameWidth",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWindowFrameWidth, [this._parametricmodels, e, this._oldWidth]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeWindowFrameWidthOnValueChange",
value: function(e) {

    this._parametricmodels.forEach((function(t) {

        t  &&  t.parameters  &&  (t.parameters.frame.width = e, t.dirtyGeometry(), t.getUniqueParent().dirtyGeometry())
    }))
}
}, {

key: "_changeCornerWindowPocketWidth",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowPocketWidth, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeCornerWindowPocketThickness",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowPocketThickness, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeCornerWindowPocketOuterWidth",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowPocketOuterWidth, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "_changeCornerWindowPocketOuterThickness",
value: function(e) {

    var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeCornerWindowPocketOuterThickness, [this._parametricmodels, e]);
    this.context.transManager.commit(t)
}
}, {

key: "getDescription",
value: function() {

    return "编辑窗户" + this._actionType
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
