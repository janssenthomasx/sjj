/**
 * Module: module_160802
 * Original ID: 160802
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = i(n(787479));
n(912872);
var p = i(n(887048)),
h = i(n(484386)),
f = i(n(963483)),
g = i(n(32360)),
m = i(n(818984)),
v = i(n(966045)),
y = i(n(337475)),
b = n(678797);

function _(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = _(this, t, [e])).state = {

            realTimeSearchText: "",
            finalSearchText: "",
            doSearch: !1,
            showSearchList: !1,
            showSearchHistoryOnInit: !0,
            showSearchHistoryOnResult: !1,
            showAddressView: !1,
            showSearchResult: !1,
            showClearUp: !1,
            addressInfo: null,
            isFullyMatching: !1,
            isFocus: !1,
            dialogStatus: "init",
            cityName: "",
            clickProvice: !1,
            targetCityId: "",
            cityIdMap: new Map,
            provinceIdMap: new Map,
            bedRoomRange: "to",
            grossAreaRange: "to"
        },
    n.onCloseHandler = n.onCloseHandler.bind(n),
    n.searchTextOnFocus = n.searchTextOnFocus.bind(n),
    n.searchTextOnBlur = n.searchTextOnBlur.bind(n),
    n.searchTextOnChange = n.searchTextOnChange.bind(n),
    n.searchTextOnKeyUp = n.searchTextOnKeyUp.bind(n),
    n.searchTextOnPaste = n.searchTextOnPaste.bind(n),
    n.clickSearchButton = n.clickSearchButton.bind(n),
    n.searchListOnClick = n.searchListOnClick.bind(n),
    n.searchHistoryOnClick = n.searchHistoryOnClick.bind(n),
    n.cityZoneOnclick = n.cityZoneOnclick.bind(n),
    n.getClickItemFromAddress = n.getClickItemFromAddress.bind(n),
    n.getAddressMap = n.getAddressMap.bind(n),
    n.getIpLocationCity = n.getIpLocationCity.bind(n),
    n.updateTargetCity = n.updateTargetCity.bind(n),
    n.handleClickFilterHouseStyle = n.handleClickFilterHouseStyle.bind(n),
    n.handleClickFilterHouseArea = n.handleClickFilterHouseArea.bind(n),
    n.handleClearUp = n.handleClearUp.bind(n),
    n.getListFromLocalStorage = n.getListFromLocalStorage.bind(n),
    n
}
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onCloseHandler",
        value: function(e) {

            this.props.onCloseHandler  &&  this.props.onCloseHandler(e)
        }
}, {

key: "getAddressMap",
value: function() {

    var e = this;
    p.default.getAddressInfo().then((function(t) {

        var n = new Map,
        i = new Map;
        if (t  &&  t.length > 0) {

            for (var o = 0; o < t.length; o++) t[o].children.length > 0  &&  t[o].children.forEach((function(e) {

                i.set(e.id, e.children), e.children.length > 0  &&  e.children.forEach((function(e) {

                    n.set(e.name, "cityId_" + e.id)
                }))
        }));
    e.setState({

        addressInfo: t,
        cityIdMap: n,
        provinceIdMap: i
    }), e.formatLocalStorage(t, n), e.updateTargetCity()
} else logger.error("address info is empty.")
})).catch((function(e) {

return Promise.reject("can not get address info from backend")
}))
}
}, {

key: "getIpLocationCity",
value: (i = (0, a.default)(o.default.mark((function e() {

    var t = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", NWTK.ajax.get("//restapi.amap.com/v3/ip?key=7b866ec84e4e39088418270ccc546284").then((function(e) {

                return "1"   == =  e.status  &&  e.adcode.toString()  &&  t.getCorrectCityName(t.state.addressInfo, e.adcode)  ||  "北京城区"
            })).catch((function(e) {

            return "北京城区"
        })));
    case 1:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "updateTargetCity",
value: (n = (0, a.default)(o.default.mark((function e() {

    var t, n, i, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.getIpLocationCity();
            case 1:
            t = e.sent, n = t, i = "", (a = localStorage.getItem("cityName"))  &&  this.state.cityIdMap.get(a)  &&  (n = a), this.state.cityIdMap.get(n)  &&  (i = this.state.cityIdMap.get(n)), this.setState({

                targetCityId: i,
                cityName: n,
                ipLocationCity: t,
                doSearch: !0,
                showSearchResult: !0,
                dialogStatus: "result"
            });
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "getCorrectCityName",
value: function(e, t) {

    var n, i, o, a;
    if (!e) return null;
    for (var r = 0; r < e.length; r++) {

        n = e[r];
        for (var s = 0; s < n.children.length; s++) {

            if (t   == =  (i = n.children[s]).id) {

                a = i.children.length > 0 ? i.children[0].name : i.name;
                break
            }
        for (var l = 0; l < i.children.length; l++)
        if (t   == =  (o = i.children[l]).id) {

            a = o.name;
            break
        }
}
if (a) break
}
return a
}
}, {

key: "getCorrectCityNameByName",
value: function(e, t) {

    var n, i, o, a;
    if (!e) return null;
    for (var r = 0; r < e.length; r++) {

        n = e[r];
        for (var s = 0; s < n.children.length; s++) {

            if (t   == =  (i = n.children[s]).name) {

                a = i.children.length > 0 ? i.children[0].name : i.name;
                break
            }
        for (var l = 0; l < i.children.length; l++)
        if (t   == =  (o = i.children[l]).name) {

            a = o.name;
            break
        }
}
if (a) break
}
return a
}
}, {

key: "getListFromLocalStorage",
value: function() {

    if (localStorage.getItem("fpIndex0")) {

        for (var e = new Array, t = 0; t < 10  &&  localStorage.getItem("fpIndex" + t); t++) e.push(localStorage.getItem("fpIndex" + t));
        return e
    }
return new Array
}
}, {

key: "searchTextOnFocus",
value: function() {

    var e = this.getListFromLocalStorage();
    0   == =  this.state.realTimeSearchText.length ? e  &&  e.length > 0 ? this.setState({

        showSearchHistoryOnResult: !0,
        showSearchList: !1,
        showClearUp: !1,
        doSearch: !1,
        isFocus: !0,
        isFullyMatching: !1
    }) : this.setState({

    showSearchHistoryOnResult: !1,
    showSearchList: !1,
    showClearUp: !1,
    doSearch: !1,
    isFocus: !0,
    isFullyMatching: !1
}) : this.setState({

showSearchList: !1,
showSearchHistoryOnResult: !1,
showClearUp: !0,
doSearch: !1,
isFullyMatching: !1,
isFocus: !0
})
}
}, {

key: "searchTextOnBlur",
value: function(e) {

    this.state.isFullyMatching ? this.setState({

        showSearchList: !1,
        showSearchHistoryOnResult: !1,
        doSearch: !1,
        showClearUp: !1,
        isFocus: !1
    }) : this.setState({

    finalSearchText: this.state.realTimeSearchText,
    showSearchList: !1,
    showSearchHistoryOnResult: !1,
    doSearch: !1,
    showClearUp: !1,
    isFocus: !1
})
}
}, {

key: "searchTextOnChange",
value: function(e) {

    0   == =  e.target.value.length ? this.setState({

        realTimeSearchText: e.target.value,
        showSearchHistoryOnResult: !0,
        showSearchList: !1,
        showClearUp: !1,
        doSearch: !1,
        isFullyMatching: !1
    }) : this.setState({

    realTimeSearchText: e.target.value,
    showSearchHistoryOnResult: !1,
    showSearchList: !0,
    showClearUp: !0,
    doSearch: !1,
    isFullyMatching: !1
})
}
}, {

key: "searchTextOnKeyUp",
value: function(e) {

    "Enter"   == =  (e.key  ||  e.keyIdentifier)  &&  this.clickSearchButton()
}
}, {

key: "searchTextOnPaste",
value: function(e) {

    this.setState({

        realTimeSearchText: e.target.value,
        showSearchHistoryOnResult: !1,
        showSearchList: !0,
        showClearUp: !0,
        doSearch: !0,
        isFullyMatching: !1
    })
}
}, {

key: "clickSearchButton",
value: function() {

    var e = this.state.realTimeSearchText;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.FPCollection, "plugin_fpCollection_button_event", {

        searchStr: e
    });
var t = this.refs.cityZoneButton.innerText.trim();
this.updateLocalStorage(t + "+" + e), this.setState({

    finalSearchText: e,
    showSearchList: !1,
    showSearchResult: !0,
    showSearchHistoryOnInit: !1,
    doSearch: !0,
    dialogStatus: "result",
    bedRoomRange: "to",
    grossAreaRange: "to",
    isFullyMatching: !1
}), this._trackLogger({

id: "search",
name: "点击搜索小区"
})
}
}, {

key: "searchListOnClick",
value: function(e, t, n) {

    this.updateLocalStorage(t + "+" + n), this.setState({

        finalSearchText: n,
        realTimeSearchText: n,
        cityName: t,
        targetCityId: e,
        bedRoomRange: "to",
        grossAreaRange: "to",
        doSearch: !0,
        showSearchList: !1,
        showSearchResult: !0,
        showSearchHistoryOnInit: !1,
        dialogStatus: "result",
        isFullyMatching: !0
    }), this.forceUpdate()
}
}, {

key: "searchHistoryOnClick",
value: function(e, t, n) {

    this.updateLocalStorage(t + "+" + n), this.setState({

        finalSearchText: n,
        realTimeSearchText: n,
        cityName: t,
        targetCityId: e,
        bedRoomRange: "to",
        grossAreaRange: "to",
        doSearch: !0,
        showSearchList: !1,
        showSearchResult: !0,
        showSearchHistoryOnInit: !1,
        dialogStatus: "result",
        isFullyMatching: !1
    }), this.forceUpdate()
}
}, {

key: "cityZoneOnclick",
value: function() {

    this.setState({

        showAddressView: !this.state.showAddressView,
        doSearch: !1
    })
}
}, {

key: "getClickItemFromAddress",
value: function(e) {

    if ("city"   == =  (arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "city")) {

        e.stopPropagation(), e.preventDefault();
        var t = e.target.innerText.trim();
        if (!t) return;
        var n = this.state.cityIdMap.get(t);
        localStorage.setItem("cityName", t), this.setState({

            realTimeSearchText: "",
            finalSearchText: "",
            targetCityId: n,
            cityName: t,
            showAddressView: !1,
            doSearch: !0,
            bedRoomRange: "to",
            grossAreaRange: "to",
            isFullyMatching: !1,
            showSearchResult: !0,
            dialogStatus: "result"
        }), this._trackLogger({

        id: "switchCity",
        name: "点击切换城市"
    })
}
}
}, {

key: "_trackLogger",
value: function(e) {

    var t = e.id,
    n = e.name,
    i = HSApp.App.getApp(),
    o = this.props.trackData,
    a = "户型库弹窗:" + n;
    i.userTrackLogger.push("floorplan.Design.floorplanCollection", {

        description: a,
        group: HSFPConstants.LogGroupTypes.OpenDesign,
        type: "floorplan",
        activeSection: "floorplanCollection",
        activeSectionName: "户型库搜索功能",
        clicksRatio: {

            id: o.id,
            name: o.description,
            subItem: {

                id: t,
                name: n
            }
    }
})
}
}, {

key: "formatLocalStorage",
value: function(e, t) {

    try {

        var n, i = "";
        if (!e) return;
        for (var o = [], a = 0; a < 10  &&  localStorage.getItem("fpIndex" + a); a++) {

            if (n = localStorage.getItem("fpIndex" + a), !t.get(n.split("+")[0])) {

                i = n.slice(n.indexOf("+") + 1);
                var r = this.getCorrectCityNameByName(e, n.split("+")[0]);
                n = r ? r + "+" + i : null
            }
        o.push(n)
    }
o = o.filter((function(e) {

    return null  ! ==   e
}));
for (var s = 0, l = 0; l < 10; l++) localStorage.removeItem("fpIndex" + l), o[s]  &&  localStorage.setItem("fpIndex" + l, o[s++])
} catch (e) {

for (var c = 0; c < 10; c++) localStorage.removeItem("fpIndex" + c)
}
}
}, {

key: "updateLocalStorage",
value: function(e) {

    if (e  &&  0  ! ==   e.length) {

        var t = [];
        if (!localStorage.getItem("fpIndex0")) return localStorage.setItem("fpIndex0", e), t.push(e), t;
        for (var n = 0; n < 10  &&  localStorage.getItem("fpIndex" + n); n++) t.push(localStorage.getItem("fpIndex" + n)), localStorage.removeItem("fpIndex" + n);
        - 1   == =  t.lastIndexOf(e)  &&  (10   == =  t.length  &&  t.shift(), t.push(e));
        for (var i = 0; i < t.length; i++) localStorage.setItem("fpIndex" + i, t[i]);
        return t
    }
}
}, {

key: "handleClickFilterHouseArea",
value: function(e) {

    var t = e.target.id.split("-")[2];
    this.setState({

        grossAreaRange: t,
        doSearch: !0,
        showSearchResult: !0,
        showSearchHistoryOnInit: !1,
        dialogStatus: "result"
    }), this.forceUpdate(), this._trackLogger({

    id: "switchArea",
    name: "切换面积"
})
}
}, {

key: "handleClickFilterHouseStyle",
value: function(e) {

    var t = e.target.id.split("-")[2];
    this.setState({

        bedRoomRange: t,
        doSearch: !0,
        showSearchResult: !0,
        showSearchHistoryOnInit: !1,
        dialogStatus: "result"
    }), this.forceUpdate(), this._trackLogger({

    id: "switchHouseStyle",
    name: "切换户型"
})
}
}, {

key: "handleClearUp",
value: function() {

    this.refs.searchKey = "", this.setState({

        realTimeSearchText: "",
        finalSearchText: "",
        showClearUp: !1
    }), this.forceUpdate()
}
}, {

key: "UNSAFE_componentWillMount",
value: function() {

    this.getAddressMap()
}
}, {

key: "componentDidMount",
value: function() {

    var e;
    $("#addressViewContainer")  &&  (e = $("#addressViewContainer").attr("class")), e  ||  $("#addressViewContainer").addClass("hide"), ResourceManager.injectSVGImage(this.refs.clearUp)
}
}, {

key: "render",
value: function() {

    var e, t = this.state.finalSearchText,
    n = React.createElement(h.default, {

        searchText: t,
        targetCity: this.state.targetCityId,
        targetCityName: this.state.cityName,
        bedRoomRange: this.state.bedRoomRange,
        grossAreaRange: this.state.grossAreaRange,
        doSearch: this.state.doSearch,
        isFullyMatching: this.state.isFullyMatching,
        onCloseHandler: this.onCloseHandler
    });
this.state.addressInfo  &&  this.state.addressInfo.length > 0  &&  (e = React.createElement("div", {

    id: "addressView"
}, React.createElement(m.default, {

addressInfo: this.state.addressInfo,
provinceIdMap: this.state.provinceIdMap,
cityIdMap: this.state.cityIdMap,
currentCityName: this.state.ipLocationCity,
clickHandler: this.getClickItemFromAddress,
maskClickHandlder: this.cityZoneOnclick
})));
var i = "searchBar";
this.state.isFocus  &&  (i  +=  " focus-input");
var o = "cityZone",
a = "addressViewContainer";
this.state.showAddressView ? (a  +=  " showUp", o  +=  " selected") : a  +=  " hide";
var r = "clearUp";
this.state.showClearUp ? r  +=  " show" : r  +=  " hide";
var s = "fpcollection-welcome ".concat(this.state.dialogStatus),
l = React.createElement("div", {

    className: s
}, React.createElement("div", {

className: "pic"
}, React.createElement("img", {

src: y.default,
alt: "welcome"
})), React.createElement("div", {

className: "text"
}, ResourceManager.getString("plugin_fpCollection_welcome")));
return React.createElement("div", {

    id: "fpcollectiondomsMask"
}, React.createElement(d.default, {

transitionName: "fpcollectionAnimation",
transitionAppear: !0,
transitionLeave: !0,
transitionEnter: !1,
transitionAppearTimeout: 300,
transitionEnterTimeout: 300,
transitionLeaveTimeout: 300
}, React.createElement("div", {

id: "collectionFrame"
}, React.createElement("div", {

className: "header"
}, React.createElement("span", {

className: "label"
}, ResourceManager.getString("plugin_fpCollection_title")), React.createElement("div", {

className: i
}, React.createElement("div", {

className: o,
ref: "cityZoneButton",
onClick: this.cityZoneOnclick
}, React.createElement("span", {

className: "label",
ref: "targetCity"
}, this.state.cityName), React.createElement("div", {

id: "triangle-down"
}, this.state.showAddressView ? React.createElement(b.IconfontView, {

showType: "hs_xiao_danjiantou_shang",
customStyle: {

    color: "#396EFE",
    fontSize: "8px"
},
hoverColor: "#396EFE"
}) : React.createElement(b.IconfontView, {

showType: "hs_xiao_danjiantou_xia",
customStyle: {

    color: "#60646f",
    fontSize: "8px"
}
}))), React.createElement("input", {

ref: "searchKey",
className: "searchKey",
type: "text",
placeholder: ResourceManager.getString("plugin_fpCollection_defaultText"),
value: this.state.realTimeSearchText,
onFocus: this.searchTextOnFocus,
onChange: this.searchTextOnChange,
onKeyUp: this.searchTextOnKeyUp,
onBlur: this.searchTextOnBlur,
onPaste: this.searchTextOnPaste
}), React.createElement("div", {

className: r,
onMouseDown: this.handleClearUp
}, React.createElement(b.IconfontView, {

showType: "hs_xiao_shanchu",
customStyle: {

    color: "#1C1C1C",
    fontSize: "10px"
},
customBgStyle: {

    background: "#E1E1E6"
},
hoverBgColor: "#396EFE",
hoverColor: "#ffffff",
clickColor: "#396EFE",
bgExtendSize: 8
})), React.createElement("span", {

className: "searchButton",
onClick: this.clickSearchButton
}, React.createElement(b.IconfontView, {

showType: "hs_xian_sousuo",
customStyle: {

    color: "#9B9FAB"
},
hoverBgColor: this.state.isFocus ? "unset" : "#E1E1E6",
hoverColor: this.state.isFocus ? "#396EFE" : "#1C1C1C",
clickColor: "#396EFE"
})), React.createElement("div", {

id: "addressViewContainer",
className: a
}, e)), React.createElement("span", {

className: "closeBtn",
onClick: this.onCloseHandler
}, React.createElement(b.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
hoverBgColor: "#f5f5f5",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 10
}))), this.state.showSearchList  &&  React.createElement(f.default, {

searchText: this.state.realTimeSearchText,
cityIdMap: this.state.cityIdMap,
targetCity: this.state.targetCityId,
targetCityName: this.state.cityName,
handleClickSearchItem: this.searchListOnClick
}), this.state.showSearchHistoryOnResult  &&  React.createElement(g.default, {

cityIdMap: this.state.cityIdMap,
handleClickSearchItem: this.searchHistoryOnClick,
status: "result"
}), React.createElement(v.default, {

bedRoomRange: this.state.bedRoomRange,
grossAreaRange: this.state.grossAreaRange,
dialogStatus: this.state.dialogStatus,
onClickFilterHouseArea: this.handleClickFilterHouseArea,
onClickFilterHouseStyle: this.handleClickFilterHouseStyle
}), l, this.state.showSearchResult  &&  n)))
}
}]);
var n,
i
}(React.Component)
}
