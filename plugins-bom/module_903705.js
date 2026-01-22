/**
 * Module: module_903705
 * Original ID: 903705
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
a(87419);
var p = a(99783),
f = n(a(989885)),
m = n(a(302217)),
g = n(a(190)),
h = n(a(343095));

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
        (0, o.default)(this, t),
        (a = y(this, t, [e])).pictureRedLineArr = [],
        a.pictureUrlArr = [],
        a._checkValidResult = {
        },
    a._HEAD_TITLE = "",
    a._CLOSE_BTN_IMG_URL = "",
    a._status = "",
    a._GENERATE_BTN_CAPTION = "",
    a._CANCEL_BTN_CAPTION = "",
    a._loadingItemIndexSet = new Set,
    a._requestPicDataCommitterArr = [],
    a.componentWillUnmount = function() {

        a._status = g.default.UnMountedStatus
    },
a._addToLoadingItemIndexSet = function(e) {

    var t = a._loadingItemIndexSet.size;
    a._loadingItemIndexSet.add(e),
    0   == =  t  &&  a.forceUpdate()
},
a._deleteFromLoadingItemIndexSet = function(e) {

    var t = a._loadingItemIndexSet.size;
    a._loadingItemIndexSet.delete(e);
    var n = a._loadingItemIndexSet.size;
    t > 0  &&  0   == =  n  &&  a.forceUpdate()
},
a._initRequestPicDataCommitterArr = function() {

    a._requestPicDataCommitterArr = new Array(a.props.originalRoomListData.length).fill(void 0)
},
a._onItemCheckedChange = function(e, t) {

    var n = a.state.changedCheckList;
    n[t] = e,
    a.pictureRedLineArr[t] = "",
    a.setState({

        changedCheckList: n
    })
},
a._onItemRoomTypeChange = function(e, t) {

    var n = a.state.changedRoomTypeList;
    n[t] = e,
    a.setState({

        changedRoomTypeList: n
    })
},
a._onItemRoomStyleChange = function(e, t) {

    var n = a.state.changedRoomStyleList;
    n[t] = e,
    a.setState({

        changedRoomStyleList: n
    })
},
a._onBtnOKClick = function() {

    for (var e = a.state, t = e.changedCheckList, n = e.changedRoomTypeList, r = e.changedRoomStyleList, o = a.props, i = o.submitNotify, l = o.originalRoomListData, c = !0, s = !0, u = 0; u < t.length; u++) c  &&  t[u]  &&  (c = !1),
    !a.pictureUrlArr[u]  &&  t[u] ? (a.pictureRedLineArr[u] = "pictureRedLine", s = !1) : a.pictureRedLineArr[u] = "";
    if (c) LiveHint.show(ResourceManager.getString("plugin_no_room_check"), 2e3, void 0, {

        status: LiveHint.statusEnum.canops,
        canclose: !0
    });
else {

    if (!s) return LiveHint.show(ResourceManager.getString("plugin_wholehouse_mustadd_picture"), 2e3, void 0, {

        status: LiveHint.statusEnum.canops,
        canclose: !0
    }),
void a.forceUpdate();
for (var d, p = a.refs.roomListBoard, f = [], m = !1, g = a.props.originalRoomListData.length, h = 0; h < g; ++h) {

    var y = {

        id: (d = p.getRoomPicInfo_(h)).id,
        url: d.url ? HSApp.Util.Url.clearParams(d.url) : d.url
    };
0   == =  h  &&  (m = !0),
f.push({

    id: l[h].id,
    checked: t[h],
    name: p.getRoomCurrentName_(h),
    area: l[h].areaInfo.area,
    roomTypeId: n[h],
    roomStyleId: r[h],
    picInfo: y,
    wholehouse: m
}),
m = !1
}
i(f, a)
}
},
a._onBtnCancelClick = function() {

    a.props.cancelNotify(a)
},
a._checkValid = function(e, t, a) {

    for (var n = e.length, r = {

        isValid: !0,
        checkedCount: 0,
        wholehouse: !1,
        wholehouseInValidCount: 0
    }, o = 0; o < n; ++o) e[o]  &&  (r.checkedCount++, a.has(t[o])  &&  (r.isValid = !1));
return e[0]  &&  (r.wholehouse = !0, t.forEach((function(e, n) {

    a.has(t[n])  &&  (r.wholehouseInValidCount++, r.isValid = !1)
}))),
0   == =  r.checkedCount  &&  (r.isValid = !1),
r
},
a._getCheckedCount = function() {

    for (var e = a.state.changedCheckList, t = e.length, n = 0, r = 0; r < t; ++r) e[r]  &&  ++n;
    return n
},
a._onRequestChangePicture = function(e) {

    var t = a.refs.roomListBoard,
    n = new m.default(a._onGetPicInfoData);
    a._requestPicDataCommitterArr[e]  &&  (a._requestPicDataCommitterArr[e].destroy(), t.changePictureMask_(e, h.default.None), a._deleteFromLoadingItemIndexSet(e)),
    a._requestPicDataCommitterArr[e] = n,
    n.addData("itemIdx", e);
    var r = function() {

        t.changePictureMask_(e, h.default.Loading),
        this._addToLoadingItemIndexSet(e)
    }.bind(a);
a.props.requestPictureNotify(n, r, a, a.props.originalRoomListData[e])
},
a._onGetPicInfoData = function(e) {

    var t = a.refs.roomListBoard;
    if (a._status  ! ==   g.default.UnMountedStatus) {

        var n = e.getData("itemIdx");
        if (-1  ! ==   n)
        if (a._requestPicDataCommitterArr[n] = void 0, e.getData("hasError")) t.changePictureMask_(n, h.default.Error),
        a._deleteFromLoadingItemIndexSet(n);
        else {

            var r = {

                id: e.getData("picId"),
                url: e.getData("picUrl")
            };
        a.pictureUrlArr[n] = r.url,
        a.pictureRedLineArr[n] = "",
        r.url  &&  ""  ! ==   r.url ? (t.changePictureMask_(n, h.default.Loading), a._addToLoadingItemIndexSet(n), t.changePicture_(n, r, (function() {

            t.changePictureMask_(n, h.default.None), a._deleteFromLoadingItemIndexSet(n)
        }))) : (t.changePictureMask_(n, h.default.None), a._deleteFromLoadingItemIndexSet(n))
}
}
},
a._onMouseover = function() {

    a.setState({

        hover: !0
    })
},
a._onMouseOut = function() {

    a.setState({

        hover: !1
    })
};
var n = e.originalRoomListData,
r = e.defaultStyle,
i = e.roomStylerAttribute,
l = [],
c = [],
s = [];
return n  &&  n.forEach((function(e) {

    a.pictureRedLineArr.push(""), a.pictureUrlArr.push(""), l.push(e.roomTypeId);
    var t = r  ||  ("{
    }"   == =  JSON.stringify(i) ? "" : i.values[0].id);
c.push(t), s.push(e.checked)
})),
a.state = {

    changedRoomTypeList: l,
    changedRoomStyleList: c,
    changedCheckList: s,
    hover: !1
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillMount",
        value: function() {

            this._status = g.default.WillMountStatus, this._CLOSE_BTN_IMG_URL = f.default.parseURL("cancel.svg"), this._HEAD_TITLE = ResourceManager.getString("autostyler_creating_panel_head_title"), this._GENERATE_BTN_CAPTION = ResourceManager.getString("autostyler_creating_panel_generate_button_caption"), this._CANCEL_BTN_CAPTION = ResourceManager.getString("cancel"), this._initRequestPicDataCommitterArr(), this._checkValidResult = this._checkValid(this.state.changedCheckList, this.state.changedRoomTypeList, this.props.invalidRoomTypeSet), this._loadingItemIndexSet = new Set
        }
}, {

key: "componentDidMount",
value: function() {

    this._status = g.default.MountedStatus, ResourceManager.injectSVGImage(this.refs.closeBtn)
}
}, {

key: "UNSAFE_componentWillUpdate",
value: function(e, t) {

    this._checkValidResult = this._checkValid(t.changedCheckList, t.changedRoomTypeList, e.invalidRoomTypeSet)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this._checkValidResult.checkedCount,
    a = this.props,
    n = a.roomTypeList,
    r = a.roomStylerAttribute,
    o = a.defaultStyle,
    i = a.originalRoomListData;
    return u.default.createElement("div", {

        className: "createStylerTemplatePanel"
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

"data-src": this._CLOSE_BTN_IMG_URL,
ref: "closeBtn"
}))), u.default.createElement(p.RoomListBoard, {

ref: "roomListBoard",
originalRoomListData: i,
roomTypeList: n,
defaultStyleId: o,
roomStyleList: r.values,
onCheckedChange: this._onItemCheckedChange,
onRoomTypeChange: this._onItemRoomTypeChange,
onRoomStyleChange: this._onItemRoomStyleChange,
onRequestChangePicture: this._onRequestChangePicture,
pictureRedLineArr: this.pictureRedLineArr
}), u.default.createElement("div", {

className: "template-room-panel-buttons"
}, u.default.createElement(d.Button, {

onClick: this._onBtnCancelClick,
className: "template-room-panel-button"
}, ResourceManager.getString("cancel")), u.default.createElement(d.Button, {

onClick: function() {

    return e._onBtnOKClick()
},
type: "primary",
className: "template-room-panel-button"
}, ResourceManager.getString("create_instance") + (t > 0 ? "(".concat(t, ")") : "")))))
}
}])
}(u.Component);
t.default = b
}
