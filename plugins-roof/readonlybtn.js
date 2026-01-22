/**
 * Module: ReadonlyBtn
 * Original ID: 781653
 * Exports: ReadonlyBtnCom, ReadonlyBtn
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReadonlyBtnCom = t.ReadonlyBtn = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(500992),
s = a(n(70214)),
l = t.ReadonlyBtnCom = function(e) {

    var t = e.onClick,
    n = e.text,
    a = e.tips,
    r = function(e) {

        t  &&  t()
    };
return a ? React.createElement("div", {

    className: "readonly-pageheader"
}, React.createElement(s.default, {

title: a,
toolTip_Storage: "readonly-btn-tip",
placement: "bottom",
pluginName: "".concat(HSFPConstants.PluginType.EditStatus)
}, React.createElement(i.Button, {

type: "primary",
className: "readonly-pageheader-btn",
onClick: r
}, n))) : React.createElement("div", {

className: "readonly-pageheader"
}, React.createElement(i.Button, {

type: "primary",
className: "readonly-pageheader-btn",
onClick: r
}, n))
};
t.ReadonlyBtn = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.text = void 0, this.onClick = void 0, this.tips = void 0, this.text = t.text, this.onClick = t.onClick, this.tips = t.tips
    }), [{

        key: "getRenderItem",
        value: function() {

            return React.createElement(l, {

                text: this.text,
                tips: this.tips,
                onClick: this.onClick
            })
    }
}])
}()
}
