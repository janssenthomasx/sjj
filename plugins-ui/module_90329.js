/**
 * Module: module_90329
 * Original ID: 90329
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.hideUserGuideFinishPopup = p,
t.showUserGuideFinishPopup = l,
t.showUserguidePopup = function() {

    return c.apply(this, arguments)
};
var o = i(n(796219)),
a = i(n(751224)),
r = n(912603),
s = "user-guide-finish-popup-container";

function l() {

    var e = document.querySelector(".".concat(s));
    e  ||  ((e = document.createElement("div")).className = s),
    document.body.appendChild(e),
    ReactDOM.render(React.createElement(r.UserGuideFinisPopup, {

        exitGuide: p
    }), e)
}

function c() {

    return (c = (0, a.default)(o.default.mark((function e() {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, u();
                case 1:
                if (!e.sent) {

                    e.next = 2;
                    break
                }
            return e.abrupt("return", l());
            case 2:
            alert("礼包未领取，跳转网站弹窗");
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})))).apply(this, arguments)
}

function u() {

    return d.apply(this, arguments)
}

function d() {

    return (d = (0, a.default)(o.default.mark((function e() {

        var t, n, i, a, r, s;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, NWTK.mtop.beginnerGuide.query({

                    data: {

                        scene: "newUserGuide",
                        fromType: "tool"
                    }
            });
        case 1:
        if (i = e.sent, null  ==  (a = null  ==  i  ||  null   == =  (t = i.data)  ||  void 0   == =  t  ||  null   == =  (t = t.data)  ||  void 0   == =  t ? void 0 : t[0])  ||  null   == =  (n = a.resourceContent)  ||  void 0   == =  n  ||  !n.newUserGuideRecords) {

            e.next = 2;
            break
        }
    if (!((r = JSON.parse(a.resourceContent.newUserGuideRecords))  &&  r.length > 0)) {

        e.next = 2;
        break
    }
return e.abrupt("return", 1   == =  (null   == =  (s = r.find((function(e) {

    return "NewUserGift"   == =  e.process
})))  ||  void 0   == =  s ? void 0 : s.finishStatus));
case 2:
return e.abrupt("return", !1);
case 3:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}

function p() {

    var e = document.querySelector(".".concat(s));
    e  &&  ReactDOM.unmountComponentAtNode(e)
}
window.showUserGuideFinishPopup = l
}
