/**
 * Module: ModifyCustomizedModelDialog
 * Original ID: 545743
 * Exports: ModifyCustomizedModelDialog
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ModifyCustomizedModelDialog = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(479704)),
d = n(500992),
u = a(n(526209)),
p = a(n(186503)),
g = a(n(652748)),
f = a(n(226180)),
h = a(n(388351)),
m = a(n(960257)),
y = a(n(500671)),
_ = a(n(317673)),
v = a(n(95648)),
C = a(n(919665));

function b(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var w = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = b(this, t, [e])).close = n.close.bind(n),
        n.onCreate = n.onCreate.bind(n),
        n.cancelCmd = n.cancelCmd.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "cancelCmd",
        value: function() {

            var e = HSApp.App.getApp().cmdManager,
            t = e.current;
            t  &&  t.type   == =  HSFPConstants.CommandType.CreateRoomAttachedCustomizedModel  &&  e.cancel()
        }
}, {

key: "close",
value: function(e) {

    try {

        e ? this.refs.root.handleOkClick(event) : this.refs.root.handleCancelClick(event)
    } catch (e) {

    var t = document.querySelector(".createcustomizedmodel");
    t  &&  ReactDOM  &&  ReactDOM.unmountComponentAtNode(t)
}
}
}, {

key: "onCreate",
value: function(e) {

    this.close(!0), this.props.onCreate(e)
}
}, {

key: "render",
value: function() {

    var e = React.createElement(M, {

        create: this.onCreate,
        cancel: this.close,
        cancelCmd: this.cancelCmd
    });
return React.createElement(c.default, {

    ref: "root",
    windowname: "createcustomizedmodel",
    class: "createcustomizedmodel",
    headername: ResourceManager.getString("plugin_customizedModeling_select_model_type_header"),
    contents: e,
    winwidth: 576,
    winheight: 330,
    wintop: 178
})
}
}])
}(React.Component);
w.propTypes = {

    onCreate: u.default.func.isRequired
};
var I = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = b(this, t, [e])).state = {

            isHover: !1
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onMouseEnter",
        value: function() {

            this.setState({

                isHover: !0
            })
    }
}, {

key: "onMouseLeave",
value: function() {

    this.setState({

        isHover: !1
    })
}
}, {

key: "onModeTypeChange",
value: function(e) {

    this.props.onModeTypeChange(e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.item,
    n = this.props.selectedItem,
    a = this.props.modelImages,
    o = ["model-image"];
    n   == =  t ? o.push("model-image-selected") : this.state.isHover  &&  o.push("model-image-hover"), o = o.join(" ");
    var i = ["model-description"];
    return (n   == =  t  ||  this.state.isHover)  &&  i.push("model-description-highlight"), i = i.join(" "), React.createElement("li", {

        role: "presentation",
        className: "model-view-li",
        onClick: function(n) {

            return e.onModeTypeChange(t)
        },
    onMouseEnter: function() {

        return e.onMouseEnter()
    },
onMouseLeave: function() {

    return e.onMouseLeave()
}
}, React.createElement("div", {

className: o
}, React.createElement("img", {

src: a[0]
}), n   == =  t  &&  React.createElement("input", {

className: "model-checkbox",
type: "checkbox"
})), React.createElement("div", {

className: i
}, React.createElement("div", {

className: "model-name"
}, ResourceManager.getString(t)), React.createElement("div", {

className: "model-tips"
}, ResourceManager.getString("".concat(t, "_tips")))))
}
}])
}(React.Component);
I.propTypes = {

    item: u.default.string.isRequired,
    selectedItem: u.default.string.isRequired,
    modelImages: u.default.array.isRequired,
    onModeTypeChange: u.default.func.isRequired
};
var M = (0, p.default)({

    propTypes: {

        create: u.default.func.isRequired,
        cancel: u.default.func.isRequired,
        cancelCmd: u.default.func.isRequired,
        isShowModelSize: u.default.bool.isRequired
    },
doit: function() {

    this.state.show  &&  this.setState({

        show: !1
    })
},
data: {

    default: "plugin_customizedModeling_select_model_type",
    defaultSizeRange: "plugin_customizedModeling_model_size_refined",
    types: ["plugin_customizedModeling_type_ceiling", "plugin_customizedModeling_type_feature_wall", "plugin_customizedModeling_type_platform", "plugin_customizedModeling_type_personalized"]
},
modelContentTypeMap: {

    plugin_customizedModeling_type_ceiling: HSCatalog.ContentTypeEnum.CustomizedCeiling,
    plugin_customizedModeling_type_feature_wall: HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
    plugin_customizedModeling_type_platform: HSCatalog.ContentTypeEnum.CustomizedPlatform,
    plugin_customizedModeling_type_personalized: HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel
},
modelImageMap: {

    plugin_customizedModeling_type_ceiling: [g.default, f.default],
    plugin_customizedModeling_type_feature_wall: [h.default, m.default],
    plugin_customizedModeling_type_platform: [y.default, _.default],
    plugin_customizedModeling_type_personalized: [v.default, C.default]
},
getInitialState: function() {

    return {

        show: !1,
        disabled: !0,
        selectedItem: this.data.default,
        selectedSizeRange: HSCore.Model.CustomizedModel.getDefaultSizeRange(this.modelContentTypeMap[this.data.default])
    }
},
toggleSelectModelType: function() {

    this.setState({

        show: !this.state.show
    })
},
_onSizeRangeChange: function(e) {

    this.state.disabled  ||  this.setState({

        selectedSizeRange: e.currentTarget.id
    })
},
_onModeTypeChange: function(e) {

    this.setState({

        selectedItem: e
    }), this.setState({

    selectedSizeRange: HSCore.Model.CustomizedModel.getDefaultSizeRange(this.modelContentTypeMap[e])
}), this.setState({

show: !1
}), this.setState({

disabled: !1
})
},
_onCreateClicked: function() {

    if (!this.state.disabled) {

        var e = this.state.selectedSizeRange,
        t = HSApp.Util.EventTrack.instance();
        t.track(HSApp.Util.EventGroupEnum.Rightmenu, "enter_diy_env_event", {

            entrance: "catalog",
            IF_env: HSApp.App.getApp().activeEnvironmentId
        }), t.track(HSApp.Util.EventGroupEnum.Customize, "".concat(this.modelContentTypeMap[this.state.selectedItem].replace(/ /g, "_"), "_event"), {

        diySize: e
    }), this.props.create({

    modelContentType: this.modelContentTypeMap[this.state.selectedItem],
    modelSizeRange: this.state.selectedSizeRange
}), $(".feedbackentrybtn").css("zIndex", 101)
}
},
_onCancelClicked: function() {

    this.props.cancel(), this.props.cancelCmd()
},
componentDidMount: function() {

    document.body.addEventListener("click", this.doit, !0)
},
componentWillUnmount: function() {

    document.body.removeEventListener("click", this.doit)
},
render: function() {

    var e = this,
    t = [];
    return this.state.selectedItem   == =  this.data.default  &&  this.props.isModify  &&  this.props.initType  &&  this._onModeTypeChange(this.props.initType), this.data.types.forEach((function(n) {

        t.push(React.createElement(I, {

            item: n,
            selectedItem: e.state.selectedItem,
            modelImages: e.modelImageMap[n],
            onModeTypeChange: e._onModeTypeChange
        }))
})), React.createElement("div", null, this.props.isShowModelSize  &&  React.createElement("div", {

className: "model-size-field"
}, React.createElement("div", {

className: "model-size-tile"
}, ResourceManager.getString("plugin_customizedModeling_model_size")), React.createElement("div", {

className: "modeloutputtogglecontainer"
}, React.createElement("ul", {

className: "modelsizecontainer",
ref: "modelsizecontainer"
}, React.createElement("li", {

id: "low",
className: "outputitem ".concat(this.state.disabled ? "buttonDisabled" : "low"   == =  this.state.selectedSizeRange ? "active" : "buttonEnabled"),
onClick: function(t) {

    return e._onSizeRangeChange(t, e.data)
}
}, ResourceManager.getString("plugin_customizedModeling_model_size_rough")), React.createElement("li", {

id: "middle",
className: "outputitem ".concat(this.state.disabled ? "buttonDisabled" : "middle"   == =  this.state.selectedSizeRange ? "active" : "buttonEnabled"),
onClick: function(t) {

    return e._onSizeRangeChange(t, e.data)
}
}, ResourceManager.getString("plugin_customizedModeling_model_size_ordinary")), React.createElement("li", {

id: "high",
className: "outputitem ".concat(this.state.disabled ? "buttonDisabled" : "high"   == =  this.state.selectedSizeRange ? "active" : "buttonEnabled"),
onClick: function(t) {

    return e._onSizeRangeChange(t, e.data)
}
}, ResourceManager.getString("plugin_customizedModeling_model_size_refined"))))), React.createElement("div", {

className: "model-type-field"
}, this.props.isShowModelSize  &&  React.createElement("div", {

className: "model-type-tile"
}, ResourceManager.getString("plugin_customizedModeling_model_type")), React.createElement("div", {

className: "model-type-container"
}, t)), React.createElement("div", {

className: "createcustomizedmodelbuttons customizedmodel-buttons"
}, React.createElement(d.Button, {

className: "cancelbutton",
type: "default",
onClick: this._onCancelClicked
}, ResourceManager.getString("cancel")), React.createElement(d.Button, {

className: "createbutton",
disabled: this.state.disabled,
type: "primary",
onClick: this._onCreateClicked
}, ResourceManager.getString(this.props.isModify ? "plugin_customizedModeling_modify" : "plugin_customizedModeling_create"))))
}
}),
A = (0, p.default)({

    propTypes: {

        onCreate: u.default.func.isRequired
    },
close: function(e) {

    e ? this.refs.root.handleOkClick(event) : this.refs.root.handleCancelClick(event)
},
onCreate: function(e) {

    this.close(!0), this.props.onCreate(e)
},
cancelCmd: function() {

    var e = HSApp.App.getApp().cmdManager,
    t = e.current;
    t  &&  t.type   == =  HSFPConstants.CommandType.CreateRoomAttachedCustomizedModel  &&  e.cancel()
},
addEndLog: function(e) {

    HSApp.App.getApp().userTrackLogger.push("editCustomizedModelType", {

        description: "修改自由造型类型",
        group: HSFPConstants.LogGroupTypes.ContentOperation,
        type: "diy1.0",
        validOperation: e
    }, {

    triggerType: "end"
})
},
cancelCall: function() {

    this.addEndLog(!1)
},
submitCall: function() {

    this.addEndLog(!0)
},
render: function() {

    var e = React.createElement(M, {

        create: this.onCreate,
        cancel: this.close,
        cancelCmd: this.cancelCmd,
        initType: this.props.initType,
        isModify: !0,
        isShowModelSize: !0
    });
return React.createElement(c.default, {

    ref: "root",
    windowname: "createcustomizedmodel",
    class: "createcustomizedmodel",
    headername: ResourceManager.getString("plugin_customizedModeling_modify_ceiling_type"),
    contents: e,
    winwidth: 576,
    winheight: 454,
    wintop: 178,
    cancelcall: this.cancelCall,
    submitcall: this.submitCall
})
}
});
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "show",
        value: function(e) {

            var t = React.createElement(w, {

                onCreate: e
            });
        ReactDOM.render(t, document.querySelector(".popupcontainer"))
    }
}])
}(),
t.ModifyCustomizedModelDialog = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._initType = t
    }), [{

        key: "show",
        value: function(e) {

            var t = React.createElement(A, {

                onCreate: e,
                initType: this._initType
            });
        ReactDOM.render(t, document.querySelector(".popupcontainer"))
    }
}])
}()
}
