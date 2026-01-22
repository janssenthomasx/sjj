/**
 * Module: module_818984
 * Original ID: 818984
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
n(610181);
var c = i(n(383383)),
u = i(n(302752)),
d = i(n(304883)),
p = i(n(387588));

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).state = {

            showFlag: !1,
            provinceId: "",
            openCityPannel: !1
        },
    n.clickAddressList = n.clickAddressList.bind(n),
    n.clickMask = n.clickMask.bind(n),
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "provinceListHandler",
        value: function(e) {

            for (var t = new Map, n = [], i = 0; i < e.children.length; i++) n.push(e.children[i]);
            return t.set("1", n), t
        }
}, {

key: "provinceSelected",
value: function(e, t) {

    var n = !1;
    if (!t) return n;
    for (var i = 0; i < e.length; i++) e[i].id   == =  t  &&  (n = !0);
    return n
}
}, {

key: "clickAddressList",
value: function(e) {

    var t = e.target.id;
    this.props.provinceIdMap.has(t)  &&  (this.state.openCityPannel  ||  this.setState({

        openCityPannel: !0
    }), this.setState({

    provinceId: t
}), this.forceUpdate(), this.props.clickHandler(null, "province")), this.props.cityIdMap.has(t)  &&  this.props.clickHandler(e), e.stopPropagation()
}
}, {

key: "clickMask",
value: function() {

    this.props.maskClickHandlder()
}
}, {

key: "render",
value: function() {

    var e = [];
    if (this.props.addressInfo.length > 0)
    for (var t = 0; t < this.props.addressInfo.length; t++) {

        var n = this.props.addressInfo[t],
        i = [];
        if (n.children.length > 0)
        for (var o = this.provinceListHandler(n), a = 1; a  <=  o.size; a++) {

            var r = this.provinceSelected(o.get(a.toString()), this.state.provinceId),
            s = this.state.openCityPannel  &&  r,
            l = d.default.createElement(u.default, {

                key: a + "row" + o.get(a.toString())[0].name,
                id: this.state.provinceId,
                addressInfo: o.get(a.toString()),
                clickHandler: this.props.clickHandler,
                openCityPannel: s,
                openCityPannelHandler: this.clickAddressList
            });
        i.push(l)
    }
var h = d.default.createElement("div", {

    key: n.id,
    className: "regionBlock"
}, d.default.createElement("div", {

className: "regionName"
}, n.name), i);
e.push(h)
}
return d.default.createElement("div", {

    id: "addressViewMask",
    onClick: this.clickMask
}, d.default.createElement("div", {

id: "addressInfoContainer"
}, d.default.createElement("div", {

className: "currentLocation"
}, d.default.createElement("span", {

className: "currentCity"
}, ResourceManager.getString("plugin_fpCollection_currentLocation")), d.default.createElement("img", {

src: p.default,
alt: "cityicon"
}), d.default.createElement("div", {

className: "label",
ref: "currentCityName",
onClick: this.props.clickHandler
}, this.props.currentCityName)), d.default.createElement(c.default, {

className: "addressList",
ref: "scrollContainer",
onClick: this.clickAddressList
}, e)))
}
}])
}(d.default.Component)
}
