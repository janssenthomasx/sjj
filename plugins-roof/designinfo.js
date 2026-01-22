/**
 * Module: DesignInfo
 * Original ID: 684849
 * Exports: DesignInfo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DesignInfo = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(600917),
c = n(678797);
n(827317);
var d = n(635589),
p = n(518193);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var m = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = h(this, t, [e]))._menuItems = void 0,
        n.state = {

            designName: e.designName,
            designNameLength: n.computedNameLength(e.designName),
            userId: e.userId,
            showdesignName: !1,
            designNameError: !1,
            isHover: !1,
            errorMsg: ResourceManager.getString("save_defaultTitle_tips").replace("{
                min
            }", 3).replace("{
            max
        }", 60)
},
n.dropDownDom = null,
n.hsdesignInfoDom = null,
n.firstPrint = !0,
e.signalChanged  &&  e.signalChanged.listen((function(e) {

    n.setState(e.data);
    var t = e.data.designName;
    if (t) {

        var a = n.computedNameLength(t),
        r = /^\s+|\s+$/.test(t);
        n.setState({

            designNameError: a > 100  ||  a < 3  ||  r,
            designNameLength: a
        }), n.updateErrorMsg(a, r)
}
})),
n._menuItems = [{

        label: ResourceManager.getString("toolBar_save_as"),
        hotkey: {

            win: "ctrl+shift+s",
            mac: "meta+shift+s"
        },
    onClick: function() {

        n.log({

            id: "designInfo.clickSaveAs",
            description: "另存为"
        });
    var e = p.HSApp.App.getApp();
    e.cmdManager.cancel(),
    e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).saveas()
}
},
{

    label: ResourceManager.getString("toolBar_edit_properties"),
    onClick: function() {

        n.log({

            id: "designInfo.clickEdit",
            description: "编辑详情"
        });
    var e = p.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.EditDesign);
    null  ==  e  ||  e.showDialog()
}
},
{

    label: ResourceManager.getString("toolBar_load_historical_version"),
    onClick: function() {

        n.log({

            id: "designInfo.versionHistory",
            description: "查看历史版本"
        });
    var e = p.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.historicalversion.Plugin");
    null  ==  e  ||  e.open()
}
}],
"ea"  ! ==   p.HSApp.Config.VERSION  &&  n._menuItems.push({

    label: ResourceManager.getString("toolBar_share_case"),
    disabled: function() {

        var e = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl");
        return null  ==  e ? void 0 : e.defaultPublic
    },
onClick: function() {

    n.log({

        id: "designInfo.shareTheDesign",
        description: "分享案例"
    });
var e = p.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ShareCase);
null  ==  e  ||  e.shareCase()
}
}),
n.onMouseOver = n.onMouseOver.bind(n),
n.onMouseLeave = n.onMouseLeave.bind(n),
n.onHandleClick = n.onHandleClick.bind(n),
n.documentClicked = n.documentClicked.bind(n),
document.addEventListener("mousedown", n.documentClicked),
n.updateErrorMsg = n.updateErrorMsg.bind(n),
n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "log",
        value: function(e) {

            try {

                p.HSApp.App.getApp().userTrackLogger.push(e.id, {

                    description: e.description
                }, {

                triggerType: e.triggerType
            })
    } catch (e) {
}
}
}, {

key: "componentWillUnmount",
value: function() {

    document.removeEventListener("mousedown", this.documentClicked)
}
}, {

key: "computedNameLength",
value: function(e) {

    var t, n = 0,
    a = f(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value;
            r.charCodeAt() > 127  ||  94   == =  r.charCodeAt() ? n  +=  2 : n++
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "documentClicked",
value: function(e) {

    var t, n, a, r = this;
    if (this.state.isHover  &&  !this.state.designNameError) {

        var o = (null   == =  (t = e = e  ||  window.event)  ||  void 0   == =  t ? void 0 : t.path)  ||  (null   == =  (n = e)  ||  void 0   == =  n  ||  null   == =  (a = n.composedPath)  ||  void 0   == =  a ? void 0 : a.call(n));
        e.target  &&  o  &&  (o.find((function(e) {

            return r.dropDownDom  &&  e.className   == =  r.dropDownDom.className
        }))  ||  this.setState({

        isHover: !1
    }))
}
}
}, {

key: "onHandleClick",
value: function(e) {

    this.state.designNameError  ||  e.currentTarget.className   == =  this.hsdesignInfoDom.className  &&  this.setState({

        isHover: !this.state.isHover
    })
}
}, {

key: "onMouseOver",
value: function() {

    this.setState({

        isHover: !0
    })
}
}, {

key: "onMouseLeave",
value: function() {

    !this.state.designNameError  &&  this.setState({

        isHover: !1
    })
}
}, {

key: "onEditDesignName",
value: function(e) {

    var t = e.target.value,
    n = this.computedNameLength(t),
    a = /^\s+|\s+$/.test(t);
    this.setState({

        designName: t,
        designNameError: !this.firstPrint  &&  (n > 100  ||  n < 3  ||  a),
        designNameLength: n
    }), this.updateErrorMsg(n, a)
}
}, {

key: "updateErrorMsg",
value: function(e, t) {

    t ? this.setState({

        errorMsg: ResourceManager.getString("save_title_error_space_tips")
    }) : e < 3 ? this.setState({

    errorMsg: ResourceManager.getString("save_title_error_less_tips").replace("{
        min
    }", 3)
}) : e > 100 ? this.setState({

errorMsg: ResourceManager.getString("save_title_error_more_tips").replace("{
    max
}", 100)
}) : this.setState({

errorMsg: ResourceManager.getString("save_defaultTitle_tips").replace("{
    min
}", 3).replace("{
max
}", 100)
})
}
}, {

key: "_inputWidth",
value: function(e) {

    var t = e.replace(/[^\x00-\xff]/g, "xx").length;
    return t > 58 ? 520 : 0   == =  t ? 200 : 8 * t + 56
}
}, {

key: "onSubmitNameChange",
value: function() {

    this.log({

        id: "designInfo.changeName",
        description: "修改方案名"
    }), this.firstPrint = !1, !this.state.designNameError  &&  this.props.onDataChange  &&  this.props.onDataChange("designName", this.state.designName), !this.state.designNameError  &&  this.setState({

    showdesignName: !1
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.disabled,
    n = [];
    n.push(React.createElement("div", {

        className: "designinfo-menu-items"
    }, this._menuItems.map((function(e) {

    return e.disabled  &&  e.disabled() ? null : React.createElement("div", {

        onClick: e.onClick,
        className: "designinfo-menu-item"
    }, e.label, e.hotkey ? React.createElement("span", {

    className: "hotkey"
}, p.HSApp.Util.Hotkey.getHotkeyDisplayString(e.hotkey)) : void 0)
}))));
var a = "menus",
r = "design-name-limit";
this.state.designNameError  &&  (r  +=  " design-name-limit-error", a  +=  " ul-content");
var o = "menu",
i = {

    fontSize: "8px"
},
s = "hs_xiao_danjiantou_xia";
this.state.isHover  &&  (s = "hs_xiao_danjiantou_shang", o  +=  " hoverMenu", a  +=  " ul-content", i.color = "#396efe");
var l = "hs-design-info";
return t  &&  (l  +=  " disable"), React.createElement("li", {

    className: l
}, React.createElement("div", {

className: "designinfo",
ref: function(t) {

    e.dropDownDom = t
}
}, React.createElement("div", {

className: o,
onClick: this.onHandleClick,
ref: function(t) {

    e.hsdesignInfoDom = t
}
}, React.createElement("span", {

className: "design-name"
}, this.state.designName ? this.state.designName : (0, u.getString)("pageHeader_name_of_design")), React.createElement(c.Icons, {

type: s,
style: i
})), React.createElement("ul", {

className: a
}, React.createElement("input", {

className: this.state.designNameError ? "design-name-input design-name-error" : "design-name-input",
ref: "designName",
onBlur: function() {

    e.onSubmitNameChange()
},
onChange: function(t) {

    return e.onEditDesignName(t)
},
placeholder: (0, u.getString)("pageHeader_name_of_design"),
value: this.state.designName
}), React.createElement("span", {

className: r
}, this.state.designNameLength, "/100"), this.state.designNameError  &&  React.createElement("div", {

className: "design-name-error-message"
}, this.state.errorMsg), n)))
}
}])
}(React.Component);
t.DesignInfo = function() {

    return (0, o.default)((function e(t, n) {

        var a = this,
        o = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
        (0, r.default)(this, e), this.signalChanged = void 0, this.app = t, this.disabled = o, this.signInPlugin = n[HSFPConstants.PluginType.SignIn], this.SignalHook = new d.HSCore.Util.SignalHook(this), this.signalChanged = new d.HSCore.Util.Signal(this), this.data = {

            designName: this.app.designMetadata.get("designName"),
            userId: this.app.designMetadata.get("userId")
        }, this.SignalHook.listen(this.app.signalMetadataChanged, this._onDesignMetadataChanged.bind(this)), this.SignalHook.listen(this.app.signalDocumentOpened, this._onDesignOpened.bind(this)), this.onDataChange = function(e, t) {

        a.app.designMetadata.set(e, t), a.app.designMetadata.flush()
    }
}), [{

    key: "_onDesignMetadataChanged",
    value: function(e) {

        (e.data.hasOwnProperty("designName")  ||  e.data.hasOwnProperty("userId"))  &&  (this.data = {

            designName: this.app.designMetadata.get("designName"),
            userId: this.app.designMetadata.get("userId")
        }, this.signalChanged.dispatch(this.data))
}
}, {

key: "_onDesignOpened",
value: function() {

    this.data = {

        designName: this.app.designMetadata.get("designName"),
        userId: this.app.designMetadata.get("userId")
    }, this.signalChanged.dispatch(this.data)
}
}, {

key: "getRenderItem",
value: function() {

    return React.createElement(m, {

        disabled: this.disabled,
        onDataChange: this.onDataChange,
        designName: this.data.designName,
        userId: this.data.userId,
        signalChanged: this.signalChanged
    })
}
}, {

key: "setState",
value: function(e) {

    this.signalChanged.dispatch(e)
}
}])
}()
}
