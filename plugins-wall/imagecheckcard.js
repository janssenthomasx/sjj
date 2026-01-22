/**
 * Module: ImageCheckCard
 * Original ID: 48367
 * Exports: ImageCheckCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageCheckCard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(505817),
(t.ImageCheckCard = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t), n = c(this, t, [e]);
        var i = e.data.buttonArr;
        return n.state = {

            buttonArr: i
        }, n
}
return (0, s.default)(t, e), (0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                buttonArr: e.data.buttonArr
            })
    }
}, {

key: "onCheck",
value: function(e) {

    for (var t = this, n = this.state.buttonArr, i = n.length, a = 0; a < i; a++) n[a].isChecked = a   == =  e;
    this.setState({

        buttonArr: n
    }, (function() {

    t.props.data.onCheck  &&  t.props.data.onCheck(e)
}))
}
}, {

key: "render",
value: function() {

    for (var e = this, t = this.props.data, n = t.className, i = this.state.buttonArr, a = i.length, o = [], r = function(t) {

        var n = "setting-image-check-group ";
        i[t].isChecked  &&  (n  +=  "setting-image-check-group-checked "), n  +=  "setting-image-check-group" + t, o.push(React.createElement("div", {

            className: n,
            key: t,
            onClick: function() {

                return e.onCheck(t)
            }
    }, i[t].isChecked ? React.createElement("div", {

    className: "setting-image-check-button"
}) : "", React.createElement("img", {

className: "setting-image-check-button-image",
src: i[t].img
}), React.createElement("div", {

className: "setting-image-check-button-text"
}, React.createElement("span", {

className: "setting-image-check-button-label"
}, i[t].txt))))
}, l = 0; l < a; l++) r(l);
var s = "setting-window-image-check-card-wrapper ";
return n  &&  (s  +=  n), React.createElement("div", {

    className: s
}, React.createElement("div", {

className: "image-check-card-left-part"
}, React.createElement("div", {

className: "image-check-card-title"
}, t.title), t.subTitle  &&  React.createElement("div", {

className: "image-check-card-sub-title"
}, t.subTitle)), React.createElement("div", {

className: "image-check-card-right-part"
}, o))
}
}])
}(React.Component)).defaultProps = {

data: {

    title: "",
    subTitle: "",
    className: "",
    buttonArr: [{

            isChecked: !0,
            img: "",
            txt: "彩图模式"
        },
    {

        isChecked: !1,
        img: "",
        txt: "黑白模式"
    }],
onCheck: function() {
}
}
}
}
