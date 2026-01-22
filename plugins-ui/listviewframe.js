/**
 * Module: ListViewFrame
 * Original ID: 244559
 * Exports: ListViewFrame
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ListViewFrame = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));
n(74643);
var c = n(500992),
u = i(n(497549)),
d = i(n(715373));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = {

    1: "history_version_savetype_manual",
    2: "history_version_savetype_auto",
    3: "history_version_savetype_auto"
};
t.ListViewFrame = function(e) {

    function t() {

        var e;
        (0, o.default)(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return (e = p(this, t, [].concat(i)))._historicalVersionContainer = document.querySelector(".historical-version-container"),
        e
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "handleClick",
        value: function(e) {

            this.props.setItem(e)
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.selectedVersionId,
    i = t.data,
    o = t.newestVersionId,
    a = t.isSevenDayDeadLine;
    return React.createElement("div", {

        className: "historical-version-list"
    }, React.createElement("div", {

    className: "historical-version-scroll"
}, React.createElement(c.Scroll, {

option: {

    suppressScrollX: !0
}
}, React.createElement(c.RadioGroup, {

value: n
}, React.createElement("ul", null, i.map((function(t) {

var i = n   == =  t.versionId ? "selected" : "",
a = React.createElement(c.Popover.Item, {

    overlayClassName: "historical-version-popover"
}, React.createElement(d.default, {

src: t.image,
className: "historical-version-picture",
fallbackSrc: function() {

    return HSApp.App.getApp().designMetadata.get("image3d")
}
}));
return React.createElement("li", {

    onClick: function() {

        return e.handleClick(t.versionId)
    },
className: "historical-version-li ".concat(i),
key: t.versionId
}, React.createElement("div", {

className: "historical-version-info"
}, React.createElement(c.Radio, {

value: t.versionId
}), t.image  &&  React.createElement(c.Popover.Trigger, {

popover: a,
placement: "left",
trigger: "hover",
delayOpen: 300,
animation: !0,
arrow: !1,
getPopupContainer: function(t) {

    return e._historicalVersionContainer
}
}, React.createElement("div", {

className: "history-img-cntr"
}, React.createElement(d.default, {

src: t.image,
className: "historical-version-preview",
fallbackSrc: function() {

    return HSApp.App.getApp().designMetadata.get("image3d")
}
}), !!t.modelTag  &&  React.createElement("div", {

className: "updated"
}, React.createElement("span", null, "系统更新")))), !t.image  &&  React.createElement("img", {

className: "historical-version-preview",
src: u.default
}), React.createElement("div", null, "61cd47b78148"   == =  HSCore.Doc.FloorplanMeta.magic  &&  "u6tklt3u60yg"   == =  t.magic  &&  React.createElement("div", {

className: "historical-version-tag"
}, ResourceManager.getString("history_version_savetype_newfp")), React.createElement("span", {

className: "historical-version-time"
}, t.createdAt), !!t.auditTag  &&  React.createElement("span", {

className: "historical-version-audit-tag"
}, "审单"), React.createElement("span", {

className: "historical-version-divider"
}, "|"), React.createElement("span", {

className: "historical-version-save-type"
}, ResourceManager.getString(f[t.saveType])))), t.versionId   == =  o ? React.createElement("span", {

className: "historical-version-newest"
}, "NEW") : null)
})))), a  &&  React.createElement("div", {

className: "historical-version-deadline"
}, React.createElement("div", {

className: "content"
}, ResourceManager.getString("user_vip_historical_version_limit_time"))))))
}
}])
}(React.Component)
}
