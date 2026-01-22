/**
 * Module: RoomItem
 * Original ID: 515726
 * Exports: RoomItem
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoomItem = void 0;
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
d = a(500992),
p = a(571555);

function f(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
a(771562);
t.RoomItem = function(e) {

    function t(e) {

        var a;
        (0, o.default)(this, t),
        (a = f(this, t, [e]))._roomStyleSelectClassName = "",
        a._roomTypeSelectOptions = [],
        a._roomStyleSelectOptions = [],
        a.UNSAFE_componentWillMount = function() {

            a._initRoomTypeSelectOptions(),
            a._initRoomStyleSelectOptions(),
            a._roomStyleSelectClassName = "roomStyle"
        },
    a._changeCheck = function() {

        var e = !a.props.initialChecked;
        a.props.onCheckedChange(e, a.props.userData)
    },
a._onCheckedChange = function(e) {

    a._changeCheck()
},
a._onNameChange = function(e) {

    a.setState({

        name: e.target.value
    })
},
a._onRoomTypeChange = function(e) {

    a.setState({

        roomTypeId: e
    }),
a.props.onRoomTypeChange(e, a.props.userData)
},
a._onRoomStyleChange = function(e) {

    a.setState({

        roomStyleId: e
    }),
a.props.onRoomStyleChange(e, a.props.userData)
},
a._initRoomTypeSelectOptions = function() {

    a._roomTypeSelectOptions = [];
    for (var e = a.props.roomTypeList, t = e.length, n = 0; n < t; ++n) {

        var r = u.default.createElement(d.Option, {

            key: n,
            title: ResourceManager.getString(e[n].name),
            value: e[n].id
        }, ResourceManager.getString(e[n].name));
    a._roomTypeSelectOptions.push(r)
}
},
a._initRoomStyleSelectOptions = function() {

    var e = a.props.roomStyleList;
    a._roomStyleSelectOptions = e.map((function(e) {

        return u.default.createElement(d.Option, {

            key: e.id,
            title: e.value,
            value: e.id
        }, e.value)
}))
},
a._onPictureClick = function() {

    a._changeCheck()
},
a._onPictureIconClick = function() {

    a.props.initialChecked  ||  a.props.onCheckedChange(!0, a.props.userData),
    a.props.onRequestChangePicture  &&  a.props.onRequestChangePicture(a.props.userData)
},
a._onNameTextInputFocus = function() {

    a.refs.nameTextInput.select()
},
a._toFixedNumberStr = function(e) {

    return new Number(e).toFixed(1)
},
a.getCurrentPicInfo_ = function() {

    return a.refs.picBtn.getCurrentPicInfo_()
},
a.getCurrentName_ = function() {

    return a.state.name
},
a.changePicture_ = function(e, t) {

    a.refs.picBtn.changePicture_(e, t)
},
a.changePictureMask_ = function(e) {

    a.refs.picBtn.changePictureMask_(e)
};
var n = e.initialName,
r = e.initialRoomTypeId,
i = e.defaultStyleId;
return a.state = {

    name: n,
    roomTypeId: r,
    roomStyleId: i
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.areaInfo,
            a = e.initialChecked,
            n = e.wholehouse,
            r = e.pictureRedLine,
            o = e.initialPicInfo,
            i = HSApp.Util.UnitFormater.toAreaDisplayString(t.area, t.displayUnit, t.precisionDigits, !0);
            return u.default.createElement("div", {

                className: "roomItem ".concat(a  &&  " roomItem__selected")
            }, !n  &&  u.default.createElement(d.CheckBox, {

            className: "check",
            checked: a,
            onChange: this._onCheckedChange
        }), u.default.createElement("div", {

        className: "roomItem-card"
    }, u.default.createElement(p.AddPictureButton, {

    pictureRedLine: r,
    ref: "picBtn",
    initialPictureInfo: o,
    onPictureClick: this._onPictureClick,
    onIconClick: this._onPictureIconClick
})), u.default.createElement("div", {

className: "roomItem-property"
}, u.default.createElement("div", {

className: "roomItem-property-item"
}, u.default.createElement("span", {

className: "roomItem-property-item-label"
}, ResourceManager.getString("pageHeader_name_of_design"), ":"), u.default.createElement(d.Input, {

size: "large",
value: this.state.name,
onChange: this._onNameChange
})), u.default.createElement("div", {

className: "roomItem-property-item"
}, u.default.createElement("span", {

className: "roomItem-property-item-label"
}, ResourceManager.getString("catalog_product_item_area"), ":"), u.default.createElement("span", {

className: "roomItem-property-item-con"
}, i)), u.default.createElement("div", {

className: "roomItem-property-item"
}, u.default.createElement("span", {

className: "roomItem-property-item-label"
}, ResourceManager.getString("catalog_product_item_type"), ":"), this.props.wholehouse ? u.default.createElement("div", {

className: "wholehousespan"
}, ResourceManager.getString("model_wholehouse")) : u.default.createElement(d.Select, {

size: "large",
className: "roomType",
value: this.state.roomTypeId,
onChange: this._onRoomTypeChange
}, this._roomTypeSelectOptions)), u.default.createElement("div", {

className: "roomItem-property-item"
}, u.default.createElement("span", {

className: "roomItem-property-item-label"
}, ResourceManager.getString("catalog_product_item_style"), ":"), u.default.createElement(d.Select, {

size: "large",
ref: "roomStyleSelect",
className: this._roomStyleSelectClassName,
value: this.state.roomStyleId,
onChange: this._onRoomStyleChange
}, this._roomStyleSelectOptions))))
}
}])
}(u.Component)
}
