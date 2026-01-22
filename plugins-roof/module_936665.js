/**
 * Module: module_936665
 * Original ID: 936665
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(420799)),
o = a(n(797560)),
i = a(n(416996)),
s = a(n(684190)),
l = a(n(999944));
n(489045);
var u = n(635589),
c = a(n(521387)),
d = n(900079),
p = n(992586),
f = n(500992),
g = n(518193);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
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
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function() {

    return (0, l.default)((function e(t) {

        var n = this;
        (0, s.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.doorStonePlugin = void 0, this.MixPaintUtil = void 0, this.cmdMgr = void 0, this.sillStoneData = void 0, this.requestType = void 0, this.commandType = void 0, this._loadFaceSplit = function(e) {

            var t = e.filter((function(e) {

                return !!e.items
            })),
        a = n.app.selectionManager.selected(),
        r = (0, i.default)(a, 1)[0];
        if (r instanceof u.HSCore.Model.ParametricOpening) {

            var o, s, l = t.find((function(e) {

                return e.label   == =  ResourceManager.t("风格设置")
            }));
        if (l) {

            var c, p = l.type   == =  HSFPConstants.PropertyBarType.FirstLevelNode ? 2 : 3,
            f = {

                description: "",
                eId: 1001,
                friendlyName: ResourceManager.t("默认材质"),
                level: p + 1,
                limitType: d.IPropertybarUIComponentLimitType.NONE,
                minMax: [0, 0],
                moldingId: void 0,
                name: d.IPropertybarEditParametricopeingHoldAction.AllFaceMaterialReplace,
                options: [0],
                reactKey: "1001",
                slotId: void 0,
                type: d.IPropertybarUIComponentType.MATERIIAL,
                value: "c53afd8f-6b30-4d1b-8454-0138ff5d7147"
            },
        h = n._hookPropertyMATERIAL(f),
        v = {

            description: "",
            eId: 1e3,
            friendlyName: ResourceManager.t("窗洞分割"),
            level: p + 1,
            limitType: d.IPropertybarUIComponentLimitType.NONE,
            minMax: [0, 0],
            moldingId: void 0,
            name: d.IPropertybarEditParametricopeingHoldAction.SplitFaceSwitch,
            options: ["true", "false"],
            reactKey: "1000",
            slotId: void 0,
            type: d.IPropertybarUIComponentType.BOOLEAN,
            value: r.isSplitFace
        };
    v = n._hookPropertyBOOLEAN(v);
    var m = {

        description: "",
        eId: 1002,
        friendlyName: ResourceManager.t("A侧面"),
        level: p + 1,
        limitType: d.IPropertybarUIComponentLimitType.NONE,
        minMax: [0, 0],
        moldingId: void 0,
        name: d.IPropertybarEditParametricopeingHoldAction.AFaceMaterialSwitch,
        options: ["true", "false"],
        reactKey: "1002",
        slotId: void 0,
        type: d.IPropertybarUIComponentType.CHECKBOX,
        value: r.aFaceMaterialSwitch
    },
S = y(y({
}, m = n._hookPropertyCheckBox(m)), {
}, {

eId: 1004,
reactKey: "1004",
value: r.bFaceMaterialSwitch,
friendlyName: ResourceManager.t("B侧面"),
name: d.IPropertybarEditParametricopeingHoldAction.BFaceMaterialSwitch
});
S = n._hookPropertyCheckBox(S);
var b = y(y({
}, f), {
}, {

eId: 1003,
reactKey: "1003",
friendlyName: ResourceManager.t("默认材质a"),
name: d.IPropertybarEditParametricopeingHoldAction.AFaceMaterialReplace
});
b = n._hookPropertyMATERIAL(b);
var _ = y(y({
}, f), {
}, {

eId: 1005,
reactKey: "1005",
friendlyName: ResourceManager.t("默认材质b"),
name: d.IPropertybarEditParametricopeingHoldAction.BFaceMaterialReplace
});
_ = n._hookPropertyMATERIAL(_);
var C = [v, h];
if (r.isSplitFace) {

    var k = new u.HSCore.Model.ParametricOpeningDecorator(r).getSplitABFacePairs(),
    P = k.aFaces,
    w = k.bFaces;
    if ((C = [v]).push(m), r.aFaceMaterialSwitch) {

        var M = P.map((function(e) {

            return e.material
        })),
    x = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getEditorMaterialUIInfo(M),
    H = M  &&  M[0];
    x  &&  x.detailSeekId ? (b.data.label = x.displayName, b.data.seekId = x.detailSeekId, b.data.src = x.src, b.data.color = x.color) : H  &&  H.getMaterialData().name  &&  (b.data.label = H.getMaterialData().name), C.push(b)
}
if (C.push(S), r.bFaceMaterialSwitch) {

    var R = w.map((function(e) {

        return e.material
    })),
E = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getEditorMaterialUIInfo(R),
T = R  &&  R[0];
E  &&  E.detailSeekId ? (_.data.label = E.displayName, _.data.seekId = E.detailSeekId, _.data.src = E.src, _.data.color = E.color) : T  &&  T.getMaterialData().name  &&  (_.data.label = T.getMaterialData().name), C.push(_)
}
} else {

var A = r.faceList.map((function(e) {

    return e.material
})).filter((function(e) {

return !!e
})),
D = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getEditorMaterialUIInfo(A),
I = A  &&  A[0];
D  &&  D.detailSeekId ? h.data.seekId = D.detailSeekId : I  &&  I.getMaterialData().name  &&  (h.data.label = I.getMaterialData().name)
}
var O = (s = "999-cd", 2   == =  (o = p + 1) ? {

    id: "parametric-ceiling-second-level-tab-".concat(s),
    type: HSFPConstants.PropertyBarType.FirstLevelNode
} : 3   == =  o ? {

id: "parametric-ceiling-third-level-tab-".concat(s),
type: HSFPConstants.PropertyBarType.SecondLevelNode
} : {
});
null   == =  (c = l.items)  ||  void 0   == =  c  ||  c.unshift(y(y({
}, O), {
}, {

label: ResourceManager.t("窗洞"),
items: C
}))
}
}
}, this._hookPropertyCheckBox = function(e) {

return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.CheckBox,
    order: 10,
    data: {

        className: "checkbox_parametricopening_propertybar",
        status: e.value ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
        tooltip: "",
        text: e.friendlyName,
        disabled: e.readonly,
        icon: void 0,
        onClick: function(t) {

            e.name   == =  d.IPropertybarEditParametricopeingHoldAction.AFaceMaterialSwitch ? (n._aFaceMaterialSwitchCallBack(e.name, t.target.checked), n._refreshPropertybar()) : e.name   == =  d.IPropertybarEditParametricopeingHoldAction.BFaceMaterialSwitch  &&  (n._bFaceMaterialSwitchCallBack(e.name, t.target.checked), n._refreshPropertybar())
        },
    onStatusChange: function(e) {
    }
}
}
}, this._refreshPropertybar = function() {

var e = g.HSApp.App.getApp(),
t = e.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
t  &&  t.refresh(void 0, {

    refreshStatusBar: !1
});
var n = e.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
n  &&  n.update()
}, this._editParametricopeninghole = function(e, t) {

var a = n.app.selectionManager.selected()[0],
r = g.HSApp.App.getApp().cmdManager,
o = r.createCommand(p.ParametricopeingCommandType.CmdEditParametricopeningHole, [a]);
r.execute(o), r.receive(e, {

    value: t
})
}, this._splitFaceSwitchCallBack = function(e, t) {

n._editParametricopeninghole(e, t)
}, this._aFaceMaterialSwitchCallBack = function(e, t) {

n._editParametricopeninghole(e, t)
}, this._bFaceMaterialSwitchCallBack = function(e, t) {

n._editParametricopeninghole(e, t)
}, this._onIndependentHidden = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
};
if (!e.data  ||  !e.data.keepOpening) {

    n.catalogPlugin.signalIndependentHidden.unlisten(n._onIndependentHidden, n);
    var t = n.app.cmdManager.current;
    t  &&  n.app.cmdManager.cancel(t)
}
if (e.data  &&  e.data.meta) {

    var a = ResourceManager.getString("successfully_replace");
    f.Message.success(a, {

        duration: 4e3
    }), n._refreshPropertybar()
}
}, this._faceMaterialReplaceCallBack = function() {

var e = n._getSelectedModel();
if (e) {

    var t = e.faceList;
    t.length  &&  (n._createReplaceFacesMaterialCmd(e, t), n._showReplaceMaterialPanel(t[0].material))
}
}, this._aFaceMaterialReplaceCallBack = function() {

var e = n._getSelectedModel();
if (e) {

    var t = new u.HSCore.Model.ParametricOpeningDecorator(e).getSplitABFacePairs().aFaces;
    t.length  &&  (n._createReplaceFacesMaterialCmd(e, t), n._showReplaceMaterialPanel(t[0].material))
}
}, this._bFaceMaterialReplaceCallBack = function() {

var e = n._getSelectedModel();
if (e) {

    var t = new u.HSCore.Model.ParametricOpeningDecorator(e).getSplitABFacePairs().bFaces;
    t.length  &&  (n._createReplaceFacesMaterialCmd(e, t), n._showReplaceMaterialPanel(t[0].material))
}
}, this.app = t.app, this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.doorStonePlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.DoorStone), this.MixPaintUtil = g.HSApp.PaintPluginHelper.Util.MixPaintUtil, this.cmdMgr = this.app.cmdManager;
var a = this.app.catalogManager;
null  ==  a  ||  a.getDefaultItem("sillStone").then((function(e) {

    n.sillStoneData = e
})), this.requestType = HSFPConstants.RequestType, this.commandType = HSFPConstants.CommandType
}), [{

    key: "onPopulatePropertyBar",
    value: function(e) {

        this._onPopulateParametricOpeningPropertyBar(e)
    }
}, {

key: "hookSizePropertyBar",
value: function(e) {

    var t = e.propertytree,
    n = this.hookPropertyItem(t);
    e.parent  &&  e.parent instanceof u.HSCore.Model.Layer  &&  !(e.host instanceof u.HSCore.Model.NCustomizedParametricRoof)  &&  this._loadFrontLD(n, e);
    var a = [];
    return n.forEach((function(e) {

        if ("propertyBar"   == =  e.type  &&  a.push(e), e.label   == =  ResourceManager.t("参数设置")) {

            var t = e.items.find((function(e) {

                return e.label   == =  ResourceManager.t("基础参数")
            }));
        e.items = [y(y({
            }, e), {
        }, {

        items: [t]
    })], a.push(e)
}
})), a
}
}, {

key: "_onPopulateParametricOpeningPropertyBar",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected()[0];
    if (n  &&  u.HSCore.Util.Content.isParametricOpening(n.metadata)) {

        var a = this.app.selectionManager.selected(!0);
        if (!(a.length > 0  &&  a[0].instanceOf(u.HSConstants.ModelClass.NCustomizedModelMolding))) {

            var o = n.propertytree;
            if (!o) return;
            var i = this.hookPropertyItem(o);
            n.getUniqueParent() instanceof u.HSCore.Model.ParametricOpening  ||  0  ! ==   n.getUnionShellInfos().length  ||  0   == =  n.getChildrenPartsCount()  ||  u.HSCore.Util.Content.isParametricDoor(n.metadata)  ||  n.host instanceof u.HSCore.Model.NCustomizedParametricRoof  ||  this._loadFaceSplit(i), this._loadSubpart(i), u.HSCore.Util.Content.isParametricDoor(n.metadata)  &&  this._loadDoorStone(i, n), n.parent  &&  n.parent instanceof u.HSCore.Model.Layer  &&  !(n.host instanceof u.HSCore.Model.NCustomizedParametricRoof)  &&  this._loadFrontLD(i, n), t.length = 0, t.push.apply(t, (0, r.default)(i))
        }
}
}
}, {

key: "_loadSubpart",
value: function(e) {

    var t = e.filter((function(e) {

        return !!e.items
    })),
n = t.find((function(e) {

    return e.label   == =  ResourceManager.t("风格设置")
})),
a = void 0,
r = function(e) {

    if (!a  &&  e.items)
    for (var t = 0; t < e.items.length; t++) {

        var n = e.items[t];
        if (n  &&  n.label   == =  ResourceManager.t("子部件")) {

            e.items.splice(t, 1), a = n;
            break
        }
    r(n)
}
};
r({

    items: t
}), n  &&  n.items  &&  a  &&  n.items.unshift(a)
}
}, {

key: "getNodeByLabel",
value: function(e, t) {

    var n;
    if (e.label   == =  t) n = e;
    else if (e.items)
    for (var a = 0; a < e.items.length  &&  !n; a++) {

        var r = e.items[a];
        n = this.getNodeByLabel(r, t)
    }
return n
}
}, {

key: "_loadFrontLD",
value: function(e, t) {

    if (!t.getPropertiesNode("离地高度")) {

        var n = e.find((function(e) {

            return e.label   == =  ResourceManager.t("参数设置")
        })),
    a = this.getNodeByLabel(n, ResourceManager.t("基础参数")),
    r = {

        id: "z-position",
        type: PropertyBarControlTypeEnum.sliderInput,
        parentId: a.id,
        uniqueKey: !0,
        data: {

            label: ResourceManager.getString("plugin_elevation"),
            name: ResourceManager.getString("plugin_elevation"),
            options: {

                rules: {

                    range: {

                        min: 0,
                        max: 2.8
                    }
            },
        includeUnit: !0
    },
value: t.z,
onValueChange: function(e) {

    var n = e.detail.value,
    a = g.HSApp.App.getApp().cmdManager,
    r = {

        wallSnapEnable: !1,
        ceilingSnapEnable: !1,
        autoFitDirectionEnable: !1,
        floorSnapEnable: !1,
        contentSnapEnable: !1,
        contentFaceSnappingEnable: !1,
        constraintInRoom: !1
    },
o = a.createCommand(HSFPConstants.CommandType.MoveOpening, [t, void 0, r]);
o.showGizmo = !1, a.execute(o, r), a.receive("moveto", {

    position: {

        z: n
    },
key: {

    ctrl: !1
}
}), a.complete(o)
}
}
};
a  &&  a.items  &&  a.items.push(r)
}
}
}, {

key: "_loadDoorStone",
value: function(e, t) {

    var n, a = e.filter((function(e) {

        return !!e.items
    })).find((function(e) {

    return e.label   == =  ResourceManager.t("风格设置")
})),
o = this.doorStonePlugin.handler.getPropertyBarV2Items(t);
a  &&  a.items  &&  o.length > 0  &&  (o[0].parentId = a.id, (n = a.items).push.apply(n, (0, r.default)(o)))
}
}, {

key: "hookPropertyItem",
value: function(e) {

    var t = this,
    n = [],
    a = e.title,
    o = {

        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: ResourceManager.t(a  ||  "参数化门窗")
    };
n.push(o);
var i, s = [],
l = h(e.children);
try {

    for (l.s(); !(i = l.n()).done;) {

        var u = i.value;
        2   == =  u.level  &&  s.push(u)
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
return g.HSApp.App.getApp().appSettings.layoutDesignMode  &&  (s = [s[0]]), s.length > 1 ? n.push.apply(n, (0, r.default)(e.children.map((function(n, a) {

    return n.order = a, t.hookPropertyChildItem(n, e)
})))) : n.push({

id: "parameter-setting-first-level",
label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: e.children[0].children.map((function(n, a) {

    return n.order = a, t.hookPropertyChildItem(n, e)
})),
order: 1,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), n
}
}, {

key: "hookPropertyChildItem",
value: function(e, t) {

    var n = this;
    if (e) switch (e.type) {

        case d.IPropertybarUIComponentType.FLOAT:
        return this._hookPropertyFLOAT(e);
        case d.IPropertybarUIComponentType.INTEGER:
        return this._hookPropertyINTEGER(e);
        case d.IPropertybarUIComponentType.BOOLEAN:
        return this._hookPropertyBOOLEAN(e);
        case d.IPropertybarUIComponentType.MATERIIAL:
        return this._hookPropertyMATERIAL(e);
        case d.IPropertybarUIComponentType.WIN_SUB_PART:
        case d.IPropertybarUIComponentType.PROFILE:
        case d.IPropertybarUIComponentType.CONTENT_PART:
        return this._hookPropertyProductMeta(e);
        case "ddc8aaa2-1b65-4321-8393-373b42f666db":
        return this._hookPropertyRotate(e);
        case "50d79791-9295-4b47-896e-2f85efc4a4f0":
        return this.hookPropertyLD(e);
        case d.IPropertybarUIComponentType.LABEL:
        return this._hookPropertyLabel(e);
        case d.IPropertybarUIComponentType.CHECKBOX:
        return this._hookPropertyCheckBox(e);
        default:
        if (e.children) {

            if (2   == =  e.level) return {

                id: "parametric-ceiling-second-level-tab-".concat(e.reactKey),
                label: ResourceManager.t(e.title),
                type: HSFPConstants.PropertyBarType.FirstLevelNode,
                items: e.children.map((function(e, a) {

                    var r = n.hookPropertyChildItem(e, t);
                    return r.order = a, r
                }))
        };
    if (3   == =  e.level) {

        if (e.boolInputData) return {

            id: e.reactKey,
            label: ResourceManager.t(e.title),
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            status: e.boolInputData.value,
            onStatusChange: function(t) {

                var a, r = n.app.selectionManager.selected()[0],
                o = g.HSApp.App.getApp(),
                i = o.cmdManager,
                s = i.createCommand(n.commandType.EditParametricOpening, [r]);
                i.execute(s), i.receive("onBoolInputDataChange", {

                    node: e.boolInputData,
                    newValue: t
                }), i.complete(), "cts"   == =  (null   == =  (a = e.boolInputData)  ||  void 0   == =  a ? void 0 : a.name)  &&  o.signalCustomFunctionStart.dispatch({

                key: "house.template.parametricWindow.styleSetting.windowsillStone"
            })
    },
resetItem: {

    onResetClick: this._onResetClick(e, t)
},
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
};
var a = {

    id: "parametric-ceiling-third-level-tab-".concat(e.reactKey),
    label: ResourceManager.t(e.title),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: e.children.map((function(e) {

        return n.hookPropertyChildItem(e, t)
    })),
resetItem: {
},
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
};
return e.onRightTitleClick  &&  (a.resetItem = {

    onResetClick: this._onResetClick(e, t)
}), a
}
}
}
}
}, {

key: "_onChangeHandler",
value: function(e, t) {

    var n = this.app.selectionManager.selected()[0],
    a = g.HSApp.App.getApp().cmdManager,
    r = a.createCommand(this.commandType.EditParametricOpening, [n]);
    a.execute(r), a.receive("changeend", {

        node: e,
        newValue: t
    }), a.complete()
}
}, {

key: "_onValueChangeBegin",
value: function(e) {

    var t = g.HSApp.App.getApp().cmdManager,
    n = t.createCommand(this.commandType.EditParametricOpening, [e]);
    t.execute(n), t.receive("changebegin", {
    })
}
}, {

key: "_onValueChanging",
value: function(e, t) {

    g.HSApp.App.getApp().cmdManager.receive("changing", {

        node: e,
        newValue: t
    })
}
}, {

key: "_onValueChangeEnd",
value: function(e, t) {

    var n = g.HSApp.App.getApp().cmdManager;
    if (!n.current) {

        var a = this.app.selectionManager.selected()[0];
        this._onValueChangeBegin(a)
    }
n.receive("changeend", {

    node: e,
    newValue: t
}), n.complete()
}
}, {

key: "_onResetClick",
value: function(e, t) {

    var n = this,
    a = !1,
    r = function(e) {

        var t, n = h(e);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var o = t.value;
                if (o  &&  o.type  &&  "ddc8aaa2-1b65-4321-8393-373b42f666db"   == =  o.type) {

                    a = !0;
                    break
                }
            o  &&  o.children  &&  r(o.children)
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
};
return r(t.children), a ? function() {

    var t = n.app.selectionManager.selected()[0],
    a = g.HSApp.App.getApp().cmdManager,
    r = a.createCommand(n.commandType.EditParametricOpening, [t]);
    a.execute(r), a.receive("ResetIncludeRotate", {

        node: e
    }), a.complete()
} : function() {

var t = n.app.selectionManager.selected()[0],
a = g.HSApp.App.getApp().cmdManager,
r = a.createCommand(n.commandType.EditParametricOpening, [t]);
a.execute(r), a.receive("Reset", {

    node: e
}), a.complete()
}
}
}, {

key: "_hookPropertyFLOAT",
value: function(e) {

    var t = this,
    n = g.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock"),
    a = n ? 9.999 : e.minMax[1] / 1e3,
    r = n ? Math.min(.001, e.minMax[0] / 1e3) : e.minMax[0] / 1e3;
    this.app.selectionManager.selected()[0];
    switch (e.limitType) {

        case "INTERVAL":
        case "NONE":
        case "EXPRESSION":
        return {

            id: e.reactKey,
            type: PropertyBarControlTypeEnum.sliderInput,
            uniqueKey: !0,
            data: {

                label: ResourceManager.t(e.friendlyName),
                name: ResourceManager.t(e.friendlyName),
                options: {

                    rules: {

                        range: {

                            min: r  ||  0,
                            max: a  ||  9.999
                        }
                },
            includeUnit: !0,
            readOnly: e.readonly
        },
    disabled: e.readonly  ||  "EXPRESSION"   == =  e.limitType,
    value: e.value / 1e3,
    onValueChangeStart: function() {

        var e = t.app.selectionManager.selected()[0];
        t._onValueChangeBegin(e)
    },
onValueChange: function(n) {

    t._onValueChanging(e, 1e3 * n.detail.value)
},
onValueChangeEnd: function(n) {

    var a = 1e3 * n.detail.value;
    t._onValueChangeEnd(e, a)
}
},
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
};
case "OPTIONS":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.DropdownInput,
    data: {

        title: e.friendlyName,
        defaultValue: "".concat(e.value),
        editable: !1,
        disabled: e.readonly,
        options: this._setDropdownList(e.options),
        onChange: function(n) {

            var a = 1e3 * n.detail.value;
            t._onValueChangeEnd(e, a)
        }
}
};
case "INCREMENT":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: ResourceManager.t(e.friendlyName),
        label: ResourceManager.t(e.friendlyName),
        value: e.value / 1e3,
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: r  ||  0,
                    max: a  ||  9.999
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    t._onValueChangeEnd(e, 1e3 * n.detail.value)
}
}
};
case "FIXED":
return {

    id: e.reactKey,
    type: PropertyBarControlTypeEnum.sliderInput,
    uniqueKey: !0,
    data: {

        label: ResourceManager.t(e.friendlyName),
        name: ResourceManager.t(e.friendlyName),
        options: {

            rules: {

                range: {

                    min: r  ||  0,
                    max: a  ||  9.999
                }
        },
    includeUnit: !0,
    readOnly: !0
},
disabled: !0,
value: e.value / 1e3,
onValueChangeEnd: function(n) {

    var a = 1e3 * n.detail.value;
    t._onValueChangeEnd(e, a)
}
},
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
};
default:
return {
}
}
}
}, {

key: "_setDropdownList",
value: function(e) {

    var t, n = [],
    a = h(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value;
            n.push({

                id: r,
                title: r
            })
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "_hookPropertyINTEGER",
value: function(e) {

    var t = this,
    n = g.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock"),
    a = n ? 9.999 : e.minMax[1] / 1e3,
    r = n ? Math.min(.001, e.minMax[0] / 1e3) : e.minMax[0] / 1e3;
    switch (e.limitType) {

        case "OPTIONS":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.DropdownInput,
            data: {

                title: e.friendlyName,
                defaultValue: "".concat(e.value),
                editable: !1,
                disabled: e.readonly,
                options: this._setDropdownList(e.options),
                onChange: function(n) {

                    var a = Number(n);
                    t._onValueChangeEnd(e, a)
                }
        }
};
case "INTERVAL":
case "NONE":
case "EXPRESSION":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: ResourceManager.t(e.friendlyName),
        label: ResourceManager.t(e.friendlyName),
        value: e.value / 1e3,
        disabled: e.readonly  ||  "EXPRESSION"   == =  e.limitType,
        options: {

            rules: {

                range: {

                    min: r  ||  0,
                    max: a  ||  9.999
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t._onValueChangeEnd(e, a)
}
}
};
case "INCREMENT":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: ResourceManager.t(e.friendlyName),
        label: ResourceManager.t(e.friendlyName),
        value: e.value / 1e3,
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: r  ||  0,
                    max: a  ||  9.999
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t._onValueChangeEnd(e, a)
}
}
};
case "FIXED":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: ResourceManager.t(e.friendlyName),
        label: ResourceManager.t(e.friendlyName),
        value: e.value / 1e3,
        disabled: !0,
        options: {

            rules: {

                range: {

                    min: r  ||  0,
                    max: a  ||  9.999
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: !0
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t._onValueChangeEnd(e, a)
}
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyBOOLEAN",
value: function(e) {

    var t = this;
    switch (e.limitType) {

        case "NONE":
        case "EXPRESSION":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.Switch,
            data: {

                label: ResourceManager.t(e.friendlyName),
                name: ResourceManager.t(e.friendlyName),
                checked: e.value,
                disabled: e.readonly  ||  "EXPRESSION"   == =  e.limitType,
                onChange: function(n) {

                    e.name   == =  d.IPropertybarEditParametricopeingHoldAction.SplitFaceSwitch ? (t._splitFaceSwitchCallBack(e.name, n), t._refreshPropertybar()) : t._onChangeHandler(e, n)
                }
        }
};
case "FIXED":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.Switch,
    data: {

        label: ResourceManager.t(e.friendlyName),
        name: ResourceManager.t(e.friendlyName),
        checked: e.value,
        disabled: !0,
        onChange: function(n) {

            e.name   == =  d.IPropertybarEditParametricopeingHoldAction.SplitFaceSwitch ? (t._splitFaceSwitchCallBack(e.name, n), t._refreshPropertybar()) : t._onChangeHandler(e, n)
        }
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyPROFILE",
value: function(e) {

    var t, n, a = g.HSApp.App.getApp(),
    r = a.selectionManager.selected(!0)[0];
    return {

        id: "parametric-ceiling-corniceTypeButton-".concat(e.eId),
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            disabled: e.readonly,
            className: "MaterialButton",
            seekId: e.value,
            onClick: function() {

                var t = a.cmdManager,
                n = t.createCommand("hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta", [r, e]);
                t.execute(n)
            },
        jid: null   == =  (t = this.sillStoneData)  ||  void 0   == =  t ? void 0 : t.id,
        materialId: e.value,
        categoryId: null   == =  (n = this.sillStoneData)  ||  void 0   == =  n ? void 0 : n.categories[0]
    }
}
}
}, {

key: "_hookPropertyMATERIAL",
value: function(e) {

    var t, n, a = this,
    r = g.HSApp.App.getApp(),
    o = r.selectionManager.selected(!0)[0],
    i = "",
    s = "";
    if ("cstCZ"   == =  e.name) i = null   == =  (t = this.sillStoneData)  ||  void 0   == =  t ? void 0 : t.id, s = null   == =  (n = this.sillStoneData)  ||  void 0   == =  n ? void 0 : n.categories[0];
    else if ("xtCZ"   == =  e.name) {

        var l, c = Object.values(o.children).filter((function(e) {

            return e instanceof u.HSCore.Model.NCustomizedModelMolding
        })),
    p = c  &&  c[0]  &&  (null   == =  (l = c[0])  ||  void 0   == =  l ? void 0 : l.metadata);
    i = null  ==  p ? void 0 : p.seekId, s = null  ==  p ? void 0 : p.categories[0]
}
switch (e.limitType) {

    case "OPTIONS":
    case "FIXED":
    case "INTERVAL":
    case "NONE":
    case "EXPRESSION":
    return {

        id: "parametric-ceiling-corniceTypeButton-".concat(e.eId),
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            disabled: e.readonly  ||  e.limitType  &&  "FIXED"   == =  e.limitType  ||  "EXPRESSION"   == =  e.limitType,
            className: "MaterialButton",
            seekId: e.value,
            titleLabel: "",
            size: "",
            meta: void 0,
            disableIcon: !0,
            icon: void 0,
            onIconClick: function() {
            },
        asyncParam: void 0,
        asyncTextParam: void 0,
        onClick: function() {

            if (e.name   == =  d.IPropertybarEditParametricopeingHoldAction.AllFaceMaterialReplace) a._faceMaterialReplaceCallBack();
            else if (e.name   == =  d.IPropertybarEditParametricopeingHoldAction.AFaceMaterialReplace) a._aFaceMaterialReplaceCallBack();
            else if (e.name   == =  d.IPropertybarEditParametricopeingHoldAction.BFaceMaterialReplace) a._bFaceMaterialReplaceCallBack();
            else {

                var t = r.cmdManager,
                n = t.createCommand("hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta", [o, e]);
                t.execute(n)
            }
    },
jid: i,
materialId: "cstCZ"   == =  e.name  ||  "xtCZ"   == =  e.name ? e.value : "",
categoryId: s
}
}
}
}
}, {

key: "_hookPropertyProductMeta",
value: function(e) {

    var t = g.HSApp.App.getApp().catalogManager.getProductBySeekIdSync(e.value, void 0);
    switch (e.limitType) {

        case "OPTIONS":
        case "FIXED":
        case "INTERVAL":
        case "NONE":
        case "EXPRESSION":
        return {

            id: "parametric-ceiling-corniceTypeButton-".concat(e.eId),
            type: HSFPConstants.PropertyBarType.ImageButton,
            data: {

                disabled: e.readonly  ||  e.limitType  &&  "FIXED"   == =  e.limitType  ||  "EXPRESSION"   == =  e.limitType,
                className: "MaterialButton",
                seekId: e.value,
                titleLabel: "",
                size: "",
                meta: void 0,
                disableIcon: !0,
                icon: void 0,
                onIconClick: function() {
                },
            asyncParam: void 0,
            asyncTextParam: void 0,
            onClick: function() {

                var t = g.HSApp.App.getApp(),
                n = t.selectionManager.selected(!0)[0],
                a = t.cmdManager,
                r = a.createCommand("hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta", [n, e]);
                a.execute(r)
            },
        jid: t.seedId,
        categoryId: null  ==  t ? void 0 : t.categories[0]
    }
}
}
}
}, {

key: "_hookPropertyRotate",
value: function(e) {

    var t = this;
    return {

        id: e.reactKey,
        type: HSFPConstants.PropertyBarType.CheckBlock,
        data: {

            label: ResourceManager.getString("plugin_ceiling_make_grid_property_rotate"),
            blocks: [{

                    icon: "hs_shuxingmianban_xuanzhuan90",
                    checked: void 0
                }],
        onChange: function() {

            var n = g.HSApp.App.getApp(),
            a = n.selectionManager.selected(!0)[0],
            r = a.parameters.rotation ? a.parameters.rotation : 0,
            o = r + 90   == =  360 ? 0 : r + 90,
            i = n.cmdManager,
            s = i.createCommand(t.commandType.EditParametricOpening, [a]);
            i.execute(s), i.receive("rotationchangeend", {

                node: e,
                newValue: o
            }), i.complete()
    },
disabled: e.readonly,
className: "property-bar-rotateBtn"
}
}
}
}, {

key: "hookPropertyLD",
value: function(e) {

    var t = this.app.selectionManager.selected()[0];
    return {

        id: e.reactKey,
        type: PropertyBarControlTypeEnum.sliderInput,
        uniqueKey: !0,
        data: {

            label: ResourceManager.t(e.friendlyName),
            name: ResourceManager.t(e.friendlyName),
            options: {

                rules: {

                    range: {

                        min: 0,
                        max: 2.8
                    }
            },
        includeUnit: !0,
        readOnly: e.readonly
    },
disabled: e.readonly  ||  "EXPRESSION"   == =  e.limitType,
value: t.z,
onValueChange: function(e) {

    var n = e.detail.value,
    a = g.HSApp.App.getApp().cmdManager,
    r = {

        wallSnapEnable: !1,
        ceilingSnapEnable: !1,
        autoFitDirectionEnable: !1,
        floorSnapEnable: !1,
        contentSnapEnable: !1,
        contentFaceSnappingEnable: !1,
        constraintInRoom: !1
    },
o = a.createCommand(HSFPConstants.CommandType.MoveOpening, [t, void 0, r]);
o.showGizmo = !1, a.execute(o, r), a.receive("moveto", {

    position: {

        z: n
    },
key: {

    ctrl: !1
}
}), a.complete(o)
}
},
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}
}
}, {

key: "_hookPropertyLabel",
value: function(e) {

    return {

        id: "property-text-".concat(e.reactKey),
        getRenderItem: function() {

            return (0, c.default)(ResourceManager.t(e.value))
        }
}
}
}, {

key: "_willShowIndependentPanel",
value: function() {

    this.app.cmdManager.cancel()
}
}, {

key: "_getSelectedModel",
value: function() {

    var e = g.HSApp.App.getApp().selectionManager.selected(!0)[0];
    if (e  &&  e instanceof u.HSCore.Model.ParametricOpening) return e
}
}, {

key: "_showReplaceMaterialPanel",
value: function(e) {

    var t, n = u.HSCatalog.CategoryTypeEnum.ext_mixpaint_replace_material_exclude,
    a = u.HSCatalog.CategoryTypeEnum.ext_material;
    g.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((t = [{

            categoryType: u.HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[g.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = g.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var r = {

    optionFilters: t
},
o = g.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCatelogQueryInfo(e);
r.query = o, r.excludeType = n, r.mydata = {

    types: a,
    modelSearchFilter: {

        sceneType: g.HSApp.Catalog.DataConfig.SceneType.Material
    }
}, r.notFilter = !0, this.catalogPlugin.openIndependentPanel(r, "192bcf0c-d231-4ebb-8fbb-d147d428e7e7"), this.catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this)
}
}, {

key: "_createReplaceFacesMaterialCmd",
value: function(e, t) {

    var n = this.app.cmdManager,
    a = n.createCommand(this.commandType.MixPaint.ReplaceFacesMaterial, [t]);
    n.execute(a)
}
}])
}()
}
