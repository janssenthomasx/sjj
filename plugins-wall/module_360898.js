/**
 * Module: module_360898
 * Original ID: 360898
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
o = i(n(592136)),
r = i(n(304883)),
l = n(500992),
s = i(n(428156)),
c = ["isSelectValid",
    "updateFileInfo",
    "selectableFloors",
    "imgMiniURL",
    "imgNormalURL",
    "floorPlanName",
    "isDisabled"];

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var p = {

    wordBreak: "break-all"
};
t.default = function(e) {

    var t = e.isSelectValid,
    n = e.updateFileInfo,
    i = e.selectableFloors,
    a = e.imgMiniURL,
    u = e.imgNormalURL,
    g = e.floorPlanName,
    h = e.isDisabled,
    f = (0, o.default)(e, c),
    m = f.fileName,
    v = f.selected,
    y = f.floorLayer,
    A = m.split(".")[0];
    return r.default.createElement("div", {

        className: "match-layer-matching-card " + (v ? "match-layer-matching-card-selected" : "")
    }, r.default.createElement("div", {

    className: "matching-select"
}, r.default.createElement(l.CheckBox, {

className: "checkbox",
checked: v,
disabled: h,
onChange: function(e) {

    return n(d(d({
    }, f), {
}, {

selected: e
}))
}
}, r.default.createElement(l.SmartText, {

className: "filename",
popoverStyle: p
}, A), g  &&  r.default.createElement(l.SmartText, {

className: "floor-plan-name"
}, g)), r.default.createElement(l.Select, {

disabled: h,
className: "select ".concat(t ? "" : "tp-select-invalid"),
dropdownClassName: "select-dropdown",
bindSelf: !0,
value: y,
validOptions: {

    valid: !0
},
onChange: function(e) {

    return n(d(d({
    }, f), {
}, {

floorLayer: Number(e)
}))
},
onClose: function(e) {

    return console.log(e)
}
}, i.map((function(e) {

return r.default.createElement(l.Option, {

    key: e.code,
    value: e.code,
    title: e.name
}, e.name)
})))), r.default.createElement(s.default, {

src: a,
alt: "thumbnail of parsed floor-plan in uploaded CAD files",
preview: {

    src: u,
    getContainer: function() {

        return document.getElementById("match-layer-image-preview-container")
    }
},
wrapperClassName: "floor-thumbnail"
}))
}
}
