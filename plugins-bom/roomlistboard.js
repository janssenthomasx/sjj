/**
 * Module: RoomListBoard
 * Original ID: 99783
 * Exports: RoomListBoard
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomListBoard = void 0;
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
d = a(515726),
p = a(500992);
a(270185);
var f = n(a(578130));

function m(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.RoomListBoard = function(e) {

    function t(e) {

        var a;
        (0, o.default)(this, t),
        (a = m(this, t, [e]))._roomItemInstanceArr = [],
        a._items = [],
        a.UNSAFE_componentWillMount = function() {

            a._roomItemInstanceArr = []
        },
    a.componentWillUnmount = function() {

        a._destroyItems()
    },
a._initItems = function() {

    a._items = [];
    for (var e = a.state.originalRoomListData, t = e.length, n = 0; n < t; ++n) a._items.push(u.default.createElement(d.RoomItem, {

        key: n,
        ref: a._onRefFunc,
        roomTypeList: a.props.roomTypeList,
        defaultStyleId: a.props.defaultStyleId,
        roomStyleList: a.props.roomStyleList,
        initialChecked: e[n].checked,
        initialName: e[n].name,
        areaInfo: e[n].areaInfo,
        initialRoomTypeId: e[n].roomTypeId,
        initialPicInfo: e[n].picInfo,
        onCheckedChange: a._onItemCheckedChange,
        onRoomTypeChange: a._onItemRoomTypeChange,
        onRoomStyleChange: a._onItemRoomStyleChange,
        onRequestChangePicture: a._onRequestChangePicture,
        userData: {

            itemIdx: n
        },
    wholehouse: 0   == =  n,
    pictureRedLine: a.props.pictureRedLineArr[n]
}))
},
a._destroyItems = function() {

    a._items = null,
    a._roomItemInstanceArr = null
},
a._onRefFunc = function(e) {

    e  &&  a._roomItemInstanceArr  &&  (a._roomItemInstanceArr[e.props.userData.itemIdx] = e)
},
a._onItemCheckedChange = function(e, t) {

    var n = a.props.onCheckedChange,
    r = t.itemIdx;
    n(e, r);
    var o = a.state,
    i = o.originalRoomListData,
    l = o.selectSingleRoom;
    i[r].checked = e;
    for (var c = !0, s = 0; s < i.length; s++)
    if (!i[s].wholehouse  &&  !i[s].checked) {

        c = !1;
        break
    }
e  &&  r > 0  &&  (l = !0),
a.setState({

    originalRoomListData: a.state.originalRoomListData,
    allChecked: c,
    selectSingleRoom: l
})
},
a._onAllCheckedChange = function(e) {

    for (var t = a.state, n = t.selectSingleRoom, r = t.originalRoomListData, o = r.length, i = 1; i < o; i++) a.props.onCheckedChange(e, i),
    r[i].checked = e;
    !n  &&  e  &&  (n = !0),
    a.setState({

        allChecked: e,
        originalRoomListData: a.state.originalRoomListData,
        selectSingleRoom: n
    })
},
a._onItemRoomTypeChange = function(e, t) {

    (0, a.props.onRoomTypeChange)(e, t.itemIdx)
},
a._onItemRoomStyleChange = function(e, t) {

    (0, a.props.onRoomStyleChange)(e, t.itemIdx)
},
a._onItemRoomNameChange = function(e, t) {

    (0, a.props.onRoomNameChange)(e, t.itemIdx)
},
a._onRequestChangePicture = function(e) {

    (0, a.props.onRequestChangePicture)(e.itemIdx)
},
a.getRoomCurrentName_ = function(e) {

    if (a._roomItemInstanceArr) return a._roomItemInstanceArr[e].getCurrentName_()
},
a.getRoomPicInfo_ = function(e) {

    if (a._roomItemInstanceArr) return a._roomItemInstanceArr[e].getCurrentPicInfo_()
},
a.changePicture_ = function(e, t, n) {

    a._roomItemInstanceArr  &&  a._roomItemInstanceArr[e].changePicture_(t, n)
},
a.changePictureMask_ = function(e, t) {

    a._roomItemInstanceArr  &&  a._roomItemInstanceArr[e].changePictureMask_(t)
};
var n = e.originalRoomListData;
return a.state = {

    allChecked: !1,
    originalRoomListData: n,
    selectSingleRoom: !n[0].checked
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this;
            this._initItems();
            var t = this.state,
            a = t.originalRoomListData,
            n = t.selectSingleRoom,
            r = t.allChecked,
            o = {

                disabled: !1,
                checked: a[0].checked,
                className: "roomListBoard-switch-con__switch",
                onClick: function(t) {

                    e._onItemCheckedChange(t, {

                        itemIdx: 0
                    })
            }
    },
i = {

    disabled: !1,
    checked: n,
    className: "roomListBoard-switch-con__switch",
    onClick: function(t) {

        t  ||  e._onAllCheckedChange(!1), e.setState({

            selectSingleRoom: t
        })
}
},
l = {

    text: ResourceManager.getString("plugin_wholehouse_allselect"),
    disabled: !1,
    status: r ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    className: "template-room-single-room-all-checkbox",
    onclick: function(t, a) {

        e._onAllCheckedChange(a.checked)
    }
};
return u.default.createElement("div", {

    className: "roomListBoard",
    ref: "roomListBoard"
}, u.default.createElement(p.Scroll, {

className: "room-list-board-scrollbar"
}, u.default.createElement("div", {

className: "template-room-single-checkbox"
}, u.default.createElement("div", {

className: "roomListBoard-switch-con"
}, u.default.createElement(p.Switch, o), ResourceManager.getString("create_wholeHouse"))), this._items  &&  this._items[0], u.default.createElement("div", {

className: "template-room-single-checkbox"
}, u.default.createElement("div", {

className: "roomListBoard-switch-con"
}, u.default.createElement(p.Switch, i), ResourceManager.getString("create_single_room")), u.default.createElement(f.default, {

data: l
})), u.default.createElement("div", {

className: "roomList",
ref: "roomList"
}, this._items  &&  this._items.slice(1))))
}
}])
}(u.Component)
}
