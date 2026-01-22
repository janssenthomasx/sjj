/**
 * Module: module_349515
 * Original ID: 349515
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = n(500992);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(986191);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).state = {

            showType: "hs_catalog_cebianlan_desktop"
        },
    n.handleDownloadClick = n.handleDownloadClick.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "handleDownloadClick",
        value: function() {

            var e = navigator.platform.includes("Mac"),
            t = "";
            "fp"   == =  HSApp.Config.TENANT  &&  (t = e ? "https://3d.homestyler.com/client/homestyler-global-mac-stable.dmg" : "https://3d.homestyler.com/client/homestyler-global-win-stable.exe"), t  &&  window.open(t, "_blank", "noopener=yes, noreferrer=yes"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "client_download_click_event", {

                system: e ? "Mac" : "Win"
            })
    }
}, {

key: "render",
value: function() {

    var e = this;
    return c.default.createElement("div", {

        className: "client-download",
        onClick: this.handleDownloadClick
    }, c.default.createElement(u.Tooltip, {

    overlayClassName: "client-download-tip",
    placement: "topLeft",
    trigger: "hover",
    color: "dark",
    title: ResourceManager.getString("plugin_clientdownload_tooltip")
}, c.default.createElement("div", {

className: "menu-icon"
}, c.default.createElement(u.IconfontView, {

onMouseEnter: function() {

    return e.setState({

        showType: "hs_catalog_cebianlan_desktophover"
    })
},
onMouseLeave: function() {

    return e.setState({

        showType: "hs_catalog_cebianlan_desktop"
    })
},
showType: this.state.showType,
customStyle: {

    fontSize: "28px"
}
}))), c.default.createElement("div", {

className: "menu-name"
}, ResourceManager.getString("plugin_clientdownload_entry")))
}
}])
}(c.default.Component)
}
