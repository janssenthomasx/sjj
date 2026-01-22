/**
 * Module: module_977722
 * Original ID: 977722
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(958165),
l = n(796705),
s = i(n(784057));
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e), this.containerDom = void 0, this.mgmModalDom = void 0, this.globalLoginCompRef = null
    }), [{

        key: "init",
        value: function() {

            var e = document.querySelector("#plugin-container"),
            t = document.createElement("div");
            t.className = "user-info-container", this.containerDom = t, e.appendChild(t)
        }
}, {

key: "getUserInfoButton",
value: function() {

    var e = this;
    return "fp"   == =  HSApp.Config.TENANT ? React.createElement(l.LoginComp, {

        ref: function(t) {

            return e.setGlobalLoginCompRef(t)
        }
}) : React.createElement(r.LoginStatusComp, null)
}
}, {

key: "setGlobalLoginCompRef",
value: function(e) {

    this.globalLoginCompRef = e
}
}, {

key: "openUserDropdownMenu",
value: function() {

    this.globalLoginCompRef  &&  this.globalLoginCompRef.openDropdownMenu  &&  this.globalLoginCompRef.openDropdownMenu()
}
}, {

key: "closeUserDropdownMenu",
value: function() {

    this.globalLoginCompRef  &&  this.globalLoginCompRef.closeDropdownMenu  &&  this.globalLoginCompRef.closeDropdownMenu()
}
}, {

key: "showMgmModal",
value: function() {

    var e = this,
    t = document.querySelector("#plugin-container");
    this.mgmModalDom  ||  (this.mgmModalDom = document.createElement("div"), this.mgmModalDom.className = "mgm-modal-container", t.appendChild(this.mgmModalDom)), ReactDOM.render(React.createElement(s.default, {

        url: "https://".concat(HSApp.Config.EZHOME_HOST, "/mgm/"),
        onClose: function() {

            return e.closeMgmModal()
        }
}), this.mgmModalDom)
}
}, {

key: "closeMgmModal",
value: function() {

    this.mgmModalDom  &&  ReactDOM.unmountComponentAtNode(this.mgmModalDom);
    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    null  ==  e  ||  e.refreshBenefits()
}
}])
}()
}
