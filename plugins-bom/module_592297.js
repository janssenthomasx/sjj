/**
 * Module: module_592297
 * Original ID: 592297
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(304883)),
d = a(500992);
a(773531);
var p = n(a(729542)),
f = n(a(989885)),
m = n(a(190)),
g = n(a(763531)),
h = n(a(836494));

function y(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
var b = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = y(this, t, [e]))._status = void 0,
        a._closeBtnImageUrl = void 0,
        a._HEAD_TITLE = void 0,
        a._UPLOAD_BTN_CAPTION = void 0,
        a._CANCEL_BTN_CAPTION = void 0,
        a._OK_BTN_CAPTION = void 0,
        a._selectPicInfo = void 0,
        a._selectIdx = void 0,
        a._onItemSelect = function(e) {

            a.state.selected  ||  a.setState({

                selected: !0
            }),
        a._selectIdx = e
    },
a._onBtnOKClick = function() {

    a.props.submitNotify  &&  a.props.submitNotify(a._selectPicInfo, a)
},
a._onBtnCancelClick = function() {

    a.props.cancelNotify  &&  a.props.cancelNotify(a)
},
a._shouldDisableOKBtn = function() {

    return !a.state.selected
},
a._onPicSelectChange = function(e) {

    ""   == =  e.url ? a.setState({

        selected: !1
    }) : a.setState({

    selected: !0
}),
a._selectPicInfo.id = e.id,
a._selectPicInfo.url = e.url
},
a._onBtnUploadClick = function() {

    a.props.uploadNotify  &&  a.props.uploadNotify(a)
},
a._RenderWaiting = function() {

    return u.default.createElement("img", {

        className: "waiting",
        src: h.default
    })
},
a._RenderContainer = function() {

    var e = 0   == =  a.state.picInfoList.length;
    return e ? u.default.createElement("div", {

        className: "emptyShow"
    }, u.default.createElement("img", {

    className: "emptyIcon",
    src: g.default
}), u.default.createElement("div", {

className: "emptyText"
}, ResourceManager.getString("autostyler_pick_img_panel_empty_text"), "fp"   == =  HSApp.Config.TENANT ? u.default.createElement("span", null, " ") : null, u.default.createElement("span", {

onClick: function() {

    a.props.cancelNotify(a), a.props.closeParentPanel(), HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin").start("image")
},
className: "emptyHighlight"
}, ResourceManager.getString("autostyler_pick_img_panel_render")))) : u.default.createElement(p.default, {

picInfoList: a.state.picInfoList,
selectChangeNotify: a._onPicSelectChange
})
},
a.setPictureList_ = function(e) {

    a._status  ! ==   m.default.UnMountedStatus  &&  (a._selectPicInfo = {

        id: void 0,
        url: ""
    }, a.setState({

    picInfoList: e,
    selected: !1,
    loaded: !0
}))
},
a.state = {

    picInfoList: [],
    loaded: !1,
    selected: !1
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillMount",
        value: function() {

            this._status = m.default.WillMountStatus, this._closeBtnImageUrl = f.default.parseURL("cancel.svg"), this._HEAD_TITLE = ResourceManager.getString("autostyler_pick_img_panel_head_title"), this._UPLOAD_BTN_CAPTION = ResourceManager.getString("autostyler_pick_img_panel_upload_btn"), this._CANCEL_BTN_CAPTION = ResourceManager.getString("cancel"), this._OK_BTN_CAPTION = ResourceManager.getString("confirm"), this._selectPicInfo = {

                id: void 0,
                url: ""
            }, this.props.willMountNotify  &&  this.props.willMountNotify(this)
    }
}, {

key: "componentDidMount",
value: function() {

    this._status = m.default.MountedStatus, ResourceManager.injectSVGImage(this.refs.closeBtn)
}
}, {

key: "componentWillUnmount",
value: function() {

    this._status = m.default.UnMountedStatus
}
}, {

key: "render",
value: function() {

    var e = this._shouldDisableOKBtn();
    return u.default.createElement("div", {

        className: "pickImagePanel"
    }, u.default.createElement("input", {

    type: "button",
    className: "modalCover",
    onClick: this._onBtnCancelClick
}), u.default.createElement("div", {

className: "mainPanel"
}, u.default.createElement("div", {

className: "headerwrap"
}, u.default.createElement("div", {

className: "title"
}, this._HEAD_TITLE), u.default.createElement("div", {

className: "btn-close",
onClick: this._onBtnCancelClick
}, u.default.createElement("span", {

"data-src": this._closeBtnImageUrl,
ref: "closeBtn"
}))), this.state.loaded ? this._RenderContainer() : this._RenderWaiting(), u.default.createElement("div", {

className: "pickImagePanel-footer"
}, u.default.createElement("div", {

className: "pickImagePanel-footer-upload"
}), u.default.createElement("div", {

className: "pickImagePanel-footer-buttons"
}, u.default.createElement(d.Button, {

onClick: this._onBtnCancelClick,
className: "upload-picture-button"
}, this._CANCEL_BTN_CAPTION), u.default.createElement(d.Button, {

type: "primary",
onClick: this._onBtnOKClick,
disabled: e,
className: "upload-picture-button upload-picture-button-submit"
}, this._OK_BTN_CAPTION)))))
}
}])
}(u.Component);
t.default = b
}
