/**
 * Module: module_119479
 * Original ID: 119479
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = n(518193),
s = function(e) {

    r.HSApp.App.getApp().hotkey.disable();
    var t = document.querySelector("#showResultDashboard");
    if (t) {

        t.style.zIndex = "2";
        var n = function() {

            null  ==  e  ||  e(),
            t.removeEventListener("click", n)
        };
    t.addEventListener("click", n)
}
var i = document.querySelector("#render_tab #picture-group");
i  &&  (i.style.zIndex = "2");
var o = document.querySelector(".visibility-container");
if (o) {

    o.style.opacity = "1",
    o.style.left = "unset",
    o.style.right = "0",
    o.classList.add("hovered"),
    o.querySelectorAll(".delete-btn").forEach((function(e) {

        e.style.display = "none", e.classList.add("display-none-seted")
    }));
var a = function() {

    null  ==  e  ||  e(),
    o.querySelectorAll(".click-view-more").forEach((function(e) {

        e.removeEventListener("click", a)
    }))
};
o.querySelectorAll(".click-view-more").forEach((function(e) {

    e.addEventListener("click", a), e.classList.add("click-event-added")
}));
var s = setInterval((function() {

    o.querySelectorAll(".delete-btn").forEach((function(e) {

        e.classList.contains("display-none-seted")  ||  (e.style.display = "none")
    })), o.querySelectorAll(".click-view-more").forEach((function(e) {

    e.classList.contains("click-event-added")  ||  (e.addEventListener("click", a), clearInterval(s))
}))
}), 1e3)
}
var l = document.querySelector("#renderImageLite");
l  &&  (l.style.zIndex = "4100")
},
l = function() {

    r.HSApp.App.getApp().hotkey.enable();
    var e = document.querySelector("#picture-group");
    e  &&  (e.style.border = "unset");
    var t = document.querySelector("#render_tab #picture-group");
    t  &&  (t.style.zIndex = "1");
    var n = document.querySelector(".visibility-container");
    n  &&  (n.style.removeProperty("opacity"), n.style.left = "0", n.style.right = "unset", n.classList.remove("hovered"), n.querySelectorAll(".delete-btn").forEach((function(e) {

        e.style.display = "flex"
    })));
var i = document.querySelector("#renderImageLite");
i  &&  (i.style.zIndex = "");
var o = document.querySelector(".feedbackEntry");
o  &&  (o.style.pointerEvents = "auto");
var a = document.querySelector(".render-panel-tab .ant-tabs-content");
a  &&  (a.style.height = "calc(100vh - 90px)")
};

function c() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 3e3;
    return new Promise((function(t) {

        setTimeout((function() {

            t(!0)
        }), e)
}))
}
var u = {

    id: "checkRenderImage",
    pre: function(e) {

        return (0, a.default)(o.default.mark((function t() {

            return o.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    return s(e.next), t.next = 1, c(10);
                    case 1:
                    return t.abrupt("return", !0);
                    case 2:
                    case "end":
                    return t.stop()
                }
        }), t)
})))()
},
next: function() {

    return (0, a.default)(o.default.mark((function e() {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return l(), e.abrupt("return", !0);
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))()
},
tip: function() {

    return {

        target: "#renderImageLite .render-image-lite-main",
        targetDiff: {

            left: 0,
            right: -2,
            top: 0,
            bottom: 0
        },
    targetEnableClick: !0,
    listenTargetChange: !0,
    type: "tooltip",
    tooltipPlacement: "bottom",
    tooltipInfo: {

        title: ResourceManager.getString("plugin_guide_step_18_text")
    }
}
}
};
t.default = u
}
