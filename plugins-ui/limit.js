/**
 * Module: LIMIT
 * Original ID: 720239
 * Exports: VersionListModal, LIMIT
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VersionListModal = t.LIMIT = void 0;
var o = i(n(796219)),
a = (i(n(747480)), i(n(751224))),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = i(n(304883));
n(84781);
var p = i(n(347696)),
h = n(244559),
f = n(678797),
g = n(538639),
m = n(500992);

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var b = t.LIMIT = 10;
t.VersionListModal = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = v(this, t, [e])).onPageSelected = n.onPageSelected.bind(n),
        n.onManualFilterChange = n.onManualFilterChange.bind(n),
        n.onSelectVersion = n.onSelectVersion.bind(n),
        n.onOpen = n.onOpen.bind(n),
        n.onCancel = n.onCancel.bind(n),
        n.state = {

            isVip: !0
        },
    n
}
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "checkVip",
        value: (n = (0, a.default)(o.default.mark((function e() {

            var t;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, NWTK.mtop.Render.vipCheck().then((function(e) {

                        return !!(e  &&  e.data  &&  e.data.result)  &&  e.data.result.isVip
                    }));
                case 1:
                if (!e.sent) {

                    e.next = 2;
                    break
                }
            return e.abrupt("return", !0);
            case 2:
            if (!(t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge))) {

                e.next = 3;
                break
            }
        return e.abrupt("return", new Promise((function(e) {

            var n = null  ==  t ? void 0 : t.getVipInfo();
            if (n) e(n.isVip);
            else {

                var i = function(t) {

                    var n;
                    o.unlisten(i), e(null   == =  (n = t.data)  ||  void 0   == =  n ? void 0 : n.isVip)
                },
            o = null  ==  t ? void 0 : t.getVipInfoChangedSignal();
            null  ==  o  ||  o.listen(i)
        }
})));
case 3:
return e.abrupt("return", !1);
case 4:
case "end":
return e.stop()
}
}), e)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    "fp"  ! ==   HSApp.Config.TENANT  &&  this.checkVip().then((function(t) {

        e.setState({

            isVip: t
        })
}))
}
}, {

key: "onPageSelected",
value: function(e) {

    var t = this.props.onPageChange;
    t  &&  t(e)
}
}, {

key: "onManualFilterChange",
value: function(e) {

    var t = this.props.onFilterChange;
    t  &&  t(e)
}
}, {

key: "onSelectVersion",
value: function(e) {

    var t = this.props.onSelectVersion;
    t  &&  t(e)
}
}, {

key: "onCancel",
value: function() {

    var e = this.props.onCancel;
    e  &&  e(), m.Modal.close("simple")
}
}, {

key: "onOpen",
value: function() {

    var e = this.props,
    t = e.onOpen,
    n = e.selectedVersionId;
    t  &&  t(n), m.Modal.close("simple")
}
}, {

key: "itemRender",
value: function(e, t, n) {

    return "prev"   == =  t ? d.default.createElement(f.IconfontView, {

        showType: "hs_xiao_danjiantou_zuo",
        hoverColor: "#396efe",
        customStyle: {

            fontSize: "12px",
            color: "#9B9FAB"
        }
}) : "next"   == =  t ? d.default.createElement(f.IconfontView, {

showType: "hs_xiao_danjiantou_you",
hoverColor: "#396efe",
customStyle: {

    fontSize: "12px",
    color: "#9B9FAB"
}
}) : n
}
}, {

key: "updateMember",
value: function() {

    this.onCancel(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge).showMarketModal("member", "version_list"), HSApp.App.getApp().userTrackLogger.push("historyversion.membership.buy.entry", {

        activeSection: HSApp.Util.EventGroupEnum.Toolbar,
        description: "会员权益购买"
    }, {
})
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.list,
    n = e.newestVersionId,
    i = e.currentPage,
    o = e.showFilter,
    a = e.total,
    r = e.onlyManual,
    s = e.disableSubmit,
    l = e.selectedVersionId,
    c = d.default.createElement(p.default, null);
    if (t.length) {

        var u = "fp"  ! ==   HSApp.Config.TENANT  &&  !this.state.isVip  &&  i   == =  Math.ceil(a / b);
        c = d.default.createElement(d.default.Fragment, null, d.default.createElement(h.ListViewFrame, {

            data: t,
            newestVersionId: n,
            selectedVersionId: l,
            setItem: this.onSelectVersion,
            isSevenDayDeadLine: u
        }), d.default.createElement("div", {

        className: "historical-version-pagination"
    }, d.default.createElement(g.Pagination, {

    simple: !0,
    hideOnSinglePage: !0,
    current: i,
    total: a,
    pageSize: b,
    onChange: this.onPageSelected,
    itemRender: this.itemRender
})))
}
return d.default.createElement("div", {

    className: "historical-version-container"
}, c, "fp"  ! ==   HSApp.Config.TENANT  &&  !this.state.isVip  &&  d.default.createElement("div", {

className: "upgrade-version-store",
onClick: this.updateMember.bind(this)
}, d.default.createElement("img", {

className: "logo",
src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/vip/putonghuiyuan.svg")
}), d.default.createElement("div", {

className: "text"
}, ResourceManager.getString("history_version_upgrade_version_store_text")), d.default.createElement(f.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "12px",
    color: "#fff"
}
})), d.default.createElement("div", {

className: "historical-version-modal-footer"
}, d.default.createElement("div", null, o  &&  "fp"  ! ==   HSApp.Config.TENANT  &&  d.default.createElement(m.CheckBox, {

checked: r,
onChange: this.onManualFilterChange
}, ResourceManager.getString("history_only_show_manual_save_versions"))), d.default.createElement("div", {

className: "historical-version-modal-btns"
}, d.default.createElement(m.Button, {

className: "historical-version-cancel-btn",
onClick: this.onCancel
}, ResourceManager.getString("cancel")), d.default.createElement(m.Button, {

className: "historical-version-ok-btn",
onClick: this.onOpen,
type: "primary",
disabled: s
}, ResourceManager.getString("history_version_open")))))
}
}]);
var n
}(d.default.Component)
}
