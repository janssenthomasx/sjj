/**
 * Module: module_136309
 * Original ID: 136309
 */

(e, t, n) => {

    "use strict";
    var a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
o = n(500992);
n(224785);
t.default = function(e) {

    var t = e.inboxHint,
    n = e.alertTime;
    if (!t) return null;
    var a = (0, r.useMemo)((function() {

        var t = e.inboxHint,
        a = t.title,
        r = t.titleSecond,
        o = t.titleMdsKeyValue,
        i = t.titleSecondMdsKeyValue,
        s = t.content,
        l = t.contentSecond,
        u = t.linkName,
        c = t.linkNameSecond,
        d = t.linkNameMdsKeyValue,
        p = t.linkNameSecondMdsKeyValue,
        f = t.linkUrl,
        g = t.linkSecondUrl;
        return {

            title: 2   == =  n ? i  ||  r : o  ||  a,
            content: 2   == =  n ? l : s,
            linkName: 2   == =  n ? p  ||  c : d  ||  u,
            linkUrl: 2   == =  n ? g : f
        }
}), [n]),
i = a.title,
s = a.content,
l = a.linkName,
u = a.linkUrl,
c = {

    backgroundImage: "linear-gradient(90deg, ".concat(t.headerColor, " 0%, ").concat(t.headerSecondColor, " 99%)")
},
d = {

    backgroundImage: "linear-gradient(90deg, ".concat(t.buttonColor, " 0%, ").concat(t.buttonSecondColor, " 99%)"),
    color: "".concat(t.buttonFontColor)  ||  "white"
};
return r.default.createElement("div", {

    className: "popover-container",
    onClick: function(e) {

        e.stopPropagation();
        var t = HSApp.Util.Url.addParam(HSApp.PartnerConfig.MESSAGECENTER_URL, "tabkey", "3");
        window.open(t, "_blank", "noopener=yes, noreferrer=yes")
    }
}, r.default.createElement("div", {

className: "header",
style: c
}, r.default.createElement("div", {

className: "angle",
style: {

    borderColor: "transparent transparent ".concat(t.headerSecondColor, " transparent")
}
})), r.default.createElement("div", {

className: "content-main"
}, r.default.createElement("div", {

className: "title-container"
}, r.default.createElement("span", {

className: "title"
}, i), r.default.createElement(o.IconfontView, {

iconOnclick: function(t) {

    t.stopPropagation();
    var n = e.inboxHint,
    a = n.sourcePage,
    r = n.titleMdsKey;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "notice_inboxbubble_close_event", {

        source_page: a  ||  r
    }), e.hidePopover()
},
customClass: "popover-container-close",
showType: "hs_xian_guanbi",
customStyle: {

    color: "white",
    fontSize: "16px",
    fontWeight: "bold"
}
})), r.default.createElement("div", {

className: "content",
dangerouslySetInnerHTML: {

    __html: s
}
}), r.default.createElement("div", {

className: "btn-in-popover",
onClick: function(t) {

    t.stopPropagation();
    var n = e.inboxHint,
    a = n.linkType,
    r = n.copyValue,
    o = n.sourcePage,
    i = n.titleMdsKey;
    if ("copyAndOpenMarket"   == =  a) {

        var s = document.querySelector("#blackFridayCode");
        s  ||  ((s = document.createElement("input")).id = "blackFridayCode"), s.value = r  ||  "", s.style.position = "absolute", s.style.bottom = "-18px", document.body.appendChild(s), s.select(), s.setSelectionRange(0, s.value.length), document.execCommand("copy");
        var l = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
        l  &&  l.showMarketModal("all", u)
    } else window.open(u, "_blank");
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "notice_inboxbubble_click_event", {

    source_page: o  ||  i
}), e.hidePopover()
},
style: d
}, l)))
}
}
