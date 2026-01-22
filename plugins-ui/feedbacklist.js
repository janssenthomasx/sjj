/**
 * Module: FeedbackList
 * Original ID: 929962
 * Exports: FeedbackList
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackList = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = i(n(304883)),
d = n(683301),
p = n(759989),
h = n(500992),
f = n(538639),
g = i(n(353671));
n(929022);
var m = n(734918),
v = n(439679),
y = n(59063);

function b(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}(t.FeedbackList = function(e) {

function t(e) {

    var n;
    return (0, a.default)(this, t), (n = b(this, t, [e])).columns = void 0, n.columns = [{

            title: ResourceManager.getString("plugin_feedback_issuetype"),
            key: "type",
            dataIndex: "type",
            width: "17%",
            render: function(e) {

                return e.join(", ")
            }
    }, {

    title: ResourceManager.getString("plugin_feedback_describe"),
    key: "content",
    dataIndex: "content",
    extraIndex: ["id", "replyImage", "extended"],
    width: "31%",
    render: function(e, t) {

        var i = t[0],
        o = t[1],
        a = t[2];
        return u.default.createElement(p.FeedbackListRowContent, {

            text: e,
            showImageIcon: !!o,
            extended: a,
            onExtend: function() {

                return n.extendRow(i)
            }
    })
}
}, {

title: ResourceManager.getString("plugin_feedback_submit_time"),
key: "createTime",
dataIndex: "createTime",
width: "10%",
render: function(e) {

    return u.default.createElement("span", null, (0, v.getTime)(e, !1))
}
}, {

title: ResourceManager.getString("plugin_feedback_status"),
key: "state",
dataIndex: "state",
width: "14%",
render: function(e) {

    return u.default.createElement("span", null, ResourceManager.getString(m.feedbackStateMap[e]))
}
}, {

title: ResourceManager.getString("plugin_feedback_action"),
dataIndex: "hasUnreadReply",
extraIndex: ["id", "extended"],
key: "action",
render: function(e, t) {

    var i = t[0],
    o = t[1];
    return u.default.createElement("span", {

        className: "feedback-list-row-show-reply",
        onClick: function() {

            return n.extendRow(i)
        }
}, u.default.createElement("span", {

className: "feedback-list-row-show-reply-text"
}, o ? ResourceManager.getString("plugin_feedback_hide_reply") : ResourceManager.getString("plugin_feedback_view_reply")), e  &&  u.default.createElement("span", {

className: "feedback-list-row-show-reply-dot"
}))
}
}], n.state = {

dataSource: n.props.dataSource,
total: n.props.total,
currentPage: 1
}, n.navToFeedbackEntry = n.navToFeedbackEntry.bind(n), n.handlePageChange = n.handlePageChange.bind(n), n.extendRow = n.extendRow.bind(n), n
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "extendRow",
        value: function(e) {

            var t = this,
            n = (0, o.default)(this.state.dataSource),
            i = n.filter((function(t) {

                return t.id   == =  e
            }))[0];
        this.props.onReadReply  &&  this.props.onReadReply(e).then((function(e) {

            i.hasUnreadReply  &&  (i.hasUnreadReply = !1), i.extended = !i.extended, i.reply = e.reply, t.setState({

                dataSource: n
            })
    })).catch((function() {
}))
}
}, {

key: "navToFeedbackEntry",
value: function() {

    this.props.onNavToFeedbackEntry  &&  this.props.onNavToFeedbackEntry()
}
}, {

key: "handlePageChange",
value: function(e) {

    var t = this,
    n = this.props.onGetFeedbackList;
    this.setState({

        currentPage: e
    }), n  &&  n(e).then((function(e) {

    t.setState(e)
})).catch((function() {
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.total,
    i = t.currentPage,
    o = this.props,
    a = o.onShowCarousel,
    r = o.statistics;
    return u.default.createElement("div", {

        className: "feedback-list-wrapper ".concat(this.context)
    }, u.default.createElement(g.default, {

    data: r
}), u.default.createElement("div", {

style: {

    width: "100%",
    height: "12px"
}
}), u.default.createElement("div", {

className: "feedback-list"
}, this.state.dataSource.length > 0  &&  u.default.createElement(u.default.Fragment, null, u.default.createElement("div", {

className: "feedback-list-header"
}, this.columns.map((function(e) {

return u.default.createElement("span", {

    className: "feedback-list-header-column",
    style: e.width ? {

        width: e.width,
        flexGrow: 0,
        flexShrink: 0
    } : {
}
}, e.title)
}))), u.default.createElement("div", {

className: "feedback-list-body"
}, this.state.dataSource.map((function(t) {

return u.default.createElement(d.FeedbackListRow, {

    key: t.ID,
    columns: e.columns,
    data: t,
    extended: t.extended,
    onShowCarousel: a
})
})))), 0   == =  this.state.dataSource.length  &&  u.default.createElement("div", {

className: "feedback-list-empty"
}, u.default.createElement("span", {

className: "feedback-list-empty-icon"
}, u.default.createElement(h.Icons, {

type: "kong"
})), u.default.createElement("span", {

className: "feedback-list-empty-text"
}, ResourceManager.getString("plugin_feedback_empty_tip")))), u.default.createElement("div", {

className: "feedback-list-footer"
}, u.default.createElement("div", {

className: "feedback-list-footer-entry",
onClick: this.navToFeedbackEntry
}, u.default.createElement(h.Icons, {

type: "hs_mian_bianji",
className: "feedback-list-footer-entry-icon"
}), u.default.createElement("span", {

className: "feedback-list-footer-entry-tip"
}, ResourceManager.getString("plugin_feedback_nav_to_entry"))), u.default.createElement("div", {

className: "feedback-list-footer-pagination"
}, u.default.createElement(f.Pagination, {

hideOnSinglePage: !0,
simple: !0,
total: n,
pageSize: m.feedbackListLimit,
current: i,
onChange: this.handlePageChange
}))))
}
}])
}(u.default.Component)).contextType = y.ThemeContext
}
