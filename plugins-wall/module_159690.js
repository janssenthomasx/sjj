/**
 * Module: module_159690
 * Original ID: 159690
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = i(n(304883)),
d = i(n(415061)),
p = i(n(35980));
n(477583);
var g = n(538639),
h = n(678797),
f = n(500992),
m = n(635589);

function v(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function A(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var S = n(639368),
w = 15;
t.default = function(e) {

    function t(e) {

        var n,
        i;
        (0, o.default)(this, t),
        (i = A(this, t, [e])).versionCode = void 0,
        i.pl = void 0,
        i.name = void 0,
        i.tabs = [{

                label: ResourceManager.getString("plugin_welcome_v2_button_searchtemplate_Project"),
                value: 2
            },
        {

            label: ResourceManager.getString("plugin_welcome_v2_button_searchtemplate_Room"),
            value: 1
        }],
i.magics = void 0,
i.onChange = function(e) {

    var t = e.target.value;
    i.setState({

        searchKeys: t
    })
},
i.handleTabChange = function(e, t) {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.DesignTemplates, "new_design_templates_choose_template_type", (0, a.default)((0, a.default)({
    }, "template_type", 1   == =  t ? "roomTemplate" : "projectTemplate"), "from", "welcomePanel")),
i.setState({

    templateType: t
}),
i.updateView(0, i.props.showDataType, t)
},
i.handleOpenRecyleBin = function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.OpenDesign, "open_recycle_bin");
    var e = "".concat(HSApp.Config.SITE_URL, "/workspace/mydesigns?openRecycleBin=true");
    e  &&  window.open(e, "_blank", "noopener=yes, noreferrer=yes")
},
i.state = {

    designs: [],
    total: 0,
    offset: 0,
    showLoading: !1,
    searchKeys: "",
    templateType: 2
},
i.name = "",
i.versionCode = m.HSCore.Doc.FloorplanMeta.magic,
i.getTotalPageNum = i.getTotalPageNum.bind(i),
i.getCurrentPageNum = i.getCurrentPageNum.bind(i),
i.jumpToPrevPage = i.jumpToPrevPage.bind(i),
i.jumpToNextPage = i.jumpToNextPage.bind(i),
i.jumpToPage = i.jumpToPage.bind(i),
i.updateView = i.updateView.bind(i),
i.reset = i.reset.bind(i),
i.clearUp = i.clearUp.bind(i),
i.onChange = i.onChange.bind(i),
i.onSearch = i.onSearch.bind(i);
var r = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin"),
l = (null  ==  r  ||  null   == =  (n = r.OpenDesignHandler)  ||  void 0   == =  n ? void 0 : n.migrateParams)  ||  {
};
return i.magics = [l.oldMagic,
    l.newMagic],
i.handleOpenRecyleBin = i.handleOpenRecyleBin.bind(i),
i
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.initData()
        }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    e.showDataType  ! ==   this.props.showDataType  &&  this.updateView(0, e.showDataType)
}
}, {

key: "getTotalPageNum",
value: function() {

    return Math.ceil(this.state.total / w)
}
}, {

key: "getCurrentPageNum",
value: function() {

    return Math.ceil(this.state.offset / w) + 1
}
}, {

key: "jumpToPrevPage",
value: function() {

    1  ! ==   this.getCurrentPageNum()  &&  this.updateView(this.state.offset - w)
}
}, {

key: "jumpToNextPage",
value: function() {

    this.getCurrentPageNum()  !=  this.getTotalPageNum()  &&  this.updateView(this.state.offset + w)
}
}, {

key: "jumpToPage",
value: function(e) {

    var t = e.target.innerHTML;
    this.updateView((t - 1) * w)
}
}, {

key: "showLoadingIcon",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    this.setState({

        showLoading: e
    });
var n = document.querySelector(".open-designs-contents");
this.pl  ||  (this.pl = new PanelLoading(n, {

    ispanelcenter: t
})), e ? this.pl.show() : this.pl.hide()
}
}, {

key: "initData",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0;
    this.showLoadingIcon(!0, !0);
    var n = this,
    i = this.name;
    if (!this.props.hasDesign) return this.props.setData(!1);
    HSApp.Util.Request.getDesignsByUser(t, w, i, void 0, this.magics).then((function(t) {

        "fp"   == =  HSApp.Config.TENANT  &&  !e.props.onlyDesign  &&  t.total  <=  0 ? e.props.setData(!1) : n._loadAllDesignSuccess(t)
    })).catch((function() {

    n._loadAllDesignFailed()
}))
}
}, {

key: "updateView",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = arguments.length > 1 ? arguments[1] : void 0,
    n = arguments.length > 2 ? arguments[2] : void 0;
    this.setState({

        designs: []
    }), this.showLoadingIcon(!0, !0);
var i = this,
a = this.name,
o = t  ||  this.props.showDataType,
r = n  ||  this.state.templateType;
("design"   == =  o ? HSApp.Util.Request.getDesignsByUser(e, w, a, void 0, this.magics) : this.getTemplateList(e, r)).then((function(t) {

    i._loadAllDesignSuccess(y(y({
    }, t), {
}, {

offset: e
}))
})).catch((function() {

i._loadAllDesignFailed()
}))
}
}, {

key: "getTemplateList",
value: function(e, t) {

    var n = {

        pageNum: e / w + 1,
        pageSize: w,
        templateType: t,
        sellType: 3
    };
return NWTK.mtop.designTemplates.list({

    data: n
}).then((function(e) {

return e.data
}))
}
}, {

key: "reset",
value: function() {

    this.setState({

        designs: [],
        total: 0,
        showLoading: !1
    })
}
}, {

key: "onCloseHandler",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).close()
}
}, {

key: "renderDesigns",
value: function(e) {

    var t = this,
    n = [],
    i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.DesignTemplates),
    a = null  ==  i ? void 0 : i.TemplateListItem,
    o = "template"   == =  this.props.showDataType  &&  a ? a : d.default;
    if (e.length > 0) Object.keys(e).forEach((function(i, a) {

        var r = e[i];
        n.push(u.default.createElement(o, {

            key: r.assetid,
            design: r,
            index: a,
            enableEdit: !0,
            removeDesignItem: t.removeDesignItem.bind(t),
            onCloseHandler: t.onCloseHandler.bind(t),
            tabValue: t.state.templateType,
            stylerMember: t.state.stylerMember
        }))
}));
else if (0   == =  e.length  &&  !this.state.showLoading) return u.default.createElement("div", {

    className: "nodesigncontainer"
}, u.default.createElement("img", {

className: "nodesign-picture",
src: S
}), u.default.createElement("span", {

className: "nodesigntext"
}, ResourceManager.getString("no_design")));
return n
}
}, {

key: "removeDesignItem",
value: function(e) {

    var t = this.state.designs.filter((function(t) {

        return t.id  ! ==   e
    }));
this.setState({

    designs: t
})
}
}, {

key: "_loadAllDesignSuccess",
value: function(e) {

    this.setState({

        designs: e.items,
        total: e.total,
        offset: e.offset,
        stylerMember: e.stylerMember
    }), this.showLoadingIcon(!1)
}
}, {

key: "_loadAllDesignFailed",
value: function() {

    this.reset(), this.showLoadingIcon(!1)
}
}, {

key: "onSearch",
value: function() {

    this.name = this.state.searchKeys, this.updateView()
}
}, {

key: "clearUp",
value: function() {

    this.setState({

        searchKeys: ""
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.designs,
    i = t.searchKeys,
    a = this.props,
    o = a.isShowOpen,
    r = a.showDataType,
    l = a.onlyDesign,
    s = n.length  <=  0 ? "open-designs-contents location-no-design-list" : "open-designs-contents";
    return u.default.createElement("div", {

        className: "open-designs"
    }, u.default.createElement("div", {

    className: "open-designs-header ".concat(r)
}, "design"   == =  r ? u.default.createElement(u.default.Fragment, null, u.default.createElement("div", {

className: "left-container"
}, u.default.createElement("div", {

className: "open-designs-title"
}, ResourceManager.getString("plugin_welcome_tabs_design")), u.default.createElement("div", {

className: "open-designs-search"
}, u.default.createElement(g.Input, {

placeholder: ResourceManager.getString("open_my_design_placeholder"),
value: i,
onChange: this.onChange,
onPressEnter: this.onSearch,
allowClear: !0
}), i.length > 0  &&  u.default.createElement("div", {

className: "clear-icon",
onClick: this.clearUp
}, u.default.createElement(h.IconfontView, {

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
})), u.default.createElement(h.IconfontView, {

showType: "hs_xian_sousuo",
hoverColor: "#396efe",
customClass: "search-icon",
customStyle: {

    color: "#9B9FAB",
    fontSize: "16px"
},
iconOnclick: function() {

    return e.onSearch()
}
}))), "fp"   == =  HSApp.Config.TENANT  &&  !adskUser.isEnterprise  &&  l  &&  u.default.createElement("div", {

className: "recycle-bin",
onClick: this.handleOpenRecyleBin
}, ResourceManager.getString("trash_hover_title"), u.default.createElement(h.IconfontView, {

showType: "hs_xiao_danjiantou_shang",
customStyle: {

    fontSize: "14px"
}
}))) : u.default.createElement(u.default.Fragment, null, u.default.createElement("div", {

className: "open-designs-title"
}, ResourceManager.getString("start_with_template")), u.default.createElement(f.Tabs, {

className: "special-second-tabs",
tabs: this.tabs,
onChange: this.handleTabChange.bind(this)
}))), o ? u.default.createElement(f.Scroll, {

className: "open-designs-scroll-container"
}, u.default.createElement("div", {

className: "".concat(s, " ").concat(r, " contents-extend")
}, this.renderDesigns(n), u.default.createElement("div", {

className: "open-designs-mask"
}))) : u.default.createElement("div", {

className: "".concat(s, " ").concat(r)
}, this.renderDesigns(n), u.default.createElement("div", {

className: "open-designs-mask"
})), u.default.createElement(p.default, {

total: this.state.total,
offset: this.state.offset,
limit: w,
jumpToPrevPage: this.jumpToPrevPage,
jumpToNextPage: this.jumpToNextPage,
jumpToPage: this.jumpToPage,
hide: !o
}))
}
}])
}(u.default.Component)
}
