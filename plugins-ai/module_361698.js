/**
 * Module: module_361698
 * Original ID: 361698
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
r = a(n(276033)),
l = a(n(304883)),
s = a(n(810624));
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init",
        value: function() {

            var e = this;
            if (this.barContainer = document.querySelector(".toggle-commission-container"), !this.barContainer) {

                var t = document.getElementById("plugin-container"),
                n = document.createElement("div");
                n.className = "toggle-commission-container", t  &&  t.appendChild(n), this.barContainer = n
            }
        this.barContainer  &&  !this.barContainer.hasChildNodes()  &&  r.default.render(l.default.createElement(s.default, null), this.barContainer, (function() {

            var t = HSApp.App.getApp().layoutMgr;
            t.register("CommissionBar", e.barContainer), t.addConstrain("PropertyBar", "CommissionBar", (function(t) {

                return e.positionChange(t)
            }))
    }))
}
}, {

key: "positionChange",
value: function(e) {

    if (void 0  ! ==   e.isModal) e.isModal ? this.barContainer.style.right = "0px" : this.barContainer.style.right = "248px";
    else if (void 0  ! ==   e.left) {

        var t = document.documentElement.clientWidth - e.left,
        n = t > 0 ? t + 8 : t;
        this.barContainer.style.right = n + "px"
    } else "block"   == =  e.display ? this.barContainer.style.right = "248px" : "none"   == =  e.display  &&  (this.barContainer.style.right = "0px")
}
}])
}()
}
