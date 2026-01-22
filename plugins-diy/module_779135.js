/**
 * Module: module_779135
 * Original ID: 779135
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = {

    createLabel: function(e, t) {

        return {

            id: e,
            type: PropertyBarControlTypeEnum.label,
            data: {

                text: ResourceManager.getString(t)
            }
    }
},
createDivider: function() {

    return {

        type: PropertyBarControlTypeEnum.divider,
        data: {

            className: "plugin_customizedModeling_tool_divider"
        }
}
},
createSlider: function(e, t) {

    return {

        id: e,
        type: PropertyBarControlTypeEnum.slider,
        data: {

            range: t.range  ||  {

                min: 6,
                max: 20
            },
        options: t.options  ||  {

            dimension: {

                show: !0
            },
        showRangeline: !0,
        disabled: !1
    },
value: void 0,
onValueChange: void 0,
onValueChangeEnd: void 0
}
}
},
createNumberInput: function(e, t) {

    return {

        id: e,
        type: PropertyBarControlTypeEnum.numberinput,
        data: {

            label: "",
            value: void 0,
            readOnly: t.readOnly  ||  !1,
            numberOnly: t.numberOnly  ||  !0,
            range: t.range  ||  {

                min: 6,
                max: 20
            },
        onValueChangeEnd: void 0
    }
}
},
createCheckBox: function(e, t, n, a) {

    return {

        id: e,
        type: PropertyBarControlTypeEnum.checkbox,
        data: {

            tooltip: ResourceManager.getString(t),
            text: ResourceManager.getString(n),
            status: a.status  ||  CCheckBox.StatusEnum.checked,
            disabled: a.disable  ||  !1,
            onclick: void 0,
            popover: a.popover
        }
}
},
createButton: function(e, t, n) {

    return {

        id: e,
        type: PropertyBarControlTypeEnum.button,
        data: {

            text: ResourceManager.getString(t),
            disabled: n.disabled  ||  !1,
            primary: n.primary  ||  "btn-default",
            onclick: void 0
        }
}
},
createImgButton: function(e, t, n, a) {

    return {

        id: e,
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            name: t,
            src: a.src,
            color: null  ==  a.color ? 16777215 : a.color,
            disable: a.disable  ||  !0,
            tooltip: ResourceManager.getString(n),
            onclick: void 0
        }
}
},
findInputInPropertyPlane: function(e) {

    var t = document.getElementById(e);
    if (t) {

        var n = t.getElementsByTagName("input")[0];
        if (n) return n
    }
}
};
t.default = n
}
