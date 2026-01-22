/**
 * Module: module_963483
 * Original ID: 963483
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
n(512873);
var c = i(n(526209)),
u = n(500992);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, o.default)(this, t), (n = d(this, t, [e])).state = {

        products: [],
        searchStart: !1
    }, n.onRealTimeSearch = _.debounce((function(e) {

    n.realTimeSearch(e)
}), 350), n
}
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            0  ! ==   e.searchText.length  &&  (this.setState({

                searchStart: !0
            }), this.onRealTimeSearch(e.searchText))
    }
}, {

key: "realTimeSearch",
value: function(e) {

    var t = this,
    n = this.props.targetCity.split("_")[1];
    NWTK.api.design.searchTemplatesSuggestionsList(e, n).then((function(e) {

        if (e.length > 0) {

            var n = new Array;
            e.forEach((function(e) {

                var i = (null  ==  e ? void 0 : e.neighborAlias)  ||  [];
                n.push({

                    city: t.props.targetCity,
                    neighborName: e.neighborName,
                    communityStr: i.length > 0 ? "(".concat(i.join(" / "), ")") : null,
                    hoverStr: 0   == =  i.length ? e.neighborName : "".concat(e.neighborName, "/").concat(i.join("/")),
                    count: e.apartmentCount
                })
        })), t.setState({

        products: n,
        searchStart: !1
    })
} else t.setState({

products: [],
searchStart: !1
})
})).catch((function(e) {

return t.setState({

    searchStart: !1
}), Promise.reject("Get facetResultsn failed")
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = !0;
    void 0  ! ==   $(".searchKey")[0]  &&  (t = !($(".searchKey")[0].value.length > 0));
    var n, i = this.state.products.length > 0 ? "show" : "hide",
    o = [];
    if (!t)
    if (this.state.searchStart) n = [];
    else if ((n = this.state.products).length > 0)
    for (var a = Math.min(15, n.length), r = function(t) {

        var i = e.props.cityIdMap.get(e.props.targetCityName),
        a = React.createElement("span", {

            style: {

                color: "#808080",
                fontSize: "12px"
            }
    }, n[t].hoverStr),
r = n[t],
s = r.neighborName,
l = r.communityStr,
c = r.count;
o.push(React.createElement("div", {

    className: "search-result-item"
}, React.createElement("div", {

key: s,
onMouseDown: function() {

    e.props.handleClickSearchItem(i, e.props.targetCityName, n[t].neighborName)
},
className: "search-result-item-tooltip"
}, React.createElement("div", {

className: "city"
}, e.props.targetCityName), l ? React.createElement(u.Tooltip, {

placement: "bottom",
title: a,
trigger: "move",
color: "#ffffff",
overlayClassName: "search-result-tooltip-wrapper"
}, React.createElement("div", {

className: "search-result-item-tooltip"
}, React.createElement("div", {

className: "neighborNameWrapper"
}, React.createElement("span", {

className: "neighborName"
}, s), React.createElement("span", {

className: "communityName"
}, l)), React.createElement("div", {

className: "totalCount"
}, "约", c, "个户型"))) : React.createElement("div", {

className: "search-result-item-tooltip"
}, React.createElement("div", {

className: "neighborNameWrapper"
}, React.createElement("span", {

className: "neighborName"
}, s)), React.createElement("div", {

className: "totalCount"
}, "约", c, "个户型")))))
}, s = 0; s < a; s++) r(s);
return React.createElement("div", {

    id: "fpcollection-search-result-container",
    className: i
}, o)
}
}])
}(React.Component)).propTypes = {

searchText: c.default.string,
targetCity: c.default.string,
targetCityName: c.default.string,
cityIdMap: c.default.object,
handleClickSearchItem: c.default.func
}
}
