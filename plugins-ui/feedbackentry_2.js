/**
 * Module: FeedbackEntry
 * Original ID: 549614
 * Exports: FeedbackEntry
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackEntry = void 0;
var o = i(n(796219)),
a = i(n(332541)),
r = i(n(420799)),
s = i(n(194243)),
l = i(n(751224)),
c = i(n(684190)),
u = i(n(999944)),
d = i(n(126007)),
p = i(n(474653)),
h = i(n(690294)),
f = i(n(797560)),
g = i(n(304883)),
m = n(500992),
v = n(413781),
y = n(689176),
b = n(559340),
_ = n(432128),
C = n(283199),
k = n(97502),
x = n(790653),
S = n(629147),
w = n(543358),
T = n(778134),
M = n(882371);
n(46659);
var P,
E = n(734918);

function A(e, t, n) {

    return t = (0, p.default)(t),
    (0, d.default)(e, H() ? Reflect.construct(t, n  ||  [], (0, p.default)(e).constructor) : t.apply(e, n))
}

function H() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (H = function() {

    return !!e
})()
}
var I = (P = {
}, (0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)((0, f.default)(P, E.BlockTypeEnum.radioBlock, S.FeedbackRadioBlock), E.BlockTypeEnum.checkboxBlock, v.FeedbackCheckboxBlock), E.BlockTypeEnum.textareaBlock, y.FeedbackTextareaBlock), E.BlockTypeEnum.textareaeditBlock, b.FeedbackTextareaEditBlock), E.BlockTypeEnum.uploadBlock, _.FeedbackUploaderBlock), E.BlockTypeEnum.textBlock, C.FeedbackTextBlock), E.BlockTypeEnum.switchBlock, k.FeedbackSwitchBlock), E.BlockTypeEnum.valueBlock, x.FeedbackValueBlock), E.BlockTypeEnum.buttonItemBlock, w.FeedbackButtonItemBlock), E.BlockTypeEnum.multipleCategoryOptions, T.CheckboxList), (0, f.default)(P, E.BlockTypeEnum.uploadVideoBlock, M.FeedbackUploadVideo));
t.FeedbackEntry = function(e) {

    function t(e) {

        var n;
        return (0, c.default)(this, t),
        (n = A(this, t, [e])).blockRefs = void 0,
        n.handleFields = {

            type: function(e) {

                return "string"  ==  typeof e ? [e] : e
            }
    },
n.blockRefs = {
},
n.initBlockRefs(e.data),
n.onSubmit = n.onSubmit.bind(n),
n.closeModal = n.closeModal.bind(n),
n.navToFeedbackList = n.navToFeedbackList.bind(n),
n.state = {

    disableSubmit: !1
},
n
}
return (0, h.default)(t, e),
(0, u.default)(t, [{

        key: "initBlockRefs",
        value: function(e) {

            var t = this;
            e.forEach((function(e) {

                t.blockRefs[e.name] = null
            }))
    }
}, {

key: "getValue",
value: (i = (0, l.default)(o.default.mark((function e() {

    var t, n, i, a, l, c = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = {
            }, n = [], i = Object.keys(this.blockRefs), a = o.default.mark((function e() {

            var a, u, d, p, h;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return u = i[l], d = c.blockRefs[u], e.next = 1, null  ==  d ? void 0 : d.getValue();
                    case 1:
                    p = e.sent, c.handleFields[u]  &&  (p = c.handleFields[u](p)), p instanceof Array  ||  "object"  ! ==   (0, s.default)(p)  ||  null  ==  d  ||  !d.dataExtend() ? t[u] instanceof Array  &&  p instanceof Array ? (h = t[u]).push.apply(h, (0, r.default)(p)) : t[u] = p : Object.keys(p).forEach((function(e) {

                        var n;
                        t[e] instanceof Array ? (n = t[e]).push.apply(n, (0, r.default)(p[e])) : t[e] = p[e]
                    })), null  ! ==   (a = c.blockRefs[u])  &&  void 0  ! ==   a  &&  a.isEmpty()  &&  n.push(u);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})), l = 0;
case 1:
if (!(l < i.length)) {

    e.next = 3;
    break
}
return e.delegateYield(a(), "t0", 2);
case 2:
l++, e.next = 1;
break;
case 3:
return e.abrupt("return", {

    formResult: t,
    emptyField: n
});
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "blockCreator",
value: function(e) {

    var t = this,
    n = I[e.type];
    return g.default.createElement(n, (0, a.default)({
    }, e, {

    ref: function(n) {

        t.blockRefs[e.name] = n
    }
}))
}
}, {

key: "onSubmit",
value: (n = (0, l.default)(o.default.mark((function e() {

    var t, n, i, a, r, s = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.getValue();
            case 1:
            if (n = e.sent, i = n.formResult, !((a = n.emptyField)  &&  a.length > 0)) {

                e.next = 2;
                break
            }
        return r = this.props.data.filter((function(e) {

            return a.includes(e.name)
        })).map((function(e) {

        return e.label
    })), LiveHint.show("".concat(r[0]).concat(ResourceManager.getString("plugin_feedback_modal_commit_tip")), 3e3), e.abrupt("return");
case 2:
if (this.props.onSubmit) {

    e.next = 3;
    break
}
return e.abrupt("return");
case 3:
this.setState({

    disableSubmit: !0
}), null   == =  (t = this.props.onSubmit(i))  ||  void 0   == =  t  ||  t.then((function(e) {

e  &&  s.closeModal()
})).finally((function() {

s.setState({

    disableSubmit: !1
})
}));
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "closeModal",
value: function() {

    this.props.onClose  &&  this.props.onClose()
}
}, {

key: "navToFeedbackList",
value: function() {

    this.props.onNavtoFeedbackList  &&  this.props.onNavtoFeedbackList()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = this.props.enableNavtoFeedbackList,
    i = this.state.disableSubmit;
    return g.default.createElement("div", {

        className: "feedback-entry-wrapper"
    }, g.default.createElement("div", {

    className: "feedback-entry-blocks"
}, t.map((function(t) {

return e.blockCreator(t)
}))), g.default.createElement("div", {

className: "feedback-entry-footer",
style: {

    justifyContent: n ? "space-between" : "flex-end"
}
}, n  &&  g.default.createElement("div", {

className: "feedback-entry-footer-record",
onClick: this.navToFeedbackList
}, g.default.createElement(m.Icons, {

type: "hs_mian_tuli",
className: "feedback-entry-footer-record-icon"
}), g.default.createElement("span", {

className: "feedback-entry-footer-record-tip"
}, ResourceManager.getString("plugin_feedback_my_list"))), g.default.createElement("div", {

className: "feedback-entry-footer-actions"
}, g.default.createElement(m.Button, {

type: "normal",
onClick: this.closeModal
}, ResourceManager.getString("cancel")), g.default.createElement(m.Button, {

type: "primary",
onClick: this.onSubmit,
disabled: i
}, ResourceManager.getString("plugin_feedback_send")))))
}
}]);
var n,
i
}(g.default.Component)
}
