/**
 * Module: MarkingSystemEntry
 * Original ID: 37889
 * Exports: MarkingSystemEntry
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MarkingSystemEntry = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(500992),
c = i(n(652248)),
d = n(414918);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
n(567099);
t.MarkingSystemEntry = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).scores = void 0,
        n.randomArray = void 0,
        n.state = void 0,
        n.state = {

            show: !1,
            disabled: !0
        },
    n.scores = new Array,
    n.showPopup = n.showPopup.bind(n),
    n.hidePopup = n.hidePopup.bind(n),
    n.submitMarking = n.submitMarking.bind(n),
    n.getMarkingItems = n.getMarkingItems.bind(n),
    n.changeMarkingScores = n.changeMarkingScores.bind(n),
    n.handleCloseClick = n.handleCloseClick.bind(n),
    n.randomArray = [],
    n
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function() {

            this.showPopup(), this.scores = [], this.setState({

                disabled: !0
            });
        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem).getMarkingHistory().length,
        t = e < 4 ? e : 4;
        this.randomArray = this.getRandomItems(e, t)
    }
}, {

key: "showPopup",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem).getMarkingHistory().length < 1  ||  "fp"  ! ==   HSApp.Config.TENANT  &&  this.setState({

        show: !0
    })
}
}, {

key: "hidePopup",
value: function() {

    this.setState({

        show: !1
    })
}
}, {

key: "submitMarking",
value: function() {

    var e, t, n = adskUser.memberId,
    i = HSApp.PartnerConfig.EZHOME_SSJ_API_SERVER + "aggregation/api/feedback/v1/users/" + n + "/feedback",
    a = ReactDOM.findDOMNode(this.refs.bodymsg).value,
    r = {

        scores: this.scores,
        comment: a,
        tag: "v2"
    };
null   == =  (e = this.props)  ||  void 0   == =  e  ||  null   == =  (t = e.onSubmit)  ||  void 0   == =  t  ||  t.call(e, this.scores), NWTK.ajax.post(i, r), this.hidePopup();
var o = new HSApp.Util.Storage(HSFPConstants.PluginType.MarkingSystem),
s = new Date(Date.now() + 7776e6).toISOString();
o.set("Last_Marking_Time", s)
}
}, {

key: "handleCloseClick",
value: function() {

    var e, t, n = new HSApp.Util.Storage(HSFPConstants.PluginType.MarkingSystem),
    i = new Date(Date.now() + 6048e5).toISOString();
    n.set("Last_Marking_Time", i), null   == =  (e = this.props)  ||  void 0   == =  e  ||  null   == =  (t = e.onClose)  ||  void 0   == =  t  ||  t.call(e), this.hidePopup()
}
}, {

key: "getMarkingItems",
value: function() {

    var e = this,
    t = [],
    n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem).getMarkingHistory();
    return n.length < 1  ||  this.randomArray.forEach((function(i) {

        t.push(React.createElement(d.StarMarking, {

            data: n[i],
            changeMarkingScores: e.changeMarkingScores
        }))
})), t
}
}, {

key: "changeMarkingScores",
value: function(e) {

    var t = this;
    e  &&  (this.scores.forEach((function(n, i) {

        n.module   == =  e.module  &&  t.scores.splice(i, 1)
    })), this.scores.push(e), !0   == =  this.state.disabled  &&  this.setState({

    disabled: !1
}))
}
}, {

key: "getRandomItems",
value: function(e, t) {

    var n = new Array;
    if (e < 1) return n;
    return function e(i, a) {

        var r = Math.random() * (a - i) + i;
        if (r = Math.floor(r), n.length < t) {

            for (var o = 0; o  <=  n.length  &&  r  !=  n[o]; o++)
            if (o  ==  n.length) {

                n.push(r);
                break
            }
        e(i, a)
    }
}(0, e), n
}
}, {

key: "render",
value: function() {

    var e = this.getMarkingItems();
    return this.state.show  &&  React.createElement("div", {

        className: "markingsystem"
    }, React.createElement("div", {

    className: "popup"
}, React.createElement("div", {

className: "header"
}, React.createElement("label", null, ResourceManager.getString("marking_system_marking_system_title")), React.createElement("span", {

className: "closeBtn",
onClick: this.handleCloseClick
}, React.createElement("img", {

src: c.default,
alt: "closeButton"
}))), React.createElement(u.Scroll, {

className: "content"
}, React.createElement("div", {

className: "markingcontainer"
}, e  ||  null), React.createElement("div", {

className: "commentcontainer"
}, React.createElement("div", {

className: "functionname"
}, ResourceManager.getString("marking_system_other_feedback")), React.createElement("div", {

className: "textcontainer"
}, React.createElement("textarea", {

ref: "bodymsg",
placeholder: ResourceManager.getString("marking_system_content_placeholder")
})))), React.createElement("div", {

className: "footer"
}, React.createElement("input", {

type: "submit",
value: ResourceManager.getString("marking_system_marking_submit"),
disabled: this.state.disabled,
onClick: this.submitMarking
}))))
}
}])
}(React.Component)
}
