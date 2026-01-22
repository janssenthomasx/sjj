/**
 * Module: module_395049
 * Original ID: 395049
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
d = n(a(276033));
a(160811);
var p = a(500992),
f = n(a(302217)),
m = n(a(989885)),
g = n(a(190)),
h = n(a(343095)),
y = n(a(166126));

function v(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, b() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = v(this, t, [e]))._status = void 0,
        a._closeBtnImageUrl = void 0,
        a._HEAD_TITLE = void 0,
        a._UPLOAD_IMG_DESC = void 0,
        a._SAVE_BTN_CAPTION = void 0,
        a._CANCEL_BTN = void 0,
        a._requestPicDataCommitter = void 0,
        a._customizedDomNode = void 0,
        a._isPictureLoading = void 0,
        a._roomTypeSelectOptions = void 0,
        a._updatePictureLoading = function(e) {

            a._isPictureLoading  ! ==   e  &&  (a._isPictureLoading = e, a.forceUpdate())
        },
    a._initRoomTypeSelectOptions = function() {

        a._roomTypeSelectOptions = [];
        for (var e = a.props.roomTypeList, t = e.length, n = 0; n < t; ++n) a._roomTypeSelectOptions.push(u.default.createElement(p.Option, {

            title: ResourceManager.getString(e[n].name),
            key: n,
            value: e[n].id
        }, ResourceManager.getString(e[n].name)))
},
a._onBtnSaveClick = function() {

    if (a.props.saveNotify) {

        var e = a.refs.nameTextInput,
        t = a.refs.picBtn,
        n = e.state.value,
        r = t.getCurrentPicInfo_(),
        o = {

            name: n,
            roomTypeId: a.state.changedRoomTypeId,
            picInfo: {

                id: r.id,
                url: r.url
            }
    };
a.props.saveNotify(o, a)
}
},
a._onBtnCancelClick = function() {

    a.props.cancelNotify  &&  a.props.cancelNotify(a)
},
a._onNameTextInputFocus = function() {

    a.refs.nameTextInput.select()
},
a._onRoomTypeChange = function(e) {

    a.setState({

        changedRoomTypeId: e
    })
},
a._checkValid = function() {

    var e = !a.props.invalidRoomTypeIdSet.has(a.state.changedRoomTypeId),
    t = e  &&  !a._isPictureLoading;
    if (t) return {

        isValid: t
    };
var n = [];
return e  ||  n.push("roomType"),
a._isPictureLoading  &&  n.push("loadingPicture"),
{

    isValid: t,
    reasons: n
}
},
a._onRequestChangePicture = function() {

    if (a.props.requestPictureNotify) {

        var e = a.refs.picBtn,
        t = new f.default(a._onGetPicInfoData);
        a._requestPicDataCommitter  &&  (a._requestPicDataCommitter.destroy(), e.changePictureMask_(h.default.None), a._updatePictureLoading(!1)),
        a._requestPicDataCommitter = t;
        var n = function() {

            this.refs.picBtn.changePictureMask_(h.default.Loading),
            this._updatePictureLoading(!0)
        }.bind(a);
    a.props.requestPictureNotify(t, n, a)
}
},
a._onGetPicInfoData = function(e) {

    if (a._status  ! ==   g.default.UnMountedStatus) {

        var t = a.refs.picBtn;
        if (a._requestPicDataCommitter = void 0, e.getData("hasError")) t.changePictureMask_(h.default.Error),
        a._updatePictureLoading(!1);
        else {

            var n = {

                id: e.getData("picId"),
                url: e.getData("picUrl")
            };
        n.url  &&  ""  ! ==   n.url ? (t.changePictureMask_(h.default.Loading), a._updatePictureLoading(!0), t.changePicture_(n, (function() {

            t.changePictureMask_(h.default.None), a._updatePictureLoading(!1)
        }))) : (t.changePictureMask_(h.default.None), a._updatePictureLoading(!1))
}
}
},
a._RenderContent = function(e) {

    var t = {

        id: a.props.initialPicInfo.id,
        url: a.props.initialPicInfo.url
    };
return u.default.createElement("div", {

    className: "modify-content"
}, u.default.createElement("div", {

className: "modify-row modify-row__name"
}, u.default.createElement("span", {

className: "modify-row-label"
}, ResourceManager.getString("autostyler_editing_panel_name")), u.default.createElement(p.Input, {

ref: "nameTextInput",
className: "modify-row-item model-input",
defaultValue: a.props.initialName,
onFocus: a._onNameTextInputFocus
})), u.default.createElement("div", {

className: "modify-row modify-row__type"
}, u.default.createElement("span", {

className: "modify-row-label"
}, ResourceManager.getString("autostyler_editing_panel_type")), a.props.wholehouseFlag ? u.default.createElement("span", {

className: "modify-row-item"
}, ResourceManager.getString("catalog_product_item_wholehouse_name")) : u.default.createElement(p.Select, {

dropdownClassName: "model-select-dropdown",
className: "modify-row-item model-select",
defaultValue: a.props.initialRoomTypeId,
onChange: a._onRoomTypeChange
}, a._roomTypeSelectOptions)), u.default.createElement("div", {

className: "modify-row"
}, u.default.createElement("span", {

className: "modify-row-label"
}, ResourceManager.getString("autostyler_editing_panel_style")), u.default.createElement("div", {

className: "modify-row-item",
ref: "customizedUIRoot"
})), u.default.createElement("div", {

className: "modify-row"
}, u.default.createElement("span", {

className: "modify-row-label"
}, a._UPLOAD_IMG_DESC), u.default.createElement(y.default, {

ref: "picBtn",
initialPictureInfo: t,
onPictureClick: a._onRequestChangePicture
})))
},
a._showCustomizedUI = function() {

    var e = a.props.customizedUIWithValueList;
    if (e  &&  0  ! ==   e.length) {

        for (var t = a._customizedDomNode; t.hasChildNodes();) t.removeChild(t.firstChild);
        for (var n = 0; n < e.length; ++n) {

            var r = document.createElement("div");
            t.appendChild(r),
            e[n].show(r)
        }
}
},
a._closeCustomizedUIArr = function() {

    var e = a.props.customizedUIWithValueList;
    if (e  &&  0  ! ==   e.length) {

        e.forEach((function(e) {

            e.hide()
        }));
    for (var t = a._customizedDomNode; t.hasChildNodes();) t.removeChild(t.firstChild)
}
},
a.state = {

    changedRoomTypeId: e.initialRoomTypeId
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillMount",
        value: function() {

            this._status = g.default.WillMountStatus, this._closeBtnImageUrl = m.default.parseURL("cancel.svg"), this._HEAD_TITLE = ResourceManager.getString("autostyler_editing_panel_head_title"), this._UPLOAD_IMG_DESC = ResourceManager.getString("autostyler_editing_panel_upload_img"), this._SAVE_BTN_CAPTION = ResourceManager.getString("messageBox_btn_save"), this._CANCEL_BTN = ResourceManager.getString("messageBox_btn_cancel"), this._requestPicDataCommitter = void 0, this._initRoomTypeSelectOptions(), this._customizedDomNode = void 0, this._isPictureLoading = !1
        }
}, {

key: "componentDidMount",
value: function() {

    this._status = g.default.MountedStatus, ResourceManager.injectSVGImage(this.refs.closeBtn), this._customizedDomNode = d.default.findDOMNode(this.refs.customizedUIRoot), this._showCustomizedUI()
}
}, {

key: "componentWillUnmount",
value: function() {

    this._status = g.default.UnMountedStatus, this._closeCustomizedUIArr(), this._customizedDomNode = void 0
}
}, {

key: "render",
value: function() {

    var e, t = this._checkValid();
    return e = !t.isValid  &&  !!t.reasons.includes("roomType"), u.default.createElement("div", {

        className: "editStylerTemplatePanel"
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
}))), this._RenderContent(e), u.default.createElement("div", {

className: "modify-footer"
}, u.default.createElement(p.Button, {

type: "primary",
className: "template-room-panel-button",
onClick: this._onBtnSaveClick,
disabled: !t.isValid
}, this._SAVE_BTN_CAPTION), u.default.createElement(p.Button, {

type: "default",
className: "template-room-panel-button",
onClick: this._onBtnCancelClick
}, this._CANCEL_BTN))))
}
}])
}(u.Component);
t.default = _
}
