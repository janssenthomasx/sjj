/**
 * Module: CmdCreateCustomizedPModel
 * Original ID: 442312
 * Exports: CmdEditCustomizedPModelType, CmdEditCustomizedPModel, CmdCreateRoomAttachedCustomizedPModel, CmdCreateCustomizedPModel
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditCustomizedPModelType = t.CmdEditCustomizedPModel = t.CmdCreateRoomAttachedCustomizedPModel = t.CmdCreateCustomizedPModel = void 0;
var o = a(n(796219)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
u = a(n(751224)),
p = n(327377),
g = n(349388),
f = n(997385),
h = n(198343),
m = n(635589);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}

function b(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}

function S(e, t) {

    HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").autoSave(e, t)
}

function w(e, t, n, a) {

    if (t) {

        HSApp.Selection.Manager.unselectAll();
        var o = e.mgr,
        i = n.triggeredByDIYSave,
        r = n.triggeredByDIYAutoSave,
        l = n.triggeredByDIYToPave,
        s = n.triggeredByDiyExit;
        if (e.mgr.complete(e), i) HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save().then((function() {

            var n = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [t, a, !0]);
            e.mgr.execute(n)
        }));
    else if (r) {

        var c = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [t, a, !0]);
        e.mgr.execute(c),
        S(!0, !0)
    } else if (l) {

    var d = m.HSPaveSDK.MixPave.load(n.faceInfo.mixPaveObj);
    t.curPaveInfo = {

        mixPave: d,
        paveDecoratorId: n.faceInfo.paveDecoratorId
    },
HSApp.App.getApp().suspendActiveEnvironment(),
o.executeCommand(HSFPConstants.CommandType.MixPaint.Start, [{

        mixPave: d
    }])
} else s ? (S(!0, !0), g.DIYUtils.diyLoginOut()) : S(!0, !0)
}
}

function I(e) {

    if (e instanceof HSCatalog.Molding  &&  e.contentType._types.some((function(e) {

        return e.includes("cornice")  ||  e.includes("baseboard")  ||  e.includes("toprail")  ||  e.includes("decoline")  ||  e.includes("positive angle line")
    }))) p.MessageHandler.instance().moldingStyleReplace() ? p.MessageHandler.instance().sendCmd(f.DiyCmdIds.CMD_SWITCH_MOLDING_STYLE, e) : p.MessageHandler.instance().sendCmd(f.DiyCmdIds.CMD_ADD_MOLDING, e);
else if (e instanceof HSCatalog.Material  ||  e.productType  &&  (e.productType   == =  HSCatalog.ProductTypeEnum.ParamPaintTemplate  ||  e.productType   == =  HSCatalog.ProductTypeEnum.Material)) p.MessageHandler.instance().sendCmd(f.DiyCmdIds.CMD_ATTACH_MATRIAL, {

    id: e.id,
    icon: e.iconSmallURI,
    replace: p.MessageHandler.instance().materialReplace()
});
else {

    if (!(e instanceof HSCatalog.Content  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel))) return !0;
    (0, u.default)(o.default.mark((function t() {

        var n, a, i, r, l, s, c, d;
        return o.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (n = e.userFreeData, !(a = e.attributes.find((function(e) {

                    return "attr-personal-custom-model-url"   == =  e.id
                })))  ||  !a.free[0]) {

                t.next = 2;
                break
            }
        return t.next = 1, fetch(a.free[0]).then((function(e) {

            return e.json()
        }));
    case 1:
    n = t.sent;
    case 2:
    i = n.model3d, r = e.contentType.getTypeString(), l = n.modelInfo.pos, s = [l.x, l.y, l.z], c = n.modelInfo.scale  ||  [1, 1, 1], d = n.modelInfo.rotation  ||  [0, 0, 0], p.MessageHandler.instance().sendCmd(f.DiyCmdIds.CMD_IMPORT_DIY_INSTANCE, {

        docStr: i,
        contentTypeStr: r,
        center: s,
        scale: c,
        rotation: d
    });
case 3:
case "end":
return t.stop()
}
}), t)
})))()
}
return !0
}
var M = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = v(this, t))._rootModel = e,
        a._modelingHost = n,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onModelCreated",
        value: function(e) {

            this._rootModel = e
        }
}, {

key: "complete",
value: function(e) {

    return b(t, "complete", this, 3)([e])
}
}])
}(HSApp.Cmd.CompositeCommand),
A = t.CmdCreateCustomizedPModel = function(e) {

    function t() {

        return (0, i.default)(this, t),
        v(this, t, arguments)
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            HSApp.App.getApp().getActive2DView()
        }
}, {

key: "onUndo",
value: function() {

    HSApp.Selection.Manager.unselectAll(), b(t, "onUndo", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    HSApp.UI.FullScreenLoading.hide()
}
}, {

key: "complete",
value: function(e) {

    return b(t, "complete", this, 3)([e])
}
}])
}(M);
t.CmdCreateRoomAttachedCustomizedPModel = function(e) {

    function t() {

        return (0, i.default)(this, t),
        v(this, t)
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            HSApp.App.getApp().getActive2DView()  &&  this.startEditor3d()
        }
}, {

key: "onComplete",
value: function() {

    this._request  &&  this.context.transManager.commit(this._request)
}
}, {

key: "onReceive",
value: function(e, n) {

    var a = this;
    switch (e) {

        case "newDiyModeling.end":
        return n.creator = adskUser.uid, this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.CreateCustomizedPMModel, [n, this._modelingHost, m.HSCore.Doc.getDocManager().activeDocument]), this._request.receiveAsync("createModel", {

            open: n.triggeredByBack
        }).then((function(e) {

        ! function(e, t, n, a) {

            var o = e.mgr;
            if (HSApp.Selection.Manager.unselectAll(), e.onModelCreated(n), e.mgr.complete(e), t.triggeredByDIYSave) HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save().then((function() {

                var t = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [n, a, !0]);
                e.mgr.execute(t)
            }));
        else if (t.triggeredByDIYAutoSave) {

            var i = e.mgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [n, a, !0]);
            e.mgr.execute(i), S(!0, !0)
        } else if (t.triggeredByDIYToPave) {

        p.MessageHandler.instance()._entity = n;
        var r = m.HSPaveSDK.MixPave.load(t.faceInfo.mixPaveObj);
        n.curPaveInfo = {

            mixPave: r,
            paveDecoratorId: t.faceInfo.paveDecoratorId
        }, HSApp.App.getApp().suspendActiveEnvironment(), o.executeCommand(HSFPConstants.CommandType.MixPaint.Start, [{

            mixPave: r
        }])
} else t.triggeredByDiyExit ? (S(!0, !0), g.DIYUtils.diyLoginOut()) : S(!0, !0)
}(a, n, e, a._modelingHost)
})), !0;
case "content":
return I(n);
default:
return !!b(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "startEditor3d",
value: function() {

    var e = HSApp.App.getApp().selectionManager.selected();
    1   == =  e.length  &&  (e[0] instanceof m.HSCore.Model.Floor  ||  e[0] instanceof m.HSCore.Model.Ceiling)  &&  (this._modelingHost = e[0]);
    var t = m.HSCore.Doc.getDocManager().activeDocument.scene.getCustomizedPms();
    if (t.length  &&  (this._rootModel = t[0]), this._rootModel) {

        this.mgr.cancel(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "enter_diy2_env_event", {

            entrance: "catalog",
            IF_env: HSApp.App.getApp().activeEnvironmentId
        });
    var n = HSApp.App.getApp().cmdManager,
    a = n.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [this._rootModel, this._modelingHost]);
    n.execute(a)
} else p.MessageHandler.instance().setModelingHost(this._rootModel, this._modelingHost, !1)
}
}])
}(A),
t.CmdEditCustomizedPModel = function(e) {

    function t(e, n, a) {

        var o;
        return (0, i.default)(this, t),
        (o = v(this, t, [e, n]))._inDIYSave = a,
        o
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp().selectionManager.selected();
            if (1   == =  e.length  &&  e[0] instanceof m.HSCore.Model.CustomizedPMInstanceModel) {

                var t = e[0].getHostRoom();
                1   == =  t.length  &&  (this._modelingHost = t[0])
            }
        if (p.MessageHandler.instance().setModelingHost(this._rootModel, this._modelingHost, this._inDIYSave), this._rootModel.modelingDocId) {

            DiySdk.DmDiyApi.closeDocument(this._rootModel.modelingDocId);
            var n, a = this._rootModel.getChildrenByClass(m.HSCore.Model.CustomizedPMInstanceModel),
            o = HSApp.App.getApp().getActive3DView(),
            i = HSApp.App.getApp().getActive2DView(),
            r = y(a);
            try {

                var l = function() {

                    var e = n.value,
                    t = o.displayList[e.id].node;
                    if (t  &&  1   == =  t.mChildren.length) {

                        var a = t.mChildren[0];
                        a.mChildren.forEach((function(e) {

                            HSApp.View.T3d.Util.cleanupMeshGeometry(e, {

                                materialDispose: !1
                            }), a.removeChild(e)
                    }))
            }
        var r = i.displayList[e.id].node;
        r  &&  r.removeAllChildren()
    };
for (r.s(); !(n = r.n()).done;) l()
} catch (e) {

r.e(e)
} finally {

r.f()
}
}
}
}, {

key: "onComplete",
value: function() {

    this._request  &&  this.context.transManager.commit(this._request)
}
}, {

key: "onReceive",
value: function(e, n) {

    var a = this;
    switch (e) {

        case "newDiyModeling.end":
        return n.creator = adskUser.uid, n.triggeredByBack ? (this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.EditCustomizedPMModel, [this._rootModel, this._modelingHost, n]), this._request.receiveAsync("editModel").then((function() {

            w(a, a._rootModel, n, a._modelingHost)
        }))) : g.DIYUtils.editModel(this._rootModel, n).then((function() {

        w(a, a._rootModel, n, a._modelingHost)
    })), !0;
case "content":
return I(n);
default:
return !!b(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "commit",
value: function() {

    b(t, "commit", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    HSApp.UI.FullScreenLoading.hide()
}
}])
}(M),
t.CmdEditCustomizedPModelType = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = v(this, t))._instanceModel = e,
        a._strContentType = n,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._makeContentType(this._strContentType);
            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.EditCustomizedPMModelType, [this._instanceModel, e]), HSApp.Selection.Manager.select(this._instanceModel), this.mgr.complete(this)
        }
}, {

key: "onComplete",
value: function() {

    this._request  &&  this.context.transManager.commit(this._request)
}
}, {

key: "onCleanup",
value: function() {

    HSApp.UI.FullScreenLoading.hide()
}
}, {

key: "_makeContentType",
value: function(e) {

    return e   == =  "".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall) ? new HSCatalog.ContentType("".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel, "/").concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall)) : e   == =  "".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling) ? new HSCatalog.ContentType("".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel, "/").concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling)) : e   == =  "".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform) ? new HSCatalog.ContentType("".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel, "/").concat(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform)) : new HSCatalog.ContentType("".concat(HSCatalog.ContentTypeEnum.CustomizedPMInstanceModel, "/").concat(HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal))
}
}, {

key: "getDescription",
value: function() {

    return "修改自由造型类型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}], [{

key: "edit",
value: function() {

    var e = HSApp.Selection.Manager.selected();
    if (1   == =  e.length) {

        var t = e[0];
        if (t instanceof m.HSCore.Model.CustomizedPMInstanceModel) {

            var n = new HSCatalog.ContentType(t.contentType._types),
            a = g.DIYUtils.getContentTypeString(n);
            new h.EditCustomizedPModelTypeDialog(a).show((function(e) {

                if (e  &&  e.modelContentType) {

                    var n = e.modelContentType,
                    a = HSApp.App.getApp().cmdManager,
                    o = a.createCommand(HSFPConstants.CommandType.EditCustomizedPModelType, [t, n]);
                    o  &&  a.execute(o)
                }
        }))
}
}
}
}])
}(HSApp.Cmd.CompositeCommand)
}
