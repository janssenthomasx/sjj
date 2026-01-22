/**
 * Module: module_579768
 * Original ID: 579768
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
r = a(n(748264)),
l = a(n(276033)),
s = a(n(304883));
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.toggleCon = null
    }), [{

        key: "init",
        value: function() {

            if (this.toggleCon = document.querySelector(".toggle-catalog-sidebar-container"), !this.toggleCon) {

                var e = document.querySelector("#ui-container"),
                t = document.createElement("div");
                t.className = "toggle-catalog-sidebar-container", e  &&  e.appendChild(t), this.toggleCon = t
            }
        this.toggleCon  &&  l.default.render(s.default.createElement(r.default, null), this.toggleCon)
    }
}, {

key: "unmountSideBar",
value: function() {

    this.toggleCon  &&  l.default.unmountComponentAtNode(this.toggleCon)
}
}, {

key: "isDefaultApp",
value: function() {

    return "default"   == =  HSApp.App.getApp().activeEnvironmentId
}
}, {

key: "expandSideBar",
value: function(e) {

    e ? this.showSideBar() : this.hideSideBar()
}
}, {

key: "showSideBar",
value: function() {

    this.recoverSideBar(), this.toggleCon  &&  this.toggleCon.classList.add("toggle-catalog-sidebar-container-show"), this.toggleCon  &&  this.toggleCon.classList.remove("toggle-catalog-sidebar-container-hide");
    var e = document.querySelector(".hsc-btn-content");
    e  &&  e.classList.remove("btn-content-folded")
}
}, {

key: "hideSideBar",
value: function() {

    if (this.toggleCon  &&  this.toggleCon.classList.remove("toggle-catalog-sidebar-container-show"), this.toggleCon  &&  this.toggleCon.classList.add("toggle-catalog-sidebar-container-hide"), HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedPM) {

        var e = document.querySelector(".hsc-btn-content");
        e  &&  e.classList.add("btn-content-folded")
    }
}
}, {

key: "removeSideBar",
value: function() {

    this.toggleCon  &&  (this.toggleCon.style.display = "none")
}
}, {

key: "recoverSideBar",
value: function() {

    this.toggleCon  &&  (this.toggleCon.style.display = "block")
}
}, {

key: "changeTop",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = document.querySelector(".toggle-catalog-sidebar");
    t  &&  (t.style.marginTop = "".concat(e, "px"))
}
}])
}()
}
