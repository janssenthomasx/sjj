/**
 * Module: module_8912
 * Original ID: 8912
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
s = a(n(690294));
n(539283);
var c = a(n(307994)),
u = a(n(80949)),
p = a(n(760845)),
d = a(n(851858)),
g = a(n(125935)),
f = a(n(526209)),
m = n(678797);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var v = "report-3d-reason-others",
C = "report-2d-reason-others",
_ = t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).problemList = [],
        n.textReason = "",
        n.pictureUrl = "",
        n.uploadData = n.uploadData.bind(n),
        n.closePanel = n.closePanel.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "uploadData",
        value: function() {

            var e = this;
            HSApp.Util.Feedback.collectFeedbackInfo().then((function(t) {

                var n = {

                    feedbackObject: e.props.feedbackObject,
                    feedbackType: "BUG",
                    feedbackModule: "MODEL_MATERIAL",
                    source: HSApp.Util.Url.getQueryStrings().env  ||  "sjj",
                    problemList: e.problemList,
                    clientInfo: t,
                    imageUrls: [e.picture.state.pictureUrl]
                };
            e.problemList.forEach((function(t) {

                t  ! ==   v  &&  t  ! ==   C  ||  (n.problemDescription = e.textReason)
            })), c.default.addReportData(e.props.seekId, n).then((function(t) {

            e.closePanel(), LiveHint.show(ResourceManager.getString("report_panel_reportpanel_report_success"), 2500, void 0, {

                canclose: !0,
                status: LiveHint.statusEnum.completed
            })
    })).catch((function(t) {

    return e.closePanel(), LiveHint.show(ResourceManager.getString("report_panel_reportpanel_report_fail"), 2500, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    }), t
}))
}))
}
}, {

key: "closePanel",
value: function() {

    var e = document.querySelector("#catalog_popup_panel_collection");
    ReactDOM.unmountComponentAtNode(e), $("#catalog_popup_panel_collection").addClass("hide")
}
}, {

key: "onChangeChecked",
value: function(e, t) {

    var n = this,
    a = this.problemList;
    e  &&  !a.includes(this.props.problemList[t])  &&  this.problemList.push(this.props.problemList[t]), e  ||  (this.problemList = this.problemList.filter((function(e) {

        return e  ! ==   n.props.problemList[t]
    }))), this.updateSubmitButton()
}
}, {

key: "onChangeTextReason",
value: function(e) {

    this.textReason = e, this.updateSubmitButton()
}
}, {

key: "updateSubmitButton",
value: function() {

    0   == =  this.problemList.length  ||  (this.problemList.includes(v)  ||  this.problemList.includes(C))  &&  !this.textReason ? this.footer.setState({

        disabled: "disabled"
    }) : this.footer.setState({

    disabled: ""
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = [],
    n = !1;
    return this.props.problemList.forEach((function(a, o) {

        n = o   == =  e.props.problemList.length - 1, t.push(React.createElement(u.default, {

            key: a,
            text: ResourceManager.getString(a),
            onChangeChecked: e.onChangeChecked.bind(e),
            index: o,
            isLastFlag: n,
            onChangeTextReason: e.onChangeTextReason.bind(e)
        }))
})), React.createElement("div", {

id: "report_panel_mask",
className: "common_mask"
}, React.createElement("div", {

className: "catalog_popup_panel_collection_body"
}, React.createElement("div", {

className: "header"
}, React.createElement("label", null, ResourceManager.getString("report_panel_reportpanel_report_reason")), React.createElement("span", {

className: "closeBtn",
onClick: this.closePanel
}, React.createElement(m.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), React.createElement("div", {

className: "reportpanel"
}, React.createElement("div", {

className: "report_title"
}, React.createElement("img", {

width: "6px",
height: "7px",
src: g.default
}), React.createElement("label", null, ResourceManager.getString("report_panel_reportpanel_report_question_decribe"))), React.createElement("table", null, React.createElement("tr", null, React.createElement("td", null, React.createElement("ul", {

className: "reason_items1"
}, this.props.is2d ? t.splice(0, 5) : t.splice(0, 6))), React.createElement("td", null, React.createElement("ul", {

className: "reason_items2"
}, t)))), React.createElement(d.default, {

ref: function(t) {

    e.picture = t
}
})), React.createElement(p.default, {

ref: function(t) {

    e.footer = t
},
uploadData: this.uploadData,
cancel: this.closePanel
})))
}
}])
}(React.Component);
_.propTypes = {

    seekId: f.default.string,
    is2d: f.default.bool
},
_.defaultProps = {

    seekId: "",
    is2d: !0
}
}
