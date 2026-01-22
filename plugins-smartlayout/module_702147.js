/**
 * Module: module_702147
 * Original ID: 702147
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209)),
u = o(n(276033));
n(982824);
var d = o(n(444824)),
p = o(n(578130)),
g = n(500992),
m = n(678797),
h = n(564303);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var y = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = f(this, t, [e])).handleClosePop = function() {

            n.signalHook.unlisten(n.app.floorplan.scene.signalActiveLayerChanged),
            u.default.unmountComponentAtNode(n.containerDom)
        },
    n.onOpenBackgroundPngClk = function() {

        n.openImageView()
    },
n.app = HSApp.App.getApp(),
n.state = {

    showPopup: !1,
    bgPngDelete: !1,
    showImageView: !1
},
n.containerDom = null,
n.updatePopupStatus = n.updatePopupStatus.bind(n),
n.recordMouseDown = n.recordMouseDown.bind(n),
n.signalHook = new HSCore.Util.SignalHook(n),
n.init(),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            document.addEventListener("mousedown", this.recordMouseDown), document.addEventListener("click", this.updatePopupStatus)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.handleClosePop(), document.removeEventListener("mousedown", this.recordMouseDown), document.removeEventListener("click", this.updatePopupStatus), this.signalHook.unlisten(this.app.floorplan.scene.signalActiveLayerChanged)
}
}, {

key: "init",
value: function() {

    var e = this,
    t = document.querySelector("#plugin-container");
    if (!this.containerDom) {

        var n = document.createElement("div");
        n.className = "underlayimg-popup-container", this.containerDom = n, t.appendChild(n)
    }
this.app.floorplan.scene.forEachLayer((function(e) {

    var t;
    (null   == =  (t = e.underlay)  ||  void 0   == =  t ? void 0 : t.url)  &&  ResourceManager.load(e.underlay.url, HSApp.Io.Load.LoadTypeEnum.ContentTopView)
})), this.signalHook.listen(this.app.floorplan.scene.signalActiveLayerChanged, (function() {

e.state.showImageView  &&  e.openImageView()
}))
}
}, {

key: "openImageView",
value: function() {

    var e, t = this;
    this.containerDom  &&  (u.default.render(React.createElement(h.ImageView, {

        imageSrc: null   == =  (e = HSApp.App.getApp().floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e ? void 0 : e.url,
        onClose: function() {

            return t.setState({

                showImageView: !1
            })
    }
}), this.containerDom), this.setState({

showPopup: !1,
showImageView: !0
}))
}
}, {

key: "onMouseEnter",
value: function() {

    this.setState({

        showPopup: !0
    })
}
}, {

key: "onMouseLeave",
value: function() {

    this.setState({

        showPopup: !1
    })
}
}, {

key: "onRescaleClick",
value: function() {
}
}, {

key: "onDeleteBackgroundPngClk",
value: function() {

    var e = this;
    adskUser.isLogin() ? this.deleteUnderlayimgMsgBox() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e.deleteUnderlayimgMsgBox()
    })))
}
}, {

key: "recordMouseDown",
value: function(e) {

    this.x = e.clientX, this.y = e.clientY
}
}, {

key: "updatePopupStatus",
value: function(e) {

    this.x   == =  e.clientX  &&  this.y   == =  e.clientY  &&  (Array.prototype.find.call($(e.target).parents(), (function(e) {

        if ("string"  ==  typeof e.className) {

            var t = e.className.indexOf("underlayimg-setting-wrapper") > -1,
            n = e.className.indexOf("zoom-view-wrapper") > -1,
            o = e.className.indexOf("fit-button-in-2d") > -1;
            return t  ||  n  ||  o
        }
    return !1
}))  ||  this.setState({

showPopup: !1
}))
}
}, {

key: "deleteUnderlayimgMsgBox",
value: function() {

    var e = this.app.floorplan.scene,
    t = this.app.cmdManager,
    n = t.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
    n.receive("removeunderlay", {

        layer: e.activeLayer
    }), t.execute(n), t.complete(), this.app.pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar).show(), this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

    refreshStatusBar: !0
})
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = null   == =  (e = this.app.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e ? void 0 : e.show,
    o = this.state.showPopup,
    a = this.props.data.disable,
    i = void 0  ! ==   a  &&  a,
    r = "underlayimg-setting-popup ",
    l = "underlayimg-setting-text ";
    o ? l  +=  " focus" : r  +=  "hide ";
    var s = {

        className: "bottom-bar-wall-opacity-setting",
        label: "",
        value: 100 * this.app.appSettings.svgWallOpacity,
        delay: !1,
        options: {

            unitType: "%",
            displayDigits: 0,
            includeUnit: "true",
            readOnly: !n,
            rules: {

                range: {

                    min: 0,
                    max: 100
                },
            positiveOnly: !0
        }
},
onValueChange: function(e) {

    var n = e.detail.value,
    o = Math.round(n) / 100;
    t.app.appSettings.svgWallOpacity = o
}
},
c = {

    className: "underlayimg-check-box",
    disabled: !1,
    status: n ? "checked" : "",
    text: ResourceManager.getString("plugin_statusBarPopup_bgsetting_show_background_png"),
    onclick: function() {

        var e;
        t.state.bgPngDelete  ||  (null   == =  (e = t.app.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e  ||  e.showBackground(!n), t.app.appSettings.setViewItem("backgroundVisible", !n), t.setState({
        }))
}
};
return React.createElement("div", {

    onMouseLeave: function() {

        return t.onMouseLeave()
    },
className: "underlayimg-setting-wrapper ".concat(i  &&  "disable")
}, React.createElement("div", {

className: l,
onMouseEnter: function() {

    return t.onMouseEnter()
}
}, React.createElement("div", {

className: "underlayimg-setting-label"
}, ResourceManager.getString("statusbar_underlayimg_setting")), React.createElement(m.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customClass: "underlayimg-setting-arrow",
customStyle: {

    fontSize: "6px"
}
})), React.createElement("div", {

className: r
}, React.createElement("div", {

className: "underlayimg-title"
}, ResourceManager.getString("statusbar_underlayimg")), React.createElement("div", {

className: "wall-opacity-background"
}, React.createElement("div", {

className: "wall-opacity-label"
}, ResourceManager.getString("statusbar_underlayimg_wall_opacity")), React.createElement(d.default, {

data: s
})), React.createElement("div", {

className: "underlayimg-part"
}, React.createElement(p.default, {

data: c
})), React.createElement("div", {

className: "underlayimg-action"
}, React.createElement(g.Button, {

type: "default",
className: "underlayimg-button-label",
onClick: this.onOpenBackgroundPngClk
}, ResourceManager.getString("plugin_statusBarPopup_bgsetting_view_background_png")), React.createElement(g.Button, {

type: "default",
className: "underlayimg-button-label",
onClick: function() {

    return t.onDeleteBackgroundPngClk()
}
}, ResourceManager.getString("statusbar_underlayimg_delete")))))
}
}])
}(React.Component);
y.propTypes = {

    data: c.default.object
},
y.defaultProps = {

    data: {
    }
}
}
