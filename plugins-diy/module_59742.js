/**
 * Module: module_59742
 * Original ID: 59742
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
r = a(n(419812)),
l = a(n(839776)),
s = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "createDetailPageByItems",
        value: function(e, t) {

            if (e  &&  e.length) {

                var n, a = [];
                return e.forEach((function(e) {

                    switch (e.type) {

                        case PropertyBarControlTypeEnum.lengthInput:
                        n = React.createElement("div", {

                            className: "property_input_component",
                            id: e.id
                        }, React.createElement("span", {

                        className: "property_input_label"
                    }, e.label), React.createElement("span", {

                    className: "property_input_detail"
                }, React.createElement(r.default, {

                data: e.data
            }))), a.push(n), a.push(React.createElement("div", {

            className: "detail_divider"
        }));
    break;
    case PropertyBarControlTypeEnum.imageButton:
    break;
    case PropertyBarControlTypeEnum.radioButton:
    n = React.createElement("div", {

        className: "property_radio_component",
        id: e.id
    }, React.createElement(l.default, {

    data: e
})), a.push(n), a.push(React.createElement("div", {

className: "detail_divider"
}))
}
})), React.createElement("div", {

className: "diy_command_detail"
}, a)
}
}
}])
}();
t.default = s
}
