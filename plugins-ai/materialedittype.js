/**
 * Module: MaterialEditType
 * Original ID: 777717
 * Exports: MaterialEditType, MaterialEditResetType, MaterialEditCard, ShowMaterialEditComponent
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialEditType = t.MaterialEditResetType = t.MaterialEditCard = void 0,
t.ShowMaterialEditComponent = function(e) {

    var t = document.querySelector("#plugin-container .materialeditcard-container");
    if (!t) {

        (t = document.createElement("div")).className = "materialeditcard-container";
        var n = document.querySelector("#plugin-container");
        null  ==  n  ||  n.append(t)
    }
d.default.render(p.createElement(C, {

    rootDom: t,
    materialEditProps: e
}), t)
};
var i = a(n(332541)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
d = a(n(276033)),
g = n(500992);
n(889324);
var f = n(678797);

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var y = t.MaterialEditType = function(e) {

    return e.Angle = "Angle",
    e.VerticalScale = "VerticalScale",
    e.VerticalOffset = "VerticlaOffset",
    e.HorizontalScale = "HorizontalScale",
    e.HorizontalOffset = "HorizontalOffset",
    e
}({
}),
v = t.MaterialEditResetType = function(e) {

    return e.Position = "position",
    e.Scale = "scale",
    e
}({
}),
C = t.MaterialEditCard = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = m(this, t, [e]))._propertyBarPlugin = void 0,
        n._documentClickedHidePopup = void 0,
        n._resetClick = function(e) {

            e   == =  v.Position ? n.props.materialEditProps.onPositionReset() : e   == =  v.Scale  &&  n.props.materialEditProps.onScaleReset(),
            n._updateMaterialInfo()
        },
    n._equalScale = function() {

        n.setState({

            equalScale: !n.state.equalScale
        })
},
n._close = function() {

    document.removeEventListener("mousedown", n._documentClickedHidePopup),
    d.default.unmountComponentAtNode(n.props.rootDom)
},
n._hideList = function(e) {

    e  &&  (e   == =  v.Position ? n.setState({

        position: !n.state.position
    }) : e   == =  v.Scale  &&  n.setState({

    scale: !n.state.scale
}))
},
n._propertyBarPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar),
n._documentClickedHidePopup = n.documentClickedHidePopup.bind(n),
n.state = {

    equalScale: !1,
    position: !0,
    scale: !0,
    angle: n.props.materialEditProps.rotation,
    hOffset: n.props.materialEditProps.sliderOffsetX,
    vOffset: n.props.materialEditProps.sliderOffsetY,
    hScale: n.props.materialEditProps.scaleX,
    vScale: n.props.materialEditProps.scaleY
},
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            document.addEventListener("mousedown", this._documentClickedHidePopup)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this._close()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = [{

            label: ResourceManager.getString("plugin_parametric_background_propertybar_material_replace"),
            children: [{

                    compType: HSFPConstants.PropertyBarType.ImageButton
                }]
    }, {

    resetType: v.Position,
    label: ResourceManager.getString("plugin_parametric_background_propertybar_material_position"),
    children: [{

            compType: HSFPConstants.PropertyBarType.SliderInput,
            label: ResourceManager.getString("plugin_parametric_background_propertybar_material_rotation"),
            type: y.Angle,
            unit: "˚",
            value: this.state.angle,
            range: {

                min: -180,
                max: 180
            }
    }, {

    compType: HSFPConstants.PropertyBarType.SliderInput,
    label: ResourceManager.getString("plugin_parametric_background_propertybar_material_horizontal_offset"),
    type: y.HorizontalOffset,
    unit: "mm",
    value: this.state.hOffset,
    range: {

        max: this.props.materialEditProps.maxSliderX,
        min: -this.props.materialEditProps.maxSliderX
    }
}, {

compType: HSFPConstants.PropertyBarType.SliderInput,
label: ResourceManager.getString("plugin_parametric_background_propertybar_material_vertical_offset"),
type: y.VerticalOffset,
unit: "mm",
value: this.state.vOffset,
range: {

    max: this.props.materialEditProps.maxSliderY,
    min: -this.props.materialEditProps.maxSliderY
}
}]
}, {

resetType: v.Scale,
label: ResourceManager.getString("plugin_parametric_background_propertybar_material_scale"),
children: [{

        compType: HSFPConstants.PropertyBarType.SliderInputGroup,
        unit: ResourceManager.getString("plugin_contentmaterialreplace_unittype_times"),
        displayDigits: 1,
        scaleStep: .1,
        range: {

            min: .1,
            max: 10
        }
}]
}],
n = {

    position: "absolute",
    zIndex: 120,
    top: (this.getThumbnailView().height  ||  -10) + 60,
    right: 8
},
a = this.getPropertyBarSize(),
o = {

    className: "hs-hover-shadow",
    initialWidth: a.width,
    initialHeight: a.height,
    titleSetting: {

        title: ResourceManager.getString("plugin_parametric_background_propertybar_material_edit"),
        enableCloseBtn: !0
    },
scrollYTip: !1,
enableYScroll: !1,
scrollXTip: !1,
enableXScroll: !1
};
return p.createElement(g.DraggableModal, (0, i.default)({

    style: n
}, o), p.createElement("div", {

className: "material-edit-card-property"
}, t.map((function(t, n) {

return e._getChildNode(t, n)
}))))
}
}, {

key: "getThumbnailView",
value: function() {

    var e = HSApp.App.getApp().layoutMgr.getPosition("ThumbnailView");
    return e.left  >=  document.documentElement.clientWidth  &&  (e.height = 0), e
}
}, {

key: "getPropertyBarSize",
value: function() {

    return HSApp.App.getApp().layoutMgr.getPosition("PropertyBar")
}
}, {

key: "_getChildNode",
value: function(e, t) {

    var n = this;
    return p.createElement("div", {

        key: "parent_".concat(t),
        className: "material-edit-item"
    }, p.createElement("div", {

    className: "title"
}, p.createElement("span", {

className: "text"
}, e.label), e.resetType ? p.createElement("div", {

className: "reset"
}, p.createElement("span", {

className: "reset-text",
onClick: this._resetClick.bind(this, e.resetType)
}, ResourceManager.getString("customized_products_restore_default")), e.resetType  &&  this.state[e.resetType] ? p.createElement(f.Icons, {

type: "hs_xiao_shijiantou_zuo1",
className: "arrow-img",
onClick: this._hideList.bind(this, e.resetType)
}) : p.createElement(f.Icons, {

type: "hs_xiao_shijiantou_xia",
className: "arrow-img",
onClick: this._hideList.bind(this, e.resetType)
})) : null), e.resetType  &&  this.state[e.resetType]  ||  !e.resetType ? p.createElement("div", {

className: "content"
}, e.children.map((function(e, t) {

return n._getComponentByType(e.compType, e, t)
}))) : null)
}
}, {

key: "_getComponentByType",
value: function(e, t, n) {

    var a, o, i, r, l, s, c, u, d, g = this,
    f = null   == =  (a = this._propertyBarPlugin)  ||  void 0   == =  a ? void 0 : a.handler.getWidgetsByType(e);
    if (!f) return null;
    switch (e) {

        case HSFPConstants.PropertyBarType.ImageButton:
        return d = {

            seekId: this.props.materialEditProps.seekId,
            disableIcon: !1,
            disabled: this.props.materialEditProps.replaceDisabled,
            icon: "hs_shuxingmianban_xuanzhuan45",
            onIconClick: function() {

                g.props.materialEditProps.onRotateIconClick(), g._updateMaterialInfo()
            },
        onClick: this.props.materialEditProps.onReplaceBtnClick
    }, p.createElement(f, {

    key: n,
    className: "image-button",
    data: d
});
case HSFPConstants.PropertyBarType.SliderInput:
return d = {

    label: null  ! ==   (o = t.label)  &&  void 0  ! ==   o ? o : "",
    value: null  ! ==   (i = t.value)  &&  void 0  ! ==   i ? i : null   == =  (r = t.range)  ||  void 0   == =  r ? void 0 : r.min,
    className: "",
    options: {

        displayDigits: null  ! ==   (l = t.displayDigits)  &&  void 0  ! ==   l ? l : 0,
        unitType: t.unit,
        rules: {

            range: t.range
        }
},
scaleStep: null  ! ==   (s = t.scaleStep)  &&  void 0  ! ==   s ? s : 1,
onValueChangeStart: function(e) {

    t.type  &&  g._onValueChangeStart(t.type, e.detail.value)
},
onValueChange: function(e) {

    t.type  &&  g._onValueChange(t.type, e.detail.value)
},
onValueChangeEnd: function(e) {

    t.type  &&  g._onValueChangeEnd(t.type, e.detail.value)
}
}, p.createElement(f, {

key: n,
className: "slider-input",
data: d
});
case HSFPConstants.PropertyBarType.SliderInputGroup:
return d = {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_parametric_background_propertybar_material_horizontal_scale"),
            options: {

                unitType: t.unit,
                displayDigits: t.displayDigits,
                rules: {

                    range: t.range
                }
        },
    value: this.state.hScale,
    scaleStep: null  ! ==   (c = t.scaleStep)  &&  void 0  ! ==   c ? c : 1,
    controller: {

        onValueChangeStart: function(e) {

            g._onValueChangeStart(y.HorizontalScale, e.detail.value)
        },
    onValueChange: function(e) {

        g._onValueChange(y.HorizontalScale, e.detail.value)
    },
onValueChangeEnd: function(e) {

    g._onValueChangeEnd(y.HorizontalScale, e.detail.value)
}
}
}, {

label: ResourceManager.getString("plugin_parametric_background_propertybar_material_vertical_scale"),
options: {

    unitType: t.unit,
    displayDigits: t.displayDigits,
    rules: {

        range: t.range
    }
},
value: this.state.vScale,
scaleStep: null  ! ==   (u = t.scaleStep)  &&  void 0  ! ==   u ? u : 1,
controller: {

    onValueChangeStart: function(e) {

        g._onValueChangeStart(y.VerticalScale, e.detail.value)
    },
onValueChange: function(e) {

    g._onValueChange(y.VerticalScale, e.detail.value)
},
onValueChangeEnd: function(e) {

    g._onValueChangeEnd(y.VerticalScale, e.detail.value)
}
}
}],
proportionalOption: {

    checked: this.state.equalScale,
    showTooltip: !0,
    onChange: function() {

        g._equalScale()
    }
}
}, p.createElement(f, {

key: n,
data: d
})
}
return null
}
}, {

key: "_onValueChangeStart",
value: function(e, t) {

    switch (e) {

        case y.Angle:
        this.props.materialEditProps.position.onRotateChangeStart(t);
        break;
        case y.HorizontalOffset:
        this.props.materialEditProps.position.onOffsetXChangeStart(t);
        break;
        case y.VerticalOffset:
        this.props.materialEditProps.position.onOffsetYChangeStart(t);
        break;
        case y.HorizontalScale:
        this.props.materialEditProps.scale.onScaleXChangeStart(t, this.state.equalScale);
        break;
        case y.VerticalScale:
        this.props.materialEditProps.scale.onScaleYChangeStart(t, this.state.equalScale)
    }
}
}, {

key: "_onValueChange",
value: function(e, t) {

    switch (e) {

        case y.Angle:
        this.props.materialEditProps.position.onRotateChange(t);
        break;
        case y.HorizontalOffset:
        this.props.materialEditProps.position.onOffsetXChange(t);
        break;
        case y.VerticalOffset:
        this.props.materialEditProps.position.onOffsetYChange(t);
        break;
        case y.HorizontalScale:
        this.props.materialEditProps.scale.onScaleXChange(t, this.state.equalScale);
        break;
        case y.VerticalScale:
        this.props.materialEditProps.scale.onScaleYChange(t, this.state.equalScale)
    }
}
}, {

key: "_onValueChangeEnd",
value: function(e, t) {

    switch (e) {

        case y.Angle:
        this.props.materialEditProps.position.onRotateChangeEnd(t);
        break;
        case y.HorizontalOffset:
        this.props.materialEditProps.position.onOffsetXChangeEnd(t);
        break;
        case y.VerticalOffset:
        this.props.materialEditProps.position.onOffsetYChangeEnd(t);
        break;
        case y.HorizontalScale:
        this.props.materialEditProps.scale.onScaleXChangeEnd(t, this.state.equalScale);
        break;
        case y.VerticalScale:
        this.props.materialEditProps.scale.onScaleYChangeEnd(t, this.state.equalScale)
    }
this._updateMaterialInfo()
}
}, {

key: "_updateMaterialInfo",
value: function() {

    var e = this.props.materialEditProps.updateMaterialInfo();
    this.setState({

        angle: e.rotation,
        hOffset: e.sliderOffsetX,
        vOffset: e.sliderOffsetY,
        hScale: e.scaleX,
        vScale: e.scaleY
    })
}
}, {

key: "documentClickedHidePopup",
value: function(e) {

    var t = $("#plugin-container .materialeditcard-container");
    !t.is(e.target)  &&  0   == =  t.has(e.target).length  &&  this._close()
}
}])
}(p.Component)
}
