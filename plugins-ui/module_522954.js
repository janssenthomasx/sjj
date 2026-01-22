/**
 * Module: module_522954
 * Original ID: 522954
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
u = i(n(690294));
n(912872);
var d = n(635589),
p = n(678797),
h = n(500992),
f = i(n(304883));

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function v() {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).keepDesignMeta()
}
var y = n(787479);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = g(this, t, [e])).signalHook = void 0,
        n.openDesign = n.openDesign.bind(n),
        n.clearSaveDialogMetaData = n.clearSaveDialogMetaData.bind(n),
        n.signalHook = new d.HSCore.Util.SignalHook(n),
        n
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "componentDidMount",
        value: function() {

            window.outerHeight  <=  768  &&  $("#fpcollectiondomsMask").perfectScrollbar({

                suppressScrollX: !0
            })
    }
}, {

key: "openDesign",
value: function(e) {

    e.stopPropagation();
    var t = this,
    n = HSApp.App.getApp(),
    i = n.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);

    function r() {

        return s.apply(this, arguments)
    }

function s() {

    return (s = (0, a.default)(o.default.mark((function a() {

        var r, s, l, c;
        return o.default.wrap((function(o) {

            for (;;) switch (o.prev = o.next) {

                case 0:
                if (!v()) {

                    o.next = 3;
                    break
                }
            return n.pluginManager.getPlugin(HSFPConstants.PluginType.FloorplanCollection).hide(e), o.next = 1, i.callUpdateDesign({

                key: "search-design",
                content: ResourceManager.getString("update_design_search_content")
            });
        case 1:
        if (o.sent.continue) {

            o.next = 2;
            break
        }
    return o.abrupt("return");
    case 2:
    n.appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }), "ihomeDecoration"   == =  (r = HSApp.Util.Url.getQueryStrings()).env  &&  (r = Object.assign(r, {

    designType: "publicdesign"
}), s = HSApp.Util.Url.replaceParamsInUrl(r), HSApp.Util.Url.addWindowHistoryState("designType", "publicdesign", s)), t.signalHook.listen(n.signalDocumentOpened, t.clearSaveDialogMetaData), i.OpenDesignHandler.loadDesignData(t.props.item.hs_design_id, void 0, !0), (l = HSApp.Util.EventTrack.instance()).track(HSApp.Util.EventGroupEnum.FPCollection, "plugin_fpCollection_start_design_event"), l.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_new_event"), o.next = 4;
break;
case 3:
n.appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

    categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
    menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
}), n.pluginManager.getPlugin(HSFPConstants.PluginType.FloorplanCollection).hide(e), i.execteActionWithCheckSavingStatus((function() {

var e = HSApp.Util.Url.getQueryStrings();
if ("ihomeDecoration"   == =  e.env) {

    e = Object.assign(e, {

        designType: "publicdesign"
    });
var o = HSApp.Util.Url.replaceParamsInUrl(e);
HSApp.Util.Url.addWindowHistoryState("designType", "publicdesign", o)
}
t.signalHook.listen(n.signalDocumentOpened, t.clearSaveDialogMetaData), i.OpenDesignHandler.loadDesignData(t.props.item.hs_design_id, void 0, !0)
})), (c = HSApp.Util.EventTrack.instance()).track(HSApp.Util.EventGroupEnum.FPCollection, "plugin_fpCollection_start_design_event"), c.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_new_event");
case 4:
case "end":
return o.stop()
}
}), a)
})))).apply(this, arguments)
}
try {

    adskUser.isLogin() ? r() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        r()
    })))
} catch (e) {
}
}
}, {

key: "clearSaveDialogMetaData",
value: function() {

    if (v()) {

        var e = HSApp.App.getApp(),
        t = e.designMetadata.get("originApartmentId");
        t  &&  e.designMetadata.set("originApartmentId", t), e.designMetadata.flush(), this.signalHook.unlistenAll()
    } else {

    var n = HSApp.App.getApp(),
    i = n.designMetadata.get("attributes"),
    o = n.designMetadata.get("originApartmentId");
    n.designMetadata.reset(), n.designMetadata.set("province", i.province), n.designMetadata.set("city", i.city), n.designMetadata.set("district", i.district), n.designMetadata.set("neighbor", i.neighbor), n.designMetadata.set("grossArea", i.grossArea), o  &&  n.designMetadata.set("originApartmentId", o), n.designMetadata.flush(), n.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath(), this.signalHook.unlistenAll()
}
}
}, {

key: "onCloseHandler",
value: function() {

    $("#list-item-detail-view-container").addClass(" md-effect-1");
    setTimeout((function() {

        ReactDOM.unmountComponentAtNode(document.querySelector("#list-item-detail-view-container")), $("#list-item-detail-view-container").removeClass(" md-effect-1"), $("#list-item-detail-view-container").addClass("hide")
    }), 300)
}
}, {

key: "render",
value: function() {

    var e = n(515498),
    t = this.props.item.imageUrl + "?x-oss-process=style/normal"  ||  e;
    return f.default.createElement("div", null, f.default.createElement("span", {

        className: "closeBtn",
        onClick: this.onCloseHandler
    }, f.default.createElement(p.IconfontView, {

    showType: "hs_xian_guanbi",
    customStyle: {

        fontSize: "20px"
    },
hoverBgColor: "#E1E1E6",
hoverColor: "#1C1C1C",
clickColor: "#396EFE"
})), f.default.createElement(y, {

transitionName: "fpDetailViewAnimation",
transitionAppear: !0,
transitionAppearTimeout: 300,
transitionEnterTimeout: 300,
transitionLeaveTimeout: 300
}, f.default.createElement("div", {

className: "list-item-detail-view"
}, f.default.createElement("img", {

src: t,
alt: this.props.item.neighbor + " 2d view"
})), f.default.createElement("div", {

className: "detail-info"
}, f.default.createElement("div", {

className: "room-detail"
}, f.default.createElement("div", {

className: "room-detail-name"
}, f.default.createElement("div", {

className: "region-info"
}, f.default.createElement("div", {

className: "region-info-text"
}, f.default.createElement("span", null, this.props.item.cityName, " "), f.default.createElement("span", null, " "), f.default.createElement("span", null, this.props.item.districtName, " "), f.default.createElement("span", null, " "), f.default.createElement("span", null, this.props.item.neighbor, " ")))), f.default.createElement("div", {

className: "area-detail"
}, f.default.createElement("span", null, ResourceManager.getString("plugin_fpCollection_area_default").trim()), f.default.createElement("span", null, this.props.item.grossAreaNum, " "), f.default.createElement("span", null, "㎡    ")), f.default.createElement("div", {

className: "area-detail"
}, f.default.createElement("span", null, ResourceManager.getString("plugin_fpCollection_gcross_area").trim()), f.default.createElement("span", null, this.props.item.areaNum, " "), f.default.createElement("span", null, "㎡    ")), f.default.createElement("div", {

className: "style-detail"
}, f.default.createElement("span", null, " ", this.props.item.bedroomNum, " "), f.default.createElement("span", null, "室"), f.default.createElement("span", null, " ", this.props.item.livingroomNum, " "), f.default.createElement("span", null, "厅"), f.default.createElement("span", null, " ", this.props.item.bathroomNum, " "), f.default.createElement("span", null, "卫"))), f.default.createElement(h.Button, {

className: "start-design",
type: "primary",
onClick: this.openDesign
}, ResourceManager.getString("plugin_fpCollection_start_design")))))
}
}])
}(f.default.Component)
}
