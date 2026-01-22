/**
 * Module: CmdChangeWindowSill
 * Original ID: 111984
 * Exports: CmdChangeWindowSillSide, CmdChangeWindowSillExtend, CmdChangeWindowSill
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeWindowSillSide = t.CmdChangeWindowSillExtend = t.CmdChangeWindowSill = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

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
t.CmdChangeWindowSill = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._windowSill = e,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._session = e.startSession()
        }
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, c, u = !1;
    switch (e) {

        case "keydown":
        n.keyCode   == =  HSApp.Util.Keyboard.KeyCodes.ESC ? this._cancelEdit() : n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.DELETE  &&  n.keyCode  ! ==   HSApp.Util.Keyboard.KeyCodes.TAB  ||  this._applyEdit();
        break;
        case "changeMaterialRotation":
        this._changeMaterialRotation(), u = !0;
        break;
        case "complete":
        this._applyEdit();
        break;
        case HSFPConstants.CommandMessage.Content:
        n.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (this._applyMaterial(n), u = !0), this.context.app.signalContextualtoolRefresh.dispatch(), this.context.app.signalPropertyBarRefresh.dispatch();
        break;
        default:
        u = (i = t, a = "onReceive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(o, e)
        } : c)([e, n])
}
return u
}
}, {

key: "_applyMaterial",
value: function(e) {

    var t = this._windowSill.parameters.materialData;
    if (!t  ||  !e  ||  t.seekId  ! ==   e.seekId) {

        var n = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWindowSillMaterial, [this._windowSill, e]);
        this.context.transManager.commit(n)
    }
}
}, {

key: "_changeMaterialRotation",
value: function() {

    var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWindowSillMaterialRotation, [this._windowSill]);
    this.context.transManager.commit(e)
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
}])
}(HSApp.Cmd.Command),
t.CmdChangeWindowSillSide = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t))._windowSill = e,
        i._side = n,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._windowSill;
            if (e  &&  e.parameters) {

                var t = e.parameters,
                n = t.innerSillPoints,
                i = t.outerSillPoints,
                a = t.doubleSillPoints,
                o = t.outerMoldingIndices,
                r = [],
                l = [],
                s = t.extendValue,
                c = t.secondExtendValue,
                u = this._side;
                switch (u) {

                    case HSCore.Model.Parametrization.WindowSillSideType.INNER:
                    r = n, c = void 0;
                    break;
                    case HSCore.Model.Parametrization.WindowSillSideType.OUTER:
                    r = i, s = void 0;
                    break;
                    case HSCore.Model.Parametrization.WindowSillSideType.DOUBLE:
                    r = a, l = o;
                    break;
                    default:
                    return
                }
            var d = this.context.transManager,
            p = d.createRequest(HSFPConstants.RequestType.ChangeParametricModelParameters, [e, {

                    side: u,
                    points: r,
                    secondMoldingIndices: l,
                    extendValue: s,
                    secondExtendValue: c
                }, !0]);
        d.commit(p), this.mgr.complete(this)
    }
}
}, {

key: "getDescription",
value: function() {

    return "改变窗台石面"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command),
t.CmdChangeWindowSillExtend = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t))._windowSill = e,
        o._value = n,
        o._isInner = i,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._windowSill;
            if (e  &&  e.parameters) {

                var t = this.context.transManager,
                n = this._isInner ? this._value : e.parameters.extendValue,
                i = this._isInner ? e.parameters.secondExtendValue : this._value,
                a = t.createRequest(HSFPConstants.RequestType.ChangeParametricModelParameters, [e, {

                        extendValue: n,
                        secondExtendValue: i
                    }, !0]);
            t.commit(a), this.mgr.complete(this)
        }
}
}, {

key: "getDescription",
value: function() {

    return "改变窗台石宽度"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
