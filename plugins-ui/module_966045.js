/**
 * Module: module_966045
 * Original ID: 966045
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(420195),
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t), (n = c(this, t, [e])).state = {

            bedRoomRange: e.bedRoomRange,
            grossAreaRange: e.grossAreaRange,
            dialogStatus: e.dialogStatus
        }, n
}
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                bedRoomRange: e.bedRoomRange,
                grossAreaRange: e.grossAreaRange,
                dialogStatus: e.dialogStatus
            })
    }
}, {

key: "render",
value: function() {

    var e = this,
    t = this,
    n = ["", "60㎡", "60-80㎡", "80-120㎡", "120-150㎡", "150㎡"];
    return React.createElement("div", {

        className: "fpcollection-filter"
    }, React.createElement("div", {

    className: "house-style"
}, React.createElement("span", {

className: "house-style-title"
}, ResourceManager.getString("plugin_fpCollection_filter_house_style")), React.createElement("span", {

className: "house-style-filter"
}, ["to", "1to1", "2to2", "3to3", "4to4", "5to"].map((function(n, i) {

var o = 0   == =  i ? "house-style-all" : "house-style-filter-item",
a = 0   == =  i ? ResourceManager.getString("plugin_fpCollection_filter_all") : ResourceManager.getString("plugin_fpCollection_filter_house_style" + i);
return n   == =  e.state.bedRoomRange  &&  "result"   == =  e.state.dialogStatus  &&  (o  +=  " selected"), React.createElement("span", {

    className: o,
    id: "house-style-".concat(n),
    onClick: t.props.onClickFilterHouseStyle
}, a)
})))), React.createElement("div", {

className: "house-area"
}, React.createElement("span", {

className: "house-area-title"
}, ResourceManager.getString("plugin_fpCollection_filter_house_area")), React.createElement("span", {

className: "house-area-filter"
}, ["to", "0to60", "60to80", "80to120", "120to150", "150to"].map((function(i, o, a) {

var r = 0   == =  o ? "house-area-all" : "house-area-filter-item",
s = 0   == =  o ? ResourceManager.getString("plugin_fpCollection_filter_all") : n[o];
return 1   == =  o ? s  +=  ResourceManager.getString("plugin_fpCollection_filter_house_area_under") : o   == =  a.length - 1  &&  (s  +=  ResourceManager.getString("plugin_fpCollection_filter_house_area_above")), i   == =  e.state.grossAreaRange  &&  "result"   == =  e.state.dialogStatus  &&  (r  +=  " selected"), React.createElement("span", {

    className: r,
    id: "house-area-".concat(i),
    onClick: t.props.onClickFilterHouseArea
}, s)
})))))
}
}])
}(React.Component)).defaultProps = {

bedRoomRange: "to",
grossAreaRange: "to",
dialogStatus: "init"
}
}
