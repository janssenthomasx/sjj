/**
 * Module: module_85456
 * Original ID: 85456
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(904073)),
s = n(922666),
l = i(n(276033));
n(934290);
t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this.containerDom = void 0, this.showModel = this.showModel.bind(this), this.closeModel = this.closeModel.bind(this)
    }), [{

        key: "init",
        value: function() {

            var e = document.querySelector("#plugin-container"),
            t = document.createElement("div");
            t.className = "hotkey-modal-container", this.containerDom = t, e.appendChild(t)
        }
}, {

key: "showModel",
value: function(e, t) {

    l.default.render(React.createElement(s.ThemeContext.Provider, {

        value: e
    }, React.createElement(r.default, {

    close: this.closeModel,
    theme: e,
    selectedCategory: t
})), this.containerDom)
}
}, {

key: "closeModel",
value: function() {

    this.containerDom  &&  l.default.unmountComponentAtNode(this.containerDom)
}
}])
}()
}
