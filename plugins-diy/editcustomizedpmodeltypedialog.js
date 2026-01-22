/**
 * Module: EditCustomizedPModelTypeDialog
 * Original ID: 198343
 * Exports: EditCustomizedPModelTypeDialog
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditCustomizedPModelTypeDialog = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(479704)),
d = a(n(526209)),
u = a(n(186503)),
p = a(n(652748)),
g = a(n(226180)),
f = a(n(388351)),
h = a(n(960257)),
m = a(n(500671)),
y = a(n(317673)),
_ = a(n(95648)),
v = a(n(919665)),
C = n(500992);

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
w.propTypes = {

    item: d.default.string.isRequired,
    selectedItem: d.default.string.isRequired,
    modelImages: d.default.array.isRequired,
    onModeTypeChange: d.default.func.isRequired
};
var I = (0, u.default)({

    propTypes: {

        create: d.default.func.isRequired,
        cancel: d.default.func.isRequired,
        cancelCmd: d.default.func.isRequired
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

    plugin_customizedModeling_type_ceiling: HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling,
    plugin_customizedModeling_type_feature_wall: HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall,
    plugin_customizedModeling_type_platform: HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform,
    plugin_customizedModeling_type_personalized: HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal
},
modelImageMap: {

    plugin_customizedModeling_type_ceiling: [p.default, g.default],
    plugin_customizedModeling_type_feature_wall: [f.default, h.default],
    plugin_customizedModeling_type_platform: [m.default, y.default],
    plugin_customizedModeling_type_personalized: [_.default, v.default]
},
getInitialState: function() {

    return {

        show: !1,
        disabled: !0,
        selectedItem: this.data.default
    }
},
toggleSelectModelType: function() {

    this.setState({

        show: !this.state.show
    })
},
_onModeTypeChange: function(e) {

    this.setState({

        selectedItem: e
    }), this.setState({

    show: !1
}), this.setState({

disabled: !1
})
},
_onCreateClicked: function() {

    this.state.disabled  ||  (this.props.create({

        modelContentType: this.modelContentTypeMap[this.state.selectedItem]
    }), $(".feedbackentrybtn").css("zIndex", 101))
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

        t.push(React.createElement(w, {

            item: n,
            selectedItem: e.state.selectedItem,
            modelImages: e.modelImageMap[n],
            onModeTypeChange: e._onModeTypeChange
        }))
})), React.createElement("div", null, React.createElement("div", {

className: "model-type-field"
}, React.createElement("div", {

className: "model-type-tile"
}, ResourceManager.getString("plugin_customizedModeling_model_type")), React.createElement("div", {

className: "model-type-container"
}, t)), React.createElement("div", {

className: "createcustomizedmodelbuttons customizedmodel-buttons"
}, React.createElement(C.Button, {

className: "cancelbutton",
shape: "circle",
onClick: this._onCancelClicked
}, ResourceManager.getString("cancel")), React.createElement(C.Button, {

className: "createbutton",
disabled: this.state.disabled,
shape: "circle",
type: "primary",
onClick: this._onCreateClicked
}, ResourceManager.getString(this.props.isModify ? "plugin_customizedModeling_modify" : "plugin_customizedModeling_create"))))
}
}),
M = (0, u.default)({

    propTypes: {

        onCreate: d.default.func.isRequired
    },
close: function(e) {

    e ? this.refs.root.handleOkClick(event) : this.refs.root.handleCancelClick(event)
},
onCreate: function(e) {

    this.close(!0), this.props.onCreate(e)
},
cancelCmd: function() {
},
addEndLog: function(e) {

    HSApp.App.getApp().userTrackLogger.push("editCustomizedModelType", {

        description: "修改自由造型类型",
        group: HSFPConstants.LogGroupTypes.ContentOperation,
        type: "diy2.0",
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

    var e = React.createElement(I, {

        create: this.onCreate,
        cancel: this.close,
        cancelCmd: this.cancelCmd,
        initType: this.props.initType,
        isModify: !0
    });
return React.createElement(c.default, {

    ref: "root",
    windowname: "createcustomizedmodel",
    class: "createcustomizedmodel",
    headername: ResourceManager.getString("plugin_customizedModeling_modify_ceiling_type"),
    contents: e,
    winwidth: 576,
    winheight: 354,
    wintop: 178,
    cancelcall: this.cancelCall,
    submitcall: this.submitCall
})
}
});
t.EditCustomizedPModelTypeDialog = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._initType = t
    }), [{

        key: "show",
        value: function(e) {

            var t = React.createElement(M, {

                onCreate: e,
                initType: this._initType
            });
        ReactDOM.render(t, document.querySelector(".popupcontainer"))
    }
}])
}()
}
