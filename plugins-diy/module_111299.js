/**
 * Module: module_111299
 * Original ID: 111299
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
s = a(n(690294));
n(267757);
var c = a(n(839776)),
d = a(n(88013)),
u = a(n(72029)),
p = a(n(274896)),
g = a(n(998232)),
f = a(n(563741)),
h = a(n(885485)),
m = a(n(473318)),
y = a(n(583534)),
_ = a(n(444824)),
v = a(n(371392)),
C = a(n(316862)),
b = a(n(792800)),
S = a(n(765546)),
w = a(n(452891)),
I = a(n(926954));

function M(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}
var T = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
x = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = M(this, t, [e])).state = {

            width: e.data.profileWidth,
            height: e.data.profileHeight,
            profileThumbnail: e.data.profileThumbnail  ||  "",
            moldingPath: e.data.profile,
            offsetX: e.data.offsetX,
            offsetY: e.data.offsetY,
            profileSizeX: e.data.profileSizeX,
            profileSizeY: e.data.profileSizeY
        },
    n.profileData = e.data.profileData,
    n.dirSelectedItem = e.data.flipNormal ? 1 : 0,
    n.mirSelectedUtem = e.data.flip ? 1 : 0,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {
        }
}, {

key: "showMoldingInCatalog",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    t.signalIndependentHidden.listen(T.ModelingMsgHandler._onCatalogHidden);
    var n = {

        types: [HSCatalog.CategoryTypeEnum.SC_Cornice, HSCatalog.CategoryTypeEnum.SC_Baseboard, HSCatalog.CategoryTypeEnum.SC_Top_Rail],
        customerCategories: []
    };
n.query = {

    categoryId: "ezhome"   == =  HSApp.Config.TENANT ? "e8892a3a-a2d6-3b2e-a6ea-f5bece99a74e" : "7bd849a3-d549-5c0c-9347-7e5229f84b63"
}, n.popOptions = {

style: {

    top: "90px"
}
}, t.openIndependentPanel(n), e.pluginManager.plugins[HSFPConstants.PluginType.ContextualTools].hideStatusBar(), $(".editFrame").focus(), T.UI.postUIMessage("hs.molding", "preventSelectionModel", {
})
}
}, {

key: "_setProfileWidth",
value: function(e, t) {

    var n = {

        width: e,
        height: this.state.height,
        isPreview: t
    };
T.UI.postUIMessage("hs.molding", "updateProfileSize", n)
}
}, {

key: "_setProfileHeight",
value: function(e, t) {

    var n = {

        width: this.state.width,
        height: e,
        isPreview: t
    };
T.UI.postUIMessage("hs.molding", "updateProfileSize", n)
}
}, {

key: "_renderMoldingLocation",
value: function() {

    var e = "M".concat(-80, ", ", 0, " L").concat(80, ", ", 0, " M").concat(77, ", ", 2, " L").concat(80, ", ", 0, ", L").concat(77, ", ").concat(-2, "Z"),
    t = "M".concat(0, ", ", 80, " L", 0, ", ").concat(-80, " M").concat(-2, ", ").concat(-77, " L", 0, ", ").concat(-80, " L", 2, ", ").concat(-77, "Z");
    return React.createElement("g", {

        stroke: "rgb(151, 151, 151)",
        strokeWidth: "1"
    }, React.createElement("path", {

    d: e
}), React.createElement("path", {

d: t
}))
}
}, {

key: "_renderMoldingIcon",
value: function() {

    var e = Math.min(200 * this.state.width, 10),
    t = Math.min(200 * this.state.height, 10);
    Math.abs(this.state.offsetX) < e  &&  0  ! ==   this.state.offsetX  &&  this.setState({

        offsetX: 0
    }), Math.abs(this.state.offsetY) < t  &&  0  ! ==   this.state.offsetY  &&  this.setState({

    offsetY: 0
});
var n, a, o = this.state.profileSizeY / this.state.profileSizeX;
this.state.profileSizeX  >=  this.state.profileSizeY ? (n = 36, a = 36 * o) : this.state.profileSizeX < this.state.profileSizeY  &&  (a = 36, n = 36 / o);
var i = 1  ==  this.mirSelectedUtem ? -n : n,
r = 1  ==  this.dirSelectedItem ? -a : a;
this.profileData.contentType  &&  (new HSCatalog.ContentType(this.profileData.contentType).isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  new HSCatalog.ContentType(this.profileData.contentType).isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (r = 1  ==  this.dirSelectedItem ? a : -a);
var l = Math.abs(i) / (1e3 * this.state.width),
s = Math.abs(r) / (1e3 * this.state.height),
c = l * this.state.offsetX > 36 ? 36 : l * this.state.offsetX,
d = s * this.state.offsetY > 36 ? 36 : s * this.state.offsetY;
return React.createElement("g", {

    stroke: "rgb(151, 151, 151)",
    strokeWidth: "0.05",
    fill: "none",
    transform: "translate(" + c + ", " + d + ") scale(" + i + ", " + r + ")"
}, React.createElement("path", {

d: this.state.moldingPath + "L0.0, 0.0Z"
}))
}
}, {

key: "_offsetMolding",
value: function(e) {

    var t = {

        offsetX: this.state.offsetX / 10,
        offsetY: -this.state.offsetY / 10,
        isPreview: e
    };
T.UI.postUIMessage("hs.molding", "offsetMolding", t)
}
}, {

key: "_resetAllProperty",
value: function() {

    this.setState({

        width: this.state.profileSizeX,
        height: this.state.profileSizeY,
        offsetX: 0,
        offsetY: 0
    }), this.dirSelectedItem = 0, this.mirSelectedUtem = 0, T.UI.postUIMessage("hs.molding", "reset", {
})
}
}, {

key: "_getMoldingMaterialType",
value: function(e) {

    var t = new HSCatalog.ContentType(e.contentType._types),
    n = HSCatalog.DefaultItemTypeEnum.CorniceMaterial;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (n = HSCatalog.DefaultItemTypeEnum.BaseboardMaterial), n
}
}, {

key: "_applyAllMolding",
value: function() {

    var e = this,
    t = HSApp.App.getApp().catalogManager,
    n = {
    },
a = this.profileData.seekId;
t.getProductBySeekId(a).then((function(a) {

    if (a) {

        var o = e._getMoldingMaterialType(a);
        Promise.all([t.getDefaultItem(o)]).then(function(e) {

            n.data = T.ModelingMsgHandler._createMoldingMsgData(this.profileData, e), n.width = this.state.width, n.height = this.state.height, T.UI.postUIMessage("hs.molding", "applyAll", n)
        }.bind(e))
}
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.profileSizeY > this.state.profileSizeX,
    n = {

        src: e.state.profileThumbnail,
        tooltip: ResourceManager.getString("plugin_customizedcabinet_style"),
        className: "moldingPanelDiv",
        onclick: function() {

            e.showMoldingInCatalog()
        }
},
a = {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
    btns: [{

            src: [f.default, h.default]
        }, {

        src: [m.default, y.default]
    }],
onchange: function(t) {

    T.UI.postUIMessage("hs.molding", "flipNormal"), T.UI.focusEditFrame(), e.dirSelectedItem = t
},
selectedIndex: e.dirSelectedItem
},
o = {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
    btns: [{

            src: [d.default, u.default]
        }, {

        src: [p.default, g.default]
    }],
onchange: function(t) {

    T.UI.postUIMessage("hs.molding", "flipHorizontal"), T.UI.focusEditFrame(), e.mirSelectedUtem = t
},
selectedIndex: e.mirSelectedUtem
},
i = {

    className: "",
    iconSrc: I.default,
    value: t ? e.state.height : e.state.width,
    delay: !1,
    options: {

        unitType: "mm",
        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .001,
                minInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: .4,
                maxInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    }
},
onValueChangeStart: function() {
},
onValueChange: function(n) {

    t ? e.setState({

        height: n.detail.value
    }) : e.setState({

    width: n.detail.value
}), t ? e._setProfileHeight(n.detail.value, !0) : e._setProfileWidth(n.detail.value, !0)
},
onValueChangeEnd: function(n) {

    t ? e._setProfileHeight(n.detail.value, !1) : e._setProfileWidth(n.detail.value, !1)
}
},
r = {

    className: "",
    iconSrc: w.default,
    value: t ? e.state.width : e.state.height,
    delay: !1,
    options: {

        unitType: "mm",
        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .001,
                minInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: .4,
                maxInput: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    }
},
onValueChangeStart: function() {
},
onValueChange: function(n) {

    t ? e.setState({

        width: n.detail.value
    }) : e.setState({

    height: n.detail.value
}), t ? e._setProfileWidth(n.detail.value, !0) : e._setProfileHeight(n.detail.value, !0)
},
onValueChangeEnd: function(n) {

    t ? e._setProfileWidth(n.detail.value, !1) : e._setProfileHeight(n.detail.value, !1)
}
},
l = {

    value: e.state.offsetX  ||  0,
    className: " mold-panel-slider-bar",
    options: {

        rules: {

            range: {

                max: 1e3 * e.state.width,
                min: 1e3 * -e.state.width
            }
    },
readOnly: !1
},
onValueChangeStart: function() {
},
onValueChange: function(t) {

    e.setState({

        offsetX: t
    }), e._offsetMolding(!0)
},
onValueChangeEnd: function(t) {

    e._offsetMolding(!1)
}
},
s = {

    value: e.state.offsetY,
    className: " mold-panel-slider-bar",
    options: {

        rules: {

            range: {

                max: 1e3 * e.state.height,
                min: 1e3 * -e.state.height
            }
    },
readOnly: !1
},
onValueChangeStart: function() {
},
onValueChange: function(t) {

    e.setState({

        offsetY: t
    }), e._offsetMolding(!0)
},
onValueChangeEnd: function(t) {

    e._offsetMolding(!1)
}
},
M = {

    className: "customized-molding-apply-all",
    text: ResourceManager.getString("plugin_customizedModeling_apply"),
    onclick: function() {

        e._applyAllMolding()
    }
};
return React.createElement("div", {

    className: "panel-wrap"
}, React.createElement("div", {

className: "panel-title"
}, ResourceManager.getString("plugin_customized_toolbar_molding_preview_title"), React.createElement("div", {

className: "panel-molding-text",
onClick: function() {

    return e._resetAllProperty()
}
}, ResourceManager.getString("plugin_customizedmodel_text_set_default"))), React.createElement("div", null, React.createElement(v.default, {

data: n
})), React.createElement("div", null, React.createElement(_.default, {

data: i
})), React.createElement("div", null, React.createElement(_.default, {

data: r
})), React.createElement("div", null, React.createElement(S.default, {

data: M
})), React.createElement(c.default, {

data: o
}), React.createElement(c.default, {

data: a
}), React.createElement("div", {

className: "panel-body panel-molding-body"
}, React.createElement("div", {

className: "panel-molding-context"
}, React.createElement("div", {

className: "panel-molding-contnt"
}, React.createElement("div", {

className: "panel-molding-location"
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
style: {

    width: "160",
    height: "160"
},
viewBox: "-80 -80 160 160"
}, this._renderMoldingLocation(), this._renderMoldingIcon()))), React.createElement("div", {

className: "panel-molding-slider-x"
}, React.createElement(C.default, {

data: l
})), React.createElement("div", {

className: "panel-molding-slider-y"
}, React.createElement(b.default, {

data: s
})))))
}
}])
}(React.Component);
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        M(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, null, [{

        key: "show",
        value: function(e) {

            var n = document.getElementById("ui-container");
            if (n  &&  !document.getElementById("mold-preview-panel")) {

                var a = {

                    flip: e.flip  ||  !1,
                    flipNormal: e.flipNormal,
                    profileWidth: e.profileData.profileWidth,
                    profileHeight: e.profileData.profileHeight,
                    profileThumbnail: e.profileData.thumbnail,
                    profile: e.profileData.profileHigh  ||  e.profileData.profile,
                    profileSizeX: e.profileData.profileSizeX,
                    profileSizeY: e.profileData.profileSizeY,
                    offsetX: 10 * e.profileData.offsetX  ||  0,
                    offsetY: 10 * -e.profileData.offsetY  ||  0,
                    profileData: e.profileData
                },
            o = document.createElement("div");
            o.setAttribute("id", "mold-preview-panel"), o.className = "mold-preview-panel", n.appendChild(o), t.instance = ReactDOM.render(React.createElement(x, {

                data: a
            }), o)
    }
}
}, {

key: "updateState",
value: function(e) {

    if (t.instance) {

        var n = {

            width: e.profileData.profileWidth,
            height: e.profileData.profileHeight,
            profileThumbnail: e.profileData.thumbnail,
            moldingPath: e.profileData.profileHigh  ||  e.profileData.profile,
            profileSizeX: e.profileData.profileSizeX,
            profileSizeY: e.profileData.profileSizeY,
            offsetX: 10 * e.profileData.offsetX  ||  0,
            offsetY: 10 * -e.profileData.offsetY  ||  0
        };
    t.instance.setState(n), t.instance.profileData = e.profileData, t.instance.profileData.contentType = new HSCatalog.ContentType(e.profileData.contentType)
}
}
}, {

key: "destroy",
value: function() {

    var e = document.getElementById("mold-preview-panel");
    e  &&  (ReactDOM.unmountComponentAtNode(e), e.parentNode.removeChild(e))
}
}])
}(React.Component)
}
