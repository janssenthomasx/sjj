/**
 * Module: ValidatorStatus
 * Original ID: 776010
 * Exports: ValidatorStatus
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ValidatorStatus = void 0;
var a = i(n(304883)),
o = n(500992),
r = t.ValidatorStatus = function(e) {

    return e.default = "default",
    e.valid = "valid",
    e.invalid = "invalid",
    e
}({
});

function l(e) {

    var t = e.status,
    n = e.description;
    return a.default.createElement("div", {

        className: "indicator indicator-".concat(t)
    }, function(e) {

    return a.default.createElement(o.IconfontView, {

        customClass: "validator-icon",
        showType: c[e],
        customStyle: {

            color: s[e],
            fontSize: "16px"
        }
})
}(t), a.default.createElement("span", null, n))
}
var s = {

    default: "#D1D1D1",
    valid: "#48CAB3",
    invalid: "#EA5D46"
},
c = {

    default: "hs_zhanshi_chenggong",
    valid: "hs_zhanshi_chenggong",
    invalid: "hs_zhanshi_shibai"
};
t.default = function(e) {

    var t = e.isFirstFloorSelected,
    n = e.isOneFileForOneLayer,
    i = e.isFloorsContinuous,
    o = e.isInSelectRange,
    s = e.enabled,
    c = s ? t ? r.valid : r.invalid : r.default,
    u = s ? n ? r.valid : r.invalid : r.default,
    d = s ? i ? r.valid : r.invalid : r.default,
    p = s ? o ? r.valid : r.invalid : r.default;
    return a.default.createElement("div", {

        className: "match-layer-validator"
    }, a.default.createElement("div", {

    className: "validator-col"
}, a.default.createElement(l, {

status: c,
description: ResourceManager.getString("plugin_cadunderlay_mld_validator_selected_1f")
}), a.default.createElement(l, {

status: d,
description: ResourceManager.getString("plugin_cadunderlay_mld_no_absent")
})), a.default.createElement("div", {

className: "validator-col"
}, a.default.createElement(l, {

status: u,
description: ResourceManager.getString("plugin_cadunderlay_mld_validator_one_for_one")
}), a.default.createElement(l, {

status: p,
description: ResourceManager.getString("plugin_cadunderlay_mld_validator_in_range")
})))
}
}
